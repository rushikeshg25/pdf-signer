# pdf-signer

A project for high-performance PDF signing, with reproducible benchmarks and
independent signature verification.

## Build and use

The local Go CLI supports single-file signing and streaming batch jobs. Outputs
are verified before atomic publication by default; existing files are never
replaced. Use the Go version pinned in `go.mod`.

```sh
mkdir -p work
go build -trimpath -o work/pdf-signer ./cmd/pdf-signer
work/pdf-signer sign --input input.pdf --output signed.pdf \
  --key signing-key.pem --cert signing-chain.pem
```

Read the [usage guide](docs/USAGE.md) for batch manifests, limits, cancellation,
durability, and trust boundaries. This is a local tool for trusted inputs; actual
customer documents and production identity requirements still need validation.

## Understand the design

- [Interactive PDF signing explainer](docs/pdf-signing-explained.html): byte ranges,
  CMS, certificate trust, tampering, engine internals, and the measured comparisons.
  Download the HTML file and open it in a browser; it has no runtime dependencies.
- [Updated implementation plan](docs/PLAN.md): compatibility gates, a single-file
  Go CLI, bounded batch processing, performance checks, and release criteria.

## Benchmarks

The original engine comparison is preserved below. New tool measurements and
compatibility findings live separately in [benchmark/implementation](benchmark/implementation/README.md).
They distinguish signing-only, verified, durable, and actual CLI workloads.

The current recommendation is Go pdfsign: 1,643 signing operations/second in the
small-report confirmation trials, with substantially lower measured memory use.
OpenPDF was close at 1,585/s, with overlapping observed ranges. A separate
30-minute Go run completed 2.41 million operations at 1,338/s; the laptop changed
from AC to battery during that run. See the findings for validation and limits.

- [Benchmark methodology and reproduction](benchmark/README.md)
- [Findings and recommendation](benchmark/BENCHMARK.md)
- [Measured result tables](benchmark/results/RESULTS.md)
- [Raw measurements](benchmark/results/runs.jsonl)
- [Hardware and runtime versions](benchmark/results/environment.json)
- [Signature verification evidence](benchmark/results/validation/)

```text
pdf-signer/
├── cmd/pdf-signer/       # Local signing CLI
├── internal/             # Signing, verification, publication, and batch execution
├── scripts/              # Reproducible local release packaging
├── docs/
│   ├── pdf-signing-explained.html
│   └── PLAN.md
├── benchmark/
│   ├── runners/          # Java, Go, and Python signing adapters
│   ├── scripts/          # Corpus generation, trials, and verification
│   ├── results/          # Measurements and synthetic signed samples
│   └── BENCHMARK.md      # Findings and limitations
└── README.md
```

The root contains `cmd/pdf-signer` and its internal implementation. Benchmark
runners remain separate from the user-facing CLI.
Only synthetic documents and a public test certificate are published. Generated
private keys, runtime dependencies, and temporary files are excluded from Git.

See [build and verification instructions](docs/BUILDING.md) for reproducible local
archives. Original code is [MIT licensed](LICENSE); [dependency notices](THIRD_PARTY_NOTICES.md)
are included with packaged binaries.
