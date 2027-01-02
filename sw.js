/* Winter Echoes v1.14 multilingual cache. Scope-safe for Vercel and GitHub Pages. */
const VERSION = 'v1.14';
const SHELL_CACHE = `winter-echoes-shell-${VERSION}`;
const IMAGE_CACHE = `winter-echoes-images-${VERSION}`;
const BASE_URL = new URL('./', self.registration.scope);
const SHELL_FILES = ['index.html', 'styles.css?v=1.14', 'locales-content.js?v=1.14', 'locales-ui.js?v=1.14', 'app.js?v=1.14'].map(file => new URL(file, BASE_URL).href);
const INDEX_URL = new URL('index.html', BASE_URL).href;
const ASSETS_PATH = new URL('assets/', BASE_URL).pathname;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(SHELL_CACHE);
    await cache.addAll(SHELL_FILES);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names
      .filter(name => name.startsWith('winter-echoes-') && name !== SHELL_CACHE && name !== IMAGE_CACHE)
      .map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

async function cacheFirstImage(request) {
  const cache = await caches.open(IMAGE_CACHE);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (response && response.ok && (response.type === 'basic' || response.type === 'default')) {
    await cache.put(request, response.clone());
  }
  return response;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(SHELL_CACHE);
          await cache.put(INDEX_URL, response.clone());
        }
        return response;
      } catch (_) {
        const cached = await caches.match(INDEX_URL);
        return cached || Response.error();
      }
    })());
    return;
  }

  if (url.pathname.startsWith(ASSETS_PATH) && /\.(?:avif|gif|jpe?g|png|svg|webp)$/i.test(url.pathname)) {
    event.respondWith(cacheFirstImage(request).catch(async () => {
      const cached = await caches.match(request);
      return cached || Response.error();
    }));
    return;
  }

  if (SHELL_FILES.includes(url.href)) {
    event.respondWith((async () => {
      const cache = await caches.open(SHELL_CACHE);
      const cached = await cache.match(request);
      if (cached) return cached;
      const response = await fetch(request);
      if (response && response.ok) await cache.put(request, response.clone());
      return response;
    })());
  }
});
