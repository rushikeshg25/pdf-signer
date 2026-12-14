# How this PDF signature works

A checksum detects a change when compared with a trusted original checksum. A
digital signature adds proof that the matching private key signed the data. Anyone
with the public key can verify the signature; that public key cannot create a new
valid signature for changed content.

## What goes into the PDF

The signer adds an invisible approval-signature field. Its signature dictionary
contains `/ByteRange`, which identifies the covered byte ranges, and `/Contents`,
which holds the encoded CMS signature. The certificate can travel inside CMS;
the private key never goes into the PDF.

The signer reserves space for `/Contents`, computes the final byte ranges, and
hashes the covered bytes. The reserved signature value is excluded from its own
hash. Otherwise inserting the signature would change the bytes being signed.
Our output verifier requires complete current-revision coverage with exactly the
expected signature gap.

## Hashes, attributes, and RSA

For this tool's CMS signatures, the covered PDF bytes are hashed with SHA-256.
That digest is placed in the signed `messageDigest` attribute. The signature
protects the DER encoding of the signed attributes, including content type and
message digest. Thus the signed value is not simply a raw PDF checksum. A verifier
must check both the attributes' signature and the attributes' connection to the
PDF bytes. This follows the CMS digest and verification process in
[RFC 5652, sections 5.4–5.6](https://www.rfc-editor.org/rfc/rfc5652.html#section-5.4).

This implementation uses RSA PKCS#1 v1.5 signatures with SHA-256. RSA verification
uses the public key to check a precisely encoded digest value. It is not general
“decryption with the public key,” and the verifier must check the encoding as well
as the digest. The scheme is specified in
[RFC 8017, section 8.2](https://www.rfc-editor.org/rfc/rfc8017.html#section-8.2).
The tool delegates that cryptographic work to its pinned libraries and Go crypto.

## Verification in this tool, step by step

1. Parse the generated PDF and require one detached approval signature.
2. Check `/ByteRange` types, boundaries, and complete-file coverage.
3. Confirm the excluded gap corresponds exactly to the signature `/Contents`.
4. Parse CMS and require one signer with the supplied certificate.
5. Check the expected SHA-256/RSA algorithms and signed content type.
6. Feed the covered bytes to CMS verification, which checks the content digest
   and cryptographic signature.
7. Publish the file only after these checks pass, unless `--verify=false` was
   explicitly selected.

The canonical implementation is [VerifyOutput](../internal/signing/verify.go).
Independent tests use pyHanko and Poppler, because a tool accepting its own output
alone is weaker evidence than another implementation accepting it.

## Integrity, revisions, and trust are different checks

| Question | What answers it here? |
| --- | --- |
| Did covered PDF bytes change? | Content digest and signature verification |
| Was this signature made by the expected key? | Verification with the supplied signer certificate |
| Does it cover the current full file? | Explicit byte-range/revision checks |
| Is this signer trusted by another reader? | That reader's trust anchors and validation policy |
| Is the certificate revoked or the signing time independently proven? | Outside this CLI's current checks |

A later unsigned PDF revision may leave an earlier revision's signature
cryptographically intact. That does not mean the current full file is covered.
The tool checks its newly generated outputs against the full-current-file policy.
It rejects existing signature fields as inputs rather than attempting to preserve
or extend a multi-signature workflow.

The test certificate in the benchmarks is explicitly trusted for those tests.
A PDF reader can still show “unknown signer” for a cryptographically valid PDF.
A visible signature image is also separate from the cryptographic proof; this
version creates invisible signatures. See [troubleshooting](TROUBLESHOOTING.md)
and the [interactive explainer](pdf-signing-explained.html) for more examples.
