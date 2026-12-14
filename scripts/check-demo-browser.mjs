import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const base = process.env.DEMO_URL || 'http://127.0.0.1:18765';
const browser = await chromium.launch(process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE } : {});
const page = await browser.newPage({ viewport: { width: 1360, height: 1000 } });
const errors = [];
page.on('pageerror', error => errors.push(error.message));
const source = await readFile(new URL('../internal/demo/web/sample.pdf', import.meta.url));
await mkdir('work/browser', { recursive: true });
page.setDefaultTimeout(12000);
await page.addInitScript(() => {
  window.__shifts = [];
  window.__csp = [];
  new PerformanceObserver(list => {
    for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.__shifts.push({ value: entry.value, time: entry.startTime, sources: entry.sources.map(source => ({ tag: source.node?.tagName, className: source.node?.className, decorative: source.node instanceof Element && source.node.matches('[data-glass-card-shadow][aria-hidden]'), text: source.node?.textContent?.slice(0, 60), previous: source.previousRect.toJSON(), current: source.currentRect.toJSON() })) });
  }).observe({ type: 'layout-shift', buffered: true });
  document.addEventListener('securitypolicyviolation', event => window.__csp.push(event.violatedDirective));
});
async function anchors() {
  return page.locator('.workbench:not(.verify-workbench) .workspace, .workbench:not(.verify-workbench) .receipt-panel, .queue-region, .workbench:not(.verify-workbench) .batch-actions, .workbench:not(.verify-workbench) .progress').evaluateAll(nodes => nodes.map(node => {
    const { x, y, width, height } = node.getBoundingClientRect();
    return [x, y, width, height].map(value => Math.round(value));
  }));
}
async function stable(expected, stage) {
  assert.deepEqual(await anchors(), expected, `layout moved during ${stage}`);
}

try {
  await page.goto(base);
  await page.getByText('Local signer ready', { exact: true }).waitFor();
  const initial = await anchors();
  await page.screenshot({ path: 'work/browser/demo-desktop.png', fullPage: true });
  await page.getByRole('button', { name: 'How it works' }).click();
  await page.getByRole('heading', { name: 'Signed. Then verified.' }).waitFor();
  await page.getByRole('button', { name: 'Got it' }).click();
  await page.getByRole('button', { name: 'Try a sample PDF' }).click();
  await page.getByText('1 of 12 files', { exact: true }).waitFor();
  await stable(initial, 'adding a file');
  await page.route('**/api/sign', async route => { await new Promise(resolve => setTimeout(resolve, 1500)); await route.continue(); });
  await page.getByRole('button', { name: 'Sign PDFs', exact: true }).click();
  const link = page.getByRole('link', { name: 'Download', exact: true });
  await link.waitFor();
  assert.equal(await page.locator('.file-state.success').count(), 1);
  await stable(initial, 'delayed signing success');
  await page.unrouteAll({ behavior: 'wait' });
  const [download] = await Promise.all([page.waitForEvent('download'), link.click()]);
  await download.saveAs('work/browser/demo-signed.pdf');
  const signed = await readFile('work/browser/demo-signed.pdf');
  assert.ok(signed.subarray(0, source.length).equals(source));
  assert.ok(signed.includes(Buffer.from('/ByteRange')));
  const [report] = await Promise.all([page.waitForEvent('download'), page.getByRole('button', { name: 'Export report' }).click()]);
  await report.saveAs('work/browser/demo-report.json');
  const result = JSON.parse(await readFile('work/browser/demo-report.json', 'utf8'));
  assert.equal(result.files[0].verified, true);
  assert.equal(result.demo, true);
  assert.equal(Object.hasOwn(result, 'token'), false);
  await page.screenshot({ path: 'work/browser/demo-verified.png', fullPage: true });
  await page.getByRole('button', { name: 'Clear queue', exact: true }).click();
  await page.locator('#files').setInputFiles({ name: '<bad>.pdf', mimeType: 'application/pdf', buffer: Buffer.from('invalid PDF') });
  await page.getByRole('button', { name: 'Sign PDFs', exact: true }).click();
  await page.locator('.file-state.error').waitFor();
  await stable(initial, 'invalid PDF');
  assert.equal(await page.getByRole('link', { name: 'Download', exact: true }).count(), 0);
  assert.equal(await page.locator('.queue .file-name').textContent(), '<bad>.pdf');
  await page.getByRole('button', { name: 'Clear queue', exact: true }).click();
  // Delay a real route to make cancellation deterministic; no success is mocked.
  await page.route('**/api/sign', async route => { await new Promise(resolve => setTimeout(resolve, 2500)); await route.abort(); });
  await page.locator('#files').setInputFiles({ name: 'cancel.pdf', mimeType: 'application/pdf', buffer: source });
  await page.getByRole('button', { name: 'Sign PDFs', exact: true }).click();
  await page.getByRole('button', { name: 'Cancel batch', exact: true }).click();
  await page.getByText('Cancelled. Retry when ready.', { exact: true }).waitFor();
  await page.unrouteAll({ behavior: 'wait' });
  await stable(initial, 'cancellation');
  await page.getByRole('button', { name: 'Retry files', exact: true }).click();
  await page.locator('.file-state.success').waitFor();
  await stable(initial, 'retry');
  await page.getByRole('radio', { name: 'Unsigned', exact: true }).click();
  await page.getByText('No files in this view', { exact: true }).waitFor();
  await stable(initial, 'filter');
  await page.getByRole('radio', { name: 'All files', exact: true }).click();
  const shifts = await page.evaluate(() => window.__shifts.reduce((sum, entry) => sum + entry.value, 0));
  // The kit animates an aria-hidden popover shadow. Keep its raw CLS in the
  // report, but distinguish that requested effect from moving content/controls.
  const contentShifts = await page.evaluate(() => window.__shifts.filter(entry => !entry.sources.length || !entry.sources.every(source => source.decorative)).reduce((sum, entry) => sum + entry.value, 0));
  if (contentShifts >= 0.001) console.log(JSON.stringify(await page.evaluate(() => window.__shifts), null, 2));
  assert.ok(contentShifts < 0.001, `unexpected content layout shift: ${contentShifts}`);
  assert.deepEqual(await page.evaluate(() => window.__csp), [], 'CSP violations');
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth), false, `layout overflows at ${width}px`);
    const controls = await page.locator('.workbench:not(.verify-workbench) .batch-actions').evaluate(node => {
      const outer = node.getBoundingClientRect();
      return [...node.querySelectorAll('button')].every(button => {
        const rect = button.getBoundingClientRect();
        return rect.left >= outer.left - 1 && rect.right <= outer.right + 1;
      });
    });
    assert.ok(controls, `actions overflow at ${width}px`);
    const labelFits = await page.locator('.workbench:not(.verify-workbench) .sign-slot button > span.box-content').evaluate(label => {
      const box = label.getBoundingClientRect();
      const text = label.lastElementChild.getBoundingClientRect();
      return text.left >= box.left && text.right <= box.right;
    });
    assert.ok(labelFits, `signing label is clipped at ${width}px`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: 'work/browser/demo-mobile.png', fullPage: true });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth), false, 'mobile layout overflows');
  assert.deepEqual(errors, [], 'browser runtime errors');
  console.log(`Browser passed: signing/download, report, error, cancellation/retry, filters, 320–1440px layouts, CSP, no runtime errors; content shift=${contentShifts}; raw CLS including animated shadow=${shifts}.`);
} finally { await browser.close(); }
