// A development benchmark, not a second user-facing signing command.
package main

import (
	"context"
	"crypto"
	"crypto/x509"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"os"
	"path/filepath"
	"sync"
	"time"

	pdf "github.com/digitorus/pdfsign"
	"github.com/digitorus/pdfsign/revocation"
	"github.com/rushikeshg25/pdf-signer/internal/batch"
	"github.com/rushikeshg25/pdf-signer/internal/identity"
	"github.com/rushikeshg25/pdf-signer/internal/output"
	"github.com/rushikeshg25/pdf-signer/internal/signing"
)

type stats struct {
	Count   int64   `json:"count"`
	Bytes   int64   `json:"bytes_written"`
	Elapsed float64 `json:"elapsed_s"`
	Rate    float64 `json:"docs_s"`
	P50     float64 `json:"p50_upper_ms"`
	P95     float64 `json:"p95_upper_ms"`
	P99     float64 `json:"p99_upper_ms"`
	hist    batch.Histogram
	err     error
}

func main() {
	if err := run(); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}
func run() error {
	mode := flag.String("mode", "verified", "adapter, sign-only, verified, durable")
	corpus := flag.String("corpus", "", "PDF directory")
	keys := flag.String("keys", "", "key.pem and cert.pem directory")
	dest := flag.String("output", "", "new output directory")
	workers := flag.Int("workers", 8, "worker count")
	warm := flag.Duration("warmup", 30*time.Second, "warmup")
	duration := flag.Duration("duration", 30*time.Second, "measurement")
	flag.Parse()
	if *workers < 1 || *workers > 64 || *warm < 0 || *duration <= 0 {
		return errors.New("invalid run limits")
	}
	if *mode != "adapter" && *mode != "sign-only" && *mode != "verified" && *mode != "durable" {
		return errors.New("unknown mode")
	}
	id, err := identity.Load(filepath.Join(*keys, "key.pem"), filepath.Join(*keys, "cert.pem"), time.Now())
	if err != nil {
		return err
	}
	files, err := filepath.Glob(filepath.Join(*corpus, "*.pdf"))
	if err != nil {
		return err
	}
	if len(files) == 0 {
		return errors.New("empty corpus")
	}
	if err = os.Mkdir(*dest, 0700); err != nil {
		return err
	}
	engine, err := signing.New(id, signing.Options{SkipVerify: *mode == "sign-only", Durable: *mode == "durable"})
	if err != nil {
		return err
	}
	sign := func(src, dst string) (int64, error) {
		r, e := engine.Sign(context.Background(), src, dst)
		return r.Bytes, e
	}
	if *mode == "adapter" {
		sign = func(src, dst string) (int64, error) {
			in, e := os.Open(src)
			if e != nil {
				return 0, e
			}
			defer in.Close()
			st, e := in.Stat()
			if e != nil {
				return 0, e
			}
			doc, e := pdf.Open(in, st.Size())
			if e != nil {
				return 0, e
			}
			doc.Sign(id.Key, id.Certificate, id.Chain...).Type(pdf.ApprovalSignature).Digest(crypto.SHA256).RevocationFunction(func(*x509.Certificate, *x509.Certificate, *revocation.InfoArchival) error { return nil })
			var n int64
			_, e = output.Write(dst, false, func(out *os.File) error {
				_, err := doc.Write(out)
				if err != nil {
					return err
				}
				info, err := out.Stat()
				if err == nil {
					n = info.Size()
				}
				return err
			})
			return n, e
		}
	}
	phase := func(length time.Duration) (stats, error) {
		var ready sync.WaitGroup
		ready.Add(*workers)
		start := make(chan struct{})
		results := make(chan stats, *workers)
		var deadline time.Time
		for w := range *workers {
			go func(w int) {
				ready.Done()
				<-start
				var s stats
				for n := w; time.Now().Before(deadline); n++ {
					src := files[n%len(files)]
					dst := filepath.Join(*dest, fmt.Sprintf("%d-%s", w, filepath.Base(src)))
					t := time.Now()
					if err := os.Remove(dst); err != nil && !errors.Is(err, os.ErrNotExist) {
						s.err = err
						break
					}
					bytes, err := sign(src, dst)
					if err != nil {
						s.err = err
						break
					}
					s.Count++
					s.Bytes += bytes
					s.hist.Add(float64(time.Since(t).Nanoseconds()) / 1e6)
				}
				results <- s
			}(w)
		}
		ready.Wait()
		begin := time.Now()
		deadline = begin.Add(length)
		close(start)
		var total stats
		for range *workers {
			s := <-results
			total.Count += s.Count
			total.Bytes += s.Bytes
			total.hist.Merge(&s.hist)
			total.err = errors.Join(total.err, s.err)
		}
		total.Elapsed = time.Since(begin).Seconds()
		total.Rate = float64(total.Count) / total.Elapsed
		total.P50 = total.hist.Quantile(.5)
		total.P95 = total.hist.Quantile(.95)
		total.P99 = total.hist.Quantile(.99)
		return total, total.err
	}
	if _, err = phase(*warm); err != nil {
		return err
	}
	result, err := phase(*duration)
	if err != nil {
		return err
	}
	return json.NewEncoder(os.Stdout).Encode(struct {
		Mode    string  `json:"mode"`
		Workers int     `json:"workers"`
		Warmup  float64 `json:"warmup_s"`
		Stats   stats   `json:"measurement"`
	}{*mode, *workers, warm.Seconds(), result})
}
