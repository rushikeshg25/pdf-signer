package demo

import (
	"testing"
	"time"
)

func TestDisposableIdentity(t *testing.T) {
	now := time.Now()
	a, err := newIdentity(now)
	if err != nil {
		t.Fatal(err)
	}
	b, err := newIdentity(now)
	if err != nil {
		t.Fatal(err)
	}
	if a.Fingerprint == b.Fingerprint || !a.Key.PublicKey.Equal(a.Certificate.PublicKey) {
		t.Fatal("identities must be fresh and match their certificate")
	}
	if a.Certificate.Subject.CommonName != "pdf-signer DEMO ONLY" || a.CheckTime(now) != nil || a.CheckTime(now.Add(25*time.Hour)) == nil {
		t.Fatal("test identity label or validity is wrong")
	}
	if err := a.Certificate.CheckSignature(a.Certificate.SignatureAlgorithm, a.Certificate.RawTBSCertificate, a.Certificate.Signature); err != nil {
		t.Fatal(err)
	}
}
