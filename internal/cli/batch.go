package cli

import (
	"context"
	"encoding/json"
	"errors"
	"flag"
	"fmt"
	"io"
	"os"
	"path/filepath"
	"runtime"

	"github.com/rushikeshg25/pdf-signer/internal/batch"
)

func runBatch(ctx context.Context, args []string, out, diagnostic io.Writer) int {
	fs := flag.NewFlagSet("batch", flag.ContinueOnError)
	fs.SetOutput(diagnostic)
	c := common(fs)
	manifest := fs.String("manifest", "", "regular JSONL file; paths are relative to its directory")
	workers := fs.Int("workers", min(runtime.GOMAXPROCS(0), 4), "concurrent signers (1..64)")
	maxJobs := fs.Int("max-jobs", 1000000, "maximum admitted jobs")
	if err := fs.Parse(args); err != nil {
		if errors.Is(err, flag.ErrHelp) {
			return 0
		}
		return 2
	}
	if fs.NArg() != 0 || *manifest == "" || *workers < 1 || *workers > 64 || *maxJobs < 1 {
		fmt.Fprintln(diagnostic, "--manifest is required; workers must be 1..64 and max-jobs positive")
		return 2
	}
	file, err := os.Open(*manifest)
	if err != nil {
		fmt.Fprintln(diagnostic, err)
		return 2
	}
	defer file.Close()
	st, err := file.Stat()
	if err != nil || !st.Mode().IsRegular() {
		fmt.Fprintln(diagnostic, "manifest must be a regular file")
		return 2
	}
	e, err := c.engine()
	if err != nil {
		fmt.Fprintln(diagnostic, err)
		return 2
	}
	enc := json.NewEncoder(out)
	summary, err := batch.Run(ctx, file, filepath.Dir(*manifest), *workers, *maxJobs, e, func(o batch.Outcome) error { r := record(o.Result, o.Err); r.Line = o.Job.Line; return enc.Encode(r) })
	writeErr := enc.Encode(summary)
	if err != nil {
		fmt.Fprintln(diagnostic, err)
	}
	if writeErr != nil {
		fmt.Fprintln(diagnostic, "write summary:", writeErr)
		return 1
	}
	if ctx.Err() != nil {
		return 130
	}
	if err != nil {
		return 1
	}
	return 0
}
