/* 인터넷이 끊겨도 앱이 열리도록 화면 파일을 기기에 담아 둠. 늘 새것을 먼저 찾고, 끊겼을 때만 담아 둔 것을 씀 */
const V = 'recovery-log-web';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const k = e.request.mode === 'navigate' ? './index.html' : e.request;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(k, c)); } return r; }).catch(() => caches.match(k, { ignoreSearch: true })));
});
