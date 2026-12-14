# Using pdf-signer

`pdf-signer` signs trusted local PDF files with one invisible RSA/SHA-256 approval
signature. It reads an unencrypted PEM private key and a leaf-first certificate
chain once per process. It never replaces an existing output.

## Build and sign

Use the Go version pinned in `go.mod`:

```sh
mkdir -p work
go build -trimpath -o work/pdf-signer ./cmd/pdf-signer
work/pdf-signer sign --input report.pdf --output signed-report.pdf \
  --key /path/to/signing-key.pem --cert /path/to/signing-chain.pem
```

The destination directory must already exist. New files use mode `0600` on Unix.
The key must be unencrypted PKCS#8 or PKCS#1 RSA, between 2048 and 8192 bits.
RSA-2048 is the independently tested benchmark identity. The certificate must
match the key, be currently valid, and explicitly allow digital signatures or
content commitment. Certificates with unsupported critical extensions are rejected.
Adjacent issuer signatures and chain ordering are checked. This is not full PKI
path validation, external trust, or revocation validation. A certificate file may
contain at most 16 certificates; each identity input is limited to 1 MiB.

Default output verification checks the generated signature against that exact
certificate, SHA-256/RSA, detached CMS, and complete current-revision coverage.
It happens before the final path appears. A reader still needs its own trusted
certificate chain and validation policy. The tool does not fetch OCSP, CRLs, or
other network resources. It does not claim timestamps or PAdES conformance.

For disposable experiments only, create a self-signed identity:

```sh
umask 077
openssl req -x509 -newkey rsa:2048 -noenc -days 1 \
  -keyout work/test-key.pem -out work/test-cert.pem -subj '/CN=TEST ONLY' \
  -addext 'keyUsage=critical,digitalSignature,nonRepudiation'
```

Do not commit private keys. A self-signed test identity does not establish public
reader trust. This version does not accept encrypted keys, password arguments,
HSMs, KMS services, or external signing providers.

## Batch processing

Create a JSONL manifest containing independent jobs:

```jsonl
{"input":"reports/a.pdf","output":"signed/a.pdf"}
{"input":"reports/b.pdf","output":"signed/b.pdf"}
```

```sh
work/pdf-signer batch --manifest jobs.jsonl --workers 4 \
  --key /path/to/signing-key.pem --cert /path/to/signing-chain.pem
```

Paths are relative to the manifest's directory. Absolute paths also work. The
manifest must be a regular file; stdin and named pipes are not supported.
Blank lines are allowed. Field names are exactly `input` and `output`; unknown
fields, duplicate fields, missing paths, invalid UTF-8, and lines over 64 KiB are
rejected. The byte limit excludes the LF or CRLF terminator.
Do not make one job depend on another job's output: completion order is concurrent.

Workers default to the smaller of four and Go's available processor count.
`--workers` accepts 1–64. The pool queues at most two jobs and two results per
worker. `--max-jobs` defaults to 1,000,000; exceeding it fails the batch after
already admitted jobs finish. The entire manifest and all timing samples are
never retained. Each worker still buffers PDF data inside the signing library.

`--max-bytes` defaults to 67,108,864 bytes per input PDF. This is an input-file
limit, not a decompressed-memory or CPU-time limit. Memory also depends on worker
count, PDF structure, and verification. Use trusted local inputs and directories;
this version does not sandbox hostile PDFs or defend against a hostile process
changing parent directories or source bytes during signing. A size/mtime check
catches ordinary concurrent input edits, not every adversarial change.

## Results and failures

Stdout contains one JSON object per completed file. Batch records can arrive out
of manifest order; `line` identifies the original physical line. A final object
with `type: "summary"` reports admitted, successful, failed, and cancelled counts.
It also includes `status`, an optional `error`, and `manifest_complete`. A malformed
manifest can have zero failed jobs; check the overall status and EOF indicator.
Diagnostics go to stderr. Result paths may contain sensitive names, so callers
must choose where they store stdout and stderr.

Key file-result fields:

| Field | Meaning |
| --- | --- |
| `status` | `ok`, `error`, or `cancelled` |
| `published` | A complete output was installed at the requested path |
| `verified` | Built-in integrity and coverage checks completed successfully |
| `error` | Failure explanation, if present |
| `certificate_sha256` | SHA-256 fingerprint of the supplied signer certificate |
| `duration_ms` | Wall time for this job, including enabled verification and sync |

The summary's `successful_docs_s` covers batch reading, signing, and result emission,
but excludes initial key loading. Latency summaries include all admitted jobs,
including failures. `p50_upper_ms`, `p95_upper_ms`, and `p99_upper_ms` are histogram
bucket upper bounds: buckets are at most 10% wide above one microsecond. These are
approximate quantiles, not exact percentile observations. Histograms occupy 512
counters regardless of job count.

| Exit code | Meaning |
| --- | --- |
| 0 | All requested operations completed successfully, or help/version succeeded |
| 1 | A job, manifest read, publication, or result-output operation failed |
| 2 | Arguments, identity, or initial manifest setup were invalid |
| 130 | The command was cancelled by SIGINT or SIGTERM |

A later malformed manifest line does not roll back earlier files. Repeated output
paths are competing jobs: at most one publishes, and the others fail. A reporting
failure can happen after a complete file was published. Inspect `published` when a
record is available; otherwise inspect the destination before retrying. Retrying
with the same existing destination will fail rather than overwrite it.

SIGINT/SIGTERM stop admission and cooperatively cancel admitted work. The process
drains admitted jobs and reports their outcomes while stdout remains usable.
Unseen manifest entries are not counted as admitted or successful. Parsing is not
interruptible at every point; there is no hard per-file timeout. A forced kill or
power loss may leave a private `.pdf-signer-*` temporary file. Normal cleanup only
removes files created by that operation.

## Cached and durable completion

By default, completion means the full file was closed and atomically published.
It does not mean the bytes survived a sudden power loss. `--durable` syncs the
temporary file before publication, then syncs the containing directory. A directory
sync error can therefore return `published: true` with `status: "error"`: the file
exists, but durability was not confirmed. The tool keeps that file.

Publication uses a hard link from a private temporary file in the same directory,
then removes the temporary name. This gives atomic no-replace behavior under
competing writers. The filesystem must support hard links; durable mode also
requires file and directory sync support. Failures are surfaced without a weaker
fallback. Linux is validated locally; macOS is covered by CI when that check passes.
Network and unusual filesystems need separate validation.

`--verify=false` skips built-in output verification and reports `verified: false`.
Use it only when the caller explicitly accepts signing-only completion and has an
appropriate independent validation policy. Performance findings label this mode
separately; it is not the default.

## Supported inputs and checks

See the [compatibility contract](../benchmark/implementation/COMPATIBILITY.md).
Encrypted PDFs, any existing signature fields, certification restrictions, XFA,
malformed structures, and excessive form nesting are rejected. Plain text forms,
rotations, classic xrefs, xref streams, and one object-stream fixture passed the
current synthetic corpus. Actual customer-generator documents remain untested.

```sh
go test ./...
go test -race ./...
go vet ./...
```

The [implementation benchmark](../benchmark/implementation/README.md) documents
independent validation and performance reproduction. [PLAN.md](PLAN.md) separates
implemented behavior from remaining production decisions.

See the [complete command reference](CLI.md) and [JSON output contract](JSON-OUTPUT.md)
for integration details. The [quickstart](QUICKSTART.md) uses only disposable test material.
