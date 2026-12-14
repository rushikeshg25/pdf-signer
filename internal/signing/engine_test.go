package signing

import (
	"bytes"
	"context"
	"errors"
	"net/http"
	"os"
	"path/filepath"
	"sync"
	"sync/atomic"
	"testing"
	"time"

	"github.com/rushikeshg25/pdf-signer/internal/identity"
	"github.com/rushikeshg25/pdf-signer/internal/testutil"
)

func testEngine(t *testing.T) *Engine {
	t.Helper()
	k, c := testutil.Identity(t, nil)
	id, err := identity.Load(k, c, time.Now())
	if err != nil {
		t.Fatal(err)
	}
	e, err := New(id, Options{})
	if err != nil {
		t.Fatal(err)
	}
	return e
}

func TestSignAndTampering(t *testing.T) {
	e := testEngine(t)
	dir := t.TempDir()
	in := filepath.Join(dir, "in.pdf")
	out := filepath.Join(dir, "out.pdf")
	original := testutil.PDF("", "")
	if err := os.WriteFile(in, original, 0600); err != nil {
		t.Fatal(err)
	}
	result, err := e.Sign(context.Background(), in, out)
	if err != nil {
		t.Fatal(err)
	}
	if !result.Published || !result.Verified || result.Bytes <= int64(len(original)) {
		t.Fatal(result)
	}
	after, _ := os.ReadFile(in)
	if !bytes.Equal(after, original) {
		t.Fatal("input modified")
	}
	signed, _ := os.ReadFile(out)
	altered := bytes.Replace(signed, []byte("SYNTHETIC"), []byte("TAMPERED!"), 1)
	for _, data := range [][]byte{altered, signed[:len(signed)/2], append(append([]byte{}, signed...), []byte("\n% unsigned change\n%%EOF\n")...)} {
		if err := VerifyOutput(bytes.NewReader(data), int64(len(data)), e.identity.Certificate); err == nil {
			t.Fatal("tampering accepted")
		}
	}
	if _, err = e.Sign(context.Background(), out, filepath.Join(dir, "twice.pdf")); err == nil {
		t.Fatal("signed input accepted")
	}
	if _, err = e.Sign(context.Background(), in, in); err == nil {
		t.Fatal("in-place signing accepted")
	}
	alias := filepath.Join(dir, "alias.pdf")
	if err = os.Link(in, alias); err != nil {
		t.Fatal(err)
	}
	if _, err = e.Sign(context.Background(), in, alias); err == nil {
		t.Fatal("hardlink alias accepted")
	}
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	if r, err := e.Sign(ctx, in, filepath.Join(dir, "cancel.pdf")); err == nil || r.Published {
		t.Fatal("cancelled job published")
	}
}

func TestConcurrentEngine(t *testing.T) {
	e := testEngine(t)
	dir := t.TempDir()
	in := filepath.Join(dir, "in.pdf")
	if err := os.WriteFile(in, testutil.PDF("", "/Rotate 90"), 0600); err != nil {
		t.Fatal(err)
	}
	var wg sync.WaitGroup
	for i := 0; i < 8; i++ {
		wg.Add(1)
		go func(i int) {
			defer wg.Done()
			out := filepath.Join(dir, string(rune('a'+i))+".pdf")
			if r, err := e.Sign(context.Background(), in, out); err != nil || !r.Verified {
				t.Errorf("sign: %v", err)
			}
		}(i)
	}
	wg.Wait()
}

type roundTripFunc func(*http.Request) (*http.Response, error)

func (f roundTripFunc) RoundTrip(r *http.Request) (*http.Response, error) { return f(r) }

func TestIssuerChainSignsWithoutRevocationNetworkRequests(t *testing.T) {
	k, c := testutil.Chain(t)
	id, err := identity.Load(k, c, time.Now())
	if err != nil {
		t.Fatal(err)
	}
	if len(id.Chain) != 1 {
		t.Fatal("missing issuer")
	}
	var requests atomic.Int32
	previous := http.DefaultTransport
	http.DefaultTransport = roundTripFunc(func(*http.Request) (*http.Response, error) {
		requests.Add(1)
		return nil, errors.New("network must not be used")
	})
	defer func() { http.DefaultTransport = previous }()
	e, err := New(id, Options{})
	if err != nil {
		t.Fatal(err)
	}
	dir := t.TempDir()
	in := filepath.Join(dir, "in.pdf")
	if err = os.WriteFile(in, testutil.PDF("", ""), 0600); err != nil {
		t.Fatal(err)
	}
	r, err := e.Sign(context.Background(), in, filepath.Join(dir, "out.pdf"))
	if err != nil || !r.Verified || requests.Load() != 0 {
		t.Fatalf("verified=%v requests=%d err=%v", r.Verified, requests.Load(), err)
	}
}
