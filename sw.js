importScripts('version.js');
const NAME='p0-'+VERSION, FILES=['./','index.html','version.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.oninstall=e=>e.waitUntil(caches.open(NAME).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))));
self.onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('p0-')&&n!==NAME).map(n=>caches.delete(n)))).then(()=>clients.claim()));
self.onmessage=e=>{if(e.data==='update')skipWaiting()};
self.onfetch=e=>e.respondWith(caches.open(NAME).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
