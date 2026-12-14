# Measure and tune signing throughput

Start with verification enabled and one worker. Increase workers only while
throughput improves and memory, latency, and storage use stay acceptable. A worker
can hold PDF parsing/signing buffers; the bounded queue does not make total memory
independent of document size or structure.

## Choose the measurement that answers your question

| Question | Measurement | Main limitation |
| --- | --- | --- |
| Did the engine regress? | Matched adapter and tool trials | Excludes CLI startup, manifest parsing, and JSON output |
| How fast is my complete batch? | External process wall time with unique outputs | Includes startup; depends on workload and output consumer |
| How fast is admitted batch processing? | Final summary `successful_docs_s` | Excludes identity loading before the batch starts |
| What survives a crash? | Verified `--durable` runs on intended storage | File and directory sync depend on filesystem behavior |
| Does memory grow over time? | Sustained RSS samples and time windows | Samples can miss peaks; RSS excludes page cache |

The CLI's histogram percentiles are bucket upper bounds, not exact sample
percentiles. They include reported durations for unsuccessful jobs. Read both
failure counters and completion status before interpreting a throughput number.
An aborted manifest can report high throughput for a small successful prefix.

## A practical tuning sequence

1. Use representative PDFs and a disposable test identity. Record sizes, page
   counts, generators, and structural features. Keep confidential inputs private.
2. Establish correctness with default verification and an independent validator.
   Save tool, dependency, source, and input versions alongside the result.
3. Run workers 1, 2, 4, and 8 with the same inputs and a fresh destination for each
   trial. Keep the output consumer equally fast in each run. Repeat and vary order.
4. Measure wall time, successful output count, memory, CPU, and storage behavior.
   The tool refuses to overwrite files; do not reuse an output directory as though
   an immediate collision were a signing measurement.
5. Run the chosen setting long enough to expose temperature, power, memory, and
   storage effects. Use the actual durability policy and retain unique files if
   that is how the application operates.

More workers can increase contention, buffered memory, and directory operations.
Use fewer workers for larger PDFs. A slow stdout consumer also applies backpressure
to batch processing. There is no universally optimal worker count.

`--verify=false` measures a different safety policy. Use it only for a separately
labeled experiment; do not present that rate as default verified throughput.
Likewise, a warm signing engine, a new CLI process per PDF, and a long-lived batch
have different startup costs.

## Existing evidence and its limits

The [published findings](../benchmark/implementation/FINDINGS.md) report about
1,221 signing-only PDFs/s versus 1,220 for the matched adapter, and about 809
verified PDFs/s in a 30-minute engine run. These are historical measurements of
the recorded source and binary on one shared laptop. They are not measurements
of every later commit. The short actual-CLI runs are burst measurements.

The sustained harness removes and reuses worker-owned output slots. It does not
measure the directory growth or retained-storage cost of millions of unique
outputs. Only retained outputs received independent validation; the tool's own
verification ran on every verified-mode operation.

Follow the [benchmark protocol](../benchmark/implementation/README.md) for commands,
warmup, alternating trials, CPU affinity, power telemetry, and source hashes.
Choose an affinity mask that exists on the test machine. Short smoke runs are
useful for checking the harness but must not be labeled full benchmark evidence.
The findings generator rejects runs that do not meet its full-protocol gates,
including when Python runs with optimization enabled.

The original [four-engine comparison](../benchmark/BENCHMARK.md) uses different
publication semantics. Keep its results separate from regression measurements.
