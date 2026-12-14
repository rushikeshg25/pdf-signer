# Compatibility evidence

The first implementation accepts unsigned, unencrypted local PDFs and adds one
invisible RSA/SHA-256 approval signature. This is a tested subset, not a general
PDF conformance or reader-trust guarantee.

The generated corpus passed the actual CLI, pyHanko 0.38.2, and Poppler:

| Input | Result | Pages compared |
| --- | --- | --- |
| ReportLab classic xref | Signed and independently verified | 2 |
| ReportLab text form | Signed; existing field value preserved | 2 |
| ReportLab rotated pages | Signed and independently verified | 2 |
| pyHanko xref stream | Signed and independently verified | 1 |
| pyHanko compressed font object stream | Signed and independently verified | 1 |
| Password-encrypted PDF | Rejected, no output | — |
| Malformed PDF | Rejected, no output | — |
| Truncated PDF | Rejected, no output | — |

Every page of every accepted fixture rendered identically at 72 DPI before and
after signing. This checks that rendering path at that resolution; it does not
prove equivalence in every viewer. Original source bytes were unchanged.

Independent negative checks detected content changes and altered CMS signature
bytes. Truncated output failed validation. A well-formed appended unsigned revision
was distinguished from complete-current-file signature coverage. Signing an already
signed file was rejected. Unit tests additionally cover nested signature fields,
certification restrictions, XFA, malformed form fields, identity mismatch/expiry,
output aliases, collisions, cancellation, and injected publication failures.

pyHanko explicitly trusts a disposable self-signed **test** certificate. Poppler
runs with `-nocert` and establishes integrity only. Neither result means a public
reader trusts a user's identity. The tool's built-in verifier pins the supplied
certificate and checks integrity and coverage; it does not perform PKI trust or
revocation validation. Network certificate fetching is disabled during signing.

Reproduce from the repository root after building the CLI and installing the
benchmark Python dependencies and Poppler:

```sh
benchmark/.venv/bin/python benchmark/implementation/compatibility.py \
  --binary benchmark/work/pdf-signer \
  --output benchmark/work/compatibility-check.json
```

[Raw evidence](results/compatibility.json) includes the binary hash, source commit,
script hash, fixture hashes, validator results, and Python package versions.
Fixtures and private keys are created in a temporary ignored directory and removed
when the script exits. No customer files or private keys are published.

Still required for production: actual generator documents, representative font and
image variants, the intended certificate chain and reader trust policy, and any
required signing profile. Multi-signature preservation, encrypted PDFs, XFA,
timestamps, and PAdES archival profiles remain outside this version's scope.
