package demo

import (
	"crypto/subtle"
	"encoding/json"
	"errors"
	"io"
	"mime"
	"net/http"
	"os"
	"path/filepath"
	"strconv"
)

func fail(w http.ResponseWriter, code int, message string) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(code)
	_ = json.NewEncoder(w).Encode(map[string]string{"error": message})
}

func (s *Server) sign(w http.ResponseWriter, r *http.Request) {
	if r.Header.Get("Origin") != "http://"+r.Host || subtle.ConstantTimeCompare([]byte(r.Header.Get("X-Demo-Token")), []byte(s.token)) != 1 {
		fail(w, 403, "Session changed. Reload the demo and try again.")
		return
	}
	media, _, err := mime.ParseMediaType(r.Header.Get("Content-Type"))
	if err != nil || media != "application/pdf" {
		fail(w, 415, "Choose a PDF file.")
		return
	}
	if r.ContentLength > MaxUploadBytes {
		fail(w, 413, "Each PDF must be 8 MiB or smaller.")
		return
	}
	select {
	case s.slots <- struct{}{}:
		defer func() { <-s.slots }()
	default:
		w.Header().Set("Retry-After", "1")
		fail(w, 503, "The signer is busy. Try again when the other batch finishes.")
		return
	}
	dir, err := os.MkdirTemp("", "pdf-signer-demo-")
	if err != nil {
		fail(w, 500, "Cannot create temporary signing workspace.")
		return
	}
	defer os.RemoveAll(dir)
	input, output := filepath.Join(dir, "input.pdf"), filepath.Join(dir, "signed.pdf")
	f, err := os.OpenFile(input, os.O_CREATE|os.O_EXCL|os.O_WRONLY, 0600)
	if err != nil {
		fail(w, 500, "Cannot create temporary input.")
		return
	}
	r.Body = http.MaxBytesReader(w, r.Body, MaxUploadBytes)
	_, copyErr := io.Copy(f, r.Body)
	err = errors.Join(copyErr, f.Close())
	if err != nil {
		var tooLarge *http.MaxBytesError
		if errors.As(err, &tooLarge) {
			fail(w, 413, "Each PDF must be 8 MiB or smaller.")
		} else {
			fail(w, 400, "Could not read the complete upload.")
		}
		return
	}
	result, err := s.engine.Sign(r.Context(), input, output)
	if err != nil {
		fail(w, 422, err.Error())
		return
	}
	out, err := os.Open(output)
	if err != nil {
		fail(w, 500, "Cannot read the signed output.")
		return
	}
	defer out.Close()
	w.Header().Set("Content-Type", "application/pdf")
	w.Header().Set("Content-Disposition", `attachment; filename="signed.pdf"`)
	w.Header().Set("Content-Length", strconv.FormatInt(result.Bytes, 10))
	w.Header().Set("X-Certificate-SHA256", result.CertificateSHA256)
	w.Header().Set("X-Signing-MS", strconv.FormatFloat(result.DurationMS, 'f', 2, 64))
	w.Header().Set("X-Signature-Verified", strconv.FormatBool(result.Verified))
	_, _ = io.Copy(w, out)
}
