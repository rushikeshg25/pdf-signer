package main

import (
	"crypto"
	"crypto/rsa"
	"crypto/x509"
	"encoding/json"
	"encoding/pem"
	"fmt"
	pdf "github.com/digitorus/pdfsign"
	"os"
	"path/filepath"
	"sort"
	"strconv"
	"sync"
	"time"
)

func sign(src, dst string, key *rsa.PrivateKey, cert *x509.Certificate) error {
	in, err := os.Open(src)
	if err != nil {
		return err
	}
	defer in.Close()
	stat, err := in.Stat()
	if err != nil {
		return err
	}
	doc, err := pdf.Open(in, stat.Size())
	if err != nil {
		return err
	}
	doc.Sign(key, cert).Type(pdf.ApprovalSignature).Digest(crypto.SHA256)
	out, err := os.Create(dst)
	if err != nil {
		return err
	}
	_, err = doc.Write(out)
	closeErr := out.Close()
	if err != nil {
		return err
	}
	return closeErr
}

type workerResult struct {
	times []float64
	err   error
}

func phase(files []string, out string, workers int, seconds float64, key *rsa.PrivateKey, cert *x509.Certificate) ([]float64, float64, error) {
	var ready sync.WaitGroup
	ready.Add(workers)
	start := make(chan struct{})
	results := make(chan workerResult, workers)
	var deadline time.Time
	for w := 0; w < workers; w++ {
		go func(w int) {
			ready.Done()
			<-start
			var times []float64
			for n := w; time.Now().Before(deadline); n++ {
				src := files[n%len(files)]
				dst := filepath.Join(out, fmt.Sprintf("%d-%s", w, filepath.Base(src)))
				t := time.Now()
				if err := sign(src, dst, key, cert); err != nil {
					results <- workerResult{times, err}
					return
				}
				times = append(times, float64(time.Since(t).Nanoseconds())/1e6)
			}
			results <- workerResult{times, nil}
		}(w)
	}
	ready.Wait()
	begin := time.Now()
	deadline = begin.Add(time.Duration(seconds * 1e9))
	close(start)
	var all []float64
	var failure error
	for w := 0; w < workers; w++ {
		r := <-results
		all = append(all, r.times...)
		if r.err != nil {
			failure = r.err
		}
	}
	return all, time.Since(begin).Seconds(), failure
}

func run() error {
	if len(os.Args) != 7 {
		return fmt.Errorf("usage: go-bench corpus keys output workers warmup_seconds seconds")
	}
	a := os.Args[1:]
	workers, err := strconv.Atoi(a[3])
	if err != nil {
		return err
	}
	warm, err := strconv.ParseFloat(a[4], 64)
	if err != nil {
		return err
	}
	duration, err := strconv.ParseFloat(a[5], 64)
	if err != nil {
		return err
	}
	kb, err := os.ReadFile(filepath.Join(a[1], "key.pem"))
	if err != nil {
		return err
	}
	block, _ := pem.Decode(kb)
	if block == nil {
		return fmt.Errorf("invalid key PEM")
	}
	k, err := x509.ParsePKCS8PrivateKey(block.Bytes)
	if err != nil {
		return err
	}
	key, ok := k.(*rsa.PrivateKey)
	if !ok {
		return fmt.Errorf("RSA key required")
	}
	key.Precompute()
	cb, err := os.ReadFile(filepath.Join(a[1], "cert.pem"))
	if err != nil {
		return err
	}
	block, _ = pem.Decode(cb)
	if block == nil {
		return fmt.Errorf("invalid certificate PEM")
	}
	cert, err := x509.ParseCertificate(block.Bytes)
	if err != nil {
		return err
	}
	files, err := filepath.Glob(filepath.Join(a[0], "*.pdf"))
	if err != nil {
		return err
	}
	if len(files) == 0 {
		return fmt.Errorf("empty corpus")
	}
	if err = os.MkdirAll(a[2], 0755); err != nil {
		return err
	}
	if _, _, err = phase(files, a[2], workers, warm, key, cert); err != nil {
		return err
	}
	times, elapsed, err := phase(files, a[2], workers, duration, key, cert)
	if err != nil {
		return err
	}
	sort.Float64s(times)
	pct := func(p float64) float64 {
		i := int(float64(len(times)) * p)
		if i >= len(times) {
			i = len(times) - 1
		}
		return times[i]
	}
	return json.NewEncoder(os.Stdout).Encode(map[string]any{"engine": "go-pdfsign", "workers": workers, "count": len(times), "elapsed_s": elapsed, "docs_s": float64(len(times)) / elapsed, "p50_ms": pct(.5), "p95_ms": pct(.95), "p99_ms": pct(.99), "errors": 0})
}
func main() {
	if err := run(); err != nil {
		fmt.Fprintln(os.Stderr, err)
		os.Exit(1)
	}
}
