const CACHE='carrozzeria-cyan-silver-mic-20261125-v1';
const ASSETS=['./index.html','./faceplate.webp','./manifest.webmanifest','./icon-192.png','./icon-512.png'];
const WHITELIST=new Set(['index.html','faceplate.webp','manifest.webmanifest','icon-192.png','icon-512.png','sw.js']);
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('carrozzeria-cyan-')&&k!==CACHE).map(k=>caches.delete(k))))]))});
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url),scope=new URL(self.registration.scope);
 if(e.request.method!=='GET'||u.origin!==scope.origin||!u.pathname.startsWith(scope.pathname)||!WHITELIST.has(u.pathname.split('/').pop()))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok){const clone=r.clone();caches.open(CACHE).then(c=>c.put(e.request,clone)).catch(()=>{})}return r}).catch(()=>caches.match(e.request)));
});
