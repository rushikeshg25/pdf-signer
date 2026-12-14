"""Evidence gates must remain active when Python optimization is enabled."""
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

ROOT=Path(__file__).resolve().parents[2]


class BenchmarkValidationTests(unittest.TestCase):
    def test_short_warmup_is_rejected_even_with_python_optimization(self):
        source=ROOT/'benchmark/implementation/results/performance'
        with tempfile.TemporaryDirectory() as tmp:
            folder=Path(tmp)
            rows=[json.loads(line) for line in (source/'runs.jsonl').read_text().splitlines()]
            for row in rows:row['warmup_s']=0
            (folder/'runs.jsonl').write_text(''.join(json.dumps(row)+'\n' for row in rows))
            for name in ['cli.json','summary.json']:(folder/name).write_bytes((source/name).read_bytes())
            output=folder/'findings.md'
            for flags in [[],['-O']]:
                with self.subTest(flags=flags):
                    result=subprocess.run([sys.executable,*flags,str(ROOT/'benchmark/implementation/summarize.py'),
                        '--results',str(folder),'--output',str(output)],text=True,capture_output=True)
                    self.assertNotEqual(result.returncode,0,'short warmup was published as a full protocol')
                    self.assertFalse(output.exists())


if __name__=='__main__':unittest.main()
