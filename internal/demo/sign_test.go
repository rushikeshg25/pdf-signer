package demo

import (
	"bytes"
	"net/http"
	"net/http/httptest"
	"os"
	"testing"
)

func request(s *Server, data []byte) *http.Request {
	r := httptest.NewRequest("POST", "http://localhost:8080/api/sign", bytes.NewReader(data))
	r.Header.Set("Origin", "http://localhost:8080")
	r.Header.Set("X-Demo-Token", s.token)
	r.Header.Set("Content-Type", "application/pdf")
	return r
}

func TestSignUploadAndCleanup(t *testing.T) {
	tmp := t.TempDir()
	t.Setenv("TMPDIR", tmp)
	s, err := New()
	if err != nil {
		t.Fatal(err)
	}
	sample, _ := assets.ReadFile("web/sample.pdf")
	w := httptest.NewRecorder()
	s.ServeHTTP(w, request(s, sample))
	if w.Code != 200 || w.Header().Get("X-Signature-Verified") != "true" {
		t.Fatalf("status=%d", w.Code)
	}
	// Independent validators exercise the HTTP output separately in CI.
	if !bytes.HasPrefix(w.Body.Bytes(), sample) || w.Header().Get("X-Certificate-SHA256") != s.fingerprint {
		t.Fatal("source prefix or identity changed")
	}
	entries, err := os.ReadDir(tmp)
	if err != nil || len(entries) != 0 {
		t.Fatal("request workspace leaked")
	}
	bad := httptest.NewRecorder()
	s.ServeHTTP(bad, request(s, []byte("not a PDF")))
	if bad.Code != 422 {
		t.Fatal(bad.Code)
	}
	entries, _ = os.ReadDir(tmp)
	if len(entries) != 0 {
		t.Fatal("failed request workspace leaked")
	}
}

func TestUploadBoundaries(t *testing.T) {
	s, err := New()
	if err != nil {
		t.Fatal(err)
	}
	for _, tc := range []struct {
		name   string
		mutate func(*http.Request)
		code   int
	}{
		{"missing token", func(r *http.Request) { r.Header.Del("X-Demo-Token") }, 403},
		{"missing origin", func(r *http.Request) { r.Header.Del("Origin") }, 403},
		{"wrong type", func(r *http.Request) { r.Header.Set("Content-Type", "text/plain") }, 415},
		{"large declared body", func(r *http.Request) { r.ContentLength = MaxUploadBytes + 1 }, 413},
	} {
		t.Run(tc.name, func(t *testing.T) {
			r := request(s, []byte("pdf"))
			tc.mutate(r)
			w := httptest.NewRecorder()
			s.ServeHTTP(w, r)
			if w.Code != tc.code {
				t.Fatal(w.Code)
			}
		})
	}
	r := request(s, bytes.Repeat([]byte{'x'}, int(MaxUploadBytes+1)))
	r.ContentLength = -1
	w := httptest.NewRecorder()
	s.ServeHTTP(w, r)
	if w.Code != 413 {
		t.Fatal("chunked limit:", w.Code)
	}
	s.slots <- struct{}{}
	s.slots <- struct{}{}
	w = httptest.NewRecorder()
	s.ServeHTTP(w, request(s, []byte("pdf")))
	if w.Code != 503 || w.Header().Get("Retry-After") == "" {
		t.Fatal("busy server did not reject admission")
	}
	<-s.slots
	<-s.slots
}
