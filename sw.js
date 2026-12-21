const cacheName='fiqh-aero-20261222-1',base=self.registration.scope;
const urls=['index.html','app.webmanifest','fiqh-180.png','fiqh-192.png','fiqh-512.png'].map(s=>new URL(s,base).href);
self.addEventListener('install',e=>e.waitUntil((async()=>{const c=await caches.open(cacheName);await c.addAll(urls.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('fiqh-aero-')&&k!==cacheName)await caches.delete(k);await clients.claim()})()));
self.addEventListener('fetch',e=>{
 const r=e.request,u=new URL(r.url);u.search='';u.hash='';
 if(r.method!=='GET'||!u.href.startsWith(base))return;
 const key=u.href===base?urls[0]:u.href;
 if(!urls.includes(key))return;
 e.respondWith((async()=>{let c=await caches.open(cacheName);
 if(key===urls[0])try{let res=await fetch(r,{cache:'no-cache'});if(res.ok){await c.put(key,res.clone());return res}}catch{}
 return await c.match(key)||fetch(r)})())
});
