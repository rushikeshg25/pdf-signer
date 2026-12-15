# Demo UI

The demo is a real signing flow with a disposable test identity. It is embedded in
our Go binary; the checked-in frontend bundle lets Go-only builds run without Node. Editing the
React frontend requires Node 22.21 or newer and npm.

```sh
go build -trimpath -o work/pdf-signer ./cmd/pdf-signer
work/pdf-signer demo
```

Open **http://127.0.0.1:8080**. If that port is occupied, use
`pdf-signer demo --listen 127.0.0.1:8081`. Stop the process with Ctrl+C.

## Present the demo

1. Click **Try a sample**, or choose trusted unsigned PDFs.
2. Click **Sign PDFs**. The UI sends files sequentially to the existing Go
   engine, which verifies each output before returning it.
3. Download a signed PDF. Its original content is preserved; the signature is
   embedded and invisible. Open your reader's signature panel to inspect it.
4. Use **Export report** for a JSON record of the current queue.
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
  most 12 PDFs; signing and verification share a limit of two active requests.
- Default binding is `127.0.0.1:8080`. Requests must use localhost or a loopback
  address. Origin checks and a process-specific request token protect signing
  requests from other web pages. The token is not a user-authentication system.
- Do not expose this demo on a public network or behind a reverse proxy. The
  explicit `0.0.0.0` listener option is for container port mapping to host loopback.
- Use trusted local inputs. Upload byte limits and request deadlines do not make
  the PDF parser a sandbox or enforce a hard parsing CPU/memory bound.
- Upload timeout is 30 seconds; response timeout is 120 seconds. Cancellation is
  cooperative. Completed browser downloads remain available after cancellation.
- A busy server returns 503; use **Retry files** when capacity is free.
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

## Develop the glass frontend

The demo uses React 19, Tailwind CSS 4, and the original
[Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) components. Glass
buttons, a signing action, queue tabs, grouped tools, badge, popovers, and a small
receipt card cover the existing workflow. Queue filters do not change which
files are signed: **Sign PDFs** signs every remaining file in the queue.

```sh
npm ci
npm run check:ui
npm run build:ui
npm run test:ui-source
go build -trimpath -o work/pdf-signer ./cmd/pdf-signer
```

Edit `ui/src/App.tsx`, `ui/src/styles.css`, or `ui/src/useSigner.ts`. Rebuild and
restart the Go demo after changes. Commit both source and generated
`internal/demo/web/app.js` / `app.css`; CI checks they match. Docker uses these
same embedded assets. No Node runtime, CDN, or external font is required.

Do not edit `ui/src/components/liquid-glass/`. Those files are copied verbatim
from the revision recorded in `ui/liquid-glass.lock.json`. Customization uses the
library's documented props and page CSS. The source check verifies every file's
hash. Dependency versions are pinned; upstream upgrades need fresh visual and
browser checks. The library supplies its own no-WebGL and reduced-motion modes.

The queue scrolls within reserved space. Feedback, signing controls, and receipt
numbers also retain their space as state changes. Browser checks measure content layout
shifts and anchor positions during delayed signing, errors, retry, and filtering,
as well as narrow layouts. Raw CLS is reported separately because it includes
the library's intentional, aria-hidden popover shadow animation. The content
check excludes only that shadow; panel/control geometry must stay fixed.
Keyboard, reduced-motion, and no-WebGL signing are checked too. This is tested behavior, not a guarantee across every
browser, zoom level, or graphics driver.

The local Content Security Policy permits inline styles because Liquid Glass
injects component styles and calculated geometry. Data images let its renderer
rasterize inline SVG icons. Scripts and network requests
remain same-origin only; there is no inline script or eval allowance. PDF bytes
and filenames are never inserted as HTML. The API's host, origin, token, upload,
and verification checks remain in force.

## Verify an already signed PDF

Select **Verify PDF** beside the page heading, choose an existing PDF, then press
**Verify PDF**. The verifier uses the certificate embedded in that file, so the
signer does not need to match this demo's current identity. Switching tasks keeps
the signing queue intact. Verification does not modify or retain the uploaded file. The download icon beside
**Verification result** exports a JSON report with the filename, size, check time,
signature results, and unchecked trust/revocation status. This report is not signed
and is not a certificate of trust.

Results distinguish intact signatures, unsigned PDFs, failed verification,
unsupported signatures, and later bytes not covered by a signature. Each signature
shows its certificate subject, issuer, fingerprint, and current date validity.
A successful result requires all inspected signatures to pass and at least one
to cover the complete uploaded document. Earlier signatures can cover earlier
revisions; this demo does not decide whether later changes were permitted.

This is offline integrity verification, not a trust decision. Certificate trust,
revocation, trusted timestamps, and complete PAdES policy compliance are not
checked. Supported containers are `adbe.pkcs7.detached` and `ETSI.CAdES.detached`
with RSA PKCS#1 v1.5 or ECDSA, SHA-256/384/512, and one CMS signer per field.
Other profiles or algorithms (including RSA-PSS) are reported as unsupported.
Empty signature fields are unsigned. Signature detection does not require `/SigFlags`.
Malformed or cyclic field trees produce an inspection error; traversal is limited
to 4096 field/widget entries and 64 levels. A completed signature field may have
widget children; nested child fields with their own entries are rejected instead
of silently skipped. The limits are 8 MiB per PDF, 32 signature fields, and
1 MiB per signature container. Use trusted local PDFs; these bounds do not make
the PDF parser a sandbox. Verification has a cooperative 30-second deadline: reads
and work between signatures can stop, but an active parser or cryptographic operation
cannot be forcibly interrupted.
