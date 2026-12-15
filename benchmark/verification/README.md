# Offline verification allocation check

Measured on 2026-12-15 with Go 1.27.4, Linux amd64, Intel Core i7-1370P.
The fixture is a synthetic PDF with a disposable RSA-2048/SHA-256 signature and
4 MiB of padding. Fixture and certificate generation occur outside the timed loop.
This is an in-process, single-signature check, not an HTTP throughput claim.

The verifier now allocates the exact signed-byte length after validating ByteRange,
instead of growing a buffer with `io.ReadAll`. Verification semantics are unchanged.
The main result is fewer allocated bytes per operation; short timing samples vary
with host load and are not a service-level performance guarantee.

Reproduce from the repository root:

```sh
go test ./internal/signing -run '^$' -bench BenchmarkInspectLarge -benchmem -count=3 -benchtime=300ms
```

Before (parent commit 3e25a40, with the same benchmark added):

```text
goos: linux
goarch: amd64
pkg: github.com/rushikeshg25/pdf-signer/internal/signing
cpu: 13th Gen Intel(R) Core(TM) i7-1370P
BenchmarkInspectLarge-20    	      34	   8936972 ns/op	 471.24 MB/s	10241603 B/op	     566 allocs/op
BenchmarkInspectLarge-20    	      34	   9432201 ns/op	 446.50 MB/s	10242508 B/op	     567 allocs/op
BenchmarkInspectLarge-20    	      37	   8332775 ns/op	 505.41 MB/s	10241356 B/op	     566 allocs/op
PASS
ok  	github.com/rushikeshg25/pdf-signer/internal/signing	1.239s
```

After exact-size allocation:

```text
goos: linux
goarch: amd64
pkg: github.com/rushikeshg25/pdf-signer/internal/signing
cpu: 13th Gen Intel(R) Core(TM) i7-1370P
BenchmarkInspectLarge-20    	      34	   9815239 ns/op	 429.08 MB/s	 4438260 B/op	     535 allocs/op
BenchmarkInspectLarge-20    	      38	   8898558 ns/op	 473.28 MB/s	 4437882 B/op	     534 allocs/op
BenchmarkInspectLarge-20    	      40	   9531110 ns/op	 441.87 MB/s	 4437829 B/op	     534 allocs/op
PASS
ok  	github.com/rushikeshg25/pdf-signer/internal/signing	1.449s
```
