"""Persistent process pool: one loaded signing identity per worker."""
import json
import math
import multiprocessing as mp
import sys
import time
from pathlib import Path

from pyhanko.pdf_utils.incremental_writer import IncrementalPdfFileWriter
from pyhanko.sign import signers
from pyhanko.sign.fields import SigSeedSubFilter


def worker(index, files, keys, out, control, results):
    try:
        signer = signers.SimpleSigner.load(str(keys / "key.pem"), str(keys / "cert.pem"))
        if signer is None:
            raise RuntimeError("Cannot load test identity")
        metadata = signers.PdfSignatureMetadata(field_name="Signature1", md_algorithm="sha256",
            subfilter=SigSeedSubFilter.ADOBE_PKCS7_DETACHED)
        pdf_signer = signers.PdfSigner(metadata, signer=signer)
        results.put((index, "ready"))
        while True:
            deadline = control.get()
            if deadline is None:
                return
            times, n = [], index
            while time.monotonic() < deadline:
                src = files[n % len(files)]
                dst = out / f"{index}-{src.name}"
                t = time.monotonic_ns()
                with src.open("rb") as inp, dst.open("wb") as output:
                    pdf_signer.sign_pdf(IncrementalPdfFileWriter(inp), output=output, bytes_reserved=32768)
                times.append((time.monotonic_ns() - t) / 1e6)
                n += 1
            results.put((index, times))
    except Exception as e:
        results.put((index, {"error": repr(e)}))


def main():
    corpus, keys, out = map(Path, sys.argv[1:4])
    workers = int(sys.argv[4])
    warm, duration = map(float, sys.argv[5:7])
    out.mkdir(parents=True, exist_ok=True)
    files = sorted(corpus.glob("*.pdf"))
    if not files:
        raise ValueError("Empty corpus")
    ctx = mp.get_context("spawn")
    results = ctx.Queue()
    controls = [ctx.Queue() for _ in range(workers)]
    processes = [ctx.Process(target=worker, args=(i, files, keys, out, controls[i], results)) for i in range(workers)]
    try:
        for p in processes:
            p.start()
        for _ in processes:
            _, value = results.get(timeout=120)
            if value != "ready":
                raise RuntimeError(value)
        for seconds in (warm, duration):
            begin = time.monotonic()
            for q in controls:
                q.put(begin + seconds)
            times = []
            for _ in processes:
                _, value = results.get(timeout=seconds+120)
                if isinstance(value, dict):
                    raise RuntimeError(value)
                times.extend(value)
            elapsed = time.monotonic() - begin
        times.sort()
        pct = lambda p: times[min(len(times)-1, math.ceil(len(times)*p)-1)]
        print(json.dumps(dict(engine="pyhanko", workers=workers, count=len(times), elapsed_s=elapsed,
            docs_s=len(times)/elapsed, p50_ms=pct(.5), p95_ms=pct(.95), p99_ms=pct(.99), errors=0)))
    finally:
        for q in controls:
            q.put(None)
        for p in processes:
            p.join(timeout=5)
            if p.is_alive():
                p.terminate()
                p.join()


if __name__ == "__main__":
    main()
