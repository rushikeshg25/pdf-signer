"""Alternating engine comparisons plus actual CLI runs, with bounded telemetry.

Only this script's TemporaryDirectory is removed. Original measurements survive.
"""
import argparse
import datetime as dt
import hashlib
import json
import os
import platform
import statistics
import subprocess
import sys
import tempfile
import time
from pathlib import Path

from checks import require

import psutil
from cryptography import x509
from cryptography.hazmat.primitives import hashes
ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT / 'benchmark/scripts'))
from validate import validate_folder


def power():
    b = psutil.sensors_battery()
    return None if b is None else {'ac': b.power_plugged, 'percent': b.percent}


def measure(command, output, affinity):
    with output.open('w') as f, output.with_suffix('.stderr').open('w') as err:
        start = time.monotonic()
        proc = subprocess.Popen(['taskset', '-c', affinity, *map(str, command)], stdout=f, stderr=err)
        ps = psutil.Process(proc.pid)
        telemetry = []
        while proc.poll() is None:
            try:
                cpu = ps.cpu_times()
                telemetry.append({'elapsed_s': round(time.monotonic()-start, 3), 'rss_bytes': ps.memory_info().rss,
                    'cpu_s': cpu.user+cpu.system, 'power': power()})
            except psutil.NoSuchProcess:
                break
            time.sleep(1)
        code=proc.wait()
    if code:
        raise RuntimeError(f'benchmark process failed ({code}): {output.with_suffix(".stderr").read_text()[:1000]}')
    return {'process_elapsed_s': time.monotonic()-start, 'peak_sampled_rss_bytes': max((r['rss_bytes'] for r in telemetry),default=0),
        'telemetry_interval_s': 1, 'telemetry': telemetry}


def run(args):
    args.results.mkdir(parents=True, exist_ok=False)
    runner, binary = args.runner.resolve(), args.binary.resolve()
    cert=x509.load_pem_x509_certificate((args.keys/'cert.pem').read_bytes())
    inputs={'files':[{'file':p.name,'bytes':p.stat().st_size,'sha256':hashlib.sha256(p.read_bytes()).hexdigest()}
        for p in sorted(args.corpus.glob('*.pdf'))], 'certificate_sha256':cert.fingerprint(hashes.SHA256()).hex(),
        'certificate_not_before':cert.not_valid_before_utc.isoformat(),'certificate_not_after':cert.not_valid_after_utc.isoformat(),
        'identity':'Caller-supplied test identity; private key excluded'}
    (args.results/'inputs.json').write_text(json.dumps(inputs,indent=2)+'\n')
    env = {'captured_utc': dt.datetime.now(dt.timezone.utc).isoformat(), 'kernel': platform.release(),
        'architecture': platform.machine(), 'cpu': next(l.split(':',1)[1].strip() for l in Path('/proc/cpuinfo').read_text().splitlines() if l.startswith('model name')),
        'logical_cpus': psutil.cpu_count(), 'affinity': args.affinity, 'power_before': power(),
        'go': subprocess.check_output([args.go, 'version'],text=True).strip(),
        'source_commit': subprocess.check_output(['git','rev-parse','HEAD'],cwd=ROOT,text=True).strip(),
        'runner_sha256': hashlib.sha256(runner.read_bytes()).hexdigest(), 'cli_sha256': hashlib.sha256(binary.read_bytes()).hexdigest(),
        'load_before': list(os.getloadavg()), 'filesystem': subprocess.check_output(['stat','-f','-c','%T',str(ROOT)],text=True).strip(),
        'notes': ['Shared host; existing services unchanged. No CPU governor or power setting changes.',
            'Engine comparison uses the same no-replace atomic output publication and measured slot removal in both modes.',
            'Runner holds fixed histograms; latency quantiles are upper bucket bounds with at most 10% bucket width.',
            'Engine timings exclude identity setup and JSONL CLI overhead. CLI runs are separate finite batches.',
            'RSS and CPU telemetry cover warmup plus measurement; sample interval 1 s may miss short peaks.',
            'All retained slot outputs independently verified; intermediate outputs are not all independently checked.']}
    (args.results/'environment.json').write_text(json.dumps(env,indent=2)+'\n')
    rows=[]
    sequence=[]
    for repeat in range(3):
        sequence.extend([('adapter',args.seconds),('sign-only',args.seconds)] if repeat%2==0 else [('sign-only',args.seconds),('adapter',args.seconds)])
    sequence += [('verified',args.seconds),('durable',args.seconds),('verified',args.endurance)]
    with tempfile.TemporaryDirectory(prefix='tool-performance-',dir=ROOT/'benchmark/work') as tmp:
        work=Path(tmp)
        for number,(mode,seconds) in enumerate(sequence):
            dest=work/f'run-{number}'
            raw=work/f'run-{number}.json'
            metrics=measure([runner,'--mode',mode,'--corpus',args.corpus.resolve(),'--keys',args.keys.resolve(),
                '--output',dest,'--workers',str(args.workers),'--warmup',f'{args.warmup}s','--duration',f'{seconds}s'],raw,args.affinity)
            row=json.loads(raw.read_text());row.update(metrics);row['trial']=number;row['endurance']=number==len(sequence)-1
            validation=validate_folder(dest,cert_path=args.keys/'cert.pem')
            row['retained_outputs_verified']=len(validation)
            (args.results/f'validation-{number}.json').write_text(json.dumps(validation,indent=2)+'\n')
            rows.append(row)
            with (args.results/'runs.jsonl').open('a') as f:f.write(json.dumps(row)+'\n')
            print(json.dumps({'trial':number,'mode':mode,'docs_s':row['measurement']['docs_s'],'verified':len(validation)}),flush=True)
            for p in dest.iterdir():p.unlink()
            dest.rmdir()
        cli=[]
        for workers in [1,2,4,8]:
            dest=work/f'cli-{workers}';dest.mkdir()
            manifest=work/f'cli-{workers}.jsonl'
            sources=sorted(args.corpus.resolve().glob('*.pdf'))
            with manifest.open('w') as f:
                for i in range(args.cli_jobs):f.write(json.dumps({'input':str(sources[i%len(sources)]),'output':str(dest/f'{i}.pdf')})+'\n')
            raw=work/f'cli-{workers}.out'
            metrics=measure([binary,'batch','--key',args.keys.resolve()/'key.pem','--cert',args.keys.resolve()/'cert.pem',
                '--manifest',manifest,'--workers',str(workers)],raw,args.affinity)
            records=[json.loads(line) for line in raw.read_text().splitlines()]
            summary=records[-1];require(summary['succeeded']==args.cli_jobs and summary['failed']==0, "Validation failed: summary['succeeded']==args.cli_jobs and summary['failed']==0")
            require(len(records)==args.cli_jobs+1 and all(r['verified'] and r['published'] for r in records[:-1]), "Validation failed: len(records)==args.cli_jobs+1 and all(r['verified'] and r['published'] for r in records[:-1])")
            checks=validate_folder(dest,cert_path=args.keys/'cert.pem')
            summary.update({'workers':workers,'all_outputs_independently_verified':len(checks),**metrics})
            cli.append(summary)
            for p in dest.iterdir():p.unlink()
            dest.rmdir()
        (args.results/'cli.json').write_text(json.dumps(cli,indent=2)+'\n')
    rates={mode:[r['measurement']['docs_s'] for r in rows if r['mode']==mode and not r['endurance']] for mode in ['adapter','sign-only']}
    summary={m:{'median_docs_s':statistics.median(v),'min_docs_s':min(v),'max_docs_s':max(v)} for m,v in rates.items()}
    summary['sign_only_to_adapter_ratio']=summary['sign-only']['median_docs_s']/summary['adapter']['median_docs_s']
    summary['investigate_below_90_percent']=summary['sign_only_to_adapter_ratio']<.9
    summary['power_after']=power()
    (args.results/'summary.json').write_text(json.dumps(summary,indent=2)+'\n')
    print(json.dumps(summary),flush=True)


if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('--runner',type=Path,required=True);p.add_argument('--binary',type=Path,required=True)
    p.add_argument('--results',type=Path,required=True);p.add_argument('--corpus',type=Path,default=ROOT/'benchmark/work/corpus/small')
    p.add_argument('--keys',type=Path,default=ROOT/'benchmark/work/keys');p.add_argument('--workers',type=int,default=8)
    p.add_argument('--warmup',type=int,default=30);p.add_argument('--seconds',type=int,default=30);p.add_argument('--endurance',type=int,default=1800)
    p.add_argument('--cli-jobs',type=int,default=512);p.add_argument('--affinity',default='0,2,4,6,8,10,12,13');p.add_argument('--go',default='go')
    run(p.parse_args())
