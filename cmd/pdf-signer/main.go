package main

import (
	"context"
	"github.com/rushikeshg25/pdf-signer/internal/cli"
	"os"
	"os/signal"
	"syscall"
)

func main() {
	// Let write errors reach the batch drain/cleanup path instead of dying on SIGPIPE.
	signal.Ignore(syscall.SIGPIPE)
	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	code := cli.Run(ctx, os.Args[1:], os.Stdout, os.Stderr)
	stop()
	os.Exit(code)
}
