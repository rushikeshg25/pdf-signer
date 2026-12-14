package batch

import (
	"context"
	"errors"
	"fmt"
	"path/filepath"
	"strings"
	"sync/atomic"
	"testing"
	"time"

	"github.com/rushikeshg25/pdf-signer/internal/signing"
)

type signFunc func(context.Context, string, string) (signing.Result, error)

func (f signFunc) Sign(ctx context.Context, in, out string) (signing.Result, error) {
	return f(ctx, in, out)
}
func jobs(n int) string {
	var s strings.Builder
	for i := range n {
		fmt.Fprintf(&s, "{\"input\":\"in%d.pdf\",\"output\":\"out%d.pdf\"}\n", i, i)
	}
	return s.String()
}

func TestBoundedWorkersAndAttributableFailures(t *testing.T) {
	var active, peak atomic.Int32
	signer := signFunc(func(ctx context.Context, in, out string) (signing.Result, error) {
		n := active.Add(1)
		defer active.Add(-1)
		for p := peak.Load(); n > p; p = peak.Load() {
			if peak.CompareAndSwap(p, n) {
				break
			}
		}
		time.Sleep(time.Millisecond)
		if !filepath.IsAbs(in) || !filepath.IsAbs(out) {
			t.Errorf("unresolved paths: %s %s", in, out)
		}
		if filepath.Base(in) == "in4.pdf" {
			return signing.Result{}, errors.New("expected failure")
		}
		return signing.Result{Published: true}, nil
	})
	seen := map[int]bool{}
	summary, err := Run(context.Background(), strings.NewReader(jobs(30)), t.TempDir(), 3, 100, signer, func(o Outcome) error {
		if seen[o.Job.Line] {
			t.Error("duplicate result")
		}
		seen[o.Job.Line] = true
		return nil
	})
	if err == nil || summary.Admitted != 30 || summary.Succeeded != 29 || summary.Failed != 1 || len(seen) != 30 || peak.Load() > 3 {
		t.Fatalf("%+v peak=%d err=%v", summary, peak.Load(), err)
	}
}

func TestLateManifestErrorsPreserveAdmittedResults(t *testing.T) {
	signer := signFunc(func(context.Context, string, string) (signing.Result, error) {
		return signing.Result{Published: true}, nil
	})
	for _, tc := range []struct {
		name, data  string
		limit, want int
	}{{"malformed", jobs(2) + "{broken}", 10, 2}, {"limit", jobs(4), 2, 2}} {
		t.Run(tc.name, func(t *testing.T) {
			s, err := Run(context.Background(), strings.NewReader(tc.data), ".", 2, tc.limit, signer, func(Outcome) error { return nil })
			if err == nil || s.Succeeded != tc.want || s.Admitted != tc.want || s.Status != "error" || s.Error == "" || s.ManifestComplete {
				t.Fatalf("%+v %v", s, err)
			}
		})
	}
}

func TestCancellationDrainsBoundedAdmittedWork(t *testing.T) {
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	started := make(chan struct{}, 4)
	signer := signFunc(func(ctx context.Context, _, _ string) (signing.Result, error) {
		select {
		case started <- struct{}{}:
		default:
		}
		<-ctx.Done()
		return signing.Result{}, ctx.Err()
	})
	type result struct {
		s   Summary
		err error
	}
	done := make(chan result, 1)
	go func() {
		s, err := Run(ctx, strings.NewReader(jobs(10000)), ".", 4, 10000, signer, func(Outcome) error { return nil })
		done <- result{s, err}
	}()
	for range 4 {
		select {
		case <-started:
		case <-time.After(5 * time.Second):
			t.Fatal("workers did not start")
		}
	}
	cancel()
	select {
	case r := <-done:
		if !errors.Is(r.err, context.Canceled) || r.s.Admitted > 13 || r.s.Cancelled != r.s.Admitted || r.s.Succeeded != 0 || r.s.Status != "cancelled" || r.s.ManifestComplete {
			t.Fatalf("%+v %v", r.s, r.err)
		}
	case <-time.After(5 * time.Second):
		t.Fatal("cancellation did not drain")
	}
}

func TestBrokenResultPipeStopsAdmission(t *testing.T) {
	var calls atomic.Int32
	signer := signFunc(func(ctx context.Context, _, _ string) (signing.Result, error) {
		calls.Add(1)
		return signing.Result{}, ctx.Err()
	})
	writes := 0
	s, err := Run(context.Background(), strings.NewReader(jobs(10000)), ".", 2, 10000, signer, func(Outcome) error { writes++; return errors.New("pipe closed") })
	if err == nil || writes != 1 || s.Admitted >= 10000 || int(calls.Load()) != s.Admitted || s.Status != "error" {
		t.Fatalf("%+v calls=%d writes=%d err=%v", s, calls.Load(), writes, err)
	}
}

func TestCompleteManifestSummary(t *testing.T) {
	signer := signFunc(func(context.Context, string, string) (signing.Result, error) { return signing.Result{}, nil })
	for _, data := range []string{"", jobs(3)} {
		s, err := Run(context.Background(), strings.NewReader(data), ".", 1, 10, signer, func(Outcome) error { return nil })
		if err != nil || s.Status != "ok" || !s.ManifestComplete || s.Error != "" {
			t.Fatalf("%+v %v", s, err)
		}
	}
}

func TestCancelledJobCannotProduceSuccessfulSummary(t *testing.T) {
	signer := signFunc(func(context.Context, string, string) (signing.Result, error) {
		return signing.Result{}, context.Canceled
	})
	s, err := Run(context.Background(), strings.NewReader(jobs(1)), ".", 1, 10, signer, func(Outcome) error { return nil })
	if err == nil || s.Status != "error" || s.Error == "" || !s.ManifestComplete || s.Cancelled != 1 || s.Succeeded != 0 {
		t.Fatalf("cancelled job was reported as successful: %+v %v", s, err)
	}
}
