# pdf-signer

A local Go CLI for signing PDF files with RSA/SHA-256. It supports single files and
streaming batches, verifies signatures before publishing by default, and never
replaces an existing output.

## Try the Liquid Glass demo UI

```sh
go build -trimpath -o work/pdf-signer ./cmd/pdf-signer
work/pdf-signer demo
```

Open **http://127.0.0.1:8080**, try the sample PDF, sign it, and download the
verified result. The UI creates a disposable test identity; no key setup is needed.
Select **Verify PDF** to upload an already signed file and check its signature
integrity, document coverage, and certificate details, then export a JSON report.
Certificate trust and revocation are not checked.
Read the [demo guide](docs/DEMO.md) for limits and presentation steps.

With Docker, run `docker compose up --build --wait` and open the same address.
The [Docker guide](docs/DOCKER.md) covers startup, limits, and container CLI use.

## Start here

New to PDF signing? Follow the [first-signature walkthrough](docs/QUICKSTART.md)
with a synthetic PDF and disposable test certificate.

Use **Go 1.27.4**, as pinned in [go.mod](go.mod), on Linux or macOS. Output directories
must exist. Supply an unencrypted PKCS#8 or PKCS#1 RSA key and its matching,
leaf-first PEM certificate chain.

```sh
mkdir -p work
go build -trimpath -o work/pdf-signer ./cmd/pdf-signer
work/pdf-signer sign --input input.pdf --output work/signed.pdf \
  --key /path/to/signing-key.pem --cert /path/to/signing-chain.pem
```

For batch work, create `jobs.jsonl`. Paths are relative to the manifest directory:

```jsonl
{"input":"reports/a.pdf","output":"signed/a.pdf"}
{"input":"reports/b.pdf","output":"signed/b.pdf"}
```

```sh
mkdir -p signed
work/pdf-signer batch --manifest jobs.jsonl --workers 4 \
  --key /path/to/signing-key.pem --cert /path/to/signing-chain.pem \
  > work/results.jsonl
```

Stdout contains JSON records; diagnostics go to stderr. Check the exit code and
final batch summary. `status: "ok"` with `manifest_complete: true` means the batch
finished successfully. Failed or interrupted batches keep any files already
published. [Usage and failure behavior](docs/USAGE.md) explains safe retries.

## What the tool guarantees

- One invisible approval signature on an accepted unsigned, unencrypted input.
- Source files stay unchanged; output publication is atomic and refuses collisions.
- Default verification checks signature integrity, the expected signer certificate,
  and coverage of the entire current PDF revision.
- Bounded job/result queues, a reused signing identity, and fixed-size latency
  histograms. PDF buffers still depend on document structure and worker count.
- Optional `--durable` completion syncs the output and its containing directory.

Use **trusted local PDFs and directories**. The 64 MiB default input limit does
not bound decompression, memory use, or parser CPU time. This is not an upload
sandbox. Reader trust still depends on the supplied certificate and the reader's
policy; the CLI does not establish public trust, check revocation, or add timestamps.
See the [tested compatibility contract](benchmark/implementation/COMPATIBILITY.md).

## Performance evidence

These are synthetic 20-page reports on a shared laptop, not a production SLA:

| Measurement | Result | Boundary |
| --- | ---: | --- |
| Matched signing-only engine median | 1,221 PDFs/s | Output verification disabled; three trials |
| Matched adapter median | 1,220 PDFs/s | Same library and atomic publication; three trials |
| Verified engine, 30 minutes | 809 PDFs/s | 1,456,772 measured operations; verification enabled |
| Sustained peak sampled RSS | 41.6 MiB | Engine process; excludes filesystem page cache |

All 2,624 retained performance outputs passed independent validation. Intermediate
slot outputs were not all independently checked. The short actual-CLI batches,
durable mode, power trace, and source/binary hashes are reported separately in
[the findings](benchmark/implementation/FINDINGS.md) and
[reproduction instructions](benchmark/implementation/README.md).

The [offline verification allocation check](benchmark/verification/README.md)
measures the separate upload-verification path on a 4 MiB synthetic PDF.

The [original four-engine comparison](benchmark/BENCHMARK.md) is historical
evidence. Its Go/OpenPDF ranges overlapped and its output semantics differ from
the new tool measurements. Do not compare their headline rates as a regression test.

## Learn, build, and verify

- [Documentation index](docs/README.md): command reference, JSON contract, internals, and operations.
- [Usage guide](docs/USAGE.md): commands, identity policy, limits, cancellation, and durability.
- [Build and verification guide](docs/BUILDING.md): deterministic archives and checksums.
- [Interactive signing explainer](docs/pdf-signing-explained.html): download the HTML and open it locally.
- [Implementation status and next steps](docs/PLAN.md): delivered scope and production requirements.

```sh
go test -race ./...
go vet ./...
```

Linux/macOS CI runs those checks, reproducible builds, and independent PDF checks
on Linux. The root contains the CLI; `benchmark/` contains separate runners and
evidence. Only synthetic documents and public test certificates are published.
Private keys, dependencies, and generated work files stay outside Git.

Original code is [MIT licensed](LICENSE). Packaged binaries include
[upstream notices](THIRD_PARTY_NOTICES.md) and the corresponding license texts.
