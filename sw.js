const version='swell-bali-v3';
const files=['./','./index.html','./style.css','./data.js','./maps.js','./app.js','./sea.svg','./voice.bin','./icon.png','./app.webmanifest','./manrope.woff2','./OFL.txt'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(version);
 await cache.addAll(files.map(f=>new Request(f,{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('swell-bali-')&&k!==version)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const req=e.request;
 if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return;
 e.respondWith((async()=>{
 const cache=await caches.open(version);
 if(req.url===self.registration.scope+'offline-check'){
  const ready=(await Promise.all(files.map(f=>cache.match(f)))).every(Boolean);
  return new Response(ready?'ready':'incomplete')
 }
 const saved=await cache.match(req,{ignoreSearch:true});
 if(saved)return saved;
 const res=await fetch(req);
 if(res.ok&&files.some(f=>new URL(f,self.registration.scope).href===req.url))await cache.put(req,res.clone());
 return res
 })())
})
