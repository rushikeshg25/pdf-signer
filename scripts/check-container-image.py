"""Inspect the built runtime filesystem without running a shell inside it."""
import argparse
import json
from pathlib import Path
import subprocess
import tarfile
import tempfile


def require(condition, message):
    if not condition:
        raise RuntimeError(message)


def check(image):
    meta = json.loads(subprocess.check_output(['docker', 'image', 'inspect', image], text=True))[0]
    require(meta['Config']['User'] == '65532:65532', 'runtime must default to non-root')
    require(meta['Config']['Entrypoint'] == ['/pdf-signer'], 'unexpected entrypoint')
    require(meta['Config']['Healthcheck']['Test'] == ['CMD', '/pdf-signer', 'healthcheck'], 'healthcheck requires an external program')
    require(meta['Size'] < 30 * 1024 * 1024, 'runtime image exceeds 30 MiB budget')
    version = subprocess.check_output(['docker', 'run', '--rm', '--network', 'none', '--read-only', image, 'version'], text=True).strip()
    require(bool(version), 'binary did not report its version')
    container = subprocess.check_output(['docker', 'create', image, 'version'], text=True).strip()
    try:
        with tempfile.TemporaryDirectory() as tmp:
            archive = Path(tmp) / 'runtime.tar'
            subprocess.run(['docker', 'export', '--output', str(archive), container], check=True)
            with tarfile.open(archive) as tar:
                entries = [entry for entry in tar if entry.isfile()]
                files = [entry.name for entry in entries]
                require(all(entry.size == 0 for entry in entries if entry.name == 'dev/console'), 'unexpected console contents')
            allowed = {'pdf-signer', '.dockerenv', 'etc/hostname', 'etc/hosts', 'etc/resolv.conf', 'dev/console'}
            require(all(name in allowed or name.startswith('licenses/') for name in files), 'unexpected runtime files: inspect the image before delivery')
            require('licenses/LICENSE' in files and 'licenses/upstream/go/LICENSE' in files, 'runtime license notices missing')
    finally:
        subprocess.run(['docker', 'rm', container], check=True, stdout=subprocess.DEVNULL)
    print(json.dumps({'image': image, 'version': version, 'bytes': meta['Size'], 'non_root': True, 'runtime_files_checked': len(files)}))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--image', default='pdf-signer:local')
    check(parser.parse_args().image)
