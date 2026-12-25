// The S2S showcase's service worker (tools/showcase/build.mjs): it answers every request the app makes from what was
// recorded, so the app runs with no PC behind it. AD mode is played for real (play/ui.js
// answers it before it gets here); any other change, and anything not recorded, says it is in the live app.
const SCOPE = new URL(self.registration.scope);
let manifest = null;
const load = () => (manifest ??= fetch(new URL('manifest.json', SCOPE), { cache: 'no-cache' }).then((r) => r.json()));
self.addEventListener('install', (e) => { e.waitUntil(load()); self.skipWaiting(); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
const json = (status, o) => new Response(JSON.stringify(o), { status, headers: { 'content-type': 'application/json' } });
// A sound file is asked for in byte ranges (an iPhone plays nothing without them, and a seek is one): the file is held
// while it plays, and each range is cut from it.
let held = { file: null, bytes: null };
const bytesOf = (file) => {
  if (held.file !== file) { const bytes = fetch(new URL(`rec/${file}`, SCOPE)).then((r) => { if (!r.ok) throw new Error(`rec/${file}: ${r.status}`); return r.arrayBuffer(); }); bytes.catch(() => { if (held.bytes === bytes) held = { file: null, bytes: null }; }); held = { file, bytes }; }
  return held.bytes;
};
async function ranged(file, type, range) {
  const buf = await bytesOf(file), size = buf.byteLength, m = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
  let start = 0, end = size - 1;
  if (m && m[1] === '' && m[2] !== '') start = Math.max(0, size - Number(m[2])); // the last n bytes
  else if (m && m[1] !== '') { start = Number(m[1]); if (m[2] !== '') end = Math.min(Number(m[2]), size - 1); }
  if (!m || (m[1] === '' && m[2] === '') || start > end || start >= size) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${size}`, 'accept-ranges': 'bytes' } });
  return new Response(buf.slice(start, end + 1), { status: 206, headers: { 'content-type': type, 'content-range': `bytes ${start}-${end}/${size}`, 'accept-ranges': 'bytes', 'content-length': String(end - start + 1) } });
}
const own = ['showcase-sw.js', 'manifest.json', 'index.html', ''];
self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (u.origin !== SCOPE.origin) return; // fonts and the like: the network's
  const inScope = u.pathname.startsWith(SCOPE.pathname);
  const rel = inScope ? u.pathname.slice(SCOPE.pathname.length) : null;
  if (inScope && (rel.startsWith('rec/') || rel.startsWith('play/') || (own.includes(rel) && e.request.mode !== 'navigate'))) return;
  e.respondWith((async () => {
    const m = await load();
    if (e.request.method !== 'GET' && e.request.method !== 'HEAD') return json(403, { error: 'Not in this showcase. It’s in the live app.' });
    let key = e.request.mode === 'navigate' && inScope ? '/' : null;
    if (!key) {
      const q = new URLSearchParams(u.search); q.delete('k'); q.sort();
      const s = q.toString(); const exact = u.pathname + (s ? `?${s}` : '');
      key = m[exact] ? exact : m[u.pathname] ? u.pathname : m[`/${rel}`] ? `/${rel}` : Object.keys(m).find((k) => k.split('?')[0] === u.pathname) ?? null; // /rel: a file the app names without a leading slash (about/jj.jpg)
    }
    if (!key || !m[key]) return json(404, { error: 'Not in this showcase. It’s in the live app.' });
    const [file, type] = m[key];
    const range = e.request.headers.get('range');
    if (range) return ranged(file, type, range);
    const r = await fetch(new URL(`rec/${file}`, SCOPE));
    return new Response(r.body, { status: 200, headers: { 'content-type': type, 'accept-ranges': 'bytes' } });
  })());
});
