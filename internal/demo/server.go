package demo

import (
	"crypto/rand"
	"embed"
	"encoding/hex"
	"encoding/json"
	"net"
	"net/http"
	"strings"
	"time"

	"github.com/rushikeshg25/pdf-signer/internal/signing"
)

const MaxUploadBytes int64 = 8 << 20

//go:embed web/*
var assets embed.FS

type Server struct {
	engine      *signing.Engine
	token       string
	fingerprint string
	expires     time.Time
	slots       chan struct{}
	mux         *http.ServeMux
}

func New() (*Server, error) {
	id, err := newIdentity(time.Now())
	if err != nil {
		return nil, err
	}
	engine, err := signing.New(id, signing.Options{MaxBytes: MaxUploadBytes})
	if err != nil {
		return nil, err
	}
	var token [32]byte
	if _, err = rand.Read(token[:]); err != nil {
		return nil, err
	}
	s := &Server{engine: engine, token: hex.EncodeToString(token[:]), fingerprint: id.Fingerprint,
		expires: id.Certificate.NotAfter, slots: make(chan struct{}, 2), mux: http.NewServeMux()}
	s.mux.HandleFunc("GET /healthz", func(w http.ResponseWriter, r *http.Request) {
		if time.Now().After(s.expires) {
			http.Error(w, "demo identity expired; restart the demo", http.StatusServiceUnavailable)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte("{\"status\":\"ok\"}\n"))
	})
	s.mux.HandleFunc("GET /api/info", func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(map[string]any{"token": s.token, "fingerprint": s.fingerprint,
			"expires": s.expires, "max_bytes": MaxUploadBytes, "identity": "pdf-signer DEMO ONLY"})
	})
	s.mux.HandleFunc("POST /api/sign", s.sign)
	s.mux.HandleFunc("POST /api/verify", s.verify)
	for path, file := range map[string]string{"/": "index.html", "/app.css": "app.css", "/app.js": "app.js", "/api/sample": "sample.pdf"} {
		s.mux.HandleFunc("GET "+path, func(w http.ResponseWriter, r *http.Request) {
			if r.URL.Path != path {
				http.NotFound(w, r)
				return
			}
			data, _ := assets.ReadFile("web/" + file)
			types := map[string]string{"html": "text/html; charset=utf-8", "css": "text/css; charset=utf-8", "js": "text/javascript; charset=utf-8", "pdf": "application/pdf"}
			w.Header().Set("Content-Type", types[file[strings.LastIndex(file, ".")+1:]])
			if file == "sample.pdf" {
				w.Header().Set("Content-Disposition", `attachment; filename="sample.pdf"`)
			}
			_, _ = w.Write(data)
		})
	}
	return s, nil
}

func (s *Server) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	w.Header().Set("Cache-Control", "no-store")
	w.Header().Set("X-Content-Type-Options", "nosniff")
	w.Header().Set("Referrer-Policy", "no-referrer")
	// Liquid Glass sets per-element geometry and injects its fixed component styles.
	// Its DOM snapshot rasterizes inline SVG icons as data images.
	// Scripts and connections remain same-origin; uploads never become HTML.
	w.Header().Set("Content-Security-Policy", "default-src 'none'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self'; img-src 'self' data:; base-uri 'none'; frame-ancestors 'none'; form-action 'none'")
	host := r.Host
	if h, _, err := net.SplitHostPort(host); err == nil {
		host = h
	}
	ip := net.ParseIP(strings.Trim(host, "[]"))
	if host != "localhost" && (ip == nil || !ip.IsLoopback()) {
		http.Error(w, "use a localhost address", http.StatusForbidden)
		return
	}
	if origin := r.Header.Get("Origin"); (origin != "" && origin != "http://"+r.Host) || r.Header.Get("Sec-Fetch-Site") == "cross-site" {
		http.Error(w, "cross-origin requests are not allowed", http.StatusForbidden)
		return
	}
	s.mux.ServeHTTP(w, r)
}
