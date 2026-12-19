// sw.js - Service Worker برای دبستان فرهنگ
const CACHE_NAME = 'farhang-cache-v3';
const urlsToCache = [
  '/',
  '/index.html',
  '/student-exam.html',
  '/admin-panel.html',
  '/dashboard.html',
  '/create-exam.html',
  '/live-monitor.html',
  '/teacher-exams.html',
  '/teacher-results.html',
  '/report-card.html',
  '/supabase-client.js',
  '/question-bank.js',
  '/question-generator.js',
  '/curriculum.js',
  '/advisor.js',
  '/cloud-store.js',
  '/exam-engine.js',
  '/manifest.json'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
      .catch(err => console.warn('⚠️ برخی فایل‌ها در cache ذخیره نشدند:', err))
  );
  self.skipWaiting();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) return response;
        return fetch(event.request).catch(() => {
          return caches.match('/index.html');
        });
      })
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
  self.clients.claim();
});