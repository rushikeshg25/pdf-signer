# PDF signer: implementation status and next steps

Updated 14 December 2026. **The first local Go CLI is implemented.**
It uses pinned Digitorus pdfsign 1.0.0. The original cross-engine benchmark remains
unchanged under `benchmark/results`; implementation evidence is separate under
[`benchmark/implementation`](../benchmark/implementation/README.md).

## Delivered

| Milestone | Implemented behavior | Evidence and remaining boundary |
| --- | --- | --- |
| Compatibility | Classic xrefs, xref streams, object streams, forms, rotations; explicit negative cases | Five synthetic input classes pass two validators and all-page render comparison. Actual customer-generator inputs remain untested. |
| Single-file CLI | RSA/SHA-256 invisible approval signature; identity reuse; default output verification; atomic no-replace publication | Cryptographic integrity, source preservation, alias/collision behavior, injected write/close/sync failures. Local trust checks are not public-reader trust. |
| Batch execution | Streaming JSONL; bounded jobs/results; configurable workers; cancellation; fixed-size histogram | Unit, concurrency, and real-process signal tests. Per-worker PDF buffers still depend on input structure. |
| Performance | Matched engine comparisons; separate verification/durability modes; finite CLI worker trials; sustained run | Raw source/binary hashes, telemetry, validation counts, and limitations are published with the findings. |
| Local packaging | Exact-toolchain deterministic builds, checksums, upstream notices, Linux/macOS CI | Local artifact reproducibility and CI outcomes are recorded in the delivery evidence. No public binary release is implied. |

The [usage guide](USAGE.md) is the current command contract:

```sh
pdf-signer sign --input input.pdf --output signed.pdf \
  --key signing-key.pem --cert signing-chain.pem
pdf-signer batch --manifest jobs.jsonl --workers 4 \
  --key signing-key.pem --cert signing-chain.pem
```

The default verifies the generated signature before publication. `--verify=false`
is an explicit signing-only mode, measured separately. `--durable` syncs both the
file and containing directory. Existing paths are never replaced. A sync failure
after publication is reported with `published: true` and an error.

The implementation accepts unencrypted PKCS#8/PKCS#1 RSA keys from 2048–8192 bits,
with RSA-2048 used for independent benchmark evidence. It checks key/certificate
binding, validity, signing usage, unsupported critical extensions, and adjacent
issuer signatures. It does not establish an external trust anchor, check revocation,
fetch certificate URLs, issue timestamps, or claim PAdES conformance.

The repository was deliberately kept small: one local CLI and internal packages
for identity, input checks, signing/verification, publication, manifests, and batch
execution. The comparison runner is a separate development module. No HTTP service,
database, distributed queue, or key-management service was added.

## Documentation and reliability follow-up

The follow-up adds a [documentation index](README.md), an executable synthetic
quickstart, command/JSON references, signing internals, and operational recovery
guides. Batch summaries now report overall status and whether manifest parsing
reached EOF; zero failed jobs alone no longer resembles successful completion.
Cancelled jobs also prevent an overall successful result.

Regression coverage checks malformed leading PEM blocks, invalid UTF-8 manifests,
the exact 64 KiB line boundary, malformed PDF field types, help routing, foreign
Go workspaces during release builds, and Python optimization of evidence checks.
CI adds Python regressions, guide links, and quickstart validation. These changes
have fresh correctness checks; the long performance results remain measurements
of their recorded earlier source, not a new throughput claim for this follow-up.

## Next: establish real product requirements

1. Obtain publishable or private-local samples from the actual PDF generator.
   Include the largest expected documents, forms, fonts, images, and unusual layouts.
   Run the same independent validation and rendering checks. Do not publish customer
   material in this public repository.
2. Establish the required signer identity and reader policy: trusted certificate
   chain, revocation policy, timestamp needs, and signing profile. If HSM/KMS support
   is required, test its sessions, concurrency limits, retries, and latency before
   treating it as interchangeable with the current local RSA key.
3. Establish representative file volume, arrival pattern, deadline, storage, and
   maximum input sizes. Select worker count using that workload. A small synthetic
   report rate is not a production SLA.
4. Validate the intended output filesystem's hard-link and sync semantics. Define
   audit retention, access controls, and private-key lifecycle outside the CLI.
5. For hostile uploads, add enforced process/resource isolation and hard deadlines
   before exposure. Input byte limits alone do not prevent decompression or parser
   resource exhaustion. Current inputs and parent directories must be trusted.

## Performance follow-up

The matched signing-only regression budget remains 90% of a freshly rerun adapter
median. It is an investigation trigger, not a universal speed target. Both variants
must use matching input/key/affinity/storage semantics; historical 1,643/s results
are not a fixed threshold on a shared laptop.

The new harness distinguishes engine throughput from the actual CLI's finite-batch
throughput. It also distinguishes cached, verified, and durable output. Independent
validation covers retained outputs; built-in verification covers every operation
only in the enabled modes. See the published findings for exact counts and hashes.

Further comparisons should repeat verified and durable modes, include larger and
image-heavy PDFs, and use sustained unique-output creation on the intended storage.
The finite unique-output CLI tests do not replace long storage-capacity tests.
A comparable OpenPDF endurance run is still needed if sustained cross-engine
throughput becomes the selection criterion. It was not added to this Go feature.

## Deferred until required

- Visible stamps, multiple signers, preservation of existing signatures, encrypted
  PDFs, XFA, timestamps, and archival signing profiles need dedicated support.
- HTTP uploads, authentication, quotas, and request queues require a service use case.
- Multiple machines or distributed jobs require an agreed volume/deadline that the
  measured single-host design cannot meet after storage and key-provider tuning.
- PDF generation and email delivery remain separate workloads.

Revisit Go versus OpenPDF if required real documents or profiles fail, or matched
measurements show another engine better meets the actual requirements. The original
small-report ranges overlapped; the choice was supported by Go's memory use and
packaging as well as throughput.
