/* i-Matrix service worker. Cache-first app shell. VERSION is a content hash set at build time.
   Cross-origin requests (weather / location lookups) are never intercepted or cached. */
'use strict';
const VERSION = '1.5.1+8f00a3b8';
const CACHE = 'imatrix-' + VERSION;
const PRECACHE = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./farm-config.js",
  "./icons/apple-touch-icon.png",
  "./icons/favicon-32.png",
  "./icons/favicon-48.png",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/icon-maskable-192.png",
  "./icons/icon-maskable-512.png",
  "./icons/icon-maskable.svg",
  "./icons/icon.svg"
];
self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const OPTIONAL = ['./farm-config.js'];   // deployment settings: a missing file must never block the offline install
    await Promise.all(PRECACHE.map(async (url) => {
      const optional = OPTIONAL.indexOf(url) >= 0;
      try {
        const res = await fetch(new Request(url, { cache: 'reload' }));
        if (!res.ok) throw new Error('Precache failed: ' + url + ' ' + res.status);
        if (optional && !/javascript/i.test(res.headers.get('content-type') || '')) return;   // e.g. a host that answers with the app page
        await cache.put(url, res);
      } catch (e) {
        if (optional) return;
        throw e;
      }
    }));
  })());
});
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter((k) => k.startsWith('imatrix-') && k !== CACHE).map((k) => caches.delete(k)));
    if (self.registration.navigationPreload) { try { await self.registration.navigationPreload.disable(); } catch (e) {} }
    await self.clients.claim();
    const all = await self.clients.matchAll({ type: 'window' });
    all.forEach((c) => c.postMessage({ type: 'SW_VERSION', version: VERSION }));
  })());
});
self.addEventListener('message', (event) => {
  const d = event.data || {};
  if (d.type === 'SKIP_WAITING') self.skipWaiting();
  if (d.type === 'GET_VERSION' && event.source) event.source.postMessage({ type: 'SW_VERSION', version: VERSION });
});
async function refresh(cache, request, key) {
  try { const res = await fetch(request, { cache: 'no-cache' }); if (res && res.ok && res.type === 'basic') await cache.put(key, res.clone()); return res; } catch (e) { return null; }
}
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.endsWith('/sw.js')) return;
  if (req.headers.has('range')) return;
  if (url.pathname.endsWith('/farm-config.js')) {   /* deployment settings: network first (1.5 s limit), cache as fallback */
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const res = await Promise.race([refresh(cache, req, req), new Promise((r) => setTimeout(() => r(null), 1500))]);
      return res || (await cache.match(req, { ignoreSearch: true })) || new Response('window.IMX_CONFIG={master:null};', { headers: { 'Content-Type': 'text/javascript' } });
    })());
    return;
  }
  if (req.mode === 'navigate') {
    event.respondWith((async () => {
      const cache = await caches.open(CACHE);
      const shell = (await cache.match('./index.html', { ignoreSearch: true })) || (await cache.match('./', { ignoreSearch: true }));
      if (shell) return shell;
      try { return await fetch(req); } catch (e) {
        return new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>i-Matrix offline</title><body style="font:16px system-ui;padding:32px"><h2>i-Matrix is offline</h2><p>Open the app once while online so it can be saved on this device.</p>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });
      }
    })());
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(req, { ignoreSearch: true });
    if (hit) return hit;
    const res = await refresh(cache, req, req);
    return res || new Response('', { status: 504, statusText: 'Offline' });
  })());
});
