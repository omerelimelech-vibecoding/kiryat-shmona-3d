const C='ks';
addEventListener('install',()=>skipWaiting());addEventListener('activate',e=>e.waitUntil(clients.claim()));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!/^\?[0-9a-z]+$/.test(u.search))return;e.respondWith(caches.open(C).then(async c=>{const h=await c.match(e.request);if(h)return h;const r=await fetch(e.request);if(r.status===200)e.waitUntil(c.put(e.request,r.clone()).catch(()=>{}));return r}))});
addEventListener('message',e=>{const L=e.data;if(!Array.isArray(L))return;e.waitUntil(caches.open(C).then(async c=>{const keep=new Set(L.map(u=>new URL(u,registration.scope).href));for(const k of await c.keys())if(!keep.has(k.url))await c.delete(k)}))});
