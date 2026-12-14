"""Generate disposable fixtures, exercise the CLI, verify with two PDF readers.

Private test keys and PDFs stay in ignored work/. Only sanitized evidence is saved.
Requires benchmark/.venv dependencies and Poppler pdfsig/pdftoppm.
"""
import argparse
import datetime as dt
import hashlib
import io
import importlib.metadata
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

from checks import require

from cryptography import x509
from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import rsa
from cryptography.x509.oid import NameOID
from pyhanko.pdf_utils import generic as g
from pyhanko.pdf_utils.writer import PdfFileWriter, PageObject
from pyhanko.pdf_utils.incremental_writer import IncrementalPdfFileWriter
from pyhanko.pdf_utils.reader import PdfFileReader
from reportlab.pdfgen.canvas import Canvas

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'benchmark/scripts'))
from validate import context, inspect


def identity(folder):
    key = rsa.generate_private_key(public_exponent=65537, key_size=2048)
    name = x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, 'pdf-signer compatibility TEST ONLY')])
    now = dt.datetime.now(dt.timezone.utc)
    cert = (x509.CertificateBuilder().subject_name(name).issuer_name(name)
        .public_key(key.public_key()).serial_number(x509.random_serial_number())
        .not_valid_before(now - dt.timedelta(hours=1)).not_valid_after(now + dt.timedelta(days=1))
        .add_extension(x509.BasicConstraints(ca=True, path_length=0), critical=True)
        .add_extension(x509.KeyUsage(True, True, False, False, False, True, True, False, False), critical=True)
        .sign(key, hashes.SHA256()))
    private = folder / 'key.pem'
    private.touch(mode=0o600)
    private.write_bytes(key.private_bytes(serialization.Encoding.PEM, serialization.PrivateFormat.PKCS8, serialization.NoEncryption()))
    public = folder / 'cert.pem'
    public.write_bytes(cert.public_bytes(serialization.Encoding.PEM))
    return private, public


def report(path, form=False, rotated=False, encrypted=False):
    c = Canvas(str(path), pagesize=(300, 200), invariant=1, pageCompression=0,
               encrypt='test-only-password' if encrypted else None)
    if rotated:
        c.setPageRotation(90)
    c.drawString(20, 150, 'COMPATIBILITY TEST ONLY')
    if form:
        c.acroForm.textfield(name='example', value='Preserve this value', x=20, y=80, width=240, height=25)
    c.showPage()
    c.drawString(20, 100, 'Second page stays unchanged')
    c.save()


def stream_pdf(path, compressed_objects=False):
    w = PdfFileWriter(stream_xrefs=True)
    obj_stream = w.prepare_object_stream() if compressed_objects else None
    font = w.add_object(g.DictionaryObject({g.pdf_name('/Type'): g.pdf_name('/Font'),
        g.pdf_name('/Subtype'): g.pdf_name('/Type1'), g.pdf_name('/BaseFont'): g.pdf_name('/Helvetica')}), obj_stream=obj_stream)
    resources = g.DictionaryObject({g.pdf_name('/Font'): g.DictionaryObject({g.pdf_name('/F1'): font})})
    contents = w.add_object(g.StreamObject(stream_data=b'BT /F1 12 Tf 20 100 Td (COMPATIBILITY TEST ONLY) Tj ET'))
    w.insert_page(PageObject(contents, [0, 0, 300, 200], resources))
    with path.open('wb') as f:
        w.write(f)


def render(path, folder):
    prefix = folder / path.stem
    subprocess.run(['pdftoppm', '-r', '72', '-png', str(path), str(prefix)], check=True, capture_output=True)
    return [hashlib.sha256(p.read_bytes()).hexdigest() for p in sorted(folder.glob(path.stem + '-*.png'))]


def run(binary, output):
    work = ROOT / 'benchmark/work'
    work.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='compatibility-', dir=work) as tmp:
        folder = Path(tmp)
        key, cert = identity(folder)
        vc = context(cert)
        sources = folder / 'inputs'; sources.mkdir()
        signed = folder / 'outputs'; signed.mkdir()
        before = folder / 'render-before'; before.mkdir()
        after = folder / 'render-after'; after.mkdir()
        for name in ['classic', 'form', 'rotated', 'encrypted']:
            report(sources / (name + '.pdf'), form=name=='form', rotated=name=='rotated', encrypted=name=='encrypted')
        stream_pdf(sources / 'xref-stream.pdf')
        stream_pdf(sources / 'object-stream.pdf', True)
        (sources / 'malformed.pdf').write_bytes(b'%PDF-1.7\ninvalid\n%%EOF\n')
        (sources / 'truncated.pdf').write_bytes((sources / 'classic.pdf').read_bytes()[:300])
        records = []
        for src in sorted(sources.glob('*.pdf')):
            dst = signed / src.name
            original = src.read_bytes()
            cmd = [str(binary), 'sign', '--key', str(key), '--cert', str(cert), '--input', str(src), '--output', str(dst)]
            p = subprocess.run(cmd, capture_output=True, text=True)
            rejected = src.stem in ('encrypted', 'malformed', 'truncated')
            if rejected:
                require(p.returncode == 1 and not dst.exists(), (src.name, p.stdout, p.stderr))
                records.append({'fixture': src.name, 'expected': 'reject', 'rejected': True})
                continue
            require(p.returncode == 0, (src.name, p.stdout, p.stderr))
            require(original == src.read_bytes(), 'source modified')
            status = inspect(dst.read_bytes(), vc)
            require(status['bottom_line'] and status['coverage']=='ENTIRE_FILE' and status['digest']=='sha256', status)
            poppler = subprocess.run(['pdfsig', '-nocert', str(dst)], capture_output=True, text=True, check=True)
            require('Signature Validation: Signature is Valid.' in poppler.stdout, poppler.stdout)
            hashes_before, hashes_after = render(src, before), render(dst, after)
            require(hashes_before and hashes_before == hashes_after, 'render mismatch: ' + src.name)
            if src.stem=='form':
                with dst.open('rb') as f:
                    fields = PdfFileReader(f).root['/AcroForm']['/Fields']
                    require(str(fields[0].get_object()['/V']) == 'Preserve this value', "Validation failed: str(fields[0].get_object()['/V']) == 'Preserve this value'")
            records.append({'fixture': src.name, 'expected': 'sign', 'source_sha256': hashlib.sha256(original).hexdigest(),
                'signature': status, 'poppler_valid': True, 'source_unchanged': True,
                'rendered_pages_equal': len(hashes_before), 'signed_sha256': hashlib.sha256(dst.read_bytes()).hexdigest()})
        data = (signed / 'classic.pdf').read_bytes()
        tampered = data.replace(b'COMPATIBILITY', b'ALTERED-CONT!', 1)
        require(tampered != data, 'Validation failed: tampered != data')
        require(not inspect(tampered, vc)['intact'], "Validation failed: not inspect(tampered, vc)['intact']")
        cms = re.search(rb'/Contents\s*<([0-9A-Fa-f]+)>', data)
        require(cms, 'Validation failed: cms')
        sig = PdfFileReader(io.BytesIO(data)).embedded_signatures[0]
        signature_hex = sig.signer_info['signature'].native.hex().encode()
        cms_hex = cms.group(1).lower()
        pos = cms_hex.index(signature_hex)
        modified = bytearray(data)
        offset = cms.start(1) + pos
        modified[offset] = ord('1') if modified[offset] == ord('0') else ord('0')
        require(not inspect(bytes(modified), vc)['valid'], "Validation failed: not inspect(bytes(modified), vc)['valid']")
        try:
            truncated = inspect(data[:len(data)//2], vc)
        except Exception:
            # A parse/validation exception is an expected rejection of truncation.
            pass
        else:
            require(not truncated['bottom_line'], 'truncation was accepted')
        writer = IncrementalPdfFileWriter(io.BytesIO(data))
        writer.root[g.pdf_name('/UnsignedNote')] = g.pdf_string('Appended after signing')
        writer.update_root()
        appended = io.BytesIO(); writer.write(appended)
        appended_status = inspect(appended.getvalue(), vc)
        require(appended_status['coverage'] != 'ENTIRE_FILE', appended_status)
        p = subprocess.run([str(binary), 'sign', '--key', str(key), '--cert', str(cert),
            '--input', str(signed / 'classic.pdf'), '--output', str(folder / 'resigned.pdf')], capture_output=True)
        require(p.returncode == 1 and not (folder / 'resigned.pdf').exists(), "Validation failed: p.returncode == 1 and not (folder / 'resigned.pdf').exists()")
        result = {'schema': 1, 'captured_utc': dt.datetime.now(dt.timezone.utc).isoformat(),
            'source_commit': subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=ROOT, text=True).strip(),
            'script_sha256': hashlib.sha256(Path(__file__).read_bytes()).hexdigest(),
            'versions': {name: importlib.metadata.version(name) for name in ['pyHanko', 'cryptography', 'reportlab']},
            'binary_sha256': hashlib.sha256(binary.read_bytes()).hexdigest(), 'fixtures': records,
            'negative_checks': {'content_tamper_rejected': True, 'cms_tamper_rejected': True,
                'truncation_rejected': True, 'unsigned_revision_not_full_coverage': True, 'already_signed_rejected': True},
            'trust': 'Disposable self-signed test certificate explicitly trusted by pyHanko; Poppler -nocert checks integrity only.',
            'limits': 'Synthetic generators only; no actual customer PDFs or general PDF conformance claim.'}
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(json.dumps(result, indent=2)+'\n')
        print(json.dumps({'fixtures': len(records), 'supported': 5, 'rejected': 3, 'negative_checks': 5}))


if __name__ == '__main__':
    p=argparse.ArgumentParser();p.add_argument('--binary', type=Path, required=True);p.add_argument('--output',type=Path,required=True)
    a=p.parse_args();run(a.binary.resolve(),a.output)
