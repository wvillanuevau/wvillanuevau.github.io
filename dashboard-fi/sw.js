// Service worker de RETIRO (nov-2026): el sistema se mudó a misfinanzas-latam.github.io.
// Reemplaza al service worker viejo, borra su caché y recarga las pantallas abiertas
// para que pasen por la página de migración (que lleva el vínculo del teléfono).
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(ks){ return Promise.all(ks.map(function(k){ return caches.delete(k); })); })
      .then(function(){ return self.clients.claim(); })
      .then(function(){ return self.clients.matchAll({ type: 'window' }); })
      .then(function(cs){ cs.forEach(function(c){ try { c.navigate(c.url); } catch(x){} }); })
      .then(function(){ return self.registration.unregister(); })
  );
});
self.addEventListener('fetch', function(){ /* sin caché: todo va a la red */ });
