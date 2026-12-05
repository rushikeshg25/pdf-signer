"""Offline checks, independent of Java/Go signing implementations.

Every retained worker/fixture output is checked. Throughput runs overwrite
worker-owned slots: this is systematic sampling, not validation of every operation.
"""
import argparse
import hashlib
import io
import json
import logging
import subprocess
from pathlib import Path

from asn1crypto import pem, x509
from pyhanko.pdf_utils.reader import PdfFileReader
from pyhanko.sign.validation import validate_pdf_signature
from pyhanko_certvalidator import ValidationContext

logging.getLogger("pyhanko").setLevel(logging.ERROR)
ROOT = Path(__file__).resolve().parents[1]


def context(cert_path=None):
    data = Path(cert_path or ROOT / "work/keys/cert.pem").read_bytes()
    cert = x509.Certificate.load(pem.unarmor(data)[2])
    return ValidationContext(trust_roots=[cert], allow_fetching=False, revocation_mode="soft-fail")


def inspect(data, vc):
    reader = PdfFileReader(io.BytesIO(data))
    if len(reader.embedded_signatures) != 1:
        raise ValueError("Expected exactly one signature")
    sig = reader.embedded_signatures[0]
    status = validate_pdf_signature(sig, signer_validation_context=vc)
    alg = sig.signer_info["digest_algorithm"]["algorithm"].native
    mechanism = sig.signer_info["signature_algorithm"]["algorithm"].native
    return dict(intact=status.intact, valid=status.valid, trusted=status.trusted,
        bottom_line=status.bottom_line, coverage=status.coverage.name,
        digest=alg, mechanism=mechanism)


def validate_folder(folder, tamper=False, cert_path=None):
    vc = context(cert_path)
    files = sorted(Path(folder).glob("*.pdf"))
    if not files:
        raise ValueError("No signed outputs to validate")
    results = []
    for path in files:
        data = path.read_bytes()
        r = inspect(data, vc)
        if not (r["bottom_line"] and r["digest"] == "sha256" and r["coverage"] == "ENTIRE_FILE"):
            raise ValueError(f"Invalid signature: {path.name}: {r}")
        poppler = subprocess.run(["pdfsig", "-nocert", str(path)], text=True, capture_output=True, check=True)
        if "Signature Validation: Signature is Valid." not in poppler.stdout:
            raise ValueError(f"Poppler rejected {path.name}: {poppler.stdout}")
        r.update(file=path.name, sha256=hashlib.sha256(data).hexdigest(), bytes=len(data), poppler_valid=True)
        if tamper:
            if b"BENCHMARK" not in data:
                raise ValueError("Tamper marker absent")
            changed = data.replace(b"BENCHMARK", b"TAMPERED!", 1)
            altered = inspect(changed, vc)
            if altered["intact"] or altered["bottom_line"]:
                raise ValueError("Tampering was not detected")
            r["tampering_rejected"] = True
            try:
                truncated = inspect(data[:len(data)//2], vc)
                rejected = not truncated["bottom_line"]
            except Exception:
                rejected = True
            if not rejected:
                raise ValueError("Truncation was not detected")
            r["truncation_rejected"] = True
        results.append(r)
    return results


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("folder")
    parser.add_argument("--tamper", action="store_true")
    parser.add_argument("--output", required=True)
    parser.add_argument("--trust-cert", help="Explicit trust root; defaults to this run's generated test certificate")
    args = parser.parse_args()
    result = validate_folder(args.folder, args.tamper, args.trust_cert)
    Path(args.output).write_text(json.dumps(result, indent=2) + "\n")
    print(json.dumps({"checked": len(result), "valid": len(result), "tamper_tests": args.tamper}))
