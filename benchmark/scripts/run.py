"""Sequential, seeded trials. Validation and telemetry are outside signing timers."""
import argparse
import datetime as dt
import json
import os
from pathlib import Path
import random
import shutil
import statistics
import subprocess
import sys
import time

import psutil
from validate import validate_folder

ROOT = Path(__file__).resolve().parents[1]
CPUS = [0, 2, 4, 6, 8, 10, 12, 13]  # six P cores + two E cores; no SMT siblings
ENGINES = ["openpdf", "pdfbox", "go-pdfsign", "pyhanko"]


def temperature():
    values = psutil.sensors_temperatures().get("coretemp", [])
    return max((v.current for v in values), default=None)


def power_connected():
    battery = psutil.sensors_battery()
    return None if battery is None else battery.power_plugged


def command(engine, profile, out, workers, warm, seconds):
    args = [str(ROOT / "work/corpus" / profile), str(ROOT / "work/keys"), str(out),
            str(workers), str(warm), str(seconds)]
    java = os.environ.get("BENCH_JAVA", "/usr/lib/jvm/java-21-openjdk-amd64/bin/java")
    if engine in ("openpdf", "pdfbox"):
        return [java, "-Xms128m", "-Xmx2g", "-XX:ActiveProcessorCount=8",
                "-cp", ".deps/classes:.deps/*", "Bench", engine, *args]
    if engine == "go-pdfsign":
        return [str(ROOT / ".deps/go-bench"), *args]
    return [sys.executable, "runners/pyhanko_bench.py", *args]


def run_one(engine, profile, workers, repeat, warm, seconds, label, cpus):
    if (ROOT / "results/test-certificate.pem").read_bytes() != (ROOT / "work/keys/cert.pem").read_bytes():
        raise RuntimeError("Test identity differs from the result set. Archive reference results and copy the new public certificate as described in README.md.")
    run_id = f"{label}-{profile}-{engine}-w{workers}-r{repeat}"
    out = ROOT / "work/runs" / run_id
    out.mkdir(parents=True, exist_ok=False)
    logdir = ROOT / "work/process-logs"
    logdir.mkdir(exist_ok=True)
    before = dict(load=list(os.getloadavg()), available_memory=psutil.virtual_memory().available,
                  cpu_temperature_c=temperature(), ac_connected=power_connected())
    started = dt.datetime.now(dt.timezone.utc).isoformat()
    peak_rss, cpu_seen, telemetry = 0, {}, []
    cmd = ["taskset", "-c", ",".join(map(str, cpus)), *command(engine, profile, out, workers, warm, seconds)]
    with (logdir / f"{run_id}.stdout").open("w") as stdout, (logdir / f"{run_id}.stderr").open("w") as stderr:
        start = time.monotonic()
        process = subprocess.Popen(cmd, cwd=ROOT, stdout=stdout, stderr=stderr,
            env={**os.environ, "GOMAXPROCS": "8", "PYTHONWARNINGS": "ignore::DeprecationWarning"})
        parent = psutil.Process(process.pid)
        next_sample = 0
        next_notice = 60
        while process.poll() is None:
            rss = 0
            try:
                children = parent.children(recursive=True)
            except psutil.NoSuchProcess:
                children = []
            for p in [parent, *children]:
                try:
                    rss += p.memory_info().rss
                    t = p.cpu_times()
                    cpu_seen[p.pid] = t.user + t.system
                except (psutil.NoSuchProcess, psutil.AccessDenied):
                    pass
            peak_rss = max(peak_rss, rss)
            elapsed = time.monotonic() - start
            if elapsed >= next_sample:
                frequencies = psutil.cpu_freq(percpu=True)
                telemetry.append(dict(elapsed_s=round(elapsed, 3), rss_bytes=rss,
                    cpu_s=round(sum(cpu_seen.values()), 3), temperature_c=temperature(),
                    load1=os.getloadavg()[0],
                    selected_core_mhz={str(cpu): frequencies[cpu].current for cpu in cpus} if frequencies else {}))
                next_sample += 1
            if elapsed >= next_notice:
                print(f"{run_id}: process runtime {elapsed:.0f}s; RSS {rss/1024**2:.1f} MiB; CPU {temperature()} C", flush=True)
                next_notice += 60
            if elapsed > seconds + warm + 180:
                for p in children:
                    p.terminate()
                process.kill()
                raise RuntimeError(f"Timeout: {run_id}")
            time.sleep(.2)
        wall = time.monotonic() - start
    if process.returncode:
        raise RuntimeError(f"{run_id} exited {process.returncode}; inspect work/process-logs")
    lines = (logdir / f"{run_id}.stdout").read_text().splitlines()
    result = json.loads(lines[-1])
    validation = validate_folder(out)
    validation_path = ROOT / "results/validation" / f"{run_id}.json"
    validation_path.parent.mkdir(exist_ok=True)
    validation_path.write_text(json.dumps(validation, indent=2) + "\n")
    td = ROOT / "results/telemetry"
    td.mkdir(exist_ok=True)
    (td / f"{run_id}.json").write_text(json.dumps(telemetry, indent=2) + "\n")
    sizes = [p.stat().st_size for p in (ROOT / "work/corpus" / profile).glob("*.pdf")]
    result.update(run_id=run_id, profile=profile, repeat=repeat, warmup_s=warm,
        requested_s=seconds, started_utc=started, command_wall_s=wall,
        peak_process_tree_rss_bytes=peak_rss, process_tree_cpu_s=sum(cpu_seen.values()),
        verified_retained_outputs=len(validation), before=before,
        after=dict(load=list(os.getloadavg()), cpu_temperature_c=temperature(), ac_connected=power_connected()),
        input_mib_s=result["docs_s"]*statistics.mean(sizes)/1024**2,
        output_mean_bytes=statistics.mean(r["bytes"] for r in validation), cpus=cpus)
    with (ROOT / "results/runs.jsonl").open("a") as f:
        f.write(json.dumps(result) + "\n")
    if profile == "small":
        sample = ROOT / "results/samples" / f"{engine}.pdf"
        sample.parent.mkdir(exist_ok=True)
        if not sample.exists():
            shutil.copyfile(out / validation[0]["file"], sample)
    shutil.rmtree(out)  # Only this invocation's generated output slots.
    print(f"{run_id}: {result['docs_s']:.2f} docs/s; {len(validation)} outputs verified", flush=True)
    return result


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--label", default="matrix")
    parser.add_argument("--seconds", type=float, default=10)
    parser.add_argument("--warmup", type=float, default=10)
    parser.add_argument("--repeats", type=int, default=3)
    parser.add_argument("--engine", choices=ENGINES)
    parser.add_argument("--profile", choices=["small", "large", "image"])
    parser.add_argument("--workers", type=int)
    parser.add_argument("--cpus", default=",".join(map(str, CPUS)))
    args = parser.parse_args()
    cpus = [int(x) for x in args.cpus.split(",")]
    engines = [args.engine] if args.engine else ENGINES
    profiles = [args.profile] if args.profile else ["small", "large", "image"]
    done = set()
    path = ROOT / "results/runs.jsonl"
    if path.exists():
        done = {json.loads(line)["run_id"] for line in path.read_text().splitlines()}
    for repeat in range(1, args.repeats+1):
        configs = [(e, p, w) for e in engines for p in profiles
                   for w in ([args.workers] if args.workers else ([1,2,4,8] if p == "small" else [4]))]
        random.Random(20261205 + repeat).shuffle(configs)
        for e, p, w in configs:
            run_id = f"{args.label}-{p}-{e}-w{w}-r{repeat}"
            if run_id not in done:
                run_one(e, p, w, repeat, args.warmup, args.seconds, args.label, cpus)


if __name__ == "__main__":
    main()
