/* StadiumKid: one job. When a page is opened with no connection, show the offline page in place of the browser's error.
   Nothing else is cached or changed, so a visitor online always gets the live site. */
const C='sk-offline-2',PAGE='/offline.html';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.add(new Request(PAGE,{cache:'reload'}))));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(Promise.all([self.clients.claim(),caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))])));
self.addEventListener('fetch',e=>{if(e.request.mode!=='navigate')return;e.respondWith(fetch(e.request).catch(()=>caches.match(PAGE).then(r=>r||Response.error())))});
