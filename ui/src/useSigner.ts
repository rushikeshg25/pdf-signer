import { useEffect, useRef, useState } from 'react';

export type Item = {
  id: number; file: File; state: 'pending' | 'signing' | 'success' | 'error' | 'cancelled';
  message?: string; url?: string; bytes?: number; ms?: number;
};
type Identity = { token: string; fingerprint: string; expires: string; max_bytes: number };
export const size = (bytes: number) => bytes < 1048576 ? `${(bytes / 1024).toFixed(1)} KiB` : `${(bytes / 1048576).toFixed(1)} MiB`;
const messageOf = (error: unknown) => error instanceof Error ? error.message : 'Request failed. Try again.';

export function useSigner() {
  const [info, setInfo] = useState<Identity>();
  const [connection, setConnection] = useState('Connecting…');
  const [items, setItems] = useState<Item[]>([]);
  const [notice, setNotice] = useState('');
  const [running, setRunning] = useState(false);
  const [loadingSample, setLoadingSample] = useState(false);
  const queue = useRef<Item[]>([]);
  const busy = useRef(false);
  const sampleBusy = useRef(false);
  const stopped = useRef(false);
  const request = useRef<AbortController | null>(null);
  const nextId = useRef(0);
  const publish = () => setItems(queue.current.map(item => ({ ...item })));

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/info', { signal: controller.signal }).then(async response => {
      if (!response.ok) throw new Error('Start the local signer and reload this page.');
      const identity: Identity = await response.json();
      setInfo(identity); setConnection('Local signer ready');
    }).catch(error => {
      if (controller.signal.aborted) return;
      setConnection('Signer unavailable'); setNotice(messageOf(error));
    });
    return () => {
      controller.abort(); request.current?.abort();
      for (const item of queue.current) if (item.url) URL.revokeObjectURL(item.url);
    };
  }, []);

  function add(files: Iterable<File>) {
    if (busy.current || !info) return;
    const errors: string[] = [];
    for (const file of files) {
      if (queue.current.length >= 12) { errors.push('Queue full. Remove a file to add another.'); break; }
      if (!/\.pdf$/i.test(file.name)) { errors.push(`${file.name}: choose a PDF.`); continue; }
      if (!file.size || file.size > info.max_bytes) { errors.push(`${file.name}: use a nonempty PDF up to 8 MiB.`); continue; }
      queue.current.push({ id: nextId.current++, file, state: 'pending' });
    }
    setNotice(errors.join(' ')); publish();
  }
  async function sample() {
    if (busy.current || sampleBusy.current || !info) return;
    sampleBusy.current = true; setLoadingSample(true);
    try {
      const response = await fetch('/api/sample');
      if (!response.ok) throw new Error('Sample unavailable. Try again.');
      add([new File([await response.blob()], 'sample.pdf', { type: 'application/pdf' })]);
    } catch (error) { setNotice(messageOf(error)); }
    finally { sampleBusy.current = false; setLoadingSample(false); }
  }
  function remove(id?: number) {
    if (busy.current) return;
    queue.current = queue.current.filter(item => {
      if (id !== undefined && item.id !== id) return true;
      if (item.url) URL.revokeObjectURL(item.url);
      return false;
    });
    setNotice(''); publish();
  }
  function cancel() { stopped.current = true; request.current?.abort(); }
  async function sign() {
    if (busy.current || sampleBusy.current || !info || !queue.current.some(item => item.state !== 'success')) return;
    busy.current = true; stopped.current = false; setRunning(true); setNotice('');
    let failed = false;
    try {
      for (const item of queue.current) {
        if (stopped.current) break;
        if (item.state === 'success') continue;
        item.state = 'signing'; item.message = 'Signing and verifying…'; publish();
        const controller = new AbortController(); request.current = controller;
        try {
          const response = await fetch('/api/sign', {
            method: 'POST', headers: { 'Content-Type': 'application/pdf', 'X-Demo-Token': info.token },
            body: item.file, signal: controller.signal,
          });
          if (!response.ok) {
            const data = await response.json().catch(() => ({}));
            throw new Error(data.error || `Signing failed (${response.status}). Reload and retry.`);
          }
          if (response.headers.get('X-Signature-Verified') !== 'true' || response.headers.get('X-Certificate-SHA256') !== info.fingerprint)
            throw new Error('Signature confirmation missing. Reload and retry.');
          const blob = await response.blob();
          item.url = URL.createObjectURL(blob); item.bytes = blob.size;
          item.ms = Number(response.headers.get('X-Signing-MS')) || 0;
          item.state = 'success'; item.message = undefined;
        } catch (error) {
          failed = true; item.state = controller.signal.aborted ? 'cancelled' : 'error';
          item.message = controller.signal.aborted ? 'Cancelled. Retry when ready.' : messageOf(error);
        }
        publish();
      }
    } finally { request.current = null; busy.current = false; setRunning(false); }
    if (stopped.current) setNotice('Batch stopped. Finished downloads are still available.');
    // Reject so the glass action never announces success for an incomplete batch.
    if (failed || stopped.current) throw new Error('Some documents still need signing.');
  }
  function report() {
    if (!info || busy.current) return;
    const result = {
      demo: true, certificate_sha256: info.fingerprint, generated_at: new Date().toISOString(),
      files: queue.current.map(item => ({ name: item.file.name, status: item.state, verified: item.state === 'success', bytes: item.bytes, signing_ms: item.ms, error: item.message })),
    };
    const url = URL.createObjectURL(new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' }));
    const link = document.createElement('a'); link.href = url; link.download = 'pdf-signer-demo-results.json'; link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  return { info, connection, items, notice, running, loadingSample, add, sample, remove, cancel, sign, report };
}
