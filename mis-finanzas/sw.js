// Mis Finanzas se mudó a misfinanzas-latam.github.io: este archivo reemplaza al antiguo, limpia la copia guardada y lleva a la dirección nueva.
self.addEventListener("install",()=>self.skipWaiting());
self.addEventListener("activate",e=>e.waitUntil((async()=>{
  try{const ks=await caches.keys();await Promise.all(ks.map(k=>caches.delete(k)))}catch(_){}
  await self.registration.unregister();
  const cs=await self.clients.matchAll({type:"window"});
  for(const c of cs){try{const u=new URL(c.url);await c.navigate("https://misfinanzas-latam.github.io"+u.pathname+u.search+u.hash)}catch(_){}}
})()));
