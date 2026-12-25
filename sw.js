// Keeps the app's own files for a quick start and for no signal. Client data is never stored here.
const C='tower-1',FILES=['./','manifest.webmanifest','icons/icon-192.png','icons/icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request.mode==='navigate'?'./':e.request,k))}return r}).catch(()=>caches.match(e.request.mode==='navigate'?'./':e.request)))});
