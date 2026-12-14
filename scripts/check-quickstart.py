"""Exercise the quickstart with disposable files and OpenSSL 3 (no real keys)."""
import argparse
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile

ROOT = Path(__file__).resolve().parents[1]


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def run(binary):
    with tempfile.TemporaryDirectory(prefix='pdf-signer-quickstart-') as tmp:
        folder = Path(tmp)
        source = folder / 'input.pdf'
        generator = [sys.executable, str(ROOT / 'examples/create-demo-pdf.py'), str(source)]
        subprocess.run(generator, check=True, capture_output=True)
        original = source.read_bytes()
        duplicate = subprocess.run(generator, capture_output=True)
        require(duplicate.returncode != 0 and source.read_bytes() == original,
                'fixture generator replaced an existing input')
        key, cert = folder / 'key.pem', folder / 'cert.pem'
        subprocess.run(['openssl', 'req', '-x509', '-newkey', 'rsa:2048', '-noenc', '-days', '1',
                        '-keyout', str(key), '-out', str(cert), '-subj', '/CN=PDF signer TEST ONLY',
                        '-addext', 'keyUsage=critical,digitalSignature,nonRepudiation'],
                       check=True, capture_output=True)
        common = ['--key', str(key), '--cert', str(cert)]
        signed = folder / 'signed.pdf'
        command = [str(binary), 'sign', '--input', str(source), '--output', str(signed), *common]
        result = subprocess.run(command, check=True, capture_output=True, text=True)
        record = json.loads(result.stdout)
        require(record['status'] == 'ok' and record['published'] and record['verified'],
                'single-file signing did not complete verification and publication')
        digest = hashlib.sha256(signed.read_bytes()).digest()
        collision = subprocess.run(command, capture_output=True, text=True)
        require(collision.returncode == 1 and not json.loads(collision.stdout)['published']
                and hashlib.sha256(signed.read_bytes()).digest() == digest,
                'signing replaced an existing destination')
        second = folder / 'second.pdf'
        subprocess.run([sys.executable, str(ROOT / 'examples/create-demo-pdf.py'), str(second)],
                       check=True, capture_output=True)
        manifest = folder / 'jobs.jsonl'
        manifest.write_text('{"input":"input.pdf","output":"batch-first.pdf"}\n'
                            '{"input":"second.pdf","output":"batch-second.pdf"}\n')
        batch = subprocess.run([str(binary), 'batch', '--manifest', str(manifest), '--workers', '2',
                                *common], cwd=ROOT, check=True, capture_output=True, text=True)
        records = [json.loads(line) for line in batch.stdout.splitlines()]
        require(len(records) == 3, 'batch did not emit two results and one summary')
        summary = records[-1]
        require(summary['type'] == 'summary' and summary['status'] == 'ok'
                and summary['manifest_complete'] and summary['admitted'] == summary['succeeded'] == 2
                and summary['failed'] == summary['cancelled'] == 0,
                'batch completion summary does not match the documented contract')
        require({r['line'] for r in records[:-1]} == {1, 2}
                and all(r['published'] and r['verified'] for r in records[:-1]),
                'batch outcomes are missing or unverified')
        require(source.read_bytes() == original and second.read_bytes() == original,
                'signing changed source files')
        for output in [signed, folder / 'batch-first.pdf', folder / 'batch-second.pdf']:
            validation = subprocess.run(['pdfsig', '-nocert', str(output)],
                                        check=True, capture_output=True, text=True)
            require('Signature Validation: Signature is Valid.' in validation.stdout,
                    'Poppler rejected a quickstart signature')
    print('Quickstart passed: source preservation, no replacement, JSON completion, and three Poppler signatures.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--binary', type=Path, required=True)
    args = parser.parse_args()
    run(args.binary.resolve())
