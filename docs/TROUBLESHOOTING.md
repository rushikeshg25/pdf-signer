# Troubleshooting

Start with the process exit code, stderr, and the final JSON summary if present.
Keep the original input and avoid deleting outputs until their state is known.
[The JSON contract](JSON-OUTPUT.md) explains why a failed operation may still have
`published: true`.

| Symptom | Likely cause | Next action |
| --- | --- | --- |
| Exit 2 before any JSON | Arguments, identity, or initial manifest setup failed | Read stderr; use `help sign` or `help batch` |
| `certificate does not match signing key` | Key and leaf certificate differ, or chain starts with an issuer | Supply the matching leaf first; do not share private-key contents |
| `outside its validity period` | A supplied certificate is expired/not yet valid, or the host clock is wrong | Check the public certificate dates and clock; obtain a valid identity |
| `must permit digital signatures or content commitment` | Leaf key usage does not explicitly allow signing | Use an appropriately issued certificate; do not edit certificate bytes |
| `expected ... PEM` or `invalid ... key` | Unsupported/encrypted key, extra data, or malformed PEM block | Use the documented format; malformed earlier blocks are not skipped |
| `destination already exists` / publication collision | A file, directory, or symlink already owns the output name | Inspect it and choose a new destination when needed |
| `input and output refer to the same file` | Same path or filesystem alias | Select a distinct destination |
| `input must be a regular file` | Directory, named pipe, or device input | Supply a regular local file; stdin is unsupported |
| `manifest line N` error | Invalid JSON/encoding/fields or missing paths | Fix that physical line; earlier outputs remain |
| `exceeds 64 KiB` | Manifest line payload is too large | Reduce the line to at most 65,536 bytes excluding LF/CRLF |
| `input is empty or exceeds the byte limit` | Empty PDF or input exceeds `--max-bytes` | Confirm the file and choose a deliberate limit appropriate to available memory |
| Signature fields, restrictions, encryption, or XFA unsupported | Input is outside the first-version contract | Obtain an accepted unsigned source; do not strip restrictions silently |
| `input changed during signing` | Another process edited the source | Wait for generation to finish, then retry to a fresh destination |
| `directory durability unconfirmed` | Publication succeeded but directory sync failed | Inspect the complete output; fix storage support before claiming crash persistence |
| `write result` or `write summary` | Stdout consumer closed or could not accept data | Check the output consumer and reconcile published files before retrying |
| Exit 130 | SIGINT/SIGTERM cancellation | Preserve completed outputs and inspect the summary before resubmitting |

The message column contains representative text, not a stable error-code API.
Do not parse human error wording to decide whether a file was published.

## Reader reports an unknown or untrusted signer

The PDF can have valid cryptographic integrity while the reader does not trust
its certificate. The quickstart uses a self-signed test identity. This tool pins
the supplied signer certificate for its own output check; it does not provision
reader trust, fetch revocation data, or establish a legally trusted identity.
Evaluate the actual reader's trust policy using your intended certificate chain.
Do not add arbitrary certificates to a trust store merely to remove a warning.

## Batch says zero failed jobs but exits nonzero

A manifest error can occur before a job is admitted, or after earlier jobs succeed.
Check `status`, `error`, and `manifest_complete`. A result-output failure can also
make the exit code nonzero after successful signing. Historical artifacts from the
first implementation lack the newer summary fields; missing fields are unknown,
not evidence of success.

## File exists after a failed command

Publication, durability, and result reporting happen at different stages. A
post-publication failure preserves the complete output. Validate that file and
its expected signer before deciding whether to retain it. Reusing the same path
will fail safely. The [operations guide](OPERATIONS.md) gives the recovery sequence.

## Performance differs from the README

Confirm worker count, document sizes, verification mode, sync mode, key size,
CPU/power conditions, and storage. A subsecond burst and a thirty-minute run are
different measurements. See [performance guidance](PERFORMANCE.md); do not disable
verification just to reproduce a signing-only headline.

When reporting an issue, provide the version, OS/filesystem, command with sensitive
paths redacted, exit code, relevant JSON fields, and a synthetic reproducer where
possible. Never attach a private key or customer PDF to this public repository.
