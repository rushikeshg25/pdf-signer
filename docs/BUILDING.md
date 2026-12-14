# Builds and verification

The module pins the Go toolchain version and dependency checksums. Build the CLI
from the repository root. Dependencies retain their upstream licenses.

```sh
go mod download
go mod verify
go test -race ./...
go vet ./...
python3 -m unittest discover -s scripts/tests
python3 scripts/build-release.py --version dev-local --output work/release-a
python3 scripts/build-release.py --version dev-local --output work/release-b
cmp work/release-a/SHA256SUMS work/release-b/SHA256SUMS
(cd work/release-a && sha256sum -c SHA256SUMS)
```

The build script requires the exact Go version in `go.mod`. It sets `GOWORK=off`
and runs Go commands from the repository root, so a caller's workspace cannot
redirect dependency resolution. It disables CGO and
embedded VCS metadata, trims build paths, clears the build ID, and embeds the
explicit version string. The tar archive uses sorted filenames, fixed ownership,
fixed permissions, and zero timestamps. Reproducibility assumes identical source,
dependencies, toolchain, target, and build-affecting environment such as GOAMD64.
Checksums establish byte equality; they are not a publisher signature.

Each output directory must be new. It contains a binary, a tar.gz archive with
license notices, and SHA256SUMS. Failed builds leave that task-owned directory for
inspection. Nothing is uploaded and no GitHub Release is created by this script.

Set `GOOS=linux` or `darwin` and `GOARCH=amd64` or `arm64` to cross-build. A successful
cross-build does not establish runtime compatibility. Linux is tested locally;
macOS runtime behavior depends on its CI result. Directory sync and hard-link
publication require suitable filesystems on either platform.

CI runs race tests and vet on Linux and macOS, plus independent pyHanko/Poppler
compatibility checks on Linux. Test identities are generated temporarily. Only
sanitized validation reports are uploaded as CI artifacts; private keys are not.

The original benchmark remains a separate module. Build the implementation's
comparison runner separately:

```sh
(cd benchmark/implementation/runner && go build -o ../../work/tool-bench .)
```

The script pins local build inputs; it is not a complete supply-chain attestation
or a substitute for reviewing dependencies and release artifacts.

Python regression tests use the standard library. The release test also invokes
Go, selected by `TEST_GO` (default `go`). For contribution and review expectations,
see [CONTRIBUTING.md](../CONTRIBUTING.md).
