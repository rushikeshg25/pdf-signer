"""Build the two compiled runners without changing installed system runtimes."""
import os
from pathlib import Path
import shutil
import subprocess

ROOT = Path(__file__).resolve().parents[1]
os.chdir(ROOT)
java = os.environ.get("BENCH_JAVA", "/usr/lib/jvm/java-21-openjdk-amd64/bin/java")
go = os.environ.get("BENCH_GO", shutil.which("go"))
if go == "/snap/bin/go":
    go = "/snap/go/current/bin/go"
classpath = os.pathsep.join(str(p) for p in sorted(Path(".deps").glob("*.jar")))
Path(".deps/classes").mkdir(exist_ok=True)
subprocess.run([java, "-jar", ".deps/ecj-3.44.0.jar", "-21", "-cp", classpath,
    "-d", ".deps/classes", "runners/java/Bench.java"], check=True)
subprocess.run([go, "build", "-o", ".deps/go-bench", "./runners/go"], check=True,
    env={**os.environ, "GOCACHE": str(ROOT / ".cache/go-build")})
