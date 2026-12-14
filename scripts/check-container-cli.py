"""Exercise single/batch CLI commands through a read-only container and bind mounts."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def check(image):
    with tempfile.TemporaryDirectory(prefix='pdf-signer-container-cli-') as tmp:
        folder = Path(tmp); inputs = folder / 'inputs'; outputs = folder / 'outputs'
        inputs.mkdir(); outputs.mkdir()
        source = inputs / 'source.pdf'
        source.write_bytes((ROOT / 'internal/demo/web/sample.pdf').read_bytes())
        original = source.read_bytes()
        subprocess.run(['openssl', 'req', '-x509', '-newkey', 'rsa:2048', '-noenc', '-days', '1',
                        '-keyout', str(inputs / 'key.pem'), '-out', str(inputs / 'cert.pem'),
                        '-subj', '/CN=Container CLI TEST ONLY', '-addext', 'keyUsage=critical,digitalSignature,nonRepudiation'],
                       check=True, capture_output=True)
        base = ['docker', 'run', '--rm', '--network', 'none', '--read-only', '--cap-drop', 'ALL',
                '--security-opt', 'no-new-privileges:true', '--user', f'{os.getuid()}:{os.getgid()}',
                '--mount', f'type=bind,src={inputs},dst=/input,readonly',
                '--mount', f'type=bind,src={outputs},dst=/output', image]
        identity = ['--key', '/input/key.pem', '--cert', '/input/cert.pem']
        command = base + ['sign', '--input', '/input/source.pdf', '--output', '/output/signed.pdf', '--durable', *identity]
        result = subprocess.run(command, check=True, text=True, capture_output=True)
        record = json.loads(result.stdout)
        require(record['published'] and record['verified'], 'container single-file result invalid')
        digest = hashlib.sha256((outputs / 'signed.pdf').read_bytes()).digest()
        collision = subprocess.run(command, text=True, capture_output=True)
        require(collision.returncode == 1 and hashlib.sha256((outputs / 'signed.pdf').read_bytes()).digest() == digest,
                'container overwrote a published file')
        (inputs / 'jobs.jsonl').write_text('{"input":"source.pdf","output":"/output/batch-a.pdf"}\n'
                                         '{"input":"source.pdf","output":"/output/batch-b.pdf"}\n')
        result = subprocess.run(base + ['batch', '--manifest', '/input/jobs.jsonl', '--workers', '2', *identity],
                                check=True, text=True, capture_output=True)
        records = [json.loads(line) for line in result.stdout.splitlines()]
        require(len(records) == 3 and records[-1]['status'] == 'ok' and records[-1]['manifest_complete']
                and records[-1]['succeeded'] == 2, 'container batch did not complete')
        require(source.read_bytes() == original, 'container changed the input')
        for path in outputs.glob('*.pdf'):
            validation = subprocess.run(['pdfsig', '-nocert', str(path)], check=True, text=True, capture_output=True)
            require('Signature Validation: Signature is Valid.' in validation.stdout, 'Poppler rejected container output')
    print('Container CLI passed: durable single signing, batch, no replacement, source preservation, and three Poppler signatures.')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--image', default='pdf-signer:local')
    check(parser.parse_args().image)
