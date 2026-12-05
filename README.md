# pdf-signer

A project for high-performance PDF signing, with reproducible benchmarks and
independent signature verification.

## Benchmarks

The current development phase compares signing engines before selecting the
implementation for our signing tool. A standalone production signing tool is
**not implemented yet**; the executable adapters are benchmark runners.

- [Benchmark methodology and reproduction](benchmark/README.md)
- [Findings and recommendation](benchmark/BENCHMARK.md)
- [Measured result tables](benchmark/results/RESULTS.md)
- [Raw measurements](benchmark/results/runs.jsonl)
- [Hardware and runtime versions](benchmark/results/environment.json)
- [Signature verification evidence](benchmark/results/validation/)

```text
pdf-signer/
├── benchmark/
│   ├── runners/          # Java, Go, and Python signing adapters
│   ├── scripts/          # Corpus generation, trials, and verification
│   ├── results/          # Measurements and synthetic signed samples
│   └── BENCHMARK.md      # Findings and limitations
└── README.md
```

The repository root is reserved for the signing tool and its eventual packaging.
Only synthetic documents and a public test certificate are published. Generated
private keys, runtime dependencies, and temporary files are excluded from Git.

Original code is [MIT licensed](LICENSE); dependencies retain their own licenses.
