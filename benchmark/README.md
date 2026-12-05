# PDF signing benchmarks

Reproducible, single-machine comparisons of **valid SHA-256 / RSA-2048 PDF signatures**.
The benchmark compares persistent library runners for OpenPDF, Apache PDFBox,
Digitorus pdfsign, and pyHanko. It independently checks the generated signatures
with pyHanko and Poppler before accepting a trial's results.

**Results:** [measured tables](results/RESULTS.md), [raw trials](results/runs.jsonl),
[hardware and versions](results/environment.json), [corpus manifest](results/corpus.json).
The final analysis is in [BENCHMARK.md](BENCHMARK.md).

## What is being compared?

| Engine | Pinned version | Implementation |
|---|---|---|
| OpenPDF | 3.0.7 | Java 21, incremental PDF update, Bouncy Castle 1.87 CMS, SunRsaSign RSA |
| Apache PDFBox | 3.0.8 | Java 21, incremental PDF update, same CMS and RSA implementation |
| Digitorus pdfsign | 1.0.0 (`9483e7201db2d13dba9a835bc849c7d19f280a16`) | Go API, standard-library RSA |
| pyHanko | 0.38.2 | Python 3.12, persistent process pool, cryptography/OpenSSL RSA |

OpenPDF is the engine used by Zerodha's jpdfsigner, but this benchmark does **not**
run its HTTP server or claim to measure the unmodified jpdfsigner application.
Our Java adapters share the same modern SHA-256 CMS signing code so the PDF
engines can be compared under the same signing contract. This is a comparison
of these complete adapters, not a universal ranking of languages or PDF parsers.
OpenPDF 3.0.7 was selected for the existing Java 21 runtime; OpenPDF 4.x is not tested.

## Reproduce on Linux

Requirements: Python 3.12 with venv/pip, Java 21, Go 1.27.4, Poppler (`pdfsig`,
`pdftoppm`), and `taskset`. No cloud service, database, or production certificate is used.

```sh
git clone git@github.com:rushikeshg25/pdf-signer.git
cd pdf-signer/benchmark
export BENCH_JAVA=/path/to/java-21/bin/java
export BENCH_GO=/path/to/go
# Preserve the published reference measurements before recording a different run.
mkdir -p work
mv results work/reference-results
mkdir results
python3 scripts/bootstrap.py
cp work/keys/cert.pem results/test-certificate.pem
.venv/bin/python scripts/environment.py

# Use CPU IDs appropriate for your machine. The default is specific to the recorded laptop.
.venv/bin/python scripts/run.py --label matrix --cpus 0,1,2,3,4,5,6,7 \
    --warmup 10 --seconds 10 --repeats 3
.venv/bin/python scripts/summarize.py
```

On the recorded reference machine, `scripts/confirm.py` selects each engine's
best worker count from the completed three-repetition `matrix` sweep, then runs
three shuffled confirmation trials with 30 seconds of warm-up and 30 seconds
of measured work. Use `--cpus` to override its reference-machine CPU IDs.

Java jars have SHA-256 checksums in `java-dependencies.json`; Python packages are
pinned in `requirements.lock`; Go dependencies are pinned in `go.mod` and `go.sum`.
The standalone Eclipse compiler builds the Java runner using the chosen Java runtime.
Bootstrap installs only within the project, apart from the standard Go module cache.

To run a longer trial of a particular engine:

```sh
.venv/bin/python scripts/run.py --label endurance --engine openpdf \
    --profile small --workers 8 --warmup 10 --seconds 1800 --repeats 1 \
    --cpus 0,1,2,3,4,5,6,7
```

The runner resumes completed run IDs from `results/runs.jsonl`. Use a **new label**
when changing settings. Interrupted output directories are preserved for inspection;
use a new label after a failed run instead of silently overwriting evidence.
Do not mix results from different machines or signing identities in one result set.
The archived published data remains under ignored `work/reference-results/`.

## Method

- Same generated RSA-2048 identity and SHA-256 digest in all engines.
- One invisible approval signature, `/adbe.pkcs7.detached`, per unsigned PDF.
- No TSA, certificate-status network requests, encryption, visible stamp, or HTTP transport.
- Same input files, read/sign/write operation, CPU affinity, and worker counts.
- Keys are loaded before warm-up. Processes remain alive across warm-up and measurement.
- Java/Go use threads/goroutines; Python uses processes to avoid serializing CPU work on its GIL.
- Each configuration has three trials in seeded shuffled order; no simultaneous benchmark engines.
- Small corpus: 1, 2, 4, 8 workers. Large and image corpora: 4 workers.
- Throughput uses completed operations divided by actual elapsed time, including draining in-flight work.
- Service latency includes opening, parsing, signing, writing, and closing each file; it excludes queue waiting.
- Results include warm filesystem-cache behavior. Files are closed but **not fsynced**.
- Each worker cycles through a fixed set of output slots. This limits disk use and measures overwrites,
  not creation and durable retention of millions of distinct files.
- Java and Python reserve 16 KiB for CMS bytes; Go calculates a smaller reservation. Output sizes
  are recorded. This is a known implementation difference, not identical output-byte volume.

The 16 input documents are deterministic synthetic fixtures, not customer records:
eight 20-page text reports (152,155 bytes each), four 400-page text reports
(3,022,650 bytes each), and four 3-page image reports (4,613,401 bytes each).
Text streams are uncompressed; image pixels are seeded random data.
This stresses different structures, but is not representative of every real-world PDF producer.

## What “valid” means here

Every final worker/fixture output slot is independently checked after each trial:

1. Exactly one embedded signature.
2. SHA-256 digest, cryptographic integrity, trusted chain to the explicitly configured **test** root.
3. Signature coverage of the entire current PDF, with no unsigned trailing update.
4. Poppler independently reports a valid cryptographic signature.

All four small-corpus smoke sets also undergo altered-content and truncation tests.
The public test certificate can be used to repeat the trust check. It is self-signed,
has no real-world identity assurance, and is not automatically trusted by PDF viewers.
Poppler checks use `-nocert`; certificate trust is checked separately by pyHanko.

To check the published samples using their original public test certificate
(before archiving the reference results, or with the paths adjusted to their archive):

```sh
.venv/bin/python scripts/validate.py results/samples --tamper \
    --trust-cert results/test-certificate.pem --output work/published-sample-check.json
```

The timing loop overwrites slots. **We do not claim independent validation of every
intermediate signing operation**, only every retained slot. This distinction and
the exact checked-output count are included in the results.

The repository contains only synthetic signed sample PDFs and a public test
certificate. Disposable private keys and build outputs stay under ignored directories.
Do not use the generated test identity for real documents.

## Files

- `scripts/prepare.py`: corpus and disposable key generation.
- `runners/`: persistent signing adapters.
- `scripts/run.py`: sequential trials, process-tree resource samples, output checks.
- `scripts/validate.py`: offline pyHanko/Poppler checks and tamper/truncation checks.
- `scripts/summarize.py`: tables derived from raw JSON results.
- `results/validation/`: per-output hashes and verification evidence.
- `results/telemetry/`: CPU time, summed RSS, temperatures, and host load.

## Sources and licenses

- [Zerodha's article](https://zerodha.tech/blog/1-5-million-pdfs-in-25-minutes/)
- [jpdfsigner at the inspected commit](https://github.com/zerodha/jpdfsigner/tree/0137e42f087dcc62e090ce8181b58c48d56c1942)
- [OpenPDF 3.0.7](https://github.com/LibrePDF/OpenPDF/tree/3.0.7) — MPL-2.0 OR LGPL-2.1+
- [Apache PDFBox](https://pdfbox.apache.org/) — Apache-2.0
- [Digitorus pdfsign](https://github.com/digitorus/pdfsign/tree/9483e7201db2d13dba9a835bc849c7d19f280a16) — BSD-2-Clause
- [pyHanko](https://docs.pyhanko.eu/en/stable/) — MIT
- [PDFBox thread-safety guidance](https://pdfbox.apache.org/3.0/faq.html)
- [pyHanko validation behavior](https://docs.pyhanko.eu/en/stable/cli-guide/validation.html)

The original benchmark code is MIT licensed. Dependencies retain their licenses.
