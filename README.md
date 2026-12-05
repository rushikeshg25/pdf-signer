# pdf-signer

A project for high-performance PDF signing, with reproducible benchmarks and
independent signature verification.

## Benchmarks

The current development phase compares signing engines before selecting the
implementation for our signing tool. A standalone production signing tool is
**not implemented yet**; the executable adapters are benchmark runners.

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
