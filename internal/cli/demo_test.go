package cli

import (
	"bytes"
	"context"
	"testing"
)

func TestDemoCommand(t *testing.T) {
	for _, tc := range []struct {
		args []string
		code int
	}{
		{[]string{"demo", "--help"}, 0}, {[]string{"help", "demo"}, 0},
		{[]string{"demo", "unexpected"}, 2}, {[]string{"demo", "--listen", "bad-address"}, 1},
		{[]string{"demo", "--listen", "192.0.2.1:8080"}, 1},
	} {
		var out, diag bytes.Buffer
		if code := Run(context.Background(), tc.args, &out, &diag); code != tc.code {
			t.Fatalf("%v: %d", tc.args, code)
		}
	}
	ctx, cancel := context.WithCancel(context.Background())
	cancel()
	var out, diag bytes.Buffer
	if code := Run(ctx, []string{"demo"}, &out, &diag); code != 130 {
		t.Fatal(code)
	}
}
