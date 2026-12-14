# Architecture and data flow

The CLI is one persistent local process. It loads an identity once, creates one
PDF document object per job, and publishes each finished output independently.
It uses the pinned Digitorus libraries for PDF/CMS signing rather than implementing
cryptographic primitives itself.

```mermaid
flowchart LR
    CLI[CLI arguments] --> ID[Load and check identity]
    ID --> INPUT[Single file or streaming manifest]
    INPUT --> POOL[Bounded workers]
    POOL --> CHECK[Check PDF input]
    CHECK --> SIGN[Write signature to private temporary file]
    SIGN --> VERIFY[Verify output by default]
    VERIFY --> CLOSE[Optional file sync and close]
    CLOSE --> LINK[Atomic no-replace publication]
    LINK --> SYNC[Optional directory sync]
    SYNC --> RESULT[JSON file result and batch summary]
```

## Package responsibilities

| Package | Responsibility |
| --- | --- |
| [cmd/pdf-signer](../cmd/pdf-signer/main.go) | Signal handling, stdout/stderr wiring, process exit |
| [internal/cli](../internal/cli/cli.go) | Arguments, shared flags, JSON records, exit-code mapping |
| [internal/identity](../internal/identity/identity.go) | Bounded PEM input, RSA/certificate checks, fingerprint, key precomputation |
| [internal/localfile](../internal/localfile/open.go) | Regular-file opening without blocking on named pipes |
| [internal/batch](../internal/batch/run.go) | Streaming admission, worker/result queues, completion status, latency histogram |
| [internal/signing](../internal/signing/engine.go) | Input contract, signing-library adapter, source stability check, output verification |
| [internal/output](../internal/output/output.go) | Private temporary file, no-replace publication, cleanup, durability reporting |

The benchmark runner is a separate module. It can exercise internal packages for
comparison, but it is not a second supported signing command.

## Ownership and concurrency

The loaded RSA identity is reused read-only. A worker owns its document, input
handle, and temporary output. Two jobs may read the same stable input. They must
not depend on each other's outputs. Competing output names are resolved by the
filesystem's atomic no-replace operation, not a shared in-memory path registry.

The producer reads one manifest line at a time. Job and result channels each hold
at most two entries per worker. One collector writes result records, so concurrent
workers cannot interleave JSON fragments. If result output fails, admission stops
and admitted work drains. This bounds queue metadata; the PDF library still
buffers document data, and verification also reads signed content into memory.

Each job contributes to a fixed-size histogram. No slice of all job latencies or
all PDF contents is retained by the scheduler. The summary distinguishes a parser
that reached EOF from a parser that stopped at an error or limit.

## Publication state matters

Before publication, signing/verification/file-sync/close failures leave no final
path. The no-replace hard link atomically makes the complete file visible. Removing
the private temporary name follows publication. In durable mode, directory sync
comes last. A failure after the link can therefore leave `published: true` while
the operation reports an error. Never interpret all errors as “no file exists.”

SIGINT/SIGTERM cancel cooperatively. SIGPIPE is ignored so stdout errors can reach
the drain/cleanup path. A forced kill is different: no cleanup or final summary
is guaranteed. [Operations](OPERATIONS.md) covers recovery.

## Boundaries to preserve

- Input size checks are not a parser sandbox or decompression-memory limit.
- Integrity with the pinned signer certificate is separate from reader trust.
- Offline signing intentionally skips revocation fetching; no TSA service is used.
- The input size/mtime check catches ordinary concurrent edits, not a hostile writer.
- Atomic publication assumes trusted parent directories and hard-link support.
- Cached completion and durable completion are separate storage contracts.

The [implementation plan](PLAN.md) records which production requirements remain
open. Add new services or providers only with a concrete caller and validation plan.
