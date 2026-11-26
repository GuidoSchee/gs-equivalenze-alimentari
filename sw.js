const PREFIX='equivalenze-pwa-';
const CACHE=PREFIX+'v5.3';
const ROOT=new URL('./',self.location.href).href;
const INDEX=new URL('index.html',ROOT).href;
const ASSETS=['./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png'].map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{
 const r=event.request;if(r.method!=='GET'||!r.url.startsWith(ROOT))return;
 // The official XLSX is always fetched online by the page; only validated data are saved locally.
 if(new URL(r.url).pathname===new URL('Archivio_alimenti.xlsx',ROOT).pathname)return;
 if(r.mode==='navigate'){
  event.respondWith((async()=>{const cache=await caches.open(CACHE);try{const response=await fetch(r,{cache:'no-cache'});if(!response.ok)throw Error('HTTP '+response.status);await cache.put(INDEX,response.clone());return response;}catch(e){return (await cache.match(INDEX))||Response.error();}})());
 }else if(ASSETS.includes(r.url)){event.respondWith(caches.open(CACHE).then(async c=>(await c.match(r))||fetch(r)));}
});
