/* Voice cloner: adds the two headers that let the model use several processor cores
   (cross-origin isolation). GitHub Pages can't send them itself. It only touches this
   site's own pages; model downloads and everything else pass straight through.

   To retire it, don't just delete this file (browsers that have it would keep it).
   Replace its contents with this and leave it up:
     self.addEventListener('install', () => self.skipWaiting());
     self.addEventListener('activate', e => e.waitUntil(self.registration.unregister()
       .then(() => self.clients.matchAll({ type: 'window' }))
       .then(cs => cs.forEach(c => c.navigate(c.url)))));
*/
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.mode !== 'navigate' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith(fetch(r).then(res => {
    if (res.type === 'opaqueredirect' || res.status === 0 || [101, 204, 205, 304].includes(res.status)) return res;
    const h = new Headers(res.headers);
    h.set('Cross-Origin-Opener-Policy', 'same-origin');
    h.set('Cross-Origin-Embedder-Policy', 'require-corp');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  }));
});
