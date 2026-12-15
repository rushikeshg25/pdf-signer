export type SignatureCheck = {
  status: 'valid' | 'invalid' | 'unsupported'; message: string; profile: string; covers_current_document: boolean;
  subject?: string; issuer?: string; certificate_sha256?: string;
  certificate_validity?: 'within_dates' | 'expired' | 'not_yet_valid'; valid_from?: string; expires?: string;
};
export type Inspection = {
  status: 'valid' | 'invalid' | 'unsigned' | 'modified' | 'unsupported';
  signatures: SignatureCheck[]; trust: 'not_checked'; revocation: 'not_checked';
};
const record = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null && !Array.isArray(value);
const date = (value: unknown) => typeof value === 'string' && Number.isFinite(Date.parse(value));
function signature(value: unknown): value is SignatureCheck {
  if (!record(value) || typeof value.status !== 'string' || !['valid', 'invalid', 'unsupported'].includes(value.status) ||
      typeof value.message !== 'string' || typeof value.profile !== 'string' || typeof value.covers_current_document !== 'boolean') return false;
  for (const key of ['subject', 'issuer', 'certificate_sha256']) if (value[key] !== undefined && typeof value[key] !== 'string') return false;
  if (value.valid_from !== undefined && !date(value.valid_from)) return false;
  if (value.expires !== undefined && !date(value.expires)) return false;
  if (value.certificate_sha256 !== undefined && (typeof value.certificate_sha256 !== 'string' || !/^[a-f0-9]{64}$/.test(value.certificate_sha256) ||
      typeof value.certificate_validity !== 'string' || !['within_dates', 'expired', 'not_yet_valid'].includes(value.certificate_validity))) return false;
  return value.status !== 'valid' || typeof value.certificate_sha256 === 'string';
}

// Fail closed on incompatible/malformed API data instead of rendering a success
// badge or crashing while mapping signature details.
export async function readInspection(response: Response): Promise<Inspection> {
  const data: unknown = await response.json().catch(() => undefined);
  if (!response.ok) {
    const message = record(data) && typeof data.error === 'string' ? data.error :
      `Verification failed (${response.status}). Reload the demo and try again.`;
    throw new Error(message);
  }
  const invalid = () => new Error('Unexpected verification response. Reload the demo and try again.');
  if (!record(data) || typeof data.status !== 'string' || !['valid', 'invalid', 'unsigned', 'modified', 'unsupported'].includes(data.status) ||
      data.trust !== 'not_checked' || data.revocation !== 'not_checked' || !Array.isArray(data.signatures) ||
      data.signatures.length > 32 || !data.signatures.every(signature)) throw invalid();
  const signatures = data.signatures as SignatureCheck[];
  const expected = !signatures.length ? 'unsigned' : signatures.some(sig => sig.status === 'invalid') ? 'invalid' :
    signatures.some(sig => sig.status === 'unsupported') ? 'unsupported' :
      signatures.some(sig => sig.covers_current_document) ? 'valid' : 'modified';
  if (data.status !== expected) throw invalid();
  return data as Inspection;
}
