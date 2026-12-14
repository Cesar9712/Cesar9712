/* Build replaces __BUILD__ with a digest of release files. */
const CACHE='eternal-pixel-__BUILD__';
const ROOT=new URL('./',self.location.href).href;
const ASSETS=['./','./index.html','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',event=>event.waitUntil((async()=>{let c=await caches.open(CACHE);try{await c.addAll(ASSETS.map(x=>new Request(new URL(x,ROOT),{cache:'reload'})));await self.skipWaiting()}catch(e){await caches.delete(CACHE);throw e}})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{await self.clients.claim();for(const k of await caches.keys())if(k.startsWith('eternal-pixel-')&&k!==CACHE)await caches.delete(k)})()));
self.addEventListener('fetch',event=>{const u=new URL(event.request.url);if(event.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(ROOT))return;const key=event.request.mode==='navigate'?new URL('./index.html',ROOT):u;event.respondWith((async()=>{let c=await caches.open(CACHE);return await c.match(key,{ignoreSearch:true})||fetch(event.request)})())});
