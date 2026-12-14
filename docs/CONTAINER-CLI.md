# Use the CLI from the Docker image

Build the image from the repository root:

```sh
docker build -t pdf-signer:local .
```

The image's entrypoint is `/pdf-signer`. Arguments after the image name replace
its default `demo` command. Use `version`, `sign`, `batch`, or `help sign` as with
the native CLI. No shell or package manager is included in the runtime image.

## Sign with mounted files

Prepare an existing input directory containing `source.pdf`, `key.pem`, and
`cert.pem`, plus a separate empty output directory. Keep keys outside Git.
For example, from a folder containing `inputs/` and `outputs/`:

```sh
docker run --rm --network none --read-only --cap-drop ALL \
  --security-opt no-new-privileges:true \
  --user "$(id -u):$(id -g)" \
  --mount "type=bind,src=$PWD/inputs,dst=/input,readonly" \
  --mount "type=bind,src=$PWD/outputs,dst=/output" \
  pdf-signer:local sign \
  --input /input/source.pdf --output /output/signed.pdf \
  --key /input/key.pem --cert /input/cert.pem --durable
```

The explicit UID/GID permits access to files owned by your host account on normal
Linux bind mounts. Rootless Docker, Docker Desktop, and other filesystems can have
different ownership mappings; validate read/write permissions before using real
keys. Do not relax private-key permissions merely to make a container command pass.
The image otherwise defaults to UID/GID 65532.

Atomic output publication creates its private temporary file in `/output`, so
single/batch commands do not need a writable root filesystem. Existing outputs
are never replaced. Durable mode requires file and directory sync support on the
mounted output filesystem; a successful container build does not prove that support.

## Batch paths

Mount a JSONL manifest under `/input`. Relative paths resolve inside the container,
relative to that manifest. Host paths are not automatically translated:

```jsonl
{"input":"source.pdf","output":"/output/first.pdf"}
{"input":"source.pdf","output":"/output/second.pdf"}
```

Use the same mount flags and replace the final command with:

```sh
pdf-signer:local batch --manifest /input/jobs.jsonl --workers 2 \
  --key /input/key.pem --cert /input/cert.pem
```

Save stdout JSONL on the host and check the exit code and final summary. Input and
key mounts remain read-only; only the explicitly mounted output directory persists.
Use the native [JSON contract](JSON-OUTPUT.md) and [operations guide](OPERATIONS.md)
for partial failures, cancellation, and retry behavior.
