package cli

import (
	"context"
	"errors"
	"flag"
	"fmt"
	"io"

	"github.com/rushikeshg25/pdf-signer/internal/demo"
)

func runDemo(ctx context.Context, args []string, diagnostic io.Writer) int {
	fs := flag.NewFlagSet("demo", flag.ContinueOnError)
	fs.SetOutput(diagnostic)
	listen := fs.String("listen", "127.0.0.1:8080", "local demo address; 0.0.0.0 is for container port mapping")
	if err := fs.Parse(args); err != nil {
		if errors.Is(err, flag.ErrHelp) {
			return 0
		}
		return 2
	}
	if fs.NArg() != 0 {
		fmt.Fprintln(diagnostic, "demo does not accept positional arguments")
		return 2
	}
	if err := demo.Serve(ctx, *listen, diagnostic); err != nil {
		if errors.Is(err, context.Canceled) {
			return 130
		}
		fmt.Fprintln(diagnostic, "demo:", err)
		return 1
	}
	return 0
}
