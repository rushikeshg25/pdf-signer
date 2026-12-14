'use strict';
const $ = (id) => document.getElementById(id);
const queue = [];
let info, running = false, stopped = false, controller;
const size = (bytes) => bytes < 1024 * 1024 ? `${(bytes / 1024).toFixed(1)} KiB` : `${(bytes / 1024 / 1024).toFixed(1)} MiB`;
function notice(message = '') { $('notice').textContent = message; }
function element(tag, className, text) {
  const node = document.createElement(tag); node.className = className; node.textContent = text; return node;
}
function render() {
  $('queue').replaceChildren();
  for (const item of queue) {
    const row = document.createElement('li');
    row.append(element('span', 'file-symbol', 'PDF'));
    const details = element('div', 'file-details', '');
    details.append(element('span', 'file-name', item.file.name));
    const status = item.state === 'success' ? `Verified · ${item.ms} ms signing · ${size(item.bytes)}` : item.message || `${size(item.file.size)} · Ready to sign`;
    details.append(element('span', `file-state ${item.state}`, status));
    row.append(details);
    const actions = element('div', 'file-actions', '');
    if (item.url) {
      const link = element('a', '', 'Download'); link.href = item.url;
      link.download = item.file.name.replace(/\.pdf$/i, '') + '-signed.pdf'; actions.append(link);
    }
    const remove = element('button', 'remove', '×'); remove.setAttribute('aria-label', `Remove ${item.file.name}`); remove.disabled = running;
    remove.addEventListener('click', () => { if (item.url) URL.revokeObjectURL(item.url); queue.splice(queue.indexOf(item), 1); render(); });
    actions.append(remove); row.append(actions); $('queue').append(row);
  }
  const success = queue.filter((x) => x.state === 'success');
  const failed = queue.filter((x) => x.state === 'error' || x.state === 'cancelled');
  $('queue-count').textContent = `${queue.length} of 12 files`;
  $('sign').disabled = !info || running || !queue.some((x) => x.state !== 'success');
  $('sign').textContent = running ? 'Signing…' : failed.length ? 'Retry remaining' : 'Sign documents';
  $('choose').disabled = $('sample').disabled = running || !info;
  $('clear').disabled = running || queue.length === 0;
  $('cancel').hidden = !running;
  $('report').disabled = running || !queue.some((x) => x.state === 'success' || x.state === 'error' || x.state === 'cancelled');
  $('result-label').textContent = running ? 'Signing in progress' : failed.length ? 'Some documents need attention' : success.length ? 'Integrity checks passed' : 'Ready when you are';
  $('result-count').textContent = success.length ? `${success.length} of ${queue.length} PDFs signed` : 'No documents signed yet';
  $('result-time').textContent = success.length ? `${success.reduce((n, x) => n + Number(x.ms), 0).toFixed(2)} ms total engine time` : 'Results will appear here.';
  $('progress').textContent = running ? 'Signing and verifying each document. Downloads appear as files finish.' : queue.length ? `${success.length} signed · ${failed.length} need attention · ${queue.length - success.length - failed.length} ready` : 'Add a PDF or try the sample to begin.';
}
function addFiles(files) {
  if (running || !info) return;
  const errors = [];
  for (const file of files) {
    if (queue.length >= 12) { errors.push('The queue holds up to 12 PDFs. Clear or remove files to add more.'); break; }
    if (!/\.pdf$/i.test(file.name)) { errors.push(`${file.name}: choose a PDF file.`); continue; }
    if (file.size === 0 || file.size > info.max_bytes) { errors.push(`${file.name}: choose a nonempty PDF up to 8 MiB.`); continue; }
    queue.push({ file, state: 'pending' });
  }
  notice(errors.join(' ')); render();
}
$('choose').addEventListener('click', () => $('files').click());
$('files').addEventListener('change', (event) => { addFiles(event.target.files); event.target.value = ''; });
$('dropzone').addEventListener('dragover', (event) => { event.preventDefault(); if (!running) $('dropzone').classList.add('dragging'); });
$('dropzone').addEventListener('dragleave', () => $('dropzone').classList.remove('dragging'));
$('dropzone').addEventListener('drop', (event) => { event.preventDefault(); $('dropzone').classList.remove('dragging'); addFiles(event.dataTransfer.files); });
$('sample').addEventListener('click', async () => {
  $('sample').disabled = true;
  try { const response = await fetch('/api/sample'); if (!response.ok) throw new Error('Could not load the sample PDF. Reload and try again.'); addFiles([new File([await response.blob()], 'sample.pdf', { type: 'application/pdf' })]); }
  catch (error) { notice(error.message); }
  finally { render(); }
});
$('clear').addEventListener('click', () => { for (const item of queue) if (item.url) URL.revokeObjectURL(item.url); queue.length = 0; notice(); render(); });
$('cancel').addEventListener('click', () => { stopped = true; controller?.abort(); });
$('sign').addEventListener('click', async () => {
  if (running || !info) return;
  running = true; stopped = false; notice(); render();
  for (const item of queue) {
    if (stopped) break;
    if (item.state === 'success') continue;
    item.state = 'signing'; item.message = 'Signing and verifying…'; controller = new AbortController(); render();
    try {
      const response = await fetch('/api/sign', { method: 'POST', headers: { 'Content-Type': 'application/pdf', 'X-Demo-Token': info.token }, body: item.file, signal: controller.signal });
      if (!response.ok) { const data = await response.json().catch(() => ({})); throw new Error(data.error || `Signing failed (${response.status}). Reload the demo and try again.`); }
      if (response.headers.get('X-Signature-Verified') !== 'true' || response.headers.get('X-Certificate-SHA256') !== info.fingerprint) throw new Error('The response did not confirm the expected signature. Reload the demo.');
      const blob = await response.blob();
      item.url = URL.createObjectURL(blob); item.bytes = blob.size; item.ms = response.headers.get('X-Signing-MS'); item.state = 'success'; item.message = '';
    } catch (error) {
      item.state = error.name === 'AbortError' ? 'cancelled' : 'error';
      item.message = error.name === 'AbortError' ? 'Cancelled. Retry when ready.' : error.message;
    }
    render();
  }
  controller = undefined; running = false; render();
  if (stopped) notice('Batch stopped. Finished downloads remain available; remaining files can be retried.');
});
$('report').addEventListener('click', () => {
  const report = { demo: true, certificate_sha256: info.fingerprint, generated_at: new Date().toISOString(), files: queue.map((item) => ({ name: item.file.name, status: item.state, verified: item.state === 'success', bytes: item.bytes, signing_ms: item.ms ? Number(item.ms) : undefined, error: item.message || undefined })) };
  const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a'); link.href = url; link.download = 'pdf-signer-demo-results.json'; link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
});
$('explain').addEventListener('click', () => $('explanation').showModal());
for (const id of ['close-explanation', 'understood']) $(id).addEventListener('click', () => $('explanation').close());
async function connect() {
  render();
  try {
    const response = await fetch('/api/info'); if (!response.ok) throw new Error('Cannot connect to the local signer. Start the demo and reload this page.');
    info = await response.json();
    $('connection').textContent = 'Local signer ready'; $('connection').className = 'online';
    $('fingerprint').textContent = info.fingerprint;
    $('expiry').textContent = `Test certificate expires ${new Date(info.expires).toLocaleString()}. Restart the demo to create a new identity.`;
  } catch (error) { $('connection').textContent = 'Signer unavailable'; notice(error.message); }
  render();
}
connect();
