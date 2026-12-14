package localfile

import (
	"os"
	"path/filepath"
	"syscall"
	"testing"
)

func TestRegularFilesAndNamedPipes(t *testing.T) {
	dir := t.TempDir()
	path := filepath.Join(dir, "input")
	if err := syscall.Mkfifo(path, 0600); err != nil {
		t.Fatal(err)
	}
	if f, _, err := Open(path); err == nil {
		f.Close()
		t.Fatal("FIFO accepted")
	}
	if f, _, err := Open(dir); err == nil {
		f.Close()
		t.Fatal("directory accepted")
	}
	regular := filepath.Join(dir, "regular")
	if err := os.WriteFile(regular, []byte("sample"), 0600); err != nil {
		t.Fatal(err)
	}
	f, st, err := Open(regular)
	if err != nil {
		t.Fatal(err)
	}
	defer f.Close()
	if st.Size() != 6 {
		t.Fatal(st.Size())
	}
}
