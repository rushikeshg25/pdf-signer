package signing

import (
	"bytes"
	"github.com/rushikeshg25/pdf-signer/internal/testutil"
	"testing"
)

func TestPreflight(t *testing.T) {
	for _, tc := range []struct {
		name, catalog, page string
		valid               bool
	}{
		{"plain", "", "", true}, {"rotated", "", "/Rotate 90", true},
		{"text form", "/AcroForm << /Fields [<< /FT /Tx /T (name) /V (test) >>] >>", "", true},
		{"signature without SigFlags", "/AcroForm << /Fields [<< /FT /Sig /T (signature) >>] >>", "", false},
		{"nested signature", "/AcroForm << /Fields [<< /Kids [<< /FT /Sig >>] >>] >>", "", false},
		{"restrictions", "/Perms << /DocMDP 4 0 R >>", "", false},
		{"XFA", "/AcroForm << /XFA (unsupported) >>", "", false},
		{"invalid form", "/AcroForm (invalid)", "", false},
		{"invalid flags", "/AcroForm << /SigFlags (invalid) >>", "", false},
		{"string field type", "/AcroForm << /Fields [<< /FT (Sig) >>] >>", "", false},
		{"numeric field type", "/AcroForm << /Fields [<< /FT 42 >>] >>", "", false},
		{"cyclic fields", "/AcroForm << /Fields [2 0 R] >>", "/Kids [2 0 R]", false},
	} {
		t.Run(tc.name, func(t *testing.T) {
			data := testutil.PDF(tc.catalog, tc.page)
			_, err := Open(bytes.NewReader(data), int64(len(data)), DefaultMaxBytes)
			if (err == nil) != tc.valid {
				t.Fatalf("valid=%v: %v", tc.valid, err)
			}
		})
	}
	b := testutil.PDF("", "")
	for _, bad := range [][]byte{nil, []byte("not a PDF"), b[:len(b)/2], append(append([]byte{}, b...), []byte("garbage")...)} {
		if _, err := Open(bytes.NewReader(bad), int64(len(bad)), DefaultMaxBytes); err == nil {
			t.Fatal("malformed input accepted")
		}
	}
	if _, err := Open(bytes.NewReader(b), int64(len(b)), 10); err == nil {
		t.Fatal("oversized input accepted")
	}
}
