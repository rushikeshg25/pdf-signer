package batch

import (
	"io"
	"strings"
	"testing"
)

func TestManifest(t *testing.T) {
	m := NewManifest(strings.NewReader("\n{\"input\":\"a.pdf\",\"output\":\"b.pdf\"}\n"))
	j, err := m.Next()
	if err != nil || j.Line != 2 || j.Input != "a.pdf" {
		t.Fatal(j, err)
	}
	if _, err = m.Next(); err != io.EOF {
		t.Fatal(err)
	}
	for _, s := range []string{`null`, `[]`, `{}`, `{"input":"a","input":"c","output":"b"}`, `{"Input":"a","output":"b"}`, `{"input":"a","output":"b","typo":1}`, `{"input":"a","output":"b"} {}`, strings.Repeat("x", 70000)} {
		if _, err := NewManifest(strings.NewReader(s)).Next(); err == nil {
			t.Fatal("invalid manifest accepted")
		}
	}
}

func TestManifestRejectsInvalidUTF8(t *testing.T) {
	data := "{\"input\":\"bad\xff.pdf\",\"output\":\"out.pdf\"}\n"
	if j, err := NewManifest(strings.NewReader(data)).Next(); err == nil {
		t.Fatalf("invalid UTF-8 changed into a different path: %q", j.Input)
	}
}
