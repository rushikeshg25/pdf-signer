# Implemented tool: compatibility and performance

This folder records the first Go CLI implementation. The original four-engine
comparison in `benchmark/results` is preserved. These are new measurements with
separate source/binary hashes and different output semantics.

Read the [measured findings](FINDINGS.md) for tables, sustained memory windows, and the practical conclusions.

## What was measured

The matched comparison runs the tool's signing engine against a direct adapter
using the same pinned Go PDF library, RSA-2048 test identity, eight small 20-page
PDFs, eight workers, and CPU affinity `0,2,4,6,8,10,12,13`. Both variants use the
same atomic no-replace publication helper and remove their own output slot before
each operation. Removal is included in latency and throughput timing. The adapter
has the same offline revocation behavior. The tool additionally checks its input
contract, certificate validity, input/output aliases, and source stability.

Each short trial warms up for 30 seconds and measures at least 30 seconds. Six
trials alternate order: adapter/tool, tool/adapter, adapter/tool. The following
modes are reported separately:

- `adapter`: direct pinned library, matched atomic publication, no output verification.
- `sign-only`: tool engine with `SkipVerify`; equivalent CLI flag is `--verify=false`.
- `verified`: tool engine with its default integrity and coverage verification.
- `durable`: verification plus file sync and directory sync.

This comparison excludes CLI parsing, initial key loading, manifest reading, and
JSON result writing. It is an engine comparison with matched publication, not a
claim that the complete CLI sustains the same rate. The separate finite CLI tests
use 512 **unique output paths** per worker setting (1, 2, 4, 8), verification on,
and include manifest/result work in the CLI summary timer. They do not warm up for
30 seconds and are too short to establish steady-state capacity. Their summary
timer excludes initial key loading; the separately polled process elapsed time
includes setup and up to one second of monitoring delay. Subsecond CLI runs have
only startup resource samples; their sampled RSS/CPU fields are not useful capacity
estimates. RSS also excludes filesystem page-cache memory.

The sustained trial runs the verified engine for 1,800 measured seconds after
30 seconds of warmup. It reuses worker-owned slots with removal, so it does not
measure long-term growth from millions of retained unique files. No new OpenPDF
endurance comparison was performed.

## Evidence

- [Compatibility contract](COMPATIBILITY.md) and [initial validation](results/compatibility.json).
- [Final-code compatibility validation](results/final-compatibility.json).
- [Input hashes and public test-certificate fingerprint](results/performance/inputs.json).
- [Host, source, and binary metadata](results/performance/environment.json).
- [Raw trials and one-second telemetry](results/performance/runs.jsonl).
- [Comparison summary](results/performance/summary.json).
- [Finite actual-CLI runs](results/performance/cli.json).
- Independent checks for each retained engine output: `results/performance/validation-*.json`.

`bytes_written` is logical PDF bytes produced during the measured phase; it is
not physical device writes. Latency values are histogram bucket upper bounds,
with at most 10% bucket width above one microsecond. Every worker uses a fixed
512-counter histogram; instrumentation does not retain per-operation timings.
The separate Python monitor records RSS, aggregate process CPU seconds, and battery
state once per second. RSS/CPU samples include warmup and measurement, can miss
short peaks, and do not include the monitor process itself. CPU seconds indicate
summed CPU usage, not wall time; divide their change by elapsed time to estimate
average occupied cores.

## Correctness boundary

Every retained worker/fixture output is checked by pyHanko and Poppler after each
trial. Intermediate overwritten/removed slot outputs are **not** all independently
checked. Verified and durable modes perform the tool's integrity check on every
operation before publication. The finite CLI trials independently validate every
retained output. Explicit test trust is used; no public-reader trust is implied.

The long benchmark starts from implementation source commit `a46c85d`. Later
hardening at `b40f570` adds SIGPIPE handling and nonblocking regular-file opening,
with real process-signal tests and issuer-chain tests. The algorithm, signing
profile, publication protocol, and enabled verification remain the same. Final
code has separate fresh correctness/reproducibility evidence; the long-run binary
hash is not presented as a hash of the final release binary.

The laptop was shared and existing services were left running. Local correctness
and packaging checks used CPUs 14–19 during the later measurements, outside the
benchmark's affinity set. Shared power, thermals, memory, and storage still mean
this is not an isolated capacity estimate. Record power transitions from telemetry;
do not infer uninterrupted AC from only the start/end state.

## Reproduction

Use the Go version pinned in the root module, Python 3.12, and Poppler. The existing
benchmark setup generates disposable identities and synthetic reports. Private
keys stay under ignored `work/`; never publish them.

```sh
python3 -m venv benchmark/.venv
benchmark/.venv/bin/pip install -r benchmark/requirements.lock
benchmark/.venv/bin/python benchmark/scripts/prepare.py
mkdir -p benchmark/work
go build -o benchmark/work/pdf-signer ./cmd/pdf-signer
(cd benchmark/implementation/runner && go build -o ../../work/tool-bench .)
benchmark/.venv/bin/python benchmark/implementation/compatibility.py \
  --binary benchmark/work/pdf-signer --output benchmark/work/compatibility.json
benchmark/.venv/bin/python benchmark/implementation/performance.py \
  --runner benchmark/work/tool-bench --binary benchmark/work/pdf-signer \
  --results benchmark/work/new-performance-results
```

Render the findings from a completed result directory with:

```sh
python3 benchmark/implementation/summarize.py \
  --results benchmark/work/new-performance-results \
  --output benchmark/work/new-findings.md
```

The result directory must be new. Choose `--affinity` for the machine being tested;
the default mask is specific to this laptop. `--seconds`, `--warmup`, `--endurance`,
and `--cli-jobs` can shorten a smoke check, which must not be labeled a full trial.
`prepare.py` refreshes synthetic corpus metadata; it does not rerun or replace the
original throughput trials. Performance outputs use a separate directory.

## Acceptance and remaining work

The signing-only median is compared with 90% of the fresh adapter median. Falling
below that budget requires investigation, not silent removal of checks. Enabled
verification and durable storage have separate costs and are not evaluated against
that signing-only threshold. Historical 1,643/s adapter results use a different
publication path and are not a direct regression baseline.

The first corpus is synthetic. Actual customer-generator documents, larger/image
workloads, intended trust chains, key providers, storage durability, and repeated
verified/durable trials remain necessary before production capacity claims.
