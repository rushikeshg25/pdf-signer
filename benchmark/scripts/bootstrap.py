"""Install project-local dependencies from the checked-in locks."""
import hashlib
import json
import os
from pathlib import Path
import subprocess
import sys
import urllib.request
import venv

ROOT = Path(__file__).resolve().parents[1]
os.chdir(ROOT)
venv.EnvBuilder(with_pip=True).create(".venv")
python = ROOT / ".venv/bin/python"
subprocess.run([str(python), "-m", "pip", "install", "-r", "requirements.lock"], check=True)
Path(".deps").mkdir(exist_ok=True)
for item in json.loads(Path("java-dependencies.json").read_text()):
    path = Path(".deps") / item["file"]
    data = path.read_bytes() if path.exists() else urllib.request.urlopen(item["url"], timeout=120).read()
    if hashlib.sha256(data).hexdigest() != item["sha256"]:
        raise RuntimeError(f"Checksum mismatch: {item['file']}")
    path.write_bytes(data)
subprocess.run([str(python), "scripts/build.py"], check=True)
subprocess.run([str(python), "scripts/prepare.py"], check=True)
print("Ready. Generated private keys remain under ignored work/keys/.")
