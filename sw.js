// Benachrichtigungen für die Pia-App (Service Worker)
self.addEventListener('install', (e) => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let data = { title: 'Pia-App', body: '', url: '/Pia-App/' };
  try { if (event.data) data = Object.assign(data, event.data.json()); } catch (e) { /* Standardtext */ }
  event.waitUntil(self.registration.showNotification(data.title, {
    body: data.body,
    icon: 'apple-touch-icon.png',
    badge: 'apple-touch-icon.png',
    data: { url: data.url || '/Pia-App/' },
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow(event.notification.data && event.notification.data.url || '/Pia-App/'));
});
