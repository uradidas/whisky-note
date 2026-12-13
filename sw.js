// 예전 주소의 서비스 워커를 지우고, 열려 있던 창을 새 주소로 보낸다.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate('https://uradidas.github.io/whisky-hunting/');
})()));
