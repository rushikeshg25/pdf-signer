# Running and recovering local batches

This tool is designed for trusted local inputs and directories. Keep generation,
signing, output validation, and downstream delivery as separate observable steps.
It does not provide an HTTP service, access control, audit database, or production
key-management system.

## Before starting

1. Finish writing the source PDFs. Do not edit a source while it is being signed.
2. Select a matching key/certificate chain and protect private-key access. Load
   local secrets from an appropriate location outside the repository.
3. Create the destination directories. Confirm hard links work on the intended
   filesystem. For `--durable`, validate file and directory sync support too.
4. Make each job independent and give it a distinct destination. Put the manifest
   in its final directory before resolving its relative paths.
5. Capture stdout JSONL and stderr separately. Check process exit status. Paths
   and fingerprints in those records may require restricted access and retention.

Start with a small representative batch and the default worker setting. A 64 MiB
input-file limit does not imply 64 MiB of RAM per worker. The PDF parser, decoded
streams, output buffers, and verification can use more memory. Enforced resource
isolation is required before accepting hostile uploads.

## Completion modes

| Mode | What successful completion means |
| --- | --- |
| Default | Verified output was closed and atomically published; no power-loss persistence promise |
| `--verify=false` | Complete output was published without the built-in integrity check |
| `--durable` | Default checks plus successful file sync before publication and directory sync afterward |

New output files use private Unix permissions. The destination parent directory
must be trusted; the implementation does not defend against another process
replacing directories during the operation. Network filesystems and unusual mount
semantics need separate validation even if normal local tests pass.

## Stop a batch

Send SIGINT or SIGTERM to the CLI process. It stops admitting new work and
cooperatively cancels admitted jobs, then drains their results. Keep stdout open
while it drains. Parsing does not have a hard per-file deadline; cancellation may
wait for a library operation to return.

A forced kill or power loss can interrupt cleanup and suppress the summary. Do
not treat missing JSON as proof that no file was produced. SIGPIPE handling permits
ordinary broken-output-pipe errors to reach cleanup, but no process can report
results through a permanently closed consumer.

## Reconcile before retrying

1. Preserve the original manifest and available results. Identify whether a final
   summary exists and whether it reports normal EOF and overall success.
2. Match file records by physical manifest `line`, not completion order. Distinguish
   published files from jobs that never reached publication.
3. Inspect outputs when a record is missing or `published: true` accompanies an
   error. Independently validate integrity and the expected signer under your policy.
4. Correct input/identity/storage failures. Generate a new reviewed manifest for
   outstanding work. Keep it beside the original manifest or resolve its paths
   explicitly, so relative paths do not silently change meaning.
5. Use fresh output names for replacement attempts. Never remove a published file
   merely because the command returned an error.

The tool does not roll back a batch transaction: earlier complete files remain if
a later manifest line fails. Duplicate destinations cause one publisher to win
and competing jobs to fail. `--max-jobs` limits admission; it does not first scan
or validate the entire manifest.

## Temporary files and durability errors

Normal failure paths remove only the temporary file owned by that operation.
After a forced stop, private `.pdf-signer-*` files may remain. Inspect ownership,
location, process activity, and task history before cleanup. Do not use a broad
wildcard deletion in a shared directory.

If directory sync fails after publication, the final file remains and the record
reports an error with `published: true`. The bytes are complete, but crash
persistence was not confirmed. Repeating a command at the same path is not a
repair: the no-overwrite policy will reject it. Fix the storage requirement and
follow your retention/recovery policy.

## Production decisions still required

Establish actual generator compatibility, trusted certificate chain, revocation
and timestamp policy, key-provider lifecycle, audit retention, and representative
volume/deadline before production use. Existing signatures, encrypted PDFs, XFA,
HSM/KMS providers, and archival profiles are outside this version's contract.
The [plan](PLAN.md) tracks those boundaries without adding speculative services.
