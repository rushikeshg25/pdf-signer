package main

import (
	"bufio"
	"bytes"
	"context"
	"encoding/json"
	"fmt"
	"io"
	"os"
	"os/exec"
	"path/filepath"
	"strings"
	"syscall"
	"testing"
	"time"

	"github.com/rushikeshg25/pdf-signer/internal/testutil"
)

// Run the real entry point in a child so OS signal behavior is tested.
func TestCLIProcessHelper(t *testing.T) {
	if os.Getenv("PDF_SIGNER_TEST_HELPER") != "1" {
		return
	}
	for i, arg := range os.Args {
		if arg == "--" {
			os.Args = append([]string{"pdf-signer"}, os.Args[i+1:]...)
			main()
			return
		}
	}
	t.Fatal("missing helper arguments")
}
func helper(ctx context.Context, args ...string) *exec.Cmd {
	cmd := exec.CommandContext(ctx, os.Args[0], append([]string{"-test.run=^TestCLIProcessHelper$", "--"}, args...)...)
	cmd.Env = append(os.Environ(), "PDF_SIGNER_TEST_HELPER=1")
	return cmd
}
func TestBrokenStdoutReturnsFailure(t *testing.T) {
	ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
	defer cancel()
	r, w, err := os.Pipe()
	if err != nil {
		t.Fatal(err)
	}
	r.Close()
	defer w.Close()
	cmd := helper(ctx, "version")
	cmd.Stdout = w
	var diagnostic bytes.Buffer
	cmd.Stderr = &diagnostic
	err = cmd.Run()
	if err == nil || cmd.ProcessState.ExitCode() != 1 || !strings.Contains(diagnostic.String(), "write version") {
		t.Fatalf("exit=%v error=%v stderr=%s", cmd.ProcessState, err, &diagnostic)
	}
}
func TestSIGTERMDrainsBatch(t *testing.T) {
	key, cert := testutil.Identity(t, nil)
	dir := t.TempDir()
	input := filepath.Join(dir, "input.pdf")
	if err := os.WriteFile(input, testutil.PDF("", ""), 0600); err != nil {
		t.Fatal(err)
	}
	outputs := filepath.Join(dir, "outputs")
	if err := os.Mkdir(outputs, 0700); err != nil {
		t.Fatal(err)
	}
	manifest := filepath.Join(dir, "jobs.jsonl")
	f, err := os.Create(manifest)
	if err != nil {
		t.Fatal(err)
	}
	enc := json.NewEncoder(f)
	for i := range 10000 {
		if err = enc.Encode(map[string]string{"input": input, "output": filepath.Join(outputs, fmt.Sprintf("%d.pdf", i))}); err != nil {
			t.Fatal(err)
		}
	}
	if err = f.Close(); err != nil {
		t.Fatal(err)
	}
	ctx, cancel := context.WithTimeout(context.Background(), 20*time.Second)
	defer cancel()
	cmd := helper(ctx, "batch", "--manifest", manifest, "--key", key, "--cert", cert, "--workers", "2")
	stdout, err := cmd.StdoutPipe()
	if err != nil {
		t.Fatal(err)
	}
	var diag bytes.Buffer
	cmd.Stderr = &diag
	if err = cmd.Start(); err != nil {
		t.Fatal(err)
	}
	reader := bufio.NewReader(stdout)
	first, err := reader.ReadBytes('\n')
	if err != nil {
		t.Fatal(err)
	}
	if err = cmd.Process.Signal(syscall.SIGTERM); err != nil {
		t.Fatal(err)
	}
	rest, err := io.ReadAll(reader)
	if err != nil {
		t.Fatal(err)
	}
	if err = cmd.Wait(); err == nil || cmd.ProcessState.ExitCode() != 130 {
		t.Fatalf("exit=%v err=%v diag=%s", cmd.ProcessState, err, &diag)
	}
	lines := bytes.Split(bytes.TrimSpace(append(first, rest...)), []byte("\n"))
	var summary struct {
		Type                                   string
		Admitted, Succeeded, Failed, Cancelled int
	}
	if err = json.Unmarshal(lines[len(lines)-1], &summary); err != nil {
		t.Fatal(err)
	}
	if summary.Type != "summary" || summary.Admitted != len(lines)-1 || summary.Admitted >= 10000 || summary.Admitted != summary.Succeeded+summary.Failed+summary.Cancelled {
		t.Fatalf("%+v lines=%d", summary, len(lines))
	}
	entries, err := os.ReadDir(outputs)
	if err != nil {
		t.Fatal(err)
	}
	if len(entries) != summary.Succeeded {
		t.Fatalf("files=%d successes=%d", len(entries), summary.Succeeded)
	}
	for _, e := range entries {
		if strings.HasPrefix(e.Name(), ".pdf-signer-") {
			t.Fatal("temporary output leaked")
		}
	}
}
