const PREFIX='equivalenze-pwa-';
const CACHE=PREFIX+'v1';
const ROOT=new URL('./',self.location.href).href;
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const r=event.request;if(r.method!=='GET'||!r.url.startsWith(ROOT))return;if(r.mode==='navigate'){event.respondWith(fetch(r).then(async response=>{if(response.ok){const cache=await caches.open(CACHE);await cache.put(new URL('./index.html',ROOT).href,response.clone());}return response;}).catch(()=>caches.match(new URL('./index.html',ROOT).href)));}else if(ASSETS.includes(r.url)){event.respondWith(caches.match(r).then(cached=>cached||fetch(r)));}});
