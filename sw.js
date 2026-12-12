// Retire the old offline cache; never cache authenticated workspace responses.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('a360-'))await caches.delete(k);await self.clients.claim();})()));
