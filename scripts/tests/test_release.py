"""Run release packaging with a foreign Go workspace in the caller environment."""
import os
from pathlib import Path
import subprocess
import sys
import tarfile
import tempfile
import unittest

ROOT = Path(__file__).resolve().parents[2]


class ReleaseTests(unittest.TestCase):
    def test_foreign_workspace_cannot_change_release_build(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder=Path(tmp)
            workspace=folder/'go.work'
            workspace.write_text('this is not a valid Go workspace\n')
            env=dict(os.environ,GOWORK=str(workspace))
            result=subprocess.run([sys.executable,str(ROOT/'scripts/build-release.py'),
                '--go',os.environ.get('TEST_GO','go'),'--version','test','--output',str(folder/'release')],
                cwd=folder,env=env,text=True,capture_output=True)
            self.assertEqual(result.returncode,0,result.stderr)
            archive=next((folder/'release').glob('*.tar.gz'))
            with tarfile.open(archive) as tar:
                names=tar.getnames()
                self.assertIn('pdf-signer',names)
                self.assertIn('LICENSES/go/LICENSE',names)
                self.assertIn('THIRD_PARTY_NOTICES.md',names)
                self.assertTrue(all(m.uid==0 and m.gid==0 and m.mtime==0 for m in tar.getmembers()))


if __name__=='__main__':unittest.main()
