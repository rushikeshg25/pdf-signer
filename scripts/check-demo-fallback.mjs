import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const browser = await chromium.launch({
  ...(process.env.BROWSER_EXECUTABLE ? { executablePath: process.env.BROWSER_EXECUTABLE } : {}),
  args: ['--disable-webgl'],
});
try {
  const page = await browser.newPage({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' });
  page.setDefaultTimeout(12000);
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.goto(process.env.DEMO_URL || 'http://127.0.0.1:18765');
  assert.equal(await page.evaluate(() => !!document.createElement('canvas').getContext('webgl2')), false);
  await page.getByRole('button', { name: 'Try a sample PDF' }).click();
  await page.getByText('1 of 12 files', { exact: true }).waitFor();
  const actionPosition = () => page.locator('.workbench:not(.verify-workbench) .batch-actions').evaluate(node => { const r = node.getBoundingClientRect(); return [r.x + scrollX, r.y + scrollY, r.width, r.height]; });
  const actionsBefore = await actionPosition();
  await page.getByRole('button', { name: 'Sign PDFs', exact: true }).click();
  await page.getByRole('link', { name: 'Download', exact: true }).waitFor();
  assert.deepEqual(await actionPosition(), actionsBefore);
  const all = page.getByRole('radio', { name: 'All files', exact: true });
  await all.focus(); await all.press('ArrowRight');
  await page.getByText('No files in this view', { exact: true }).waitFor();
  const help = page.getByRole('button', { name: 'How it works' });
  await help.focus(); await help.press('Enter');
  await page.getByRole('heading', { name: 'Signed. Then verified.' }).waitFor();
  await page.keyboard.press('Escape');
  await page.getByRole('heading', { name: 'Signed. Then verified.' }).waitFor({ state: 'hidden' });
  assert.equal(await help.evaluate(node => node === document.activeElement), true, 'popover restores keyboard focus');
  await page.screenshot({ path: 'work/browser/demo-fallback.png', fullPage: true });
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  assert.deepEqual(errors, []);
  console.log('Fallback passed: no WebGL2, reduced motion, real signing, stable actions, keyboard tabs and popover focus.');
} finally { await browser.close(); }
