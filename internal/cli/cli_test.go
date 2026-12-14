package cli

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"github.com/rushikeshg25/pdf-signer/internal/testutil"
	"os"
	"path/filepath"
	"strings"
	"testing"
)

func TestSignCommand(t *testing.T) {
	key, cert := testutil.Identity(t, nil)
	dir := t.TempDir()
	input := filepath.Join(dir, "input.pdf")
	output := filepath.Join(dir, "output.pdf")
	if err := os.WriteFile(input, testutil.PDF("", ""), 0600); err != nil {
		t.Fatal(err)
	}
	args := []string{"sign", "--key", key, "--cert", cert, "--input", input, "--output", output}
	var out, diag bytes.Buffer
	if code := Run(context.Background(), args, &out, &diag); code != 0 {
		t.Fatalf("code %d: %s %s", code, &out, &diag)
	}
	var r Record
	if err := json.Unmarshal(out.Bytes(), &r); err != nil {
		t.Fatal(err)
	}
	if r.Status != "ok" || !r.Published || !r.Verified {
		t.Fatal(r)
	}
	out.Reset()
	if code := Run(context.Background(), args, &out, &diag); code != 1 {
		t.Fatalf("overwrite code %d", code)
	}
}

func TestCommandHelpAndUnexpectedArguments(t *testing.T) {
	for _, tc := range []struct {
		args     []string
		code     int
		contains string
	}{
		{[]string{"-h"}, 0, "Usage:"},
		{[]string{"help", "sign"}, 0, "source PDF path"},
		{[]string{"help", "batch"}, 0, "maximum admitted jobs"},
		{[]string{"help", "missing"}, 2, "unknown help topic"},
		{[]string{"--help", "unexpected"}, 2, "unexpected arguments"},
		{[]string{"version", "unexpected"}, 2, "unexpected arguments"},
	} {
		var out, diag bytes.Buffer
		if code := Run(context.Background(), tc.args, &out, &diag); code != tc.code || !strings.Contains(diag.String(), tc.contains) {
			t.Errorf("%v: code=%d diagnostic=%q", tc.args, code, &diag)
		}
	}
}

type brokenWriter struct{}

func (brokenWriter) Write([]byte) (int, error) { return 0, errors.New("broken result pipe") }

func TestOutputFailureAndCancellationExitCodes(t *testing.T) {
	var diag bytes.Buffer
	if Run(context.Background(), []string{"version"}, brokenWriter{}, &diag) != 1 {
		t.Fatal("ignored broken pipe")
	}
	key, cert := testutil.Identity(t, nil)
	dir := t.TempDir()
	input := filepath.Join(dir, "input.pdf")
	if err := os.WriteFile(input, testutil.PDF("", ""), 0600); err != nil {
		t.Fatal(err)
	}
	args := []string{"sign", "--key", key, "--cert", cert, "--input", input, "--output", filepath.Join(dir, "out.pdf")}
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	var out bytes.Buffer
	if Run(ctx, args, &out, &diag) != 130 {
		t.Fatalf("cancelled: %s %s", &out, &diag)
	}
	if Run(context.Background(), args, brokenWriter{}, &diag) != 1 {
		t.Fatal("ignored result write failure")
	}
	// A reporting failure cannot safely undo an already published valid file.
	if _, err := os.Stat(filepath.Join(dir, "out.pdf")); err != nil {
		t.Fatal(err)
	}
}

func TestUsageAndHelp(t *testing.T) {
	for _, args := range [][]string{{"unknown"}, {"sign"}, {"sign", "--max-bytes=-1"}, {"sign", "--input=a", "--output=b", "extra"}, {"sign", "--oops"}} {
		var out, diag bytes.Buffer
		if Run(context.Background(), args, &out, &diag) != 2 {
			t.Fatalf("usage accepted: %v", args)
		}
	}
	for _, args := range [][]string{{}, {"--help"}, {"sign", "--help"}, {"version"}} {
		var out, diag bytes.Buffer
		if Run(context.Background(), args, &out, &diag) != 0 {
			t.Fatalf("help failed: %v", args)
		}
	}
}
