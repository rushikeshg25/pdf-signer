"""Confirm each engine's best small-corpus concurrency in longer shuffled trials."""
import collections
import argparse
import json
import random
import statistics

from run import CPUS, ENGINES, ROOT, run_one

parser = argparse.ArgumentParser()
parser.add_argument("--cpus", default=",".join(map(str, CPUS)))
args = parser.parse_args()
cpus = [int(cpu) for cpu in args.cpus.split(",")]

rows = [json.loads(line) for line in (ROOT / "results/runs.jsonl").read_text().splitlines()]
groups = collections.defaultdict(list)
for row in rows:
    if row["run_id"].startswith("matrix-") and row["profile"] == "small":
        groups[row["engine"], row["workers"]].append(row["docs_s"])
if any(len(groups[e,w]) != 3 for e in ENGINES for w in (1,2,4,8)):
    raise RuntimeError("Finish all three small-corpus matrix repetitions first")
choices = []
for engine in ENGINES:
    workers = max((1,2,4,8), key=lambda w: statistics.median(groups[engine,w]))
    choices.append((engine, workers))
(ROOT / "results/confirmation-selection.json").write_text(json.dumps(
    {"rule": "Highest median small-corpus throughput across the three matrix trials", "choices": choices}, indent=2) + "\n")
done = {r["run_id"] for r in rows}
for repeat in range(1,4):
    order = list(choices)
    random.Random(12300+repeat).shuffle(order)
    for engine, workers in order:
        run_id = f"confirm-small-{engine}-w{workers}-r{repeat}"
        if run_id not in done:
            run_one(engine, "small", workers, repeat, 30, 30, "confirm", cpus)
