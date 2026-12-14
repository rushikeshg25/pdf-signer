#!/usr/bin/env python3
"""Build a deterministic local archive; never creates a remote release."""
import argparse
import gzip
import hashlib
import io
import os
import re
import subprocess
import tarfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def build(args):
    if not re.fullmatch(r'[A-Za-z0-9][A-Za-z0-9.+_-]{0,79}', args.version):
        raise ValueError('version must be a short alphanumeric release identifier')
    expected = re.search(r'^go (\S+)$', (ROOT/'go.mod').read_text(), re.M).group(1)
    env = dict(os.environ, CGO_ENABLED='0', GOTOOLCHAIN='local', GOFLAGS='', GOWORK='off')
    actual = subprocess.check_output([args.go,'env','GOVERSION'],cwd=ROOT,env=env,text=True).strip()
    if actual != 'go'+expected:
        raise ValueError(f'use exactly Go {expected}; found {actual}')
    goos, goarch = subprocess.check_output([args.go,'env','GOOS','GOARCH'],cwd=ROOT,env=env,text=True).split()
    if (goos,goarch) not in [('linux','amd64'),('linux','arm64'),('darwin','amd64'),('darwin','arm64')]:
        raise ValueError('release targets are Linux/macOS amd64/arm64')
    dest=args.output.resolve();dest.mkdir(parents=True,exist_ok=False)
    binary=dest/'pdf-signer'
    subprocess.run([args.go,'build','-trimpath','-buildvcs=false','-ldflags',
        '-s -w -buildid= -X github.com/rushikeshg25/pdf-signer/internal/cli.Version='+args.version,
        '-o',str(binary),'./cmd/pdf-signer'],cwd=ROOT,env=env,check=True)
    files={'pdf-signer':binary,'LICENSE':ROOT/'LICENSE','THIRD_PARTY_NOTICES.md':ROOT/'THIRD_PARTY_NOTICES.md'}
    for path in sorted((ROOT/'LICENSES').rglob('*')):
        if path.is_file():files[str(path.relative_to(ROOT))]=path
    archive=dest/f'pdf-signer-{args.version}-{goos}-{goarch}.tar.gz'
    with archive.open('wb') as f, gzip.GzipFile(filename='',fileobj=f,mode='wb',mtime=0) as z:
        with tarfile.open(fileobj=z,mode='w') as tar:
            for name,path in sorted(files.items()):
                data=path.read_bytes();info=tarfile.TarInfo(name);info.size=len(data);info.mtime=0
                info.mode=0o755 if name=='pdf-signer' else 0o644
                tar.addfile(info,io.BytesIO(data))
    (dest/'SHA256SUMS').write_text(''.join(hashlib.sha256(p.read_bytes()).hexdigest()+'  '+p.name+'\n' for p in [binary,archive]))
    print(archive)


if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--version',required=True);p.add_argument('--output',type=Path,required=True);p.add_argument('--go',default='go')
    build(p.parse_args())
