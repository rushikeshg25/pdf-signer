package demo

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
)

func TestLocalBoundaries(t *testing.T) {
	s, err := New()
	if err != nil {
		t.Fatal(err)
	}
	for _, tc := range []struct {
		host, origin, path string
		code               int
	}{
		{"localhost:8080", "", "/", 200}, {"127.0.0.1:8080", "", "/healthz", 200},
		{"127.0.0.2:8080", "", "/healthz", 200}, {"[0:0:0:0:0:0:0:1]:8080", "", "/healthz", 200},
		{"[::1]:8080", "", "/api/info", 200}, {"attacker.example", "", "/api/info", 403},
		{"localhost:8080", "https://attacker.example", "/api/info", 403},
		{"localhost:8080", "", "/missing", 404},
	} {
		r := httptest.NewRequest(http.MethodGet, "http://"+tc.host+tc.path, nil)
		r.Header.Set("Origin", tc.origin)
		w := httptest.NewRecorder()
		s.ServeHTTP(w, r)
		if w.Code != tc.code {
			t.Errorf("%s: %d", tc.path, w.Code)
		}
		if w.Header().Get("Cache-Control") != "no-store" || w.Header().Get("Content-Security-Policy") == "" {
			t.Fatal("missing browser protections")
		}
	}
}

func TestFrontendPolicy(t *testing.T) {
	s, err := New()
	if err != nil {
		t.Fatal(err)
	}
	for _, path := range []string{"/", "/app.js", "/app.css"} {
		w := httptest.NewRecorder()
		s.ServeHTTP(w, httptest.NewRequest(http.MethodGet, "http://localhost:8080"+path, nil))
		if w.Code != http.StatusOK {
			t.Fatalf("%s: %d", path, w.Code)
		}
		policy := w.Header().Get("Content-Security-Policy")
		for _, directive := range []string{"script-src 'self';", "connect-src 'self';", "frame-ancestors 'none';", "img-src 'self' data:;", "style-src 'self' 'unsafe-inline';"} {
			if !strings.Contains(policy, directive) {
				t.Fatalf("missing policy: %s", directive)
			}
		}
		if path == "/" && !strings.Contains(w.Body.String(), `type="module" src="/app.js"`) {
			t.Fatal("missing module entry")
		}
	}
}
