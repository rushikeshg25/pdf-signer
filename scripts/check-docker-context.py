"""Verify Docker's actual context filtering using disposable, non-secret canaries."""
from pathlib import Path
import shutil
import subprocess
import tempfile

ROOT = Path(__file__).resolve().parents[1]

with tempfile.TemporaryDirectory(prefix='pdf-signer-context-') as tmp:
    folder = Path(tmp); context = folder / 'context'; context.mkdir()
    shutil.copyfile(ROOT / '.dockerignore', context / '.dockerignore')
    (context / 'Dockerfile').write_text('FROM scratch\nCOPY . /context\n')
    allowed = ['go.mod', 'cmd/pdf-signer/main.go', 'internal/demo/server.go',
               'internal/demo/web/sample.pdf', 'internal/demo/web/app.js']
    blocked = ['work/private-key.pem', '.env', 'logs/local.log', 'benchmark/results/private.json',
               'internal/demo/leaked.pem', 'internal/demo/leaked.key', 'internal/demo/customer.pdf']
    for name in allowed + blocked:
        path = context / name; path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text('SYNTHETIC CONTEXT CANARY - NOT A SECRET\n')
    output = folder / 'export'
    subprocess.run(['docker', 'build', '--output', f'type=local,dest={output}', str(context)], check=True,
                   stdout=subprocess.DEVNULL, stderr=subprocess.PIPE)
    if any((output / 'context' / name).exists() for name in blocked):
        raise RuntimeError('build context admitted a private-file canary')
    if not all((output / 'context' / name).exists() for name in allowed):
        raise RuntimeError('build context omitted required source/assets')
print('Docker context passed: required source/assets included; private-file canaries excluded.')
