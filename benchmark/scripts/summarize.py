"""Derive summaries from successful, independently checked trials."""
import collections
import json
import statistics
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
runs = [json.loads(s) for s in (ROOT / "results/runs.jsonl").read_text().splitlines()]
groups = collections.defaultdict(list)
for r in runs:
    label = r["run_id"].split("-",1)[0]
    groups[label, r["profile"],r["engine"],r["workers"]].append(r)
summary = []
for (label, profile, engine, workers), group in sorted(groups.items()):
    rates = [r["docs_s"] for r in group]
    summary.append(dict(label=label,profile=profile,engine=engine,workers=workers,
        repeats=len(group), docs_s_median=statistics.median(rates), docs_s_min=min(rates), docs_s_max=max(rates),
        p95_ms_median=statistics.median(r["p95_ms"] for r in group),
        peak_rss_mib=max(r["peak_process_tree_rss_bytes"] for r in group)/1024**2,
        total_operations=sum(r["count"] for r in group),
        verified_outputs=sum(r["verified_retained_outputs"] for r in group)))
(ROOT/"results/summary.json").write_text(json.dumps(summary,indent=2)+"\n")
lines = ["# Measured results", "", "Generated from `runs.jsonl`; median/min/max are across trials, not confidence intervals.", "",
         "| Run | Corpus | Engine | Workers | Trials | Median docs/s | Range | Median trial p95 ms | Peak summed RSS MiB | Verified slots |",
         "|---|---|---|---:|---:|---:|---|---:|---:|---:|"]
for r in summary:
    lines.append(f"| {r['label']} | {r['profile']} | {r['engine']} | {r['workers']} | {r['repeats']} | {r['docs_s_median']:.2f} | {r['docs_s_min']:.2f}–{r['docs_s_max']:.2f} | {r['p95_ms_median']:.2f} | {r['peak_rss_mib']:.1f} | {r['verified_outputs']} |")
lines += ["", "RSS is sampled every 200 ms over startup, warm-up, and measurement; Python sums parent and worker RSS and double-counts shared pages.",
          "Latency is per-operation service time, excluding queue waiting. Writes reach the OS page cache, not an fsync durability boundary.",
          "Each run validates final worker/fixture slots after timing. Overwritten intermediate outputs are not independently validated."]
(ROOT/"results/RESULTS.md").write_text("\n".join(lines)+"\n")
print(f"Summarized {len(runs)} successful runs, {sum(r['count'] for r in runs)} timed signing operations.")
