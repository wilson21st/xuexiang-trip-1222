const C='trip-v1';
self.addEventListener('install',e=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET')return;
 const tile=u.hostname.endsWith('autonavi.com');if(u.origin!==location.origin&&!tile)return;
 if(u.pathname.endsWith('version.json'))return;
 e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(C).then(x=>x.put(tile?e.request:u.pathname,c))}return r})
  .catch(()=>caches.match(tile?e.request:u.pathname,{ignoreSearch:true})));});