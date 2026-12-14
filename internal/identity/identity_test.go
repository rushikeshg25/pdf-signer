package identity

import (
	"crypto/x509"
	"encoding/pem"
	"github.com/rushikeshg25/pdf-signer/internal/testutil"
	"os"
	"strings"
	"testing"
	"time"
)

func TestLoadAndPolicy(t *testing.T) {
	k, c := testutil.Identity(t, nil)
	id, err := Load(k, c, time.Now())
	if err != nil {
		t.Fatal(err)
	}
	if len(id.Fingerprint) != 64 || id.Key.N.BitLen() != 2048 {
		t.Fatal("missing identity metadata")
	}
	if id.CheckTime(time.Now().Add(2*time.Hour)) == nil {
		t.Fatal("expired identity reused")
	}
	_, other := testutil.Identity(t, nil)
	if _, err = Load(k, other, time.Now()); err == nil {
		t.Fatal("mismatched key accepted")
	}
	for _, tc := range []struct {
		name   string
		change func(*x509.Certificate)
	}{
		{"expired", func(c *x509.Certificate) {
			c.NotBefore = time.Now().Add(-2 * time.Hour)
			c.NotAfter = time.Now().Add(-time.Hour)
		}},
		{"future", func(c *x509.Certificate) { c.NotBefore = time.Now().Add(time.Minute) }},
		{"wrong usage", func(c *x509.Certificate) { c.KeyUsage = x509.KeyUsageKeyEncipherment }},
	} {
		t.Run(tc.name, func(t *testing.T) {
			k, c := testutil.Identity(t, tc.change)
			if _, err := Load(k, c, time.Now()); err == nil {
				t.Fatal("invalid identity accepted")
			}
		})
	}
}

func TestInvalidPEMNeverEchoesMaterial(t *testing.T) {
	k, c := testutil.Identity(t, nil)
	secret := "TEST-SENSITIVE-MATERIAL"
	if err := os.WriteFile(k, []byte(secret), 0600); err != nil {
		t.Fatal(err)
	}
	_, err := Load(k, c, time.Now())
	if err == nil || strings.Contains(err.Error(), secret) {
		t.Fatal("invalid key or unsafe diagnostic")
	}
	if _, err = Load(t.TempDir(), c, time.Now()); err == nil {
		t.Fatal("directory accepted")
	}
}

func TestRejectLeadingPEMJunkAndExcessChain(t *testing.T) {
	k, c := testutil.Identity(t, nil)
	raw, err := os.ReadFile(k)
	if err != nil {
		t.Fatal(err)
	}
	if err = os.WriteFile(k, append([]byte("ignored garbage\n"), raw...), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err = Load(k, c, time.Now()); err == nil {
		t.Fatal("leading key junk accepted")
	}
	if err = os.WriteFile(k, raw, 0600); err != nil {
		t.Fatal(err)
	}
	cert, err := os.ReadFile(c)
	if err != nil {
		t.Fatal(err)
	}
	for _, bad := range []string{"ignored garbage\n" + string(cert), strings.Repeat(string(cert), 17)} {
		if err = os.WriteFile(c, []byte(bad), 0600); err != nil {
			t.Fatal(err)
		}
		if _, err = Load(k, c, time.Now()); err == nil {
			t.Fatal("malformed or excessive chain accepted")
		}
	}
}

func TestLeafFirstChainAndPKCS1(t *testing.T) {
	k, c := testutil.Chain(t)
	id, err := Load(k, c, time.Now())
	if err != nil {
		t.Fatal(err)
	}
	if err = os.WriteFile(k, pem.EncodeToMemory(&pem.Block{Type: "RSA PRIVATE KEY", Bytes: x509.MarshalPKCS1PrivateKey(id.Key)}), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err = Load(k, c, time.Now()); err != nil {
		t.Fatal("PKCS#1 rejected:", err)
	}
	raw, err := os.ReadFile(c)
	if err != nil {
		t.Fatal(err)
	}
	leaf, root := pem.Decode(raw)
	if err = os.WriteFile(c, append(root, pem.EncodeToMemory(leaf)...), 0600); err != nil {
		t.Fatal(err)
	}
	if _, err = Load(k, c, time.Now()); err == nil {
		t.Fatal("root-first chain accepted")
	}
}

func TestMalformedPEMBlockCannotBeSkipped(t *testing.T) {
	k, c := testutil.Identity(t, nil)
	for _, tc := range []struct{ path, label string }{{k, "PRIVATE KEY"}, {c, "CERTIFICATE"}} {
		original, err := os.ReadFile(tc.path)
		if err != nil {
			t.Fatal(err)
		}
		bad := []byte("-----BEGIN " + tc.label + "-----\nINVALID!\n-----END " + tc.label + "-----\n")
		if err = os.WriteFile(tc.path, append(bad, original...), 0600); err != nil {
			t.Fatal(err)
		}
		if _, err = Load(k, c, time.Now()); err == nil {
			t.Errorf("malformed %s was silently skipped", tc.label)
		}
		if err = os.WriteFile(tc.path, original, 0600); err != nil {
			t.Fatal(err)
		}
	}
}
