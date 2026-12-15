import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
const base = process.env.DEMO_URL || 'http://127.0.0.1:18765';
const browser = await chromium.launch(process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE } : {});
try {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(base);
  await page.getByRole('radio', { name: 'Verify PDF', exact: true }).click();
  await page.getByRole('button', { name: 'Choose signed PDF' }).waitFor();
  const sample = await readFile('internal/demo/web/sample.pdf');
  const invalid = 'Unexpected verification response. Reload the demo and try again.';
  for (const [payload, message, status] of [
    ['not JSON', invalid, 200],
    [{ status: 'valid', signatures: [{ status: ['valid'], message: 'Malformed enum', profile: 'adbe.pkcs7.detached', covers_current_document: true }], trust: 'not_checked', revocation: 'not_checked' }, invalid, 200],
    [{ status: 'valid', signatures: null }, invalid, 200],
    [{ status: 'valid', signatures: [], trust: 'not_checked', revocation: 'not_checked' }, invalid, 200],
    [{ status: 'unknown', signatures: [], trust: 'not_checked', revocation: 'not_checked' }, invalid, 200],
    ['server unavailable', 'Verification failed (503). Reload the demo and try again.', 503],
  ]) {
    await page.route('**/api/verify', route => route.fulfill({ status, contentType: 'application/json', body: typeof payload === 'string' ? payload : JSON.stringify(payload) }));
    await page.locator('#verify-file').setInputFiles({ name: 'input.pdf', mimeType: 'application/pdf', buffer: sample });
    await page.getByRole('button', { name: 'Verify PDF', exact: true }).click();
    await page.getByText(message, { exact: true }).waitFor();
    assert.equal(await page.getByText('Integrity verified', { exact: true }).count(), 0);
    await page.unrouteAll({ behavior: 'wait' });
  }
  // A normal response must still work after malformed responses.
  await page.locator('#verify-file').setInputFiles({ name: 'unsigned.pdf', mimeType: 'application/pdf', buffer: sample });
  await page.getByRole('button', { name: 'Verify PDF', exact: true }).click();
  await page.getByText('No signatures found', { exact: true }).waitFor();
  // An invalid replacement must not discard the previous selection or report.
  await page.locator('#verify-file').setInputFiles({ name: 'wrong.txt', mimeType: 'text/plain', buffer: Buffer.from('not PDF') });
  await page.getByText('Choose one nonempty PDF, up to 8 MiB.', { exact: true }).waitFor();
  await page.getByText('unsigned.pdf', { exact: true }).waitFor();
  await page.getByText('No signatures found', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Clear file', exact: true }).click();
  await page.getByText('Ready to verify', { exact: true }).waitFor();
  await page.locator('#verify-file').setInputFiles({ name: 'empty.pdf', mimeType: 'application/pdf', buffer: Buffer.alloc(0) });
  await page.getByText('Check not completed', { exact: true }).waitFor();
  await page.getByRole('button', { name: 'Clear file', exact: true }).click();
  await page.getByText('Ready to verify', { exact: true }).waitFor();
  assert.deepEqual(errors, []);
  console.log('Verification error handling passed: malformed JSON/schema, inconsistent success, HTTP errors, and real retry.');
} finally { await browser.close(); }
