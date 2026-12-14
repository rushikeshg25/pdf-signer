# Sign your first synthetic PDF

This walkthrough uses disposable test material. Run commands from the repository
root on Linux or macOS. You need the Go version in `go.mod`, Python 3, and OpenSSL
3. Poppler's `pdfsig` is optional for an independent integrity check.

## 1. Build the CLI and create a fresh work directory

```sh
mkdir -p work
go build -trimpath -o work/pdf-signer ./cmd/pdf-signer
umask 077
mkdir work/quickstart
python3 examples/create-demo-pdf.py work/quickstart/input.pdf
```

`mkdir` deliberately fails if this demo directory already exists. Pick a new name
for a repeat run. The generator produces a one-page synthetic PDF and refuses to
replace an existing file. It is an example fixture, not a general PDF generator.

## 2. Create a one-day test identity

```sh
openssl req -x509 -newkey rsa:2048 -noenc -days 1 \
  -keyout work/quickstart/key.pem -out work/quickstart/cert.pem \
  -subj '/CN=PDF signer TEST ONLY' \
  -addext 'keyUsage=critical,digitalSignature,nonRepudiation'
```

Keep the private key under ignored `work/`. This self-signed certificate does not
establish identity trust in other people's PDF readers. `umask 077` limits new-file
permissions; production key management is outside this walkthrough.

## 3. Sign and inspect the result

```sh
work/pdf-signer sign \
  --input work/quickstart/input.pdf --output work/quickstart/signed.pdf \
  --key work/quickstart/key.pem --cert work/quickstart/cert.pem \
  > work/quickstart/result.json
cat work/quickstart/result.json
```

Expect exit code 0 and a file record with `status: "ok"`, `published: true`, and
`verified: true`. The original PDF remains unchanged. Running the signing command
again with the same destination must fail: overwrite protection is intentional.

If Poppler is installed:

```sh
pdfsig -nocert work/quickstart/signed.pdf
```

Look for `Signature Validation: Signature is Valid.` The `-nocert` flag excludes
certificate-trust validation. The independent check establishes signature
integrity, not a trusted real-world signer identity.

## 4. Run a small batch

Create another source and a manifest. Both paths below are relative to the manifest:

```sh
python3 examples/create-demo-pdf.py work/quickstart/second.pdf
cat > work/quickstart/jobs.jsonl <<'JOBS'
{"input":"input.pdf","output":"batch-first.pdf"}
{"input":"second.pdf","output":"batch-second.pdf"}
JOBS
work/pdf-signer batch --manifest work/quickstart/jobs.jsonl --workers 2 \
  --key work/quickstart/key.pem --cert work/quickstart/cert.pem \
  > work/quickstart/batch-results.jsonl
```

Expect two file records followed by a summary with `status: "ok"`,
`manifest_complete: true`, `admitted: 2`, and `succeeded: 2`. File records can arrive
in either order; their `line` values identify the source manifest entries.

Use `pdf-signer help sign` or `pdf-signer help batch` for options. Read the
[usage guide](USAGE.md) before using a real identity or a large batch. For cleanup,
remove only the disposable directory you created after inspecting its contents.
