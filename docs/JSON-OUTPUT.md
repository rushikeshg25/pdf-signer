# JSON output contract

Signing commands write one JSON object per line to stdout. Diagnostics are separate
on stderr. Ignore unknown fields when reading records so additive fields do not
break callers. The `type` discriminator identifies the record shape.

A single-file command writes one file record. A batch writes one file record for
each admitted job, then one summary if stdout remains writable. A process exit
code and the final summary are both part of the completion contract.

## File records

| Field | Type | Meaning |
| --- | --- | --- |
| `type` | string | `file` |
| `line` | integer, batch only | One-based physical manifest line |
| `input`, `output` | strings | Paths used by the signer; not guaranteed absolute |
| `status` | string | `ok`, `error`, or `cancelled` |
| `error` | optional string | Human-readable failure explanation; wording is not a stable API |
| `published` | boolean | A complete output was installed at the requested path |
| `verified` | boolean | Built-in output integrity/coverage verification completed |
| `bytes` | integer | Generated output size when known; zero can mean not reached |
| `certificate_sha256` | string | Lowercase hex SHA-256 fingerprint of signer certificate DER |
| `duration_ms` | number | Job wall time, including enabled verification/sync |

Illustrative success excerpt; actual records include every required field above:

```json
{"type":"file","line":2,"input":"reports/a.pdf","output":"signed/a.pdf","status":"ok","published":true,"verified":true}
```

Treat the flags separately. Verification can finish before cancellation prevents
publication, yielding `verified: true` and `published: false`. A directory-sync
failure can yield `published: true` and `status: "error"`. With `--verify=false`,
a successful file has `verified: false` by design. Reporting failure can leave a
valid published file even when no record reaches the caller.

## Batch summaries

| Field | Type | Meaning |
| --- | --- | --- |
| `type` | string | `summary` |
| `status` | string | Overall `ok`, `error`, or `cancelled` |
| `error` | optional string | Aggregate failure explanation |
| `manifest_complete` | boolean | Parser reached normal EOF, rather than stopping on an error/limit/cancellation |
| `admitted` | integer | Jobs accepted into the pool and accounted for in the summary |
| `succeeded`, `failed`, `cancelled` | integers | Outcomes of admitted jobs |
| `elapsed_s` | number | Batch wall time, excluding identity setup |
| `successful_docs_s` | number | `succeeded / elapsed_s` |
| `p50_upper_ms`, `p95_upper_ms`, `p99_upper_ms` | numbers | Approximate latency upper bounds for all admitted jobs |

The count invariant is `admitted = succeeded + failed + cancelled`. Unread entries
are not admitted and are not counted as successes. `manifest_complete: true` alone
does not establish success: jobs may fail after the entire manifest was read.
Check `status: "ok"`, `manifest_complete: true`, and exit code 0 for a successful
batch. A missing summary means completion was not established.

For example, a malformed first line returns exit code 1 and a summary shaped like:

```json
{"type":"summary","status":"error","error":"manifest line 1: invalid job object","manifest_complete":false,"admitted":0,"succeeded":0,"failed":0,"cancelled":0}
```

This is also an excerpt; timing fields are omitted here. Zero failed *jobs* does
not mean a malformed manifest succeeded. That distinction is why the summary
contains an explicit status and EOF indicator.

## Timing and compatibility

File latency includes failures and cancellation. Histograms use 512 fixed counters,
not retained samples. Positive values above one microsecond use buckets at most
10% wide; quantiles report upper bounds, not exact observations. Empty batches
report zero quantiles. Slow result consumers reduce batch throughput through
backpressure; key loading occurs before the batch timer starts.

`status`, `error`, and `manifest_complete` were added to summaries in the reliability
follow-up. Older benchmark artifacts lack these fields and remain unchanged as
historical evidence. Treat missing fields in old records as unknown. Never infer
successful completion from `failed: 0` alone.

Do not log private keys. Result records do contain input/output paths and the
certificate fingerprint, so apply appropriate access and retention rules to logs.
The canonical structures are [CLI records](../internal/cli/cli.go) and
[batch summaries](../internal/batch/run.go).
