package cli

import (
	"bytes"
	"context"
	"encoding/json"
	"errors"
	"github.com/rushikeshg25/pdf-signer/internal/testutil"
	"os"
	"path/filepath"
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

type brokenWriter struct{}

func (brokenWriter) Write([]byte) (int, error) { return 0, errors.New("broken result pipe") }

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
