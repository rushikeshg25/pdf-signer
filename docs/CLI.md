# Command reference

Run commands from any working directory. Command-line file paths are relative to
that directory. Paths *inside* a batch manifest are relative to the manifest's
directory. No command accepts positional file arguments.

```text
pdf-signer sign [options]
pdf-signer batch [options]
pdf-signer demo [options]
pdf-signer version
pdf-signer help [sign|batch|demo]
```

`--help` and `-h` show root help. `sign --help` and `batch --help` show command help.
Unknown commands/topics, extra root-help arguments, and extra version arguments
return code 2.
`version` prints the embedded build version; a normal development build prints `dev`.

## Shared signing options

| Option | Default | Meaning |
| --- | --- | --- |
| `--key PATH` | Required | One unencrypted PKCS#8 or PKCS#1 RSA private key in PEM |
| `--cert PATH` | Required | Matching leaf-first certificate chain in PEM |
| `--max-bytes N` | 67108864 | Positive maximum input file size in bytes |
| `--verify=true` | `true` | Verify the generated output before publication |
| `--durable=false` | `false` | Sync output file and containing directory when true |

Use `--verify=false` to opt out of built-in output verification. Use `--durable`
or `--durable=true` to enable durable completion. Boolean values must use `=`:
`--verify false` is not supported. Omitting verification is an explicit caller
policy choice, not the default performance setting.

Identity inputs are regular files no larger than 1 MiB each. A certificate chain
contains at most 16 certificates. The accepted RSA size is 2048–8192 bits; the
independent benchmark uses RSA-2048. Keys/certificates with malformed leading PEM
blocks are rejected rather than skipping to a later block. See [usage](USAGE.md)
for the certificate checks and trust boundary.

## `sign`

| Option | Meaning |
| --- | --- |
| `--input PATH` | Required regular unsigned, unencrypted PDF |
| `--output PATH` | Required new output path in an existing directory |

```sh
pdf-signer sign --key key.pem --cert chain.pem \
  --input report.pdf --output signed/report.pdf --durable
```

An existing file, directory, or symlink at the output path causes failure. Input
and output must differ. Output uses a private temporary file and no-replace hard-link
publication. Read [operations guidance](OPERATIONS.md) for filesystem requirements.

## `batch`

| Option | Default | Meaning |
| --- | --- | --- |
| `--manifest PATH` | Required | Regular UTF-8 JSONL file; stdin is unsupported |
| `--workers N` | `min(GOMAXPROCS, 4)` | 1–64 concurrent signers |
| `--max-jobs N` | 1000000 | Positive maximum number of admitted jobs |

Each nonempty line is exactly one object with string fields `input` and `output`.
Duplicate/unknown fields, empty/NUL paths, malformed JSON, and invalid UTF-8 fail
validation. A line may contain at most **65,536 payload bytes**, excluding LF or
CRLF. Blank lines count toward physical line numbers but do not become jobs.

An empty manifest succeeds as a zero-job batch. A malformed later line or a job
limit error does not undo earlier outputs. Jobs must be independent; do not use
one job's output as another job's input. Completion order is unspecified.

## Exit codes and streams

| Code | Meaning |
| --- | --- |
| 0 | Success, including an empty batch, help, or version |
| 1 | Signing, input validation, manifest processing, publication, or result-write failure |
| 2 | Invalid arguments, identity, or initial manifest setup |
| 130 | SIGINT/SIGTERM cancellation |

Stdout carries JSON file/summary records for signing and plain version text for
`version`. Stderr carries help and diagnostics. Setup failures may produce no JSON.
A broken stdout pipe returns failure and stops new batch admission; completed
outputs remain. A forced kill can leave no final summary.

Read [the JSON contract](JSON-OUTPUT.md) before integrating with a scheduler.

## `demo`

`pdf-signer demo` serves the embedded demo at `127.0.0.1:8080`. Use `--listen`
to choose another loopback address/port. It generates a disposable identity and
does not accept `--key` or `--cert`. See the [demo guide](DEMO.md) for its separate
upload limits, test-identity policy, and server lifecycle.

## `healthcheck`

`pdf-signer healthcheck` probes `http://127.0.0.1:8080/healthz` with a two-second
timeout. `--url` accepts only an HTTP loopback `/healthz` endpoint. Exit 0 means
ready; exit 1 means unavailable/unhealthy; exit 2 means invalid arguments.
The container uses this command without needing a shell or curl.
