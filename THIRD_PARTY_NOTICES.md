# Third-party notices

Original project code is MIT licensed. The local release archive includes the
following upstream license texts without modification. Versions match the Go
modules imported by the CLI. Benchmark-only Java/Python dependencies are not
shipped in the CLI archive; their own upstream licensing still applies.

| Component | Version | Included notices |
| --- | --- | --- |
| github.com/digitorus/pdf | v0.3.0 | [LICENSE](LICENSES/github.com_digitorus_pdf/LICENSE) |
| github.com/digitorus/pdfsign | v1.0.0 | [LICENSE](LICENSES/github.com_digitorus_pdfsign/LICENSE) |
| github.com/digitorus/pkcs7 | v0.0.0-20260914070511-d678ea5ea03f | [LICENSE](LICENSES/github.com_digitorus_pkcs7/LICENSE) |
| github.com/digitorus/timestamp | v0.0.0-20250524132541-c45532741eea | [LICENSE](LICENSES/github.com_digitorus_timestamp/LICENSE) |
| github.com/mattetti/filebuffer | v1.0.1 | [LICENSE](LICENSES/github.com_mattetti_filebuffer/LICENSE) |
| golang.org/x/crypto | v0.57.0 | [LICENSE](LICENSES/golang.org_x_crypto/LICENSE), [PATENTS](LICENSES/golang.org_x_crypto/PATENTS) |
| golang.org/x/image | v0.46.0 | [LICENSE](LICENSES/golang.org_x_image/LICENSE), [PATENTS](LICENSES/golang.org_x_image/PATENTS) |
| golang.org/x/text | v0.42.0 | [LICENSE](LICENSES/golang.org_x_text/LICENSE), [PATENTS](LICENSES/golang.org_x_text/PATENTS) |
| Go runtime and standard library | 1.27.4 | [LICENSE](LICENSES/go/LICENSE) |

The Go module checksums are in `go.sum`. Recheck this inventory whenever imported
modules or the pinned Go toolchain change. Release packaging includes this file,
the project LICENSE, and every file under LICENSES.

## Liquid Glass UI

The demo vendors unmodified Liquid Glass UI components by Bilal Abdullah Gürşen
(MIT), from commit `ce60ac1563d41a28db965233eeb793e6608b7774` of
https://github.com/bilalgursen/liquid-glass. The file hashes are recorded in
`ui/liquid-glass.lock.json`; the license is in `LICENSES/liquid-glass/LICENSE`.
React, React DOM, UI SDK, and Lucide are bundled in the demo. Their license
notices are preserved under `LICENSES/` and included in release archives and images.
