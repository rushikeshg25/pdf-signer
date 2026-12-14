# Contributing

Use the Go version in [go.mod](go.mod). Start with the
[architecture guide](docs/ARCHITECTURE.md) and the package closest to the behavior
you are changing. Keep the root CLI and benchmark modules separate.

## Make a focused change

- Reproduce a bug with a failing test that exercises the public behavior. Include
  malformed inputs, cancellation, or filesystem failures when relevant.
- Preserve input files and no-replace output publication. A published output can
  exist after a durability or reporting error; preserve that distinction in JSON.
- Keep private keys, customer PDFs, dependencies, and generated work outside Git.
  Use temporary test identities and synthetic fixtures. Do not add credentials to
  failure messages or saved reports.
- Update the relevant guide when commands, defaults, JSON fields, or recovery
  behavior change. Keep compatibility changes explicit.
- Keep historical benchmark evidence unchanged. Save new runs separately with
  source/binary hashes and enough metadata to reproduce the measurement.

## Check the change

From the repository root:

```sh
gofmt -w cmd internal
go mod verify
go vet ./...
go test -race -count=1 ./...
python3 -m unittest discover -s scripts/tests
```

The Python tests use the standard library and invoke Go for a release regression.
Set `TEST_GO` to an explicit Go executable if it is not on `PATH`.
See [build verification](docs/BUILDING.md) for deterministic archive checks and
the [compatibility protocol](benchmark/implementation/README.md) for independent
pyHanko/Poppler checks. Signing or verification changes need those independent
checks, not just a successful unit-test run. Do not substitute a short smoke run
for the full performance protocol when making throughput claims.

## Review and delivery

Explain the concrete trigger, changed behavior, and checks run in the PR. Identify
any untested platform or external dependency. Review the staged diff and ensure
generated identities and local logs are absent before committing.

Reviewers should trace input policy, signer identity, byte coverage, output
publication, and failure reporting together. An integrity check does not establish
reader trust. A passing build does not prove filesystem durability or production
capacity. Check the CI result for the actual PR head before merging.
