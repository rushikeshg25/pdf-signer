import { useRef, useState } from 'react';
import { ArrowDownToLine, FileText, Fingerprint, Plus, ShieldCheck, Trash2, X, Upload, CircleHelp, Check, LockKeyhole } from 'lucide-react';
import { GlassActionButton, GlassBadge, GlassButton, GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator, GlassCard, GlassTabs } from '@/components/liquid-glass';
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle, GlassPopoverDescription, GlassPopoverClose } from '@/components/liquid-glass/glass-popover';
import VerifyPDF from './VerifyPDF';
import { useSigner, size, type Item } from './useSigner';

function DocumentRow({ item, running, remove }: { item: Item; running: boolean; remove: () => void }) {
  return <li className="document-row">
    <span className="file-symbol" aria-hidden="true"><FileText /></span>
    <div className="file-details"><span className="file-name" title={item.file.name}>{item.file.name}</span>
      <span className={`file-state ${item.state}`} title={item.message}>{item.state === 'success' ? `Verified · ${item.ms?.toFixed(2)} ms · ${size(item.bytes!)} ` : item.message || `${size(item.file.size)} · Ready`}</span>
    </div>
    <div className="file-actions">
      {item.url ? <GlassButton asChild size="sm" material="tinted" className="bg-emerald-50 text-emerald-900" icon={<ArrowDownToLine />}><a href={item.url} download={item.file.name.replace(/\.pdf$/i, '') + '-signed.pdf'}>Download</a></GlassButton> : <span className="download-placeholder" aria-hidden="true" />}
      <GlassButton size="sm" material="tinted" className="bg-slate-100 text-slate-600 w-8 !px-0" aria-label={`Remove ${item.file.name}`} disabled={running} onClick={remove} icon={<X />} />
    </div>
  </li>;
}

export default function App() {
  const signer = useSigner();
  const [mode, setMode] = useState('sign');
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [filter, setFilter] = useState('all');
  const success = signer.items.filter(item => item.state === 'success');
  const failed = signer.items.filter(item => item.state === 'error' || item.state === 'cancelled');
  const visible = signer.items.filter(item => filter === 'all' || (filter === 'signed' ? item.state === 'success' : item.state !== 'success'));
  const blocked = !signer.info || signer.running || signer.loadingSample;
  const completed = signer.items.length > 0 && success.length === signer.items.length;
  const resetKey = signer.items.map(item => item.id).join(',');
  return <div className="app-shell">
    <a href={mode === 'sign' ? '#documents' : '#verify-documents'} className="skip-link">Skip to documents</a>
    <header className="topbar">
      <a className="brand" href="/" aria-label="PDF signer home"><span className="brand-mark"><ShieldCheck /></span><span>pdf-signer</span></a>
      <div className="connection" role="status"><span className={signer.info ? 'status-dot online' : 'status-dot'} /><span className="connection-label">{signer.connection}</span></div>
      <div className="top-actions"><span className="badge-slot"><GlassBadge>Demo</GlassBadge></span>
        <GlassPopover tempo="quick"><GlassPopoverTrigger aria-label="How it works"><CircleHelp /><span className="help-label">How it works</span></GlassPopoverTrigger>
          <GlassPopoverContent over="edge" align="end"><GlassPopoverTitle>Signed. Then verified.</GlassPopoverTitle><GlassPopoverDescription>The demo embeds an RSA signature and public certificate in your PDF, then checks its integrity before download.</GlassPopoverDescription><p className="popover-note">The certificate is self-signed. A valid signature does not establish a trusted identity.</p><GlassPopoverClose variant="solid">Got it</GlassPopoverClose></GlassPopoverContent>
        </GlassPopover>
      </div>
    </header>
    <main>
      <div className="intro"><div><h1>Make it signed.</h1><p>Your PDFs. A real signature. All local.</p></div><GlassTabs aria-label="PDF task" value={mode} onValueChange={setMode} options={[{ value: 'sign', label: 'Sign PDFs' }, { value: 'verify', label: 'Verify PDF' }]} /></div>
      <div hidden={mode !== 'sign'}>
      <div className="workbench">
        <section id="documents" className="workspace" aria-labelledby="workspace-title" tabIndex={-1}>
          <div className="section-heading"><h2 id="workspace-title">Documents</h2><span id="queue-count">{signer.items.length} of 12 files</span></div>
          <div className={`dropzone ${dragging ? 'dragging' : ''}`}
            onDragOver={event => { event.preventDefault(); if (!blocked) setDragging(true); }}
            onDragLeave={event => { if (!event.currentTarget.contains(event.relatedTarget as Node)) setDragging(false); }}
            onDrop={event => { event.preventDefault(); setDragging(false); signer.add(event.dataTransfer.files); setFilter('all'); }}>
            <div className="upload-art" aria-hidden="true"><div className="paper-sheet"><FileText /><span>PDF</span></div><span className="upload-bubble"><Upload /></span></div>
            <h3>Drop your PDFs here</h3><p>Trusted, unsigned PDFs · 8 MiB each</p>
            <div className="choose-actions"><GlassButton size="lg" material="tinted" className="bg-white text-slate-800" icon={<Plus />} disabled={blocked} onClick={() => input.current?.click()}>Choose PDFs</GlassButton><GlassButton size="lg" disabled={blocked} onClick={() => { setFilter('all'); void signer.sample(); }} aria-label="Try a sample PDF">Try a sample</GlassButton></div>
            <input id="files" ref={input} type="file" accept="application/pdf,.pdf" multiple hidden onChange={event => { signer.add(event.target.files || []); event.target.value = ''; setFilter('all'); }} />
          </div>
          <div className="queue-heading"><GlassTabs aria-label="Filter documents" value={filter} onValueChange={setFilter} size="sm" options={[{ value: 'all', label: 'All files' }, { value: 'ready', label: 'Unsigned' }, { value: 'signed', label: 'Signed' }]} /><span className="queue-caption">{success.length} verified</span></div>
          <div className="queue-region" tabIndex={0} aria-label="Document list">
            {visible.length ? <ul className="queue" aria-label="Document queue">{visible.map(item => <DocumentRow key={item.id} item={item} running={signer.running} remove={() => signer.remove(item.id)} />)}</ul> : <div className="empty-queue"><FileText aria-hidden="true" /><span>{signer.items.length ? 'No files in this view' : 'Your documents will appear here'}</span></div>}
          </div>
          <p className="notice" role="status" aria-live="polite">{signer.notice}</p>
          <div className="batch-actions"><div className="sign-slot"><GlassActionButton size="lg" material="tinted" className="bg-teal-800 text-white w-full" resetKey={resetKey} onAction={signer.sign} pendingLabel="Signing…" successLabel="Verified" disabled={blocked || !signer.items.length || completed}>{failed.length ? 'Retry files' : 'Sign PDFs'}</GlassActionButton></div>
            <GlassButtonGroup aria-label="Queue actions" size="lg" material="tinted" className="bg-slate-100 text-slate-600">
              <GlassButtonGroupItem aria-label="Cancel batch" title="Cancel batch" disabled={!signer.running} onClick={signer.cancel}><X /></GlassButtonGroupItem><GlassButtonGroupSeparator />
              <GlassButtonGroupItem aria-label="Clear queue" title="Clear queue" disabled={signer.running || !signer.items.length} onClick={() => signer.remove()}><Trash2 /></GlassButtonGroupItem>
            </GlassButtonGroup>
          </div>
          <p className="progress" role="status">{signer.running ? 'Signing and verifying your PDFs…' : failed.length ? `${failed.length} need attention. Retry when ready.` : completed ? 'Ready to download.' : 'Every download is verified.'}</p>
        </section>
        <aside className="receipt-panel" aria-labelledby="receipt-title">
          <div className="receipt-heading"><ShieldCheck /><h2 id="receipt-title">Signature receipt</h2></div>
          <div className="receipt-scene"><div className="seal-rings" aria-hidden="true"><span /><span /><span /></div>
            <GlassCard className="receipt-card p-6" tint={0.72}><div className={`receipt-seal ${failed.length ? 'attention' : ''}`}><ShieldCheck aria-hidden="true" /></div>
              <span className="receipt-state">{signer.running ? 'Signing in progress' : failed.length ? 'Needs attention' : completed ? 'Integrity verified' : 'Ready to sign'}</span>
              <strong className="receipt-number">{String(success.length).padStart(2, '0')}<span> / {String(signer.items.length).padStart(2, '0')}</span></strong><span className="receipt-unit">PDFs signed</span>
              <div className="receipt-metric"><span>Engine time</span><strong>{success.length ? success.reduce((total, item) => total + (item.ms || 0), 0).toFixed(2) : '—'}<small> ms</small></strong></div>
            </GlassCard>
          </div>
          <ul className="verification-list"><li><Check /> Original bytes preserved</li><li><Check /> RSA / SHA-256 signature</li><li><Check /> Verified before download</li></ul>
          <GlassButton size="lg" material="tinted" className="bg-white text-slate-800 w-full" icon={<ArrowDownToLine />} disabled={signer.running || !(success.length || failed.length)} onClick={signer.report}>Export report</GlassButton>
          <div className="identity"><span className="identity-label">Disposable test identity</span><p>Self-signed. Not a trusted identity.</p>
            <GlassPopover tempo="quick"><GlassPopoverTrigger disabled={!signer.info}><Fingerprint />Certificate</GlassPopoverTrigger><GlassPopoverContent over="edge" align="end"><GlassPopoverTitle>Test certificate</GlassPopoverTitle><GlassPopoverDescription>New identity on every server restart.</GlassPopoverDescription><code className="fingerprint">{signer.info?.fingerprint}</code><p className="popover-note">Expires {signer.info && new Date(signer.info.expires).toLocaleString()}</p><GlassPopoverClose>Close</GlassPopoverClose></GlassPopoverContent></GlassPopover>
          </div>
        </aside>
      </div>
      </div>
      <div hidden={mode !== 'verify'}><VerifyPDF token={signer.info?.token} maxBytes={signer.info?.max_bytes} /></div>
      <footer><span><LockKeyhole /> Keys stay in memory. Uploads are not retained.</span><span>Local demo</span></footer>
    </main>
  </div>;
}
