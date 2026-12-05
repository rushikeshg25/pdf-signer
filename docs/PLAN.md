# PDF signer: implementation plan

Updated 5 December 2026. Status: **proposed implementation; benchmark phase complete**.
The benchmark runners exist. The standalone signing tool does not exist yet.

## Decision and evidence

Start with a small Go command-line tool using pinned Digitorus pdfsign 1.0.0.
The [benchmark findings](../benchmark/BENCHMARK.md) support this choice for our
synthetic 20-page reports: 1,642.71 operations/s confirmation median and 66.5 MiB
peak sampled RSS. OpenPDF reached 1,584.99/s; the 3.6% gap and overlapping ranges
do not establish decisive throughput superiority. Go's memory use and single-binary
packaging strengthen the choice. Keep OpenPDF as a fallback candidate.

The separate Go endurance run completed 2,407,759 operations in 1,800.09 timed
seconds, at 1,337.57/s. It began on AC and ended on battery. It is neither an AC-only
capacity estimate nor a sustained comparison with the other engines.

**First measurable outcome:** a CLI that signs an explicitly supported PDF corpus,
preserves inputs, publishes only complete outputs, and produces signatures that
pass pyHanko and Poppler verification. Speed is accepted only after correctness.

## Scope of the first version

- Local batch processing in one persistent process, with a bounded worker pool.
- One invisible approval signature per unsigned, unencrypted input PDF.
- SHA-256 with an RSA key; RSA-2048 is the benchmark baseline. Declare the exact
  supported key formats and sizes after compatibility tests.
- Load and validate a caller-supplied PEM key and X.509 certificate chain once.
  Check that the key matches the certificate, plus relevant validity and key-usage
  constraints. Local checks do not establish a reader's trust or revocation status.
- File input/output, explicit overwrite policy, per-file machine-readable results,
  nonzero exit status if any requested item fails, and graceful cancellation.
- Separate output locations; never sign in place or silently replace existing files.

Initially reject encrypted inputs, existing signatures, certification restrictions,
and unsupported PDF structures with explicit errors. Do not silently remove them
or claim preservation. Expand supported input classes only after dedicated tests.
Actual-generator PDFs, identity provider, timestamp needs, and storage requirements
remain product inputs to establish before a production release.

## Milestones and completion gates

### 1. Establish the compatibility contract

Build a small, versioned corpus covering classic cross-reference tables, cross-reference
streams, object streams, forms, rotated pages, and documents from the intended PDF
generator. Add malformed, truncated, encrypted, already-signed, and restricted inputs
as explicit negative or deferred cases. Record which combinations are supported.
Use synthetic or publishable documents in the public repository.

**Gate:** every supported fixture signs and passes both validators with explicit test
trust, expected algorithms, and complete current-revision coverage. Test changed
content, altered CMS, truncation, and an appended unsigned revision separately.
Check rendering for every supported fixture; test certificate mismatch and expiry.
If required generator outputs fail, evaluate OpenPDF before building more on Go.

### 2. Deliver the single-file CLI

Suggested layout: `cmd/pdf-signer/` for arguments and exit status;
`internal/signing/` for the library adapter; `internal/output/` for safe file
publication; `benchmark/` remains independent; `docs/` keeps this plan and explainer.
Start with direct functions; introduce interfaces only at tested boundaries.

Proposed command shape, **not available yet**:

```sh
pdf-signer sign --input input.pdf --output signed.pdf \
  --key signing-key.pem --cert signing-chain.pem
```

Write to a temporary file in the destination filesystem. Handle signing, write,
close, and validation failures before publishing the final path. Use a no-replace
publication primitive when overwrite is disabled; a check followed by plain rename
is not sufficient under concurrent writers. Reject input/output aliases, including
same-file and symlink cases, with tests. Clean up only temporary files owned by the job.

Define two explicit storage policies: cached completion, and durable completion.
For durable local storage, sync the temporary file before publication and sync the
containing directory afterward where supported. Report unsupported durability or
sync failures rather than silently falling back. Measure both modes separately.

**Gate:** valid signatures and unchanged source files; no partial final files after
injected signing/write/close/sync failures; safe collision and cancellation behavior.
Verify certificate chains using the intended reader policy before claiming reader trust.

### 3. Add bounded batch execution

Load the identity once. Give each worker its own document state and output path.
Stream a manifest through a bounded in-memory channel; do not load all PDF contents
or all latency samples into memory. Record per-file status and elapsed time in JSONL.
Use a bounded latency histogram for summaries and record its precision.

Expose worker count; begin tuning at 1, 2, 4, and 8 workers. Eight was best for Go
on the measured small corpus, not a universal default. Apply byte/file limits and
backpressure. Stop admitting new files on cancellation, drain or abort current
work according to the documented policy, and distinguish incomplete items from success.
Do not promise a hard parse timeout until the library supports cancellation; use
process isolation later if untrusted-input requirements demand enforced timeouts.

**Gate:** race detector and repeated collision/cancellation tests pass; batch size
does not cause unbounded metadata growth; per-file errors remain attributable;
every retained test output passes independent verification.

### 4. Rebenchmark the actual tool

Compare the new CLI against the pinned Go adapter in alternating or shuffled trials
under the same input, key, output semantics, affinity, and power conditions. Run at
least three repetitions, 30-second warm-up, and at least 30 seconds measured.
Publish raw results, ranges, p50/p95/p99, RSS, CPU, bytes written, and exact versions.
Use a new result label/directory; preserve the original reference measurements.

**Proposed regression gate:** investigate if median throughput falls below 90% of
the freshly rerun adapter baseline in matched cached-output mode. This threshold
is an engineering budget, not an observed result or a production SLA. Do not use
the historical 1,643/s number as a fixed pass/fail target on a shared laptop.

Repeat a 30-minute trial with power state recorded throughout, plus a comparable
OpenPDF endurance run if sustained throughput remains the selection criterion.
Measure unique output creation, durable writes, and verify-every-output modes
separately. Report whether validation is inside the timed boundary. Use bounded
instrumentation to distinguish engine memory from measurement storage.

**Gate:** no signing errors on the accepted corpus, all retained outputs verified,
no unexplained memory growth after bounded instrumentation, and any performance
regression explained or fixed. Preserve slow trials and failed runs as evidence.

### 5. Package a local release; then choose production requirements

Add reproducible builds, checksums, dependency/license notices, CI for compatibility
and failure behavior, and a usage guide. Keep private keys out of the repository,
logs, command-line password arguments, and reports. Use test identities only in CI.

**Gate:** a fresh checkout can build, sign, and independently verify documented
samples; unsupported input behavior and durability limits are documented.

Before production integration, decide the actual key provider and trust chain,
revocation policy, timestamp/profile requirements, input limits, and audit retention.
An HSM or KMS changes session handling, concurrency limits, latency, and retry
behavior; rebenchmark with that provider. Do not assume the current adapter supports
every provider through an interchangeable interface without testing it.

## Deferred until there is a concrete requirement

- HTTP uploads, authentication, quotas, and request queuing: only if callers need a service.
- Distributed jobs or multiple machines: only if the measured single-host tool misses
  an agreed volume/deadline after storage and key-provider limits are understood.
- Visible stamps, multiple signers, PAdES profiles, timestamps, and archival validation:
  require profile-specific implementation, validation, and fresh measurements.
- PDF generation and email delivery: remain separate workloads, as in the source blog.

## Revisit the engine choice when

Required real PDFs fail compatibility, the required signing profile is unsupported,
or matched trials show another implementation meets the actual latency, memory,
durability, and throughput requirements better. A basic detached CMS signature is
not by itself proof of PAdES conformance or universal reader trust.

## Immediate next action

Implement milestone 1's compatibility fixtures and checks, then milestone 2's
single-file CLI. This plan does not mark those implementation steps as completed.
The [interactive explainer](pdf-signing-explained.html) connects the design to the
signature mechanism and the measured evidence.
