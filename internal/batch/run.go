package batch

import (
	"context"
	"errors"
	"fmt"
	"io"
	"path/filepath"
	"sync"
	"time"

	"github.com/rushikeshg25/pdf-signer/internal/signing"
)

type Signer interface {
	Sign(context.Context, string, string) (signing.Result, error)
}
type Outcome struct {
	Job    Job
	Result signing.Result
	Err    error
}
type Summary struct {
	Type               string  `json:"type"`
	Status             string  `json:"status"`
	Error              string  `json:"error,omitempty"`
	ManifestComplete   bool    `json:"manifest_complete"`
	Admitted           int     `json:"admitted"`
	Succeeded          int     `json:"succeeded"`
	Failed             int     `json:"failed"`
	Cancelled          int     `json:"cancelled"`
	ElapsedSeconds     float64 `json:"elapsed_s"`
	DocumentsPerSecond float64 `json:"successful_docs_s"`
	P50MS              float64 `json:"p50_upper_ms"`
	P95MS              float64 `json:"p95_upper_ms"`
	P99MS              float64 `json:"p99_upper_ms"`
}

// Run retains at most two queued jobs and two queued results per worker.
// It drains admitted work after cancellation and reports every outcome unless
// emit fails. A malformed later line does not undo already published outputs.
func Run(ctx context.Context, reader io.Reader, base string, workers, maxJobs int, signer Signer, emit func(Outcome) error) (Summary, error) {
	summary := Summary{Type: "summary", Status: "error"}
	parentCtx := ctx
	started := time.Now()
	var histogram Histogram
	if workers < 1 || workers > 64 || maxJobs < 1 {
		summary.Error = "workers must be 1..64 and max-jobs must be positive"
		return summary, errors.New(summary.Error)
	}
	ctx, cancel := context.WithCancel(ctx)
	defer cancel()
	jobs := make(chan Job, 2*workers)
	results := make(chan Outcome, 2*workers)
	type readResult struct {
		err      error
		complete bool
	}
	producer := make(chan readResult, 1)
	go func() {
		defer close(jobs)
		manifest := NewManifest(reader)
		for n := 0; ; n++ {
			if err := ctx.Err(); err != nil {
				producer <- readResult{err: err}
				return
			}
			job, err := manifest.Next()
			if err == io.EOF {
				producer <- readResult{complete: true}
				return
			}
			if err != nil {
				producer <- readResult{err: err}
				return
			}
			if n >= maxJobs {
				producer <- readResult{err: fmt.Errorf("manifest exceeds max-jobs (%d)", maxJobs)}
				return
			}
			if !filepath.IsAbs(job.Input) {
				job.Input = filepath.Join(base, job.Input)
			}
			if !filepath.IsAbs(job.Output) {
				job.Output = filepath.Join(base, job.Output)
			}
			select {
			case jobs <- job:
			case <-ctx.Done():
				producer <- readResult{err: ctx.Err()}
				return
			}
		}
	}()
	var wg sync.WaitGroup
	for range workers {
		wg.Add(1)
		go func() {
			defer wg.Done()
			for job := range jobs {
				r, err := signer.Sign(ctx, job.Input, job.Output)
				results <- Outcome{job, r, err}
			}
		}()
	}
	go func() { wg.Wait(); close(results) }()
	var emitErr error
	for r := range results {
		histogram.Add(r.Result.DurationMS)
		summary.Admitted++
		switch {
		case r.Err == nil:
			summary.Succeeded++
		case errors.Is(r.Err, context.Canceled):
			summary.Cancelled++
		default:
			summary.Failed++
		}
		if emitErr == nil {
			if err := emit(r); err != nil {
				emitErr = fmt.Errorf("write result: %w", err)
				cancel()
			}
		}
	}
	read := <-producer
	summary.ManifestComplete = read.complete
	err := errors.Join(read.err, emitErr, ctx.Err())
	summary.ElapsedSeconds = time.Since(started).Seconds()
	summary.DocumentsPerSecond = float64(summary.Succeeded) / summary.ElapsedSeconds
	summary.P50MS = histogram.Quantile(.5)
	summary.P95MS = histogram.Quantile(.95)
	summary.P99MS = histogram.Quantile(.99)
	if summary.Failed > 0 {
		err = errors.Join(err, fmt.Errorf("%d jobs failed", summary.Failed))
	}
	if summary.Cancelled > 0 {
		err = errors.Join(err, fmt.Errorf("%d jobs cancelled", summary.Cancelled))
	}
	summary.Status = "ok"
	if err != nil {
		summary.Status = "error"
		summary.Error = err.Error()
	}
	if parentCtx.Err() != nil {
		summary.Status = "cancelled"
	}
	return summary, err
}
