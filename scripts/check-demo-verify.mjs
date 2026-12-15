import assert from 'node:assert/strict';
import { readFile, mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';

const base = process.env.DEMO_URL || 'http://127.0.0.1:18765';
const browser = await chromium.launch(process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE } : {});
try {
  const page = await browser.newPage({ viewport: { width: 1360, height: 1000 } });
  page.setDefaultTimeout(15000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  const sample = await readFile('internal/demo/web/sample.pdf');
  const info = await (await page.request.get(`${base}/api/info`)).json();
  const response = await page.request.post(`${base}/api/sign`, { headers: { Origin: base, 'X-Demo-Token': info.token, 'Content-Type': 'application/pdf' }, data: sample });
  assert.equal(response.status(), 200);
  const signed = await response.body();
  await page.goto(base);
  await page.getByRole('button', { name: 'Try a sample PDF' }).click();
  await page.getByText('1 of 12 files', { exact: true }).waitFor();
  await page.getByRole('radio', { name: 'Verify PDF', exact: true }).click();
  await page.getByRole('link', { name: 'Skip to documents' }).focus();
  await page.keyboard.press('Enter');
  assert.equal(await page.evaluate(() => document.activeElement?.id), 'verify-documents');
  const anchors = () => page.locator('.verify-workbench .workspace, .verify-result, .verify-workbench .batch-actions').evaluateAll(nodes => nodes.map(node => { const r = node.getBoundingClientRect(); return [r.x + scrollX, r.y + scrollY, r.width, r.height].map(Math.round); }));
  const positions = await anchors();
  async function check(name, buffer, title) {
    await page.locator('#verify-file').setInputFiles({ name, mimeType: 'application/pdf', buffer });
    await page.getByRole('button', { name: 'Verify PDF', exact: true }).click();
    await page.getByText(title, { exact: true }).waitFor();
    assert.deepEqual(await anchors(), positions, `verification layout shifted for ${name}`);
  }
  await check('already-signed.pdf', signed, 'Integrity verified');
  await page.getByText('Trust and revocation: not checked.', { exact: true }).waitFor();
  const reportDownload = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Export verification report' }).click();
  const reportFile = await reportDownload;
  const report = JSON.parse(await readFile(await reportFile.path(), 'utf8'));
  assert.equal(reportFile.suggestedFilename(), 'pdf-verification-report.json');
  assert.equal(report.file.name, 'already-signed.pdf');
  assert.equal(report.file.bytes, signed.length);
  assert.equal(report.inspection.status, 'valid');
  assert.equal(report.inspection.trust, 'not_checked');
  assert.equal(report.inspection.revocation, 'not_checked');
  assert.equal(report.inspection.signatures[0].certificate_sha256, info.fingerprint);
  assert.ok(Number.isFinite(Date.parse(report.checked_at)));
  await page.getByText('Certificate details', { exact: true }).click();
  await page.getByText('Valid from', { exact: true }).waitFor();
  await page.getByText('Valid until', { exact: true }).waitFor();
  await page.getByText('Certificate details', { exact: true }).click();
  await page.getByText(`CN=pdf-signer DEMO ONLY`, { exact: true }).first().waitFor();
  await mkdir('work/browser', { recursive: true });
  await page.screenshot({ path: 'work/browser/demo-verify-desktop.png', fullPage: true });
  await check('unsigned.pdf', sample, 'No signatures found');
  const tampered = Buffer.from(signed);
  const offset = tampered.indexOf('/Helvetica');
  assert.ok(offset >= 0); tampered[offset + 9] = 'b'.charCodeAt(0);
  await check('changed.pdf', tampered, 'Verification failed');
  await check('appended.pdf', Buffer.concat([signed, Buffer.from('\n% after signing\n')]), 'Later changes detected');
  await check('broken.pdf', Buffer.from('not a PDF'), 'cannot read PDF; encrypted or malformed files are not supported');
  await page.route('**/api/verify', async route => { await new Promise(resolve => setTimeout(resolve, 2500)); await route.abort(); });
  await page.locator('#verify-file').setInputFiles({ name: 'cancel-check.pdf', mimeType: 'application/pdf', buffer: signed });
  await page.getByRole('button', { name: 'Verify PDF', exact: true }).click();
  await page.getByRole('button', { name: 'Cancel check', exact: true }).click();
  await page.getByText('Verification cancelled. You can retry.', { exact: true }).waitFor();
  await page.unrouteAll({ behavior: 'wait' });
  await page.getByRole('radio', { name: 'Sign PDFs', exact: true }).click();
  await page.getByText('1 of 12 files', { exact: true }).waitFor(); // Signing queue survives switching tasks.
  await page.getByRole('radio', { name: 'Verify PDF', exact: true }).click();
  await check('already-signed.pdf', signed, 'Integrity verified');
  for (const width of [320, 390, 768, 1360]) {
    await page.setViewportSize({ width, height: 1000 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false, `verify overflow at ${width}`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.screenshot({ path: 'work/browser/demo-verify-mobile.png', fullPage: true });
  assert.deepEqual(errors, []);
  console.log('Separate Verify PDF passed: real upload, valid/unsigned/tampered/appended/malformed results, cancellation/retry, preserved sign queue, fixed layout, and mobile widths.');
} finally { await browser.close(); }
