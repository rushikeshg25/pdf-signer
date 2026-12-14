// Package cli implements a local signing CLI with JSON output and stable exit codes.
package cli

import (
	"context"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"time"

	"github.com/rushikeshg25/pdf-signer/internal/identity"
	"github.com/rushikeshg25/pdf-signer/internal/signing"
)

var Version = "dev"

type commonFlags struct {
	key, cert       string
	maxBytes        int64
	durable, verify bool
}

func common(fs *flag.FlagSet) *commonFlags {
	c := &commonFlags{}
	fs.StringVar(&c.key, "key", "", "unencrypted RSA private key PEM (PKCS#8 or PKCS#1)")
	fs.StringVar(&c.cert, "cert", "", "leaf-first certificate chain PEM")
	fs.Int64Var(&c.maxBytes, "max-bytes", signing.DefaultMaxBytes, "maximum input bytes per PDF")
	fs.BoolVar(&c.durable, "durable", false, "sync output and directory before reporting durable success")
	fs.BoolVar(&c.verify, "verify", true, "verify each output before publishing; false is signing-only mode")
	return c
}
func (c *commonFlags) engine() (*signing.Engine, error) {
	if c.key == "" || c.cert == "" {
		return nil, errors.New("--key and --cert are required")
	}
	if c.maxBytes <= 0 {
		return nil, errors.New("--max-bytes must be positive")
	}
	id, err := identity.Load(c.key, c.cert, time.Now())
	if err != nil {
		return nil, err
	}
	return signing.New(id, signing.Options{MaxBytes: c.maxBytes, Durable: c.durable, SkipVerify: !c.verify})
}

type Record struct {
	signing.Result
	Type   string `json:"type"`
	Line   int    `json:"line,omitempty"`
	Status string `json:"status"`
	Error  string `json:"error,omitempty"`
}

func record(r signing.Result, err error) Record {
	v := Record{Result: r, Type: "file", Status: "ok"}
	if err != nil {
		v.Status = "error"
		v.Error = err.Error()
		if errors.Is(err, context.Canceled) {
			v.Status = "cancelled"
		}
	}
	return v
}

// Run returns 0 for success, 1 for an operation failure, 2 for usage/setup errors,
// and 130 for cancellation. JSON results go to stdout; diagnostics go to stderr.
func Run(ctx context.Context, args []string, out, diagnostic io.Writer) int {
	if len(args) > 1 && args[0] == "help" {
		if len(args) == 2 && (args[1] == "sign" || args[1] == "batch" || args[1] == "demo" || args[1] == "healthcheck") {
			return Run(ctx, []string{args[1], "--help"}, out, diagnostic)
		}
		fmt.Fprintln(diagnostic, "unknown help topic; use help sign, help batch, help demo, or help healthcheck")
		return 2
	}
	if len(args) == 0 || args[0] == "help" || args[0] == "--help" || args[0] == "-h" {
		if len(args) > 1 {
			fmt.Fprintln(diagnostic, "unexpected arguments after help")
			return 2
		}
		fmt.Fprintln(diagnostic, "Usage: pdf-signer sign [options]\n       pdf-signer batch [options]\n       pdf-signer demo [options]\n       pdf-signer version\nRun a command with --help for options.")
		return 0
	}
	if args[0] == "version" {
		if len(args) != 1 {
			fmt.Fprintln(diagnostic, "unexpected arguments after version")
			return 2
		}
		if _, err := fmt.Fprintln(out, Version); err != nil {
			fmt.Fprintln(diagnostic, "write version:", err)
			return 1
		}
		return 0
	}
	if args[0] == "demo" {
		return runDemo(ctx, args[1:], diagnostic)
	}
	if args[0] == "healthcheck" {
		return runHealthcheck(ctx, args[1:], diagnostic)
	}
	if args[0] != "sign" {
		if args[0] == "batch" {
			return runBatch(ctx, args[1:], out, diagnostic)
		}
		fmt.Fprintln(diagnostic, "unknown command; use --help")
		return 2
	}
	fs := flag.NewFlagSet("sign", flag.ContinueOnError)
	fs.SetOutput(diagnostic)
	c := common(fs)
	input := fs.String("input", "", "source PDF path")
	output := fs.String("output", "", "new destination path; existing paths are never replaced")
	if err := fs.Parse(args[1:]); err != nil {
		if errors.Is(err, flag.ErrHelp) {
			return 0
		}
		return 2
	}
	if fs.NArg() != 0 || *input == "" || *output == "" {
		fmt.Fprintln(diagnostic, "--input and --output are required; positional arguments are unsupported")
		return 2
	}
	engine, err := c.engine()
	if err != nil {
		fmt.Fprintln(diagnostic, err)
		return 2
	}
	r, err := engine.Sign(ctx, *input, *output)
	if e := json.NewEncoder(out).Encode(record(r, err)); e != nil {
		fmt.Fprintln(diagnostic, "write result:", e)
		return 1
	}
	if errors.Is(err, context.Canceled) {
		return 130
	}
	if err != nil {
		return 1
	}
	return 0
}
