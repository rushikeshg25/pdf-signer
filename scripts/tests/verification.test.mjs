import assert from 'node:assert/strict';
import test from 'node:test';
import { readInspection } from '../../ui/src/verification.ts';

const signature = { status: 'valid', message: 'Verified', profile: 'adbe.pkcs7.detached', covers_current_document: true,
  certificate_sha256: 'a'.repeat(64), certificate_validity: 'within_dates', valid_from: '2026-01-01T00:00:00Z', expires: '2027-01-01T00:00:00Z' };
const response = payload => new Response(JSON.stringify(payload));
const inspection = sig => ({ status: 'valid', trust: 'not_checked', revocation: 'not_checked', signatures: [sig] });

test('accepts a valid response with certificate details', async () => {
  const payload = inspection(signature);
  assert.deepEqual(await readInspection(response(payload)), payload);
});
for (const [name, changes] of [
  ['array status', { status: ['valid'] }],
  ['array validity', { certificate_validity: ['within_dates'] }],
  ['invalid date', { expires: 'not a date' }],
  ['missing fingerprint', { certificate_sha256: undefined }],
]) {
  test(`rejects ${name}`, async () => {
    await assert.rejects(readInspection(response(inspection({ ...signature, ...changes }))), /Unexpected verification response/);
  });
}
test('rejects inconsistent aggregate status', async () => {
  await assert.rejects(readInspection(response({ ...inspection(signature), signatures: [] })), /Unexpected verification response/);
});
test('uses an HTTP error message when the body is not JSON', async () => {
  await assert.rejects(readInspection(new Response('server unavailable', { status: 503 })), /Verification failed \(503\)/);
});
