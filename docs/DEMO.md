# Demo UI

The demo is a real signing flow with a disposable test identity. It is embedded in
our Go binary; Node is needed only for browser tests, not to build or run the app.

```sh
go build -trimpath -o work/pdf-signer ./cmd/pdf-signer
work/pdf-signer demo
```

Open **http://127.0.0.1:8080**. If that port is occupied, use
`pdf-signer demo --listen 127.0.0.1:8081`. Stop the process with Ctrl+C.

## Present the demo

1. Click **Try a sample PDF**, or choose trusted unsigned PDFs.
2. Click **Sign documents**. The UI sends files sequentially to the existing Go
   engine, which verifies each output before returning it.
3. Download a signed PDF. Its original content is preserved; the signature is
   embedded and invisible. Open your reader's signature panel to inspect it.
4. Use **Download result report** for a JSON record of the current queue.
5. Open **How it works** to explain integrity versus certificate trust.

The receipt reports engine signing time, including built-in verification. It does
not include browser upload/download, startup, or rendering time and is not a
throughput benchmark. The UI intentionally favors a clear presentation over bulk
CLI throughput. Use the [batch CLI](CLI.md) for larger workloads.

## Identity and files

Every demo process generates a fresh RSA-2048 private key in memory and a one-day
self-signed certificate labeled `pdf-signer DEMO ONLY`. The browser receives the
public fingerprint, never the private key. Restart the server after expiry; reload
open browser tabs because their session token and expected certificate changed.

These are real cryptographic signatures with a test identity. A reader may report
an unknown/untrusted signer. The demo does not establish public trust, revocation
status, trusted timestamps, or legal identity. Supply production keys only through
the separate CLI under your organization's key-handling policy.

The server uses private temporary files for each request and removes its workspace
when the request finishes. A forced kill can leave temporary files. The UI keeps
selected files and signed downloads in browser memory until cleared or the page
is closed. Saved downloads remain on disk; clearing the queue does not delete them.

## Limits and local access

- Each PDF must be nonempty and no larger than 8 MiB. The browser queue holds at
  most 12 PDFs; the server admits at most two active signing requests.
- Default binding is `127.0.0.1:8080`. Requests must use localhost or a loopback
  address. Origin checks and a process-specific request token protect signing
  requests from other web pages. The token is not a user-authentication system.
- Do not expose this demo on a public network or behind a reverse proxy. The
  explicit `0.0.0.0` listener option is for container port mapping to host loopback.
- Use trusted local inputs. Upload byte limits and request deadlines do not make
  the PDF parser a sandbox or enforce a hard parsing CPU/memory bound.
- Upload timeout is 30 seconds; response timeout is 120 seconds. Cancellation is
  cooperative. Completed browser downloads remain available after cancellation.
- A busy server returns 503; use **Retry remaining** when capacity is free.
  Unsupported PDFs get a per-file error while the rest of the queue continues.

## Verify the demo

```sh
go test -race ./...
# Start the demo on this address in another terminal:
work/pdf-signer demo --listen 127.0.0.1:18765
npm ci
npx playwright install chromium
npm run test:browser
```

Set `DEMO_URL` for another loopback URL. Set `BROWSER_EXECUTABLE` to an installed
Chrome path instead of downloading Playwright's Chromium. Screenshots and test
downloads go under ignored `work/browser/`. Browser tests cover real signing,
downloads, result reports, invalid PDF handling, cancellation, and mobile overflow.
The CI workflow also runs an independent HTTP signature check with pyHanko and
Poppler. These checks establish behavior on synthetic inputs, not arbitrary PDFs.
