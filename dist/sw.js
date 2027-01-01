// Lomo PRO 3.2.0 — public Pages edition: network only. No user photographs, pages or credentials are cached by this service worker.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{if(event.request.method==='GET' && new URL(event.request.url).origin===self.location.origin)event.respondWith(fetch(event.request));});
