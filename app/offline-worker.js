// The Pages packager inserts the file list and a cache name for this build.
const cacheName = "navaid-pages-app-c42b92a7675959dff3512953bcf297f1bd6c3e71772f1d8f41e3284e66e3c406";
const scope = self.registration.scope;
const paths = new Set(["assets/AssetManifest.bin", "assets/AssetManifest.bin.json", "assets/FontManifest.json", "assets/NOTICES", "assets/assets/branding/nav_aid_logo.png", "assets/assets/data/kenya.json", "assets/assets/data/kenya_airspaces.json", "assets/assets/data/kenya_extra.json", "assets/assets/data/kenya_map.json", "assets/assets/data/kenya_wmm.json", "assets/assets/fonts/NotoSans-Regular.ttf", "assets/assets/fonts/OFL.txt", "assets/docs/desktop-terms.md", "assets/docs/privacy-policy.md", "assets/fonts/MaterialIcons-Regular.otf", "assets/packages/flutter_map/lib/assets/flutter_map_logo.png", "assets/shaders/ink_sparkle.frag", "assets/shaders/stretch_effect.frag", "canvaskit/canvaskit.js", "canvaskit/canvaskit.wasm", "canvaskit/chromium/canvaskit.js", "canvaskit/chromium/canvaskit.wasm", "favicon.png", "flutter.js", "flutter_bootstrap.js", "icons/Icon-192.png", "icons/Icon-512.png", "icons/Icon-maskable-192.png", "icons/Icon-maskable-512.png", "index.html", "main.dart.js", "manifest.json", "version.json"].map(path => new URL(path, scope).href));

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    try {
      for (const url of paths) {
        const response = await fetch(url, {cache: 'reload'});
        if (!response.ok || response.redirected) throw new Error('Offline asset unavailable: ' + url);
        await cache.put(url, response);
      }
    } catch (error) {
      await caches.delete(cacheName);
      throw error;
    }
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith('navaid-pages-app-') && name !== cacheName) {
        await caches.delete(name);
      }
    }
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  url.search = '';
  if (url.href === scope) url.pathname += 'index.html';
  if (!paths.has(url.href)) return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    return await cache.match(url.href) || fetch(event.request);
  })());
});
