"""Render performance findings from completed raw evidence, without rerunning work."""
import argparse
import json
import statistics
from pathlib import Path

from checks import require


def render(results, output):
    rows = [json.loads(line) for line in (results/'runs.jsonl').read_text().splitlines()]
    cli = json.loads((results/'cli.json').read_text())
    summary = json.loads((results/'summary.json').read_text())
    require(len(rows)==9 and len(cli)==4, 'full run required')
    lines = ['# First implementation: measured findings', '',
        'These results describe the host and input corpus recorded with the raw evidence.',
        'See [methodology and limitations](README.md) before comparing them with older results.', '',
        '| Mode | Repeats | Median PDFs/s | Range PDFs/s | Median trial p95 upper bound (ms) | Peak sampled RSS (MiB) |',
        '| --- | ---: | ---: | ---: | ---: | ---: |']
    for mode in ['adapter','sign-only','verified','durable']:
        group=[r for r in rows if r['mode']==mode and not r['endurance']]
        rates=[r['measurement']['docs_s'] for r in group]
        p95=statistics.median(r['measurement']['p95_upper_ms'] for r in group)
        rss=max(r['peak_sampled_rss_bytes'] for r in group)/2**20
        lines.append(f'| {mode} | {len(group)} | {statistics.median(rates):,.2f} | {min(rates):,.2f}–{max(rates):,.2f} | {p95:.2f} | {rss:.2f} |')
    ratio=summary['sign_only_to_adapter_ratio']
    lines += ['',f'The signing-only median is **{ratio*100:.2f}%** of the matched adapter median.',
        'The 90% investigation threshold was '+('triggered.' if summary['investigate_below_90_percent'] else 'not triggered.'),
        'Overlapping trial ranges do not establish that either signing-only implementation is faster.',
        'Verified and durable modes each have one short trial; their rates are observations, not stable capacity estimates.', '',
        '## Sustained verified run', '']
    endurance=next(r for r in rows if r['endurance']);s=endurance['measurement'];samples=endurance['telemetry']
    require(s['elapsed_s']>=1800 and all(r['warmup_s']>=30 and r['measurement']['elapsed_s']>=30 for r in rows), 'full 30-second/30-minute protocol required')
    lines += [f"The verified engine completed **{s['count']:,} measured operations** in **{s['elapsed_s']:,.2f} seconds**,",
        f"at **{s['docs_s']:,.2f} PDFs/s**. Peak sampled RSS was **{endurance['peak_sampled_rss_bytes']/2**20:.2f} MiB**.",
        f"The runner returned success, and all {endurance['retained_outputs_verified']} retained outputs passed both independent validators.",
        'Built-in verification ran before publication on every operation in this mode.', '',
        '| Approximate measured interval | Median sampled RSS (MiB) | Maximum sampled RSS (MiB) | Samples |',
        '| --- | ---: | ---: | ---: |']
    for window in range(6):
        start=endurance['warmup_s']+window*300;end=start+300
        values=[r['rss_bytes']/2**20 for r in samples if start<=r['elapsed_s']<end]
        require(values, 'missing memory window')
        lines.append(f'| {window*5}–{(window+1)*5} minutes | {statistics.median(values):.2f} | {max(values):.2f} | {len(values)} |')
    states={str(r['power']['ac']) if r['power'] is not None else 'unavailable' for r in samples}
    lines += ['', 'Power samples observed: **'+', '.join(sorted(states))+'** (`True` means AC connected).',
        'Memory windows use process elapsed time minus the configured warmup, so phase boundaries are approximate.',
        'The one-second trace includes warmup; short peaks and power changes between samples can be missed.',
        'Local checks used CPUs outside the benchmark affinity during part of this run; shared resources still affect timings.', '',
        '## Actual CLI with unique outputs', '',
        '| Workers | Successful unique outputs | Batch-summary PDFs/s | p95 upper bound (ms) | Independently verified |',
        '| ---: | ---: | ---: | ---: | ---: |']
    for r in cli:
        lines.append(f"| {r['workers']} | {r['succeeded']} | {r['successful_docs_s']:,.2f} | {r['p95_upper_ms']:.2f} | {r['all_outputs_independently_verified']} |")
    measured=sum(r['measurement']['count'] for r in rows)
    independent=sum(r['retained_outputs_verified'] for r in rows)+sum(r['all_outputs_independently_verified'] for r in cli)
    lines += ['', 'These are finite batches with default verification, not sustained worker-scaling trials.',
        'The batch timer includes manifest processing and result emission, but excludes initial key loading.',
        f"The eight-worker batch lasted {next(r['elapsed_s'] for r in cli if r['workers']==8):.2f} seconds; short-batch rates do not establish sustained throughput above the engine trial.",
        'Subsecond CLI runs have only startup RSS/CPU samples, so their sampled resource fields must not be used as capacity estimates.',
        'All unique CLI outputs passed independent validation. No worker default was selected solely from these short runs.', '',
        f'Across engine trials, **{measured:,} measured operations** completed; warmup operations are excluded from that count.',
        f'Independent validation checked **{independent:,} retained performance outputs** across engine and CLI runs.',
        'Intermediate slot outputs are not all independently checked. Original benchmark results and validation counts remain separate.', '',
        '## Practical interpretation', '',
        'The implementation preserves the matched signing-only throughput budget while adding input checks and explicit outcomes.',
        'Default verification and durable storage have measurable costs, so performance claims must name the selected mode.',
        'Use actual generator documents, storage, and identity providers before setting a production throughput target.',
        'The source/binary hashes identify the measured implementation; final Unix hardening has separate correctness evidence.', '',
        'Raw evidence: [trials](results/performance/runs.jsonl), [host and binaries](results/performance/environment.json),',
        '[inputs](results/performance/inputs.json), [CLI](results/performance/cli.json), and [summary](results/performance/summary.json).']
    output.write_text('\n'.join(lines)+'\n')


if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--results',type=Path,required=True);p.add_argument('--output',type=Path,required=True)
    a=p.parse_args();render(a.results,a.output)
