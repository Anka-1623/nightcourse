/* Shows the evening reminder. It does nothing else: no caching, and it never sees a page or a request.
   The page registers it as /sw.js?lang=en or ?lang=tr. */
const TEXT = {
  en: {
    title: 'A minute for Midnight?',
    body: 'You haven’t studied today. One question is enough to keep your streak going.',
    url: '/question',
  },
  tr: {
    title: 'Midnight için bir dakikan var mı?',
    body: 'Bugün henüz çalışmadın. Serini sürdürmek için tek soru yeter.',
    url: '/tr/question',
  },
};
const lang = new URL(self.location.href).searchParams.get('lang') === 'tr' ? 'tr' : 'en';
const { title, body, url } = TEXT[lang];

self.addEventListener('install', () => self.skipWaiting());

self.addEventListener('push', (event) => {
  event.waitUntil(
    self.registration.showNotification(title, { body, lang, tag: 'daily', icon: '/icon-192.png' }),
  );
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(self.clients.openWindow(url));
});
