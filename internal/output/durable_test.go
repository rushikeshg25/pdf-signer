package output

import (
	"errors"
	"os"
	"path/filepath"
	"testing"
)

func TestDurabilityFailures(t *testing.T) {
	for _, stage := range []string{"sync", "close", "link", "directory"} {
		t.Run(stage, func(t *testing.T) {
			path := filepath.Join(t.TempDir(), "out.pdf")
			op := defaults()
			injected := errors.New("injected IO failure")
			switch stage {
			case "sync":
				op.syncFile = func(*os.File) error { return injected }
			case "close":
				op.closeFile = func(*os.File) error { return injected }
			case "link":
				op.link = func(string, string) error { return injected }
			case "directory":
				op.syncDirectory = func(string) error { return injected }
			}
			published, err := writeWith(path, true, writeText("complete"), op)
			if !errors.Is(err, injected) {
				t.Fatal(err)
			}
			expected := stage == "directory"
			if published != expected {
				t.Fatal("incorrect published state")
			}
			b, e := os.ReadFile(path)
			if expected {
				if e != nil || string(b) != "complete" {
					t.Fatal("published bytes missing")
				}
			} else if !os.IsNotExist(e) {
				t.Fatal("partial output visible")
			}
			entries, _ := os.ReadDir(filepath.Dir(path))
			want := 0
			if expected {
				want = 1
			}
			if len(entries) != want {
				t.Fatal("temporary file leaked")
			}
		})
	}
}

func TestDurableWrite(t *testing.T) {
	path := filepath.Join(t.TempDir(), "out.pdf")
	if ok, err := Write(path, true, writeText("durable")); !ok || err != nil {
		t.Fatal(err)
	}
}
