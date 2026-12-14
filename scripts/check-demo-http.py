"""Check the demo HTTP contract and signatures with independent PDF validators."""
import argparse
import hashlib
import io
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request

from pyhanko.pdf_utils.reader import PdfFileReader
from pyhanko_certvalidator import ValidationContext

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / 'benchmark/scripts'))
from validate import inspect


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def check(base):
    info = json.load(urllib.request.urlopen(base + '/api/info', timeout=10))
    source = urllib.request.urlopen(base + '/api/sample', timeout=10).read()
    headers = {'Content-Type': 'application/pdf', 'Origin': base, 'X-Demo-Token': info['token']}
    req = urllib.request.Request(base + '/api/sign', data=source, headers=headers)
    with urllib.request.urlopen(req, timeout=30) as response:
        signed = response.read()
        require(response.headers['X-Signature-Verified'] == 'true', 'verification flag absent')
        require(response.headers['X-Certificate-SHA256'] == info['fingerprint'], 'certificate changed')
    require(signed.startswith(source), 'source prefix changed')
    sig = PdfFileReader(io.BytesIO(signed)).embedded_signatures[0]
    cert = sig.signer_cert
    require(hashlib.sha256(cert.dump()).hexdigest() == info['fingerprint'], 'embedded certificate differs')
    vc = ValidationContext(trust_roots=[cert], allow_fetching=False, revocation_mode='soft-fail')
    status = inspect(signed, vc)
    require(status['bottom_line'] and status['coverage'] == 'ENTIRE_FILE' and status['digest'] == 'sha256', 'pyHanko rejected output')
    with tempfile.TemporaryDirectory() as tmp:
        path = Path(tmp) / 'signed.pdf'; path.write_bytes(signed)
        result = subprocess.run(['pdfsig', '-nocert', str(path)], check=True, text=True, capture_output=True)
        require('Signature Validation: Signature is Valid.' in result.stdout, 'Poppler rejected output')
    changed = signed.replace(b'TEST DATA ONLY', b'ALTERED DATA!!', 1)
    require(changed != signed and not inspect(changed, vc)['intact'], 'tampering was accepted')
    for overrides, payload, code in [({'X-Demo-Token': 'invalid'}, source, 403),
                                      ({'Origin': 'http://attacker.example'}, source, 403),
                                      ({}, b'not a PDF', 422)]:
        try:
            urllib.request.urlopen(urllib.request.Request(base + '/api/sign', data=payload, headers=headers | overrides), timeout=10)
        except urllib.error.HTTPError as error:
            require(error.code == code, 'unexpected error status')
        else:
            raise RuntimeError('invalid request was accepted')
    print('HTTP demo passed: pyHanko, Poppler, coverage, identity, tamper rejection, and request boundaries.')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    target = parser.add_mutually_exclusive_group(required=True)
    target.add_argument('--url')
    target.add_argument('--binary', type=Path)
    args = parser.parse_args()
    if args.url:
        check(args.url.rstrip('/')); return
    with tempfile.TemporaryDirectory() as tmp:
        with (Path(tmp) / 'server.log').open('w+') as log:
            proc = subprocess.Popen([str(args.binary.resolve()), 'demo', '--listen', '127.0.0.1:0'], stdout=subprocess.DEVNULL, stderr=log)
            try:
                base = None
                for _ in range(100):
                    log.seek(0); line = log.readline()
                    if line.startswith('Demo: '):
                        base = line.strip().removeprefix('Demo: '); break
                    require(proc.poll() is None, 'demo exited before listening')
                    time.sleep(.1)
                require(base is not None, 'demo startup timed out')
                check(base)
            finally:
                proc.terminate()
                try: proc.wait(timeout=10)
                except subprocess.TimeoutExpired: proc.kill(); proc.wait(); raise
            require(proc.returncode == 130, 'SIGTERM did not follow the graceful shutdown path')


if __name__ == '__main__':
    main()
