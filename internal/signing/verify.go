package signing

import (
	"bytes"
	"crypto/x509"
	"encoding/asn1"
	"encoding/hex"
	"errors"
	"io"

	pdflib "github.com/digitorus/pdf"
	pdf "github.com/digitorus/pdfsign"
	"github.com/digitorus/pkcs7"
)

// VerifyOutput checks a freshly generated output against the known signing
// certificate. This is an offline integrity check, not public PKI/revocation trust.
func VerifyOutput(file io.ReaderAt, size int64, cert *x509.Certificate) (err error) {
	defer func() {
		if recover() != nil {
			err = errors.New("output verification failed")
		}
	}()
	doc, err := pdf.Open(file, size)
	if err != nil {
		return errors.New("cannot parse signed output")
	}
	count := 0
	for sig, e := range doc.Signatures() {
		if e != nil {
			return e
		}
		count++
		if count != 1 || sig.SubFilter() != "adbe.pkcs7.detached" {
			return errors.New("unexpected signature count or profile")
		}
		br := sig.ByteRange()
		if len(br) != 4 || br[0] != 0 || br[1] <= 0 || br[2] <= br[1] || br[2] > size || br[3] != size-br[2] {
			return errors.New("signature must cover the entire current revision")
		}
		for i := 0; i < 4; i++ {
			if sig.Object().Key("ByteRange").Index(i).Kind() != pdflib.Integer {
				return errors.New("non-integer byte range")
			}
		}
		if br[2]-br[1] > 1<<20 {
			return errors.New("signature reservation exceeds 1 MiB")
		}
		gap := make([]byte, br[2]-br[1])
		if _, err = file.ReadAt(gap, br[1]); err != nil {
			return err
		}
		if gap[0] != '<' || gap[len(gap)-1] != '>' {
			return errors.New("byte range does not exclude exactly a hex Contents value")
		}
		contents, err := hex.DecodeString(string(gap[1 : len(gap)-1]))
		if err != nil || !bytes.Equal(contents, sig.Contents()) {
			return errors.New("Contents and byte-range gap differ")
		}
		var envelope asn1.RawValue
		padding, err := asn1.Unmarshal(contents, &envelope)
		if err != nil {
			return errors.New("invalid CMS container")
		}
		for _, b := range padding {
			if b != 0 {
				return errors.New("nonzero CMS padding")
			}
		}
		cms, err := pkcs7.Parse(envelope.FullBytes)
		if err != nil || len(cms.Signers) != 1 {
			return errors.New("expected one CMS signer")
		}
		signer := cms.GetOnlySigner()
		if signer == nil || !bytes.Equal(signer.Raw, cert.Raw) {
			return errors.New("output signer certificate mismatch")
		}
		si := cms.Signers[0]
		if !si.DigestAlgorithm.Algorithm.Equal(pkcs7.OIDDigestAlgorithmSHA256) {
			return errors.New("output digest must be SHA-256")
		}
		alg := si.DigestEncryptionAlgorithm.Algorithm.String()
		if alg != "1.2.840.113549.1.1.1" && alg != "1.2.840.113549.1.1.11" {
			return errors.New("output signature must use RSA PKCS#1 v1.5")
		}
		var contentType asn1.ObjectIdentifier
		if err = cms.UnmarshalSignedAttribute(pkcs7.OIDAttributeContentType, &contentType); err != nil || !contentType.Equal(pkcs7.OIDData) {
			return errors.New("unexpected signed content type")
		}
		data, err := sig.SignedData()
		if err != nil {
			return err
		}
		cms.Content, err = io.ReadAll(data)
		if err != nil {
			return err
		}
		if err = cms.Verify(); err != nil {
			return errors.New("output cryptographic integrity check failed")
		}
	}
	if count != 1 {
		return errors.New("expected exactly one PDF signature")
	}
	return nil
}
