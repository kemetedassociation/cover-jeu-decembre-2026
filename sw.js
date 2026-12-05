// La roulette hors ligne est fermée (5/12/2026) : ce service worker efface son
// cache, se désinscrit et renvoie les pages ouvertes vers le jeu du site.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((cles) => Promise.all(cles.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((fenetres) => fenetres.forEach((f) => f.navigate('https://cover-besancon.vercel.app/jeu-concours').catch(() => {})))
  );
});
