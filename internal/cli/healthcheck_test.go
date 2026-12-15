package cli

import (
	"bytes"
	"context"
	"strings"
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

func TestHealthResponseRequiresOneBoundedJSONDocument(t *testing.T) {
	for _, tc := range []struct {
		body string
		want bool
	}{
		{`{"status":"ok"}`, true},
		{" \n{\"status\":\"ok\"}\n", true},
		{`{"status":"ok"}garbage`, false},
		{`{"status":"ok"}{"status":"failed"}`, false},
		{`{"status":"ok"}` + strings.Repeat(" ", 4096), false},
		{`{"status":"failed"}`, false}, {`null`, false},
	} {
		if got := readyResponse(strings.NewReader(tc.body)); got != tc.want {
			t.Errorf("response length=%d ready=%v want=%v", len(tc.body), got, tc.want)
		}
	}
}
