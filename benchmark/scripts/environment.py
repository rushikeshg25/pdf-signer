"""Capture useful host facts without username, hostname, IPs, or credentials."""
import datetime as dt
import hashlib
import json
import os
import platform
import subprocess
from pathlib import Path
import importlib.metadata
import psutil
from cryptography.hazmat.backends.openssl.backend import backend

ROOT = Path(__file__).resolve().parents[1]


def output(args):
    p = subprocess.run(args, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, check=True)
    return p.stdout.strip()


cpu = next(line.split(":",1)[1].strip() for line in Path("/proc/cpuinfo").read_text().splitlines() if line.startswith("model name"))
go = os.environ.get("BENCH_GO", "/snap/go/current/bin/go")
java = os.environ.get("BENCH_JAVA", "/usr/lib/jvm/java-21-openjdk-amd64/bin/java")
data = dict(captured_utc=dt.datetime.now(dt.timezone.utc).isoformat(),
    os=platform.freedesktop_os_release()["PRETTY_NAME"], kernel=platform.release(),
    architecture=platform.machine(), cpu=cpu, physical_cores=psutil.cpu_count(logical=False),
    logical_cpus=psutil.cpu_count(), total_ram_bytes=psutil.virtual_memory().total,
    available_ram_bytes=psutil.virtual_memory().available, load=list(os.getloadavg()),
    cpu_topology=output(["lscpu", "-e=CPU,CORE,SOCKET,MAXMHZ"]),
    governor=Path("/sys/devices/system/cpu/cpu0/cpufreq/scaling_governor").read_text().strip(),
    java=output([java, "-version"]), go=output([go,"version"]), python=platform.python_version(),
    poppler=output(["pdfsig","-v"]).splitlines()[0], cryptography_openssl=backend.openssl_version_text(),
    packages={p:importlib.metadata.version(p) for p in ["pyHanko","cryptography","reportlab","psutil"]},
    notes=["Existing services left running; shared laptop, not an isolated host.",
           "AC power connected at setup; no governor or power setting changes.",
           "Files reside on the host NVMe filesystem; warm page cache, no fsync.",
           "CPU affinity: six physical performance cores plus two efficiency cores, no SMT siblings."])
data["source_sha256"] = {str(p.relative_to(ROOT)):hashlib.sha256(p.read_bytes()).hexdigest()
    for folder in ["runners","scripts"] for p in sorted((ROOT/folder).rglob("*"))
    if p.is_file() and p.suffix in [".py",".java",".go"]}
(ROOT/"results/environment.json").write_text(json.dumps(data,indent=2)+"\n")
print("Wrote sanitized environment metadata.")
