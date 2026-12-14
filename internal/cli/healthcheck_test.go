package cli

import (
	"bytes"
	"context"
	"testing"
)

func TestHealthcheckURLPolicy(t *testing.T) {
	for _, url := range []string{"http://example.com/healthz", "https://localhost/healthz", "http://localhost/other", "http://user:pass@localhost/healthz", "http://localhost/healthz?token=x"} {
		var out, diag bytes.Buffer
		if code := Run(context.Background(), []string{"healthcheck", "--url", url}, &out, &diag); code != 2 {
			t.Fatalf("unexpected status %d", code)
		}
	}
}
