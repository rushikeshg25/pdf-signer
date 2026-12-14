# Documentation

Start with the [first-signature walkthrough](QUICKSTART.md). It creates a synthetic
PDF and disposable identity, signs one file, and runs a two-file batch.

| Goal | Guide |
| --- | --- |
| Run the complete demo without a host toolchain | [Docker](DOCKER.md) |
| Sign mounted files with the container CLI | [Container CLI](CONTAINER-CLI.md) |
| Present a real signing flow in your browser | [Demo UI](DEMO.md) |
| Look up flags, defaults, and exit codes | [CLI reference](CLI.md) |
| Use real inputs and understand policy | [Usage](USAGE.md) |
| Consume file records and batch summaries | [JSON output](JSON-OUTPUT.md) |
| Understand checksums, CMS, and reader verification | [How signatures work](SIGNATURES.md) |
| Explore signing interactively | [HTML explainer](pdf-signing-explained.html) — download and open locally |
| Understand packages and publication state | [Architecture](ARCHITECTURE.md) |
| Diagnose errors without losing outputs | [Troubleshooting](TROUBLESHOOTING.md) |
| Supervise batches and recover after interruption | [Operations](OPERATIONS.md) |
| Measure throughput and choose worker counts | [Performance](PERFORMANCE.md) |
| Build and verify deterministic archives | [Building](BUILDING.md) |
| Change code and prepare a PR | [Contributing](../CONTRIBUTING.md) |
| Check delivered scope and remaining work | [Implementation plan](PLAN.md) |

The [original benchmark](../benchmark/README.md) and
[implementation evidence](../benchmark/implementation/README.md) have separate
methodologies. Their throughput numbers are not interchangeable. Historical
reports describe their recorded source versions; the command and JSON references
describe the current code.
