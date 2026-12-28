const CACHE='3345-v030';
const ASSETS=['./','./index.html','./style.css','./app.js','./manifest.webmanifest','./icon.svg'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(async c=>{for(const asset of ASSETS)await c.add(new Request(asset,{cache:'reload'}));}).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('3345-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;const url=new URL(e.request.url);const scope=self.registration.scope;const asset=ASSETS.find(a=>new URL(a,scope).href===url.href);if(e.request.mode==='navigate'||asset)e.respondWith(caches.open(CACHE).then(async c=>(await c.match(e.request.mode==='navigate'?'./index.html':asset))||fetch(e.request)));});
