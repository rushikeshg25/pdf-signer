package signing

import (
	"context"
	"crypto"
	"crypto/x509"
	"errors"
	"fmt"
	"os"
	"time"

	pdf "github.com/digitorus/pdfsign"
	"github.com/digitorus/pdfsign/revocation"
	"github.com/rushikeshg25/pdf-signer/internal/identity"
	"github.com/rushikeshg25/pdf-signer/internal/output"
)

type Options struct {
	MaxBytes   int64
	Durable    bool
	SkipVerify bool
}
type Engine struct {
	identity *identity.Identity
	options  Options
}
type Result struct {
	Verified          bool    `json:"verified"`
	Input             string  `json:"input"`
	Output            string  `json:"output"`
	Published         bool    `json:"published"`
	Bytes             int64   `json:"bytes"`
	CertificateSHA256 string  `json:"certificate_sha256"`
	DurationMS        float64 `json:"duration_ms"`
}

func New(id *identity.Identity, options Options) (*Engine, error) {
	if id == nil || id.Key == nil || id.Certificate == nil {
		return nil, errors.New("signing identity is required")
	}
	if options.MaxBytes == 0 {
		options.MaxBytes = DefaultMaxBytes
	}
	if options.MaxBytes < 1 {
		return nil, errors.New("max bytes must be positive")
	}
	return &Engine{id, options}, nil
}

// Sign owns all document state for this call. The loaded identity is read-only.
func (e *Engine) Sign(ctx context.Context, inputPath, outputPath string) (result Result, err error) {
	start := time.Now()
	result = Result{Input: inputPath, Output: outputPath, CertificateSHA256: e.identity.Fingerprint}
	defer func() {
		result.DurationMS = float64(time.Since(start).Nanoseconds()) / 1e6
		if recover() != nil {
			err = errors.New("signing library failed on unsupported input")
		}
	}()
	if err = ctx.Err(); err != nil {
		return result, err
	}
	if err = e.identity.CheckTime(time.Now()); err != nil {
		return result, err
	}
	in, err := os.Open(inputPath)
	if err != nil {
		return result, fmt.Errorf("open input: %w", err)
	}
	defer in.Close()
	stat, err := in.Stat()
	if err != nil {
		return result, err
	}
	if !stat.Mode().IsRegular() {
		return result, errors.New("input must be a regular file")
	}
	if existing, x := os.Stat(outputPath); x == nil && os.SameFile(stat, existing) {
		return result, errors.New("input and output refer to the same file")
	}
	doc, err := Open(in, stat.Size(), e.options.MaxBytes)
	if err != nil {
		return result, err
	}
	doc.Sign(e.identity.Key, e.identity.Certificate, e.identity.Chain...).Type(pdf.ApprovalSignature).Digest(crypto.SHA256).Context(ctx).
		RevocationFunction(func(*x509.Certificate, *x509.Certificate, *revocation.InfoArchival) error { return nil })
	result.Published, err = output.Write(outputPath, e.options.Durable, func(out *os.File) error {
		if err := ctx.Err(); err != nil {
			return err
		}
		if _, err := doc.Write(out); err != nil {
			return fmt.Errorf("sign PDF: %w", err)
		}
		after, err := in.Stat()
		if err != nil {
			return err
		}
		if after.Size() != stat.Size() || !after.ModTime().Equal(stat.ModTime()) {
			return errors.New("input changed during signing")
		}
		if err = in.Close(); err != nil {
			return fmt.Errorf("close input: %w", err)
		}
		info, err := out.Stat()
		if err != nil {
			return err
		}
		result.Bytes = info.Size()
		if !e.options.SkipVerify {
			if err = VerifyOutput(out, result.Bytes, e.identity.Certificate); err != nil {
				return err
			}
			result.Verified = true
		}
		return ctx.Err()
	})
	return result, err
}
