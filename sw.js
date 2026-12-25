// Keeps the app's own files for a quick start and for no signal. Client data is not stored in this file cache.
const C='tower-1',FILES=['./','manifest.webmanifest','icons/icon-192.png','icons/icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
/* the newest page if it comes within 1.2 seconds, else the kept one */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const k=e.request.mode==='navigate'?'./':e.request;
  const net=fetch(e.request).then(async r=>{if(r.ok){const c=r.clone();await(await caches.open(C)).put(k,c)}return r});e.waitUntil(net.catch(()=>{}));
  e.respondWith(caches.match(k).then(hit=>hit?Promise.race([net.catch(()=>hit),new Promise(f=>setTimeout(()=>f(hit),1200))]):net))});
