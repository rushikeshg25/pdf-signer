"""Check published sample rendering and rejection of malformed inputs."""
import hashlib
import json
from pathlib import Path
import subprocess

from PIL import Image, ImageChops
from run import ENGINES, ROOT, command
from validate import validate_folder

folder = ROOT / "work/artifact-checks"
folder.mkdir(parents=True, exist_ok=True)
signed_checks = validate_folder(ROOT / "results/samples", tamper=True,
                               cert_path=ROOT / "results/test-certificate.pem")
render_checks = []
original = ROOT / "work/corpus/small/small-00.pdf"
for page in (1, 20):
    reference = folder / f"original-{page}"
    subprocess.run(["pdftoppm", "-f", str(page), "-l", str(page), "-singlefile",
        "-scale-to", "900", "-png", str(original), str(reference)], check=True, capture_output=True)
    with Image.open(reference.with_suffix(".png")) as base:
        for engine in ENGINES:
            target = folder / f"{engine}-{page}"
            subprocess.run(["pdftoppm", "-f", str(page), "-l", str(page), "-singlefile",
                "-scale-to", "900", "-png", str(ROOT / "results/samples" / f"{engine}.pdf"), str(target)],
                check=True, capture_output=True)
            with Image.open(target.with_suffix(".png")) as rendered:
                equal = base.size == rendered.size and ImageChops.difference(base, rendered).getbbox() is None
            if not equal:
                raise RuntimeError(f"Visible content changed: {engine}, page {page}")
            render_checks.append(dict(engine=engine, page=page, pixel_identical=True,
                png_sha256=hashlib.sha256(target.with_suffix(".png").read_bytes()).hexdigest()))

bad = ROOT / "work/corpus/malformed"
bad.mkdir(exist_ok=True)
(bad / "bad.pdf").write_bytes(b"This is deliberately not a PDF.\n")
failures = []
for engine in ENGINES:
    out = folder / f"invalid-{engine}"
    out.mkdir(exist_ok=True)
    proc = subprocess.run(command(engine, "malformed", out, 1, .1, .1), cwd=ROOT,
                          text=True, capture_output=True, timeout=60)
    if proc.returncode == 0:
        raise RuntimeError(f"{engine} reported success for a malformed PDF")
    if any(p.stat().st_size for p in out.glob("*.pdf")):
        raise RuntimeError(f"{engine} left nonempty output for this malformed fixture")
    failures.append(dict(engine=engine, nonzero_exit=True, exit_code=proc.returncode,
                         no_nonempty_output=True))

result = dict(signed_samples=signed_checks, rendering=render_checks, malformed_input=failures)
(ROOT / "results/artifact-checks.json").write_text(json.dumps(result, indent=2) + "\n")
print("Passed: 4 sample signatures, 4 tamper tests, 4 truncation tests, 8 page render comparisons, 4 malformed-input checks.")
