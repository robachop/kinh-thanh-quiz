// Bản thử cũ đã ngừng. Service worker này chỉ dọn bộ nhớ đệm cũ rồi tự gỡ, để máy đã cài bản thử mở sang Sân chơi mới.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith('dtss-quizhub-')).map(k => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: 'window' });
    clients.forEach(c => c.navigate('https://robachop.github.io/san-choi/'));
  })());
});
