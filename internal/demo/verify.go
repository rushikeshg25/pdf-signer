package demo

import (
	"bytes"
	"context"
	"crypto/subtle"
	"encoding/json"
	"errors"
	"io"
	"mime"
	"net/http"
	"time"

	"github.com/rushikeshg25/pdf-signer/internal/signing"
)

func (s *Server) verify(w http.ResponseWriter, r *http.Request) {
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
		fail(w, 503, "The demo is busy. Try again shortly.")
		return
	}
	data, err := io.ReadAll(http.MaxBytesReader(w, r.Body, MaxUploadBytes))
	if err != nil {
		var tooLarge *http.MaxBytesError
		if errors.As(err, &tooLarge) {
			fail(w, 413, "Each PDF must be 8 MiB or smaller.")
		} else {
			fail(w, 400, "Could not read the complete upload.")
		}
		return
	}
	if err := r.Context().Err(); err != nil {
		fail(w, 408, "Verification cancelled.")
		return
	}
	ctx, cancel := context.WithTimeout(r.Context(), 30*time.Second)
	defer cancel()
	result, err := signing.InspectContext(ctx, bytes.NewReader(data), int64(len(data)))
	if ctx.Err() != nil {
		fail(w, 408, "Verification cancelled or timed out. Try again.")
		return
	}
	if err != nil {
		fail(w, 422, err.Error())
		return
	}
	w.Header().Set("Content-Type", "application/json")
	_ = json.NewEncoder(w).Encode(result)
}
