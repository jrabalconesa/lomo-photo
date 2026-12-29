/* LOMO PRO: only static public app assets are cached, never user photos. */
const CACHE = 'lomo-pro-v2.1-pwa-20261229-1';
const base=self.registration.scope;
const ASSETS=['./','./index.html','./app.js','./pwa.js','./manifest.webmanifest','./logo.svg','./demo.svg','./app-icons/logo-192.png','./app-icons/logo-512.png','./app-icons/logo-maskable-512.png','./app-icons/logo-180.png','./sample/flores.jpg','./sample/retrato.jpg','./sample/paisaje.jpg','./sample/urbana.jpg','./sample/nocturna.jpg'];
const urls=ASSETS.map(p=>new URL(p,base).href);
const permitted=new Set(urls);
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(urls);await self.skipWaiting()})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const name of await caches.keys())if(name.startsWith('lomo-pro-v2.1-pwa-')&&name!==CACHE)await caches.delete(name);await self.clients.claim()})()));
self.addEventListener('fetch',event=>{
  const request=event.request;
  if(request.method!=='GET'||!request.url.startsWith(base))return;
  if(request.mode==='navigate'){
    event.respondWith((async()=>{const cache=await caches.open(CACHE);const index=new URL('./index.html',base).href;try{const response=await fetch(request);if(response.ok)await cache.put(index,response.clone());return response}catch{return await cache.match(index)||Response.error()}})());
  }else if(permitted.has(request.url)){
    event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(request);if(response.ok)await cache.put(request,response.clone());return response}catch{return await cache.match(request)||Response.error()}})());
  }
});
