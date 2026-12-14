"""Check local inline Markdown file links in maintained guides.

This deliberately does not fetch URLs or validate HTML/Markdown anchors.
"""
import re
import sys
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]


def broken_links(files):
    broken = []
    for source in files:
        fenced = False
        for number, line in enumerate(source.read_text(encoding='utf-8').splitlines(), 1):
            if line.lstrip().startswith(('```', '~~~')):
                fenced = not fenced
                continue
            if fenced:
                continue
            for target in re.findall(r'\[[^\]]*\]\(([^\s)]+)\)', line):
                url = urlsplit(target.strip('<>'))
                if url.scheme or url.netloc or not url.path:
                    continue
                if not (source.parent / unquote(url.path)).is_file():
                    broken.append(f'{source}:{number}: missing {target}')
    return broken


def main():
    files = [ROOT / 'README.md', ROOT / 'CONTRIBUTING.md', *sorted((ROOT / 'docs').glob('*.md'))]
    errors = broken_links(files)
    if errors:
        print('\n'.join(errors), file=sys.stderr)
        return 1
    print(f'Local Markdown file links passed in {len(files)} guides (anchors and remote URLs excluded).')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
