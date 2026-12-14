import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';

const manifest = JSON.parse(await readFile('ui/liquid-glass.lock.json', 'utf8'));
for (const [path, expected] of Object.entries(manifest.files)) {
  const actual = createHash('sha256').update(await readFile(`ui/src/components/liquid-glass/${path}`)).digest('hex');
  assert.equal(actual, expected, `upstream component changed: ${path}`);
}
const generated = ['app.js', 'app.css'];
const before = await Promise.all(generated.map(file => readFile(`internal/demo/web/${file}`)));
execFileSync('npm', ['run', 'check:ui'], { stdio: 'inherit' });
execFileSync('npm', ['run', 'build:ui'], { stdio: 'inherit' });
for (const [index, file] of generated.entries()) {
  assert.ok(before[index].equals(await readFile(`internal/demo/web/${file}`)), `${file} is stale: run npm run build:ui and commit the output`);
}
assert.deepEqual((await readdir('internal/demo/web')).sort(), ['app.css', 'app.js', 'index.html', 'sample.pdf']);
console.log('UI source passed: original upstream components, types, and reproducible embedded assets.');
