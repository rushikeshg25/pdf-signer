package signing

import (
	"bytes"
	"context"
	"crypto/sha256"
	"encoding/asn1"
	"encoding/hex"
	"errors"
	"io"
	"time"

	pdflib "github.com/digitorus/pdf"
	pdf "github.com/digitorus/pdfsign"
	"github.com/digitorus/pkcs7"
)

type SignatureCheck struct {
	Status                string     `json:"status"`
	Message               string     `json:"message"`
	Profile               string     `json:"profile"`
	CoversCurrentDocument bool       `json:"covers_current_document"`
	Subject               string     `json:"subject,omitempty"`
	Issuer                string     `json:"issuer,omitempty"`
	CertificateSHA256     string     `json:"certificate_sha256,omitempty"`
	CertificateValidity   string     `json:"certificate_validity,omitempty"`
	ValidFrom             *time.Time `json:"valid_from,omitempty"`
	Expires               *time.Time `json:"expires,omitempty"`
}

type Inspection struct {
	Status     string           `json:"status"`
	Signatures []SignatureCheck `json:"signatures"`
	Trust      string           `json:"trust"`
	Revocation string           `json:"revocation"`
}

// Inspect checks detached PDF signatures offline, using their embedded signer
// certificates. It does not establish PKI trust, timestamp trust, revocation,
// or whether changes in later revisions were permitted by a certification policy.
func Inspect(file io.ReaderAt, size int64) (Inspection, error) {
	return InspectContext(context.Background(), file, size)
}

// InspectContext checks cancellation at reads and between signatures. It cannot
// interrupt a cryptographic operation or parser work already in progress.
func InspectContext(ctx context.Context, file io.ReaderAt, size int64) (result Inspection, err error) {
	defer func() {
		if recover() != nil {
			result = Inspection{}
			err = errors.New("cannot inspect malformed PDF")
		}
		if ctx.Err() != nil {
			result, err = Inspection{}, ctx.Err()
		}
	}()
	if err := ctx.Err(); err != nil {
		return Inspection{}, err
	}
	file = inspectionReader{ctx: ctx, file: file}
	result = Inspection{Status: "unsigned", Signatures: []SignatureCheck{}, Trust: "not_checked", Revocation: "not_checked"}
	doc, err := pdf.Open(file, size)
	if err != nil {
		return result, errors.New("cannot read PDF; encrypted or malformed files are not supported")
	}
	signatures, err := inspectionSignatures(ctx, doc, file)
	if err != nil {
		return Inspection{}, err
	}
	now := time.Now()
	for _, sig := range signatures {
		if err := ctx.Err(); err != nil {
			return Inspection{}, err
		}
		result.Signatures = append(result.Signatures, inspectSignature(file, size, sig, now))
	}
	if len(result.Signatures) == 0 {
		return result, nil
	}
	result.Status = "modified"
	for _, sig := range result.Signatures {
		if sig.CoversCurrentDocument && sig.Status == "valid" {
			result.Status = "valid"
		}
	}
	for _, sig := range result.Signatures {
		if sig.Status == "unsupported" {
			result.Status = "unsupported"
		}
	}
	for _, sig := range result.Signatures {
		if sig.Status == "invalid" {
			result.Status = "invalid"
		}
	}
	return result, nil
}

func inspectSignature(file io.ReaderAt, size int64, sig *pdf.Signature, now time.Time) SignatureCheck {
	result := SignatureCheck{Status: "invalid", Profile: sig.SubFilter(), Message: "Invalid signature structure or byte coverage."}
	if result.Profile != "adbe.pkcs7.detached" && result.Profile != "ETSI.CAdES.detached" {
		result.Status, result.Message = "unsupported", "This signature profile is not supported."
		return result
	}
	br := sig.ByteRange()
	if len(br) != 4 || br[0] != 0 || br[1] <= 0 || br[2] <= br[1] || br[2] > size || br[3] < 0 || br[3] > size-br[2] {
		return result
	}
	for i := 0; i < 4; i++ {
		if sig.Object().Key("ByteRange").Index(i).Kind() != pdflib.Integer {
			return result
		}
	}
	if br[2]-br[1] > 1<<20 {
		result.Status, result.Message = "unsupported", "Signature container exceeds 1 MiB."
		return result
	}
	gap := make([]byte, br[2]-br[1])
	if _, err := file.ReadAt(gap, br[1]); err != nil || len(gap) < 2 || gap[0] != '<' || gap[len(gap)-1] != '>' {
		return result
	}
	// PDF hexadecimal strings permit whitespace and an implicit final zero nibble.
	encoded := make([]byte, 0, len(gap)-2)
	for _, b := range gap[1 : len(gap)-1] {
		switch b {
		case 0, 9, 10, 12, 13, 32:
			continue
		}
		encoded = append(encoded, b)
	}
	if len(encoded)%2 != 0 {
		encoded = append(encoded, '0')
	}
	contents := make([]byte, hex.DecodedLen(len(encoded)))
	if _, err := hex.Decode(contents, encoded); err != nil || !bytes.Equal(contents, sig.Contents()) {
		return result
	}
	var envelope asn1.RawValue
	padding, err := asn1.Unmarshal(contents, &envelope)
	if err != nil {
		return result
	}
	for _, b := range padding {
		if b != 0 {
			return result
		}
	}
	cms, err := pkcs7.Parse(envelope.FullBytes)
	if err != nil {
		return result
	}
	if len(cms.Signers) != 1 {
		result.Status, result.Message = "unsupported", "Expected one certificate signer per signature field."
		return result
	}
	cert := cms.GetOnlySigner()
	if cert == nil {
		result.Message = "Signer certificate is missing."
		return result
	}
	sum := sha256.Sum256(cert.Raw)
	result.Subject, result.Issuer, result.CertificateSHA256, result.Expires = cert.Subject.String(), cert.Issuer.String(), hex.EncodeToString(sum[:]), &cert.NotAfter
	result.ValidFrom = &cert.NotBefore
	result.CertificateValidity = "within_dates"
	if now.Before(cert.NotBefore) {
		result.CertificateValidity = "not_yet_valid"
	} else if now.After(cert.NotAfter) {
		result.CertificateValidity = "expired"
	}
	digest := cms.Signers[0].DigestAlgorithm.Algorithm.String()
	if digest != "2.16.840.1.101.3.4.2.1" && digest != "2.16.840.1.101.3.4.2.2" && digest != "2.16.840.1.101.3.4.2.3" {
		result.Status, result.Message = "unsupported", "Only SHA-256, SHA-384, and SHA-512 digests are supported."
		return result
	}
	// Keep the supported signature algorithms explicit. In particular, this
	// CMS dependency does not implement RSA-PSS; that is not evidence of tampering.
	algorithm := cms.Signers[0].DigestEncryptionAlgorithm.Algorithm.String()
	expectedDigest := ""
	switch algorithm {
	case "1.2.840.113549.1.1.1", "1.2.840.10045.2.1": // RSA or legacy EC key OID
	case "1.2.840.113549.1.1.11", "1.2.840.10045.4.3.2":
		expectedDigest = "2.16.840.1.101.3.4.2.1"
	case "1.2.840.113549.1.1.12", "1.2.840.10045.4.3.3":
		expectedDigest = "2.16.840.1.101.3.4.2.2"
	case "1.2.840.113549.1.1.13", "1.2.840.10045.4.3.4":
		expectedDigest = "2.16.840.1.101.3.4.2.3"
	default:
		result.Status, result.Message = "unsupported", "This signature algorithm is not supported."
		return result
	}
	if expectedDigest != "" && digest != expectedDigest {
		result.Message = "Signature and digest algorithms disagree."
		return result
	}
	if len(cms.Signers[0].AuthenticatedAttributes) > 0 {
		var contentType asn1.ObjectIdentifier
		if err := cms.UnmarshalSignedAttribute(pkcs7.OIDAttributeContentType, &contentType); err != nil || !contentType.Equal(pkcs7.OIDData) {
			return result
		}
	}
	data, err := sig.SignedData()
	if err != nil {
		return result
	}
	cms.Content = make([]byte, br[1]+br[3])
	_, err = io.ReadFull(data, cms.Content)
	if err != nil {
		return result
	}
	if err := cms.Verify(); err != nil {
		result.Message = "Signature verification failed. The signed bytes or signature may have changed."
		return result
	}
	result.Status = "valid"
	result.CoversCurrentDocument = br[3] == size-br[2]
	result.Message = "Signature integrity verified for the entire uploaded document."
	if !result.CoversCurrentDocument {
		result.Message = "Signed bytes verify, but later bytes are not covered by this signature."
	}
	return result
}

type inspectionReader struct {
	ctx  context.Context
	file io.ReaderAt
}

func (r inspectionReader) ReadAt(p []byte, offset int64) (int, error) {
	if err := r.ctx.Err(); err != nil {
		return 0, err
	}
	return r.file.ReadAt(p, offset)
}
