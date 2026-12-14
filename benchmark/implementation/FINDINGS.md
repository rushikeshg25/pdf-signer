# First implementation: measured findings

These results describe the host and input corpus recorded with the raw evidence.
See [methodology and limitations](README.md) before comparing them with older results.

| Mode | Repeats | Median PDFs/s | Range PDFs/s | Median trial p95 upper bound (ms) | Peak sampled RSS (MiB) |
| --- | ---: | ---: | ---: | ---: | ---: |
| adapter | 3 | 1,219.57 | 1,185.77–1,237.02 | 10.35 | 33.56 |
| sign-only | 3 | 1,221.46 | 1,204.24–1,248.80 | 10.35 | 35.69 |
| verified | 1 | 799.27 | 799.27–799.27 | 15.16 | 39.05 |
| durable | 1 | 630.96 | 630.96–630.96 | 16.67 | 24.35 |

The signing-only median is **100.16%** of the matched adapter median.
The 90% investigation threshold was not triggered.
Overlapping trial ranges do not establish that either signing-only implementation is faster.
Verified and durable modes each have one short trial; their rates are observations, not stable capacity estimates.

## Sustained verified run

The verified engine completed **1,456,772 measured operations** in **1,800.01 seconds**,
at **809.31 PDFs/s**. Peak sampled RSS was **41.61 MiB**.
The runner returned success, and all 64 retained outputs passed both independent validators.
Built-in verification ran before publication on every operation in this mode.

| Approximate measured interval | Median sampled RSS (MiB) | Maximum sampled RSS (MiB) | Samples |
| --- | ---: | ---: | ---: |
| 0–5 minutes | 23.46 | 32.10 | 295 |
| 5–10 minutes | 23.61 | 29.03 | 295 |
| 10–15 minutes | 24.02 | 31.09 | 294 |
| 15–20 minutes | 24.03 | 41.61 | 295 |
| 20–25 minutes | 23.92 | 33.02 | 295 |
| 25–30 minutes | 24.05 | 31.51 | 295 |

Power samples observed: **True** (`True` means AC connected).
Memory windows use process elapsed time minus the configured warmup, so phase boundaries are approximate.
The one-second trace includes warmup; short peaks and power changes between samples can be missed.
Local checks used CPUs outside the benchmark affinity during part of this run; shared resources still affect timings.

## Actual CLI with unique outputs

| Workers | Successful unique outputs | Batch-summary PDFs/s | p95 upper bound (ms) | Independently verified |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 512 | 259.97 | 6.43 | 512 |
| 2 | 512 | 591.87 | 5.84 | 512 |
| 4 | 512 | 1,031.14 | 5.84 | 512 |
| 8 | 512 | 1,507.24 | 11.39 | 512 |

These are finite batches with default verification, not sustained worker-scaling trials.
The batch timer includes manifest processing and result emission, but excludes initial key loading.
The eight-worker batch lasted 0.34 seconds; short-batch rates do not establish sustained throughput above the engine trial.
Subsecond CLI runs have only startup RSS/CPU samples, so their sampled resource fields must not be used as capacity estimates.
All unique CLI outputs passed independent validation. No worker default was selected solely from these short runs.

Across engine trials, **1,719,235 measured operations** completed; warmup operations are excluded from that count.
Independent validation checked **2,624 retained performance outputs** across engine and CLI runs.
Intermediate slot outputs are not all independently checked. Original benchmark results and validation counts remain separate.

## Practical interpretation

The implementation preserves the matched signing-only throughput budget while adding input checks and explicit outcomes.
Default verification and durable storage have measurable costs, so performance claims must name the selected mode.
Use actual generator documents, storage, and identity providers before setting a production throughput target.
The source/binary hashes identify the measured implementation; final Unix hardening has separate correctness evidence.

Raw evidence: [trials](results/performance/runs.jsonl), [host and binaries](results/performance/environment.json),
[inputs](results/performance/inputs.json), [CLI](results/performance/cli.json), and [summary](results/performance/summary.json).
