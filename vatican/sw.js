const C='vatican-v1';
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
/* page, map and fonts: network first, saved copy when there is no signal. Recordings are handled by the page itself. */
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||/\.(mp3|txt|json)$/.test(u.pathname))return;
 const key=e.request.mode==='navigate'?'./':e.request;
 e.respondWith((async()=>{const c=await caches.open(C);try{const t=new AbortController(),k=setTimeout(()=>t.abort(),5000);const r=await fetch(e.request.mode==='navigate'?e.request.url:e.request,{signal:t.signal});clearTimeout(k);if(r.ok||r.type==='opaque')c.put(key,r.clone());return r}catch(x){const m=await c.match(key);if(m)return m;throw x}})())});
