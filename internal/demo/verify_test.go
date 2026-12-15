package demo

import (
	"bytes"
	"context"
	"encoding/json"
	"net/http"
	"net/http/httptest"
	"regexp"
	"testing"

	"github.com/rushikeshg25/pdf-signer/internal/signing"
)

func verifyRequest(s *Server, data []byte) *http.Request {
	r := request(s, data)
	r.URL.Path = "/api/verify"
	return r
}

func TestVerifyUploadedDocuments(t *testing.T) {
	signer, err := New()
	if err != nil {
		t.Fatal(err)
	}
	verifier, err := New()
	if err != nil {
		t.Fatal(err)
	}
	sample, _ := assets.ReadFile("web/sample.pdf")
	signed := httptest.NewRecorder()
	signer.ServeHTTP(signed, request(signer, sample))
	if signed.Code != 200 {
		t.Fatal(signed.Code)
	}
	tampered := bytes.Replace(signed.Body.Bytes(), []byte("/Helvetica"), []byte("/Helveticb"), 1)
	if bytes.Equal(tampered, signed.Body.Bytes()) {
		t.Fatal("tamper fixture did not change")
	}
	unsupported := bytes.Replace(signed.Body.Bytes(), []byte("adbe.pkcs7.detached"), []byte("unsupported.profile"), 1)
	missingFlags := bytes.Replace(signed.Body.Bytes(), []byte("/SigFlags"), []byte("/NotFlags"), 1)
	if bytes.Equal(missingFlags, signed.Body.Bytes()) {
		t.Fatal("missing-flags fixture did not change")
	}
	badRange := regexp.MustCompile(`/ByteRange\s*\[0`).ReplaceAll(signed.Body.Bytes(), []byte("/ByteRange [1"))
	if bytes.Equal(badRange, signed.Body.Bytes()) {
		t.Fatal("byte-range fixture did not change")
	}
	for _, tc := range []struct {
		name   string
		data   []byte
		status string
		code   int
	}{
		{"other identity", signed.Body.Bytes(), "valid", 200},
		{"unsigned", sample, "unsigned", 200},
		{"tampered", tampered, "invalid", 200},
		{"later bytes", append(bytes.Clone(signed.Body.Bytes()), []byte("\n% after signing\n")...), "modified", 200},
		{"unsupported profile", unsupported, "unsupported", 200},
		{"malformed", []byte("not a PDF"), "", 422},
		{"missing signature flags", missingFlags, "invalid", 200},
		{"invalid byte range", badRange, "invalid", 200},
	} {
		t.Run(tc.name, func(t *testing.T) {
			w := httptest.NewRecorder()
			verifier.ServeHTTP(w, verifyRequest(verifier, tc.data))
			if w.Code != tc.code {
				t.Fatalf("status %d: %s", w.Code, w.Body.String())
			}
			if w.Code != 200 {
				return
			}
			var result signing.Inspection
			if err := json.Unmarshal(w.Body.Bytes(), &result); err != nil {
				t.Fatal(err)
			}
			if result.Status != tc.status || result.Trust != "not_checked" || result.Revocation != "not_checked" {
				t.Fatalf("unexpected result: %+v", result)
			}
			if tc.status == "valid" {
				if len(result.Signatures) != 1 || !result.Signatures[0].CoversCurrentDocument || result.Signatures[0].CertificateSHA256 != signer.fingerprint || result.Signatures[0].CertificateSHA256 == verifier.fingerprint {
					t.Fatal("did not verify embedded signer independently")
				}
			}
		})
	}
}

func TestVerifyUploadGuards(t *testing.T) {
	s, err := New()
	if err != nil {
		t.Fatal(err)
	}
	for _, tc := range []struct {
		name   string
		mutate func(*http.Request)
		code   int
	}{
		{"token", func(r *http.Request) { r.Header.Set("X-Demo-Token", "wrong") }, 403},
		{"origin", func(r *http.Request) { r.Header.Set("Origin", "http://attacker.example") }, 403},
		{"missing origin", func(r *http.Request) { r.Header.Del("Origin") }, 403},
		{"media type", func(r *http.Request) { r.Header.Set("Content-Type", "text/plain") }, 415},
		{"declared size", func(r *http.Request) { r.ContentLength = MaxUploadBytes + 1 }, 413},
	} {
		t.Run(tc.name, func(t *testing.T) {
			r := verifyRequest(s, []byte("pdf"))
			tc.mutate(r)
			w := httptest.NewRecorder()
			s.ServeHTTP(w, r)
			if w.Code != tc.code {
				t.Fatal(w.Code)
			}
		})
	}
	r := verifyRequest(s, bytes.Repeat([]byte{'x'}, int(MaxUploadBytes+1)))
	r.ContentLength = -1
	w := httptest.NewRecorder()
	s.ServeHTTP(w, r)
	if w.Code != 413 {
		t.Fatal(w.Code)
	}
	s.slots <- struct{}{}
	s.slots <- struct{}{}
	w = httptest.NewRecorder()
	s.ServeHTTP(w, verifyRequest(s, []byte("pdf")))
	if w.Code != 503 {
		t.Fatal(w.Code)
	}
	<-s.slots
	<-s.slots
}

func TestVerifyCancelledRequestReleasesCapacity(t *testing.T) {
	s, err := New()
	if err != nil {
		t.Fatal(err)
	}
	sample, _ := assets.ReadFile("web/sample.pdf")
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	w := httptest.NewRecorder()
	s.ServeHTTP(w, verifyRequest(s, sample).WithContext(ctx))
	if w.Code != 408 || len(s.slots) != 0 {
		t.Fatalf("status=%d active=%d", w.Code, len(s.slots))
	}
}
