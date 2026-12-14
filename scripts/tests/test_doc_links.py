import importlib.util
from pathlib import Path
import tempfile
import unittest

SCRIPT = Path(__file__).resolve().parents[1] / 'check-doc-links.py'
SPEC = importlib.util.spec_from_file_location('doc_links', SCRIPT)
MODULE = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(MODULE)


class DocLinkTests(unittest.TestCase):
    def test_missing_relative_file_is_reported_with_source_line(self):
        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            (folder / 'present.md').write_text('# Present\n')
            guide = folder / 'guide.md'
            guide.write_text('[valid](present.md#anchor) [remote](https://example.com/missing)\n'
                             '[broken](missing.md)\n```sh\n[example](not-a-link.md)\n```\n')
            self.assertEqual(MODULE.broken_links([guide]), [f'{guide}:2: missing missing.md'])


if __name__ == '__main__':
    unittest.main()
