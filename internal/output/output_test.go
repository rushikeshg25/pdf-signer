package output

import (
	"errors"
	"os"
	"path/filepath"
	"sync"
	"sync/atomic"
	"testing"
)

func writeText(s string) func(*os.File) error {
	return func(f *os.File) error { _, e := f.WriteString(s); return e }
}
func TestNoPartialOutput(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "out.pdf")
	published, err := Write(path, false, func(f *os.File) error {
		if _, e := f.WriteString("partial"); e != nil {
			return e
		}
		return errors.New("injected signing error")
	})
	if err == nil || published {
		t.Fatal("failed job published")
	}
	files, _ := os.ReadDir(dir)
	if len(files) != 0 {
		t.Fatal("partial or temporary output remains")
	}
	if ok, e := Write(path, false, writeText("complete")); !ok || e != nil {
		t.Fatal(e)
	}
	if ok, e := Write(path, false, writeText("replacement")); ok || !errors.Is(e, os.ErrExist) {
		t.Fatal("existing output replaced", e)
	}
	b, _ := os.ReadFile(path)
	if string(b) != "complete" {
		t.Fatal("output changed")
	}
}

func TestCompetingPublishers(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "out.pdf")
	var wg sync.WaitGroup
	var successes atomic.Int64
	for i := 0; i < 32; i++ {
		wg.Add(1)
		go func() {
			defer wg.Done()
			ok, err := Write(path, false, writeText("complete"))
			if ok && err == nil {
				successes.Add(1)
			} else if !errors.Is(err, os.ErrExist) {
				t.Errorf("unexpected error: %v", err)
			}
		}()
	}
	wg.Wait()
	if successes.Load() != 1 {
		t.Fatalf("publishers succeeded: %d", successes.Load())
	}
	files, _ := os.ReadDir(dir)
	if len(files) != 1 {
		t.Fatal("temporary files remain")
	}
}

func TestSymlinkDestination(t *testing.T) {
	dir := t.TempDir()
	target := filepath.Join(dir, "source")
	out := filepath.Join(dir, "output")
	if err := os.WriteFile(target, []byte("original"), 0600); err != nil {
		t.Fatal(err)
	}
	if err := os.Symlink(target, out); err != nil {
		t.Fatal(err)
	}
	if ok, err := Write(out, false, writeText("bad")); ok || err == nil {
		t.Fatal("symlink destination accepted")
	}
	b, _ := os.ReadFile(target)
	if string(b) != "original" {
		t.Fatal("symlink target modified")
	}
}
