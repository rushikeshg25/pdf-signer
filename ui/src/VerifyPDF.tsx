import { useEffect, useRef, useState } from 'react';
import { ArrowDownToLine, FileCheck2, FileText, Plus, ShieldCheck, X } from 'lucide-react';
import { GlassActionButton, GlassButton, GlassCard } from '@/components/liquid-glass';
import { size } from './useSigner';
import { downloadJSON } from './downloadJSON';

import { readInspection, type Inspection } from './verification';
const titles = { valid: 'Integrity verified', invalid: 'Verification failed', unsigned: 'No signatures found', modified: 'Later changes detected', unsupported: 'Not fully supported' };
const descriptions = {
  valid: 'Signatures passed. A signature covers the complete uploaded file.',
  invalid: 'A signature or its signed bytes did not pass verification.',
  unsigned: 'This PDF has no embedded digital signatures.',
  modified: 'Signed bytes verify, but later bytes are not covered. Permitted changes were not assessed.',
  unsupported: 'At least one signature uses a profile or algorithm this demo cannot check.',
};

export default function VerifyPDF({ token, maxBytes }: { token?: string; maxBytes?: number }) {
  const [file, setFile] = useState<File>();
  const [result, setResult] = useState<Inspection>();
  const [checkedAt, setCheckedAt] = useState<string>();
  const [error, setError] = useState('');
  const [running, setRunning] = useState(false);
  const [dragging, setDragging] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const request = useRef<AbortController | null>(null);
  useEffect(() => () => request.current?.abort(), []);
  const blocked = !token || running;
  function choose(files: FileList | File[]) {
    if (blocked) return;
    const next = files[0];
    if (!next) return;
    if (files.length !== 1 || !/\.pdf$/i.test(next.name) || !next.size || next.size > (maxBytes || 8388608)) {
      setError('Choose one nonempty PDF, up to 8 MiB.'); return;
    }
    setFile(next); setResult(undefined); setCheckedAt(undefined); setError('');
  }
  async function verify() {
    if (!file || !token || request.current) return;
    const controller = new AbortController(); request.current = controller;
    setRunning(true); setResult(undefined); setCheckedAt(undefined); setError('');
    try {
      const response = await fetch('/api/verify', {
        method: 'POST', headers: { 'Content-Type': 'application/pdf', 'X-Demo-Token': token },
        body: file, signal: controller.signal,
      });
      const checked = await readInspection(response);
      if (controller.signal.aborted) throw new DOMException('Verification cancelled', 'AbortError');
      setResult(checked); setCheckedAt(new Date().toISOString());
    } catch (error) {
      setError(controller.signal.aborted ? 'Verification cancelled. You can retry.' : error instanceof TypeError ? 'Cannot reach the local demo. Start it and retry.' : error instanceof Error ? error.message : 'Verification request failed.');
      throw error;
    } finally { request.current = null; setRunning(false); }
  }
  const reset = () => { setFile(undefined); setResult(undefined); setCheckedAt(undefined); setError(''); };
  function exportReport() {
    if (!result || !file || !checkedAt || running) return;
    downloadJSON({ schema_version: 1, checked_at: checkedAt, file: { name: file.name, bytes: file.size },
      inspection: result, scope: 'Offline signature integrity. Trust, revocation, timestamps, and permitted changes are not assessed.' }, 'pdf-verification-report.json');
  }
  return <div className="workbench verify-workbench">
    <section id="verify-documents" className="workspace" aria-labelledby="verify-title" tabIndex={-1}>
      <div className="section-heading"><h2 id="verify-title">Verify an existing PDF</h2><FileCheck2 size={18} aria-hidden="true" /></div>
      <div className={`dropzone ${dragging ? 'dragging' : ''}`}
        onDragOver={event => { event.preventDefault(); if (!blocked) setDragging(true); }}
        onDragLeave={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setDragging(false); }}
        onDrop={event => { event.preventDefault(); setDragging(false); choose(event.dataTransfer.files); }}>
        <div className="upload-art" aria-hidden="true"><div className="paper-sheet"><FileCheck2 /><span>PDF</span></div></div>
        <h3>Drop a signed PDF here</h3><p>Trusted PDFs · up to 8 MiB</p>
        <GlassButton size="lg" material="tinted" className="bg-white text-slate-800" icon={<Plus />} disabled={blocked} onClick={() => input.current?.click()}>Choose signed PDF</GlassButton>
        <input id="verify-file" ref={input} type="file" accept="application/pdf,.pdf" hidden onChange={event => { choose(event.target.files || []); event.target.value = ''; }} />
      </div>
      <div className="verify-selected">
        <FileText aria-hidden="true" /><div><span className="file-name" title={file?.name}>{file?.name || 'No file selected'}</span><span className="verify-file-size">{file ? size(file.size) : 'The uploaded file stays unchanged.'}</span></div>
      </div>
      <p className="notice" role="status">{error}</p>
      <div className="batch-actions">
        <div className="sign-slot"><GlassActionButton size="lg" material="tinted" className="bg-teal-800 text-white w-full" disabled={blocked || !file} resetKey={file} onAction={verify} pendingLabel="Checking…" successLabel="Checked" resetAfter={1500}>Verify PDF</GlassActionButton></div>
        <GlassButton size="lg" material="tinted" className="bg-slate-100 text-slate-600" icon={<X />} disabled={!file && !error && !result} onClick={() => running ? request.current?.abort() : reset()}>{running ? 'Cancel check' : 'Clear file'}</GlassButton>
      </div>
      <p className="progress" role="status">{running ? 'Checking embedded signatures…' : 'Offline check. No document changes.'}</p>
    </section>
    <aside className="receipt-panel verify-result" aria-labelledby="verify-result-title">
      <div className="receipt-heading"><ShieldCheck /><h2 id="verify-result-title">Verification result</h2><GlassButton size="sm" material="tinted" className="ml-auto bg-white text-slate-800 w-8 !px-0" icon={<ArrowDownToLine />} aria-label="Export verification report" title="Export verification report" disabled={!result || running} onClick={exportReport} /></div>
      <div className="receipt-scene"><div className="seal-rings" aria-hidden="true"><span /><span /><span /></div>
        <GlassCard className="receipt-card p-6" tint={0.72}>
          <div className={`receipt-seal ${result && result.status !== 'valid' ? 'attention' : ''}`}><FileCheck2 aria-hidden="true" /></div>
          <strong className="verify-status" role="status">{running ? 'Checking signatures' : result ? titles[result.status] : error ? 'Check not completed' : 'Ready to verify'}</strong>
          <p className="verify-summary">{result ? descriptions[result.status] : error ? 'Resolve the message beside the file, then try again.' : 'Select an already signed PDF to check its integrity.'}</p>
          <span className="verify-count">{result ? `${result.signatures.length} signature${result.signatures.length === 1 ? '' : 's'} found` : '—'}</span>
        </GlassCard>
      </div>
      <div className="signature-details" tabIndex={0} aria-label="Signature details">
        {result?.signatures.map((sig, index) => <article key={index} className="signature-detail">
          <h3>Signature {index + 1} <span>{sig.status === 'valid' ? 'Verified bytes' : sig.status === 'invalid' ? 'Failed' : 'Unsupported'}</span></h3>
          <p>{sig.message}</p>
          {sig.certificate_sha256 && <><dl><dt>Certificate subject</dt><dd>{sig.subject || 'Not provided'}</dd><dt>Issuer</dt><dd>{sig.issuer || 'Not provided'}</dd><dt>Certificate dates</dt><dd>{sig.certificate_validity === 'within_dates' ? 'Within validity period' : sig.certificate_validity === 'expired' ? 'Expired' : 'Not yet valid'}</dd></dl>
            <details><summary>Certificate details</summary><dl><dt>Valid from</dt><dd>{sig.valid_from ? new Date(sig.valid_from).toISOString() : 'Not provided'}</dd><dt>Valid until</dt><dd>{sig.expires ? new Date(sig.expires).toISOString() : 'Not provided'}</dd><dt>Signature profile</dt><dd>{sig.profile}</dd></dl><code className="fingerprint">{sig.certificate_sha256}</code></details></>}
        </article>)}
        {!result?.signatures.length && <p className="verify-placeholder">Signature details appear here.</p>}
      </div>
      <p className="verify-trust"><strong>Trust and revocation: not checked.</strong><br />A valid signature does not establish a trusted identity.</p>
    </aside>
  </div>;
}
