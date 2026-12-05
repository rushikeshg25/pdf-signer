# PDF signing benchmark findings

Measured on 5 December 2026 on the owner's Ubuntu laptop. All results are
**signing-only measurements**, not PDF generation, emailing, or a production service.

## Recommendation

**Use Digitorus pdfsign as the starting candidate for our batch-signing tool.**
It had the highest small-report median throughput in both the concurrency sweep
and longer confirmation trials, and the smallest measured process memory footprint.

However, **Go and OpenPDF are close on throughput**. The longer-trial medians differ
by only 3.6%, and their observed ranges overlap. These three-repetition measurements
do not establish a statistically decisive speed advantage. OpenPDF remains a
credible alternative; the recommendation also reflects Go's lower measured memory
use and straightforward single-binary deployment.

This is a recommendation for the tested 152 KB synthetic reports, not a claim that
one library is fastest for every PDF. Large and image-heavy documents produced
different rankings and substantial variation.

## Longer confirmation results

The short sweep selected each engine's worker count by its highest median over
three trials. Each selected configuration then ran three shuffled trials, each
with **30 seconds of warm-up and 30 seconds of timed work**. Every engine had access
to the same eight logical CPUs representing six P cores and two E cores, with no
SMT siblings in the selected set.

| Engine | Workers | Median PDFs/s | Observed range | Median trial p95 service time | Peak summed process RSS |
|---|---:|---:|---:|---:|---:|
| Go pdfsign 1.0.0 | 8 | **1,642.71** | 1,606.38–1,798.94 | 7.94 ms | **66.5 MiB** |
| OpenPDF 3.0.7 | 4 | 1,584.99 | 1,368.19–1,729.11 | 3.76 ms | 449.7 MiB |
| PDFBox 3.0.8 | 4 | 1,404.75 | 1,378.25–1,602.53 | 3.58 ms | 361.0 MiB |
| pyHanko 0.38.2 | 8 processes | 104.92 | 100.88–108.50 | 169.49 ms | 564.1 MiB |

The reported ranges are min/max observations, not confidence intervals. RSS is
sampled over startup, warm-up and measurement. Python's value sums parent and
worker RSS and double-counts shared pages. Instrumentation and runtime memory are
included. Java used `-Xms128m -Xmx2g -XX:ActiveProcessorCount=8`; Go used
`GOMAXPROCS=8`. Neither Java's heap limit nor Go's worker count is a statement of
actual CPU or memory consumption.

Latency is per-operation read/parse/sign/write/close time at each selected
concurrency level. It excludes queue waiting, HTTP, and client upload/download.
It is therefore **not an API response-latency comparison**.

## Thirty-minute sustained run

The selected Go configuration completed **1,800.09 timed seconds** after a
30-second warm-up, using eight workers and the same small-report corpus:

| Metric | Result |
|---|---:|
| Timed signing operations | **2,407,759** |
| Sustained throughput | **1,337.57 operations/s** |
| Service latency p50 / p95 / p99 | 5.00 / 11.30 / 18.18 ms |
| Peak sampled process RSS | 128.2 MiB |
| Reported signing errors | 0 |
| Retained output slots passing both validators | 64 / 64 |

The power snapshot reported AC connected before the run and disconnected after
it. The transition time was not captured. This is a **mixed-power endurance
observation**, not an AC-only capacity estimate or an endurance comparison with
the other engines. The lower rate than the short confirmation trials cannot be
attributed to a single cause from this data. Memory includes the harness's
retained per-operation latency samples.

Across the sweep, confirmation, and endurance phases, **85 accepted trials**
completed **3,231,134 timed signing operations**, with zero reported signing errors.
All **2,464 retained output slots** passed independent verification; overwritten
intermediate outputs were not individually checked.

See the [endurance validation records](results/validation/endurance-small-go-pdfsign-w8-r1.json)
and [resource telemetry](results/telemetry/endurance-small-go-pdfsign-w8-r1.json).

## Initial workload and concurrency sweep

The initial sweep comprises **72 trials**, with 10 seconds of warm-up and
10 seconds of timed work per trial. It completed **390,385 timed signing
operations**. All **1,824 retained worker/fixture output slots** passed independent
verification. There were three repetitions per configuration in seeded shuffled order.

| Corpus | Go pdfsign | OpenPDF | PDFBox | pyHanko |
|---|---:|---:|---:|---:|
| 152,155-byte, 20-page text reports; best tested concurrency | 1,779.56/s (8) | 1,242.95/s (4) | 1,586.71/s (4) | 94.93/s (8) |
| 3,022,650-byte, 400-page text reports; 4 workers | 54.35/s | 62.29/s | 70.89/s | 61.09/s |
| 4,613,401-byte, 3-page image reports; 4 workers | 78.83/s | 46.65/s | 62.20/s | 53.48/s |

These are three-trial medians. The large/image ranges overlap substantially; those
rows do not establish a reliable universal winner. In particular, a result from a
small report should not be extrapolated to a 400-page document.

Several early trials were much slower than later trials. System load, temperature,
and subsequent clock samples varied. We preserved the slow trials instead of
discarding them. The data does not isolate one cause for the variation. Longer
warm-up and confirmation trials were added to reduce dependence on short startup
and burst behavior, but this remains a shared-laptop experiment.

The complete worker-count curves, ranges, and trial identifiers are in
[RESULTS.md](results/RESULTS.md), derived from [runs.jsonl](results/runs.jsonl).

## Signature correctness

All engines used the same generated RSA-2048 key and certificate, SHA-256,
`/adbe.pkcs7.detached`, and an invisible approval signature. Verification occurs
outside the timing interval, so validation cost is not reported as signing cost.

For every retained output slot after every accepted trial:

- pyHanko checks cryptographic integrity and trust against the explicit test root.
- Signature coverage must be the entire current PDF.
- The digest must be SHA-256.
- Poppler separately reports a valid cryptographic signature using `pdfsig -nocert`.

The test certificate is self-signed and only trusted because the validator was
explicitly configured to trust it. This does not establish real-world identity,
public reader trust, revocation status, or a qualified/legal signature profile.

Additional checks passed:

- All 32 initial small-corpus smoke outputs verified; altering visible signed text
  and truncating those files were rejected.
- The four published samples passed repeat signature, tamper and truncation checks.
- First and last pages of all four samples were pixel-identical to the unsigned
  source when rendered with Poppler: eight page comparisons.
- All four runners rejected the deliberately malformed PDF and left no nonempty output.
- `go vet ./runners/go` passed.
- An eight-worker Go race-detector run reported no races; its 64 retained outputs
  passed both signature validators. Race-instrumented timings are not included in comparisons.
- Java compilation and Python syntax compilation passed.

See [artifact-checks.json](results/artifact-checks.json),
[race-validation.json](results/race-validation.json), the `smoke-*.json` files,
and [per-trial validation records](results/validation/).

## Important measurement boundaries

1. **Warm filesystem cache, no fsync.** Each worker overwrites its own fixture slots.
   This does not measure durable storage of millions of distinct output files.
2. **Systematic sampling.** Every final worker/fixture slot is checked. Intermediate
   overwritten outputs are not independently verified. Operation counts are not
   counts of distinct customer documents.
3. **Synthetic corpus.** All fixtures come from pinned ReportLab with classic PDF
   structures, uncompressed text streams, and seeded image data. Real PDFs from
   other producers, object streams, encrypted inputs, and multiple existing
   signatures require additional compatibility testing.
4. **Basic local signatures.** No hardware token/HSM/KMS, trusted timestamp service,
   revocation fetch, PDF encryption, visible stamp, or network transport was timed.
5. **Different implementations of the same contract.** Java and Python reserve
   16 KiB for CMS contents; Go uses a smaller calculated reservation. Output byte
   sizes differ and are recorded. The Java adapters share the same Bouncy Castle
   CMS implementation and SunRsaSign provider; this is not a stock jpdfsigner HTTP benchmark.
6. **Shared hybrid-core laptop.** Other services remained running. The governor
   stayed `powersave`; AC state and selected-core frequencies were collected in
   the longer runs. No global power settings or services were changed.
7. **Eight selected cores.** This is a controlled CPU budget within a 20-logical-CPU
   machine, not an exhaustive full-machine maximum-throughput search.
8. **Memory includes the harness.** Per-operation latency samples are kept until a
   timed phase ends; long-run RSS includes that growing measurement storage.

Zerodha's headline measures generation, signing, and emailing across a fleet.
These signing-only, cached-file measurements must not be compared directly with
that end-to-end result.

## Reference environment and reproduction

- Intel Core i7-1370P: 14 physical cores / 20 logical CPUs, about 32 GB RAM.
- Affinity: `0,2,4,6,8,10,12,13`.
- Ubuntu, Linux, NVMe-backed filesystem; exact versions are in
  [environment.json](results/environment.json).
- Java 21.0.13.1, Go 1.27.4, Python 3.12.3, Poppler 24.02.0.
- Dependency locks and checksums, corpus hashes, raw per-trial results, and
  telemetry are included in this folder.

Follow [README.md](README.md) to archive the reference result set and rerun on
another machine. Generated private keys are never committed.

For our eventual tool, the next meaningful validation is a corpus from its actual
PDF generator, followed by a benchmark with the intended key provider, storage
durability, and timestamp requirements. These results justify a Go prototype;
they do not replace those production-specific checks.
