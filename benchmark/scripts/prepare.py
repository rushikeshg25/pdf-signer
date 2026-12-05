"""Generate synthetic PDFs and a disposable, explicitly trusted test identity."""
import datetime as dt
import hashlib
import json
import random
from pathlib import Path

from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.hazmat.primitives.serialization import pkcs12
from cryptography.x509.oid import NameOID
from PIL import Image
from reportlab.lib.utils import ImageReader
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[1]


def main():
    keys = ROOT / "work/keys"
    keys.mkdir(parents=True, exist_ok=True)
    if not (keys / "key.pem").exists():
        key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
        name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, "PDF Benchmark TEST ONLY")])
        now = dt.datetime.now(dt.timezone.utc)
        cert = (x509.CertificateBuilder().subject_name(name).issuer_name(name)
                .public_key(key.public_key()).serial_number(x509.random_serial_number())
                .not_valid_before(now - dt.timedelta(days=1))
                .not_valid_after(now + dt.timedelta(days=365))
                .add_extension(x509.BasicConstraints(ca=True, path_length=0), critical=True)
                .add_extension(x509.KeyUsage(True, True, False, False, False, True, True, False, False), critical=True)
                .sign(key, hashes.SHA256()))
        (keys / "key.pem").write_bytes(key.private_bytes(serialization.Encoding.PEM,
            serialization.PrivateFormat.PKCS8, serialization.NoEncryption()))
        (keys / "key.pem").chmod(0o600)
        (keys / "cert.pem").write_bytes(cert.public_bytes(serialization.Encoding.PEM))
        (keys / "identity.p12").write_bytes(pkcs12.serialize_key_and_certificates(
            b"benchmark", key, cert, None, serialization.BestAvailableEncryption(b"benchmark-test-only")))
        (keys / "identity.p12").chmod(0o600)
    records = []
    for profile, count, pages in [("small", 8, 20), ("large", 4, 400), ("image", 4, 3)]:
        folder = ROOT / "work/corpus" / profile
        folder.mkdir(parents=True, exist_ok=True)
        for i in range(count):
            rng = random.Random(f"pdf-bench-v1/{profile}/{i}")
            path = folder / f"{profile}-{i:02}.pdf"
            c = Canvas(str(path), pagesize=(595, 842), pageCompression=0, invariant=1)
            c.setTitle(f"Synthetic benchmark {profile} {i}")
            c.setAuthor("PDF signing benchmark")
            for page in range(pages):
                c.setFont("Helvetica-Bold", 14)
                c.drawString(35, 800, f"BENCHMARK - synthetic {profile} report {i:02}")
                c.setFont("Helvetica", 9)
                c.drawString(35, 780, "Test data only. No customer records. Amounts are fictional.")
                if profile == "image":
                    img = Image.frombytes("RGB", (640, 640), rng.randbytes(640 * 640 * 3))
                    c.drawImage(ImageReader(img), 35, 200, width=520, height=520)
                else:
                    c.setFont("Courier", 7)
                    for row in range(64):
                        amounts = "  ".join(f"{rng.randrange(100, 99999):8d}" for _ in range(7))
                        c.drawString(35, 755 - row * 10, f"{page*64+row:06} {amounts}")
                c.setFont("Helvetica", 8)
                c.drawString(35, 35, f"Page {page+1} of {pages}")
                c.showPage()
            c.save()
            data = path.read_bytes()
            records.append(dict(file=f"{profile}/{path.name}", profile=profile,
                pages=pages, bytes=len(data), sha256=hashlib.sha256(data).hexdigest()))
    (ROOT / "results/corpus.json").write_text(json.dumps(records, indent=2) + "\n")
    print(json.dumps({p: [r["bytes"] for r in records if r["profile"] == p]
                      for p in ("small", "large", "image")}))


if __name__ == "__main__":
    main()
