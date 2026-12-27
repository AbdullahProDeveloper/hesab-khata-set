const CACHE = 'smartshop-shell-v1';
const SHELL = ['./', './index.html', './manifest.json'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.allSettled(SHELL.map(f => c.add(f))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// ⚠️ fetch handler থাকা আবশ্যক — Android Chrome এ PWA ইনস্টলের জন্য
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;

  // Google Apps Script রিকোয়েস্ট ক্যাশ করবেন না
  const url = new URL(e.request.url);
  if (url.hostname.includes('google.com') || url.hostname.includes('googleusercontent.com')) {
    return;
  }

  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request).catch(() => cached))
  );
});
