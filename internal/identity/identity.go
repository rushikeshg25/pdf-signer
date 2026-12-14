// Package identity loads local signing material without establishing external trust.
package identity

import (
	"bytes"
	"crypto/rsa"
	"crypto/sha256"
	"crypto/x509"
	"encoding/hex"
	"encoding/pem"
	"errors"
	"fmt"
	"github.com/rushikeshg25/pdf-signer/internal/localfile"
	"io"
	"time"
)

type Identity struct {
	Key         *rsa.PrivateKey
	Certificate *x509.Certificate
	Chain       []*x509.Certificate
	Fingerprint string
}

// readPEM bounds identity input; key material is never included in error messages.
func readPEM(path string) ([]byte, error) {
	f, _, err := localfile.Open(path)
	if err != nil {
		return nil, err
	}
	defer f.Close()
	b, err := io.ReadAll(io.LimitReader(f, 1<<20+1))
	if err != nil {
		return nil, err
	}
	if len(b) > 1<<20 {
		return nil, errors.New("identity exceeds 1 MiB")
	}
	return b, nil
}

// Load accepts one unencrypted PKCS#8/PKCS#1 RSA key and a leaf-first PEM chain.
func Load(keyPath, certPath string, now time.Time) (*Identity, error) {
	raw, err := readPEM(keyPath)
	if err != nil {
		return nil, fmt.Errorf("read signing key: %w", err)
	}
	defer clear(raw)
	if !bytes.HasPrefix(bytes.TrimSpace(raw), []byte("-----BEGIN ")) {
		return nil, errors.New("expected PEM private key without leading data")
	}
	block, rest := decodeFirstPEM(raw)
	if block == nil || len(bytes.TrimSpace(rest)) != 0 || len(block.Headers) != 0 {
		return nil, errors.New("expected one unencrypted PEM private key")
	}
	defer clear(block.Bytes)
	var key *rsa.PrivateKey
	switch block.Type {
	case "PRIVATE KEY":
		parsed, e := x509.ParsePKCS8PrivateKey(block.Bytes)
		if e != nil {
			return nil, errors.New("invalid PKCS#8 key")
		}
		key, _ = parsed.(*rsa.PrivateKey)
	case "RSA PRIVATE KEY":
		key, err = x509.ParsePKCS1PrivateKey(block.Bytes)
	default:
		return nil, errors.New("supported key formats: unencrypted PKCS#8 or PKCS#1 RSA")
	}
	if err != nil || key == nil {
		return nil, errors.New("invalid RSA private key")
	}
	if key.N.BitLen() < 2048 || key.N.BitLen() > 8192 {
		return nil, errors.New("RSA size must be between 2048 and 8192 bits")
	}
	if err = key.Validate(); err != nil {
		return nil, errors.New("RSA key validation failed")
	}
	key.Precompute()
	rawCert, err := readPEM(certPath)
	if err != nil {
		return nil, fmt.Errorf("read certificate: %w", err)
	}
	var chain []*x509.Certificate
	for len(bytes.TrimSpace(rawCert)) > 0 {
		if len(chain) >= 16 || !bytes.HasPrefix(bytes.TrimSpace(rawCert), []byte("-----BEGIN CERTIFICATE-----")) {
			return nil, errors.New("expected at most 16 PEM certificates without leading data")
		}
		b, r := decodeFirstPEM(rawCert)
		if b == nil || b.Type != "CERTIFICATE" || len(b.Headers) != 0 {
			return nil, errors.New("expected PEM certificate chain, leaf first")
		}
		c, e := x509.ParseCertificate(b.Bytes)
		if e != nil {
			return nil, errors.New("invalid X.509 certificate")
		}
		chain = append(chain, c)
		rawCert = r
	}
	if len(chain) == 0 {
		return nil, errors.New("empty certificate chain")
	}
	pub, ok := chain[0].PublicKey.(*rsa.PublicKey)
	if !ok || !key.PublicKey.Equal(pub) {
		return nil, errors.New("certificate does not match signing key")
	}
	for i, c := range chain {
		if now.Before(c.NotBefore) || now.After(c.NotAfter) {
			return nil, errors.New("certificate is outside its validity period")
		}
		if len(c.UnhandledCriticalExtensions) > 0 {
			return nil, errors.New("unsupported critical certificate extension")
		}
		if i+1 < len(chain) {
			if err = c.CheckSignatureFrom(chain[i+1]); err != nil {
				return nil, errors.New("certificate chain order or issuer signature is invalid")
			}
		}
	}
	// Require an explicit signing usage. No implicit trust is inferred from a root.
	if chain[0].KeyUsage&(x509.KeyUsageDigitalSignature|x509.KeyUsageContentCommitment) == 0 {
		return nil, errors.New("certificate must permit digital signatures or content commitment")
	}
	sum := sha256.Sum256(chain[0].Raw)
	return &Identity{Key: key, Certificate: chain[0], Chain: chain[1:], Fingerprint: hex.EncodeToString(sum[:])}, nil
}

// pem.Decode searches past malformed blocks. Identity files must instead fail
// when the first block is malformed, even if a later block would decode.
func decodeFirstPEM(raw []byte) (*pem.Block, []byte) {
	raw = bytes.TrimSpace(raw)
	block, rest := pem.Decode(raw)
	if block == nil {
		return nil, raw
	}
	consumed := raw[:len(raw)-len(rest)]
	if !bytes.HasPrefix(consumed, []byte("-----BEGIN "+block.Type+"-----")) || bytes.Count(consumed, []byte("-----BEGIN ")) != 1 {
		clear(block.Bytes)
		return nil, raw
	}
	return block, rest
}

func (i *Identity) CheckTime(now time.Time) error {
	for _, c := range append([]*x509.Certificate{i.Certificate}, i.Chain...) {
		if now.Before(c.NotBefore) || now.After(c.NotAfter) {
			return errors.New("certificate is outside its validity period")
		}
	}
	return nil
}
