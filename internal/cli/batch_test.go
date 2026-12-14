package cli

import (
	"bytes"
	"context"
	"encoding/json"
	"os"
	"path/filepath"
	"testing"

	"github.com/rushikeshg25/pdf-signer/internal/batch"
	"github.com/rushikeshg25/pdf-signer/internal/testutil"
)

func TestBatchCommand(t *testing.T) {
	key, cert := testutil.Identity(t, nil)
	dir := t.TempDir()
	if err := os.WriteFile(filepath.Join(dir, "in.pdf"), testutil.PDF("", ""), 0600); err != nil {
		t.Fatal(err)
	}
	manifest := filepath.Join(dir, "jobs.jsonl")
	if err := os.WriteFile(manifest, []byte("{\"input\":\"in.pdf\",\"output\":\"out.pdf\"}\n{\"input\":\"missing.pdf\",\"output\":\"bad.pdf\"}\n"), 0600); err != nil {
		t.Fatal(err)
	}
	var out, diag bytes.Buffer
	code := Run(context.Background(), []string{"batch", "--key", key, "--cert", cert, "--manifest", manifest, "--workers", "2"}, &out, &diag)
	if code != 1 {
		t.Fatalf("code %d %s %s", code, &out, &diag)
	}
	d := json.NewDecoder(&out)
	seen := map[int]Record{}
	for range 2 {
		var r Record
		if err := d.Decode(&r); err != nil {
			t.Fatal(err)
		}
		seen[r.Line] = r
	}
	if !seen[1].Verified || !seen[1].Published || seen[2].Status != "error" {
		t.Fatal(seen)
	}
	var s batch.Summary
	if err := d.Decode(&s); err != nil {
		t.Fatal(err)
	}
	if s.Type != "summary" || s.Admitted != 2 || s.Succeeded != 1 || s.Failed != 1 {
		t.Fatal(s)
	}
}

func TestMalformedManifestSummarySignalsIncompleteBatch(t *testing.T) {
	k, c := testutil.Identity(t, nil)
	manifest := filepath.Join(t.TempDir(), "jobs.jsonl")
	if err := os.WriteFile(manifest, []byte("{broken}\n"), 0600); err != nil {
		t.Fatal(err)
	}
	var out, diag bytes.Buffer
	code := Run(context.Background(), []string{"batch", "--key", k, "--cert", c, "--manifest", manifest}, &out, &diag)
	var summary map[string]any
	if err := json.Unmarshal(out.Bytes(), &summary); err != nil {
		t.Fatal(err)
	}
	if code != 1 || summary["status"] != "error" || summary["manifest_complete"] != false || summary["error"] == nil {
		t.Fatalf("exit=%d summary=%v", code, summary)
	}
}
