package batch

import (
	"strings"
	"testing"
)

func TestManifestLineBoundary(t *testing.T) {
	base := `{"input":"a","output":"b"}`
	for _, ending := range []string{"", "\n", "\r\n"} {
		line := base + strings.Repeat(" ", (64<<10)-len(base))
		if _, err := NewManifest(strings.NewReader(line + ending)).Next(); err != nil {
			t.Errorf("64 KiB payload with ending %q rejected: %v", ending, err)
		}
		if _, err := NewManifest(strings.NewReader(line + " " + ending)).Next(); err == nil {
			t.Errorf("oversized payload with ending %q accepted", ending)
		}
	}
}
