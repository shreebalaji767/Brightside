const CACHE = "js-university-v177";
const CACHE_PREFIX = "js-university-";
const CORE = [
  "./","./index.html","./campus.html","./curriculum.json","./welcome.html","./welcome.css","./homepage.css","./landing-page.css","./practice.html","./platform.css","./platform.js","./practice.css","./practice.js","./lesson.css","./lesson-platform.css","./lesson-campus-nav.js","./academy.css","./academy.js","./design-system.css","./glass-system.css","./campus-quest.js","./campus-quest.html","./campus-quest-page.css","./pwa.js","./javascript-logo.png","./manifest.webmanifest",
  "./lessons/lesson-001.html",
  "./lessons/lesson-002.html","./lessons/lesson-002.css","./lessons/lesson-002.js",
  "./lessons/lesson-003.html","./lessons/lesson-003.css","./lessons/lesson-003.js",
  "./lessons/lesson-004.html","./lessons/lesson-004.css","./lessons/lesson-004.js",
  "./lessons/lesson-005.html","./lessons/lesson-005.css","./lessons/lesson-005.js",
  "./lessons/lesson-006.html","./lessons/lesson-006.css","./lessons/lesson-006.js",
  "./lessons/lesson-007.html","./lessons/lesson-007.css","./lessons/lesson-007.js",
  "./lessons/lesson-008.html","./lessons/lesson-008.css","./lessons/lesson-008.js",
  "./lessons/lesson-009.html","./lessons/lesson-009.css","./lessons/lesson-009.js",
  "./lessons/lesson-010.html","./lessons/lesson-010.css","./lessons/lesson-010.js",
  "./lessons/lesson-011.html","./lessons/lesson-011.css","./lessons/lesson-011.js",
  "./lessons/lesson-012.html","./lessons/lesson-012.css","./lessons/lesson-012.js",
  "./lessons/lesson-013.html","./lessons/lesson-013.css","./lessons/lesson-013.js",
  "./lessons/lesson-014.html","./lessons/lesson-014.css","./lessons/lesson-014.js",
  "./lessons/lesson-015.html","./lessons/lesson-015.css","./lessons/lesson-015.js",
  "./lessons/lesson-016.html","./lessons/lesson-016.css","./lessons/lesson-016.js",
  "./lessons/lesson-017.html","./lessons/lesson-017.css","./lessons/lesson-017.js",
  "./lessons/lesson-018.html","./lessons/lesson-018.css","./lessons/lesson-018.js",
  "./lessons/lesson-019.html","./lessons/lesson-019.css","./lessons/lesson-019.js",
  "./lessons/lesson-020.html","./lessons/lesson-020.css","./lessons/lesson-020.js",
  "./lessons/lesson-021.html","./lessons/lesson-021.css","./lessons/lesson-021.js",
  "./lessons/lesson-022.html","./lessons/lesson-022.css","./lessons/lesson-022.js",
  "./lessons/lesson-023.html","./lessons/lesson-023.css","./lessons/lesson-023.js",
  "./lessons/lesson-024.html","./lessons/lesson-024.css","./lessons/lesson-024.js",
  "./lessons/lesson-025.html","./lessons/lesson-025.css","./lessons/lesson-025.js",
  "./lessons/lesson-026.html","./lessons/lesson-026.css","./lessons/lesson-026.js",
  "./lessons/lesson-027.html","./lessons/lesson-027.css","./lessons/lesson-027.js",
  "./lessons/lesson-028.html","./lessons/lesson-028.css","./lessons/lesson-028.js",
  "./lessons/lesson-029.html","./lessons/lesson-029.css","./lessons/lesson-029.js",
  "./lessons/lesson-030.html","./lessons/lesson-030.css","./lessons/lesson-030.js",
  "./lessons/lesson-031.html","./lessons/lesson-031.css","./lessons/lesson-031.js",
  "./lessons/lesson-032.html","./lessons/lesson-032.css","./lessons/lesson-032.js",
  "./lessons/lesson-033.html","./lessons/lesson-033.css","./lessons/lesson-033.js",
  "./lessons/lesson-034.html","./lessons/lesson-034.css","./lessons/lesson-034.js",
  "./lessons/lesson-035.html","./lessons/lesson-035.css","./lessons/lesson-035.js",
  "./lessons/lesson-036.html","./lessons/lesson-036.css","./lessons/lesson-036.js",
  "./lessons/lesson-037.html","./lessons/lesson-037.css","./lessons/lesson-037.js",
  "./lessons/lesson-038.html","./lessons/lesson-038.css","./lessons/lesson-038.js",
  "./lessons/lesson-039.html","./lessons/lesson-039.css","./lessons/lesson-039.js",
  "./lessons/lesson-040.html","./lessons/lesson-040.css","./lessons/lesson-040.js",
  "./lessons/lesson-041.html","./lessons/lesson-041.css","./lessons/lesson-041.js",
  "./lessons/lesson-042.html","./lessons/lesson-042.css","./lessons/lesson-042.js",
  "./lessons/lesson-043.html","./lessons/lesson-043.css","./lessons/lesson-043.js",
  "./lessons/lesson-044.html","./lessons/lesson-044.css","./lessons/lesson-044.js",
  "./lessons/lesson-045.html","./lessons/lesson-045.css","./lessons/lesson-045.js",
  "./lessons/lesson-046.html","./lessons/lesson-046.css","./lessons/lesson-046.js",
  "./lessons/lesson-047.html","./lessons/lesson-047.css","./lessons/lesson-047.js",
  "./lessons/lesson-048.html","./lessons/lesson-048.css","./lessons/lesson-048.js",
  "./lessons/lesson-049.html","./lessons/lesson-049.css","./lessons/lesson-049.js",
  "./lessons/lesson-050.html","./lessons/lesson-050.css","./lessons/lesson-050.js",
  "./lessons/lesson-051.html","./lessons/lesson-051.css","./lessons/lesson-051.js",
  "./lessons/lesson-052.html","./lessons/lesson-052.css","./lessons/lesson-052.js",
  "./lessons/lesson-053.html","./lessons/lesson-053.css","./lessons/lesson-053.js",
  "./lessons/lesson-054.html","./lessons/lesson-054.css","./lessons/lesson-054.js",
  "./lessons/lesson-055.html","./lessons/lesson-055.css","./lessons/lesson-055.js",
  "./lessons/lesson-056.html","./lessons/lesson-056.css","./lessons/lesson-056.js",
  "./lessons/lesson-057.html","./lessons/lesson-057.css","./lessons/lesson-057.js",
  "./lessons/lesson-058.html","./lessons/lesson-058.css","./lessons/lesson-058.js",
  "./lessons/lesson-059.html","./lessons/lesson-059.css","./lessons/lesson-059.js",
  "./lessons/lesson-060.html","./lessons/lesson-060.css","./lessons/lesson-060.js",
  "./lessons/lesson-061.html","./lessons/lesson-061.css","./lessons/lesson-061.js","./lessons/lesson-062.html","./lessons/lesson-062.css","./lessons/lesson-062.js","./lessons/lesson-063.html","./lessons/lesson-063.css","./lessons/lesson-063.js","./lessons/lesson-064.html","./lessons/lesson-064.css","./lessons/lesson-064.js","./lessons/lesson-065.html","./lessons/lesson-065.css","./lessons/lesson-065.js","./lessons/lesson-066.html","./lessons/lesson-066.css","./lessons/lesson-066.js","./lessons/lesson-067.html","./lessons/lesson-067.css","./lessons/lesson-067.js","./lessons/lesson-068.html","./lessons/lesson-068.css","./lessons/lesson-068.js","./lessons/lesson-069.html","./lessons/lesson-069.css","./lessons/lesson-069.js","./lessons/lesson-070.html","./lessons/lesson-070.css","./lessons/lesson-070.js","./lessons/lesson-071.html","./lessons/lesson-071.css","./lessons/lesson-071.js","./lessons/lesson-072.html","./lessons/lesson-072.css","./lessons/lesson-072.js","./lessons/lesson-073.html","./lessons/lesson-073.css","./lessons/lesson-073.js","./lessons/lesson-074.html","./lessons/lesson-074.css","./lessons/lesson-074.js","./lessons/lesson-075.html","./lessons/lesson-075.css","./lessons/lesson-075.js","./lessons/lesson-076.html","./lessons/lesson-076.css","./lessons/lesson-076.js","./lessons/lesson-077.html","./lessons/lesson-077.css","./lessons/lesson-077.js","./lessons/lesson-078.html","./lessons/lesson-078.css","./lessons/lesson-078.js","./lessons/lesson-079.html","./lessons/lesson-079.css","./lessons/lesson-079.js","./lessons/lesson-080.html","./lessons/lesson-080.css","./lessons/lesson-080.js",
  "./lessons/lesson-081.html","./lessons/lesson-081.css","./lessons/lesson-081.js","./lessons/lesson-082.html","./lessons/lesson-082.css","./lessons/lesson-082.js",
  "./lessons/lesson-083.html","./lessons/lesson-083.css","./lessons/lesson-083.js",
  "./lessons/lesson-084.html","./lessons/lesson-084.css","./lessons/lesson-084.js",
  "./lessons/lesson-085.html","./lessons/lesson-085.css","./lessons/lesson-085.js",
  "./lessons/lesson-086.html","./lessons/lesson-086.css","./lessons/lesson-086.js",
  "./lessons/lesson-087.html","./lessons/lesson-087.css","./lessons/lesson-087.js",
  "./lessons/lesson-088.html","./lessons/lesson-088.css","./lessons/lesson-088.js",
  "./lessons/lesson-089.html","./lessons/lesson-089.css","./lessons/lesson-089.js",
  "./lessons/lesson-090.html","./lessons/lesson-090.css","./lessons/lesson-090.js",
  "./lessons/lesson-091.html","./lessons/lesson-091.css","./lessons/lesson-091.js",
  "./lessons/lesson-092.html","./lessons/lesson-092.css","./lessons/lesson-092.js",
  "./lessons/lesson-093.html","./lessons/lesson-093.css","./lessons/lesson-093.js","./lessons/lesson-094.html","./lessons/lesson-094.css","./lessons/lesson-094.js","./lessons/lesson-095.html","./lessons/lesson-095.css","./lessons/lesson-095.js","./lessons/lesson-096.html","./lessons/lesson-096.css","./lessons/lesson-096.js","./lessons/lesson-097.html","./lessons/lesson-097.css","./lessons/lesson-097.js","./lessons/lesson-098.html","./lessons/lesson-098.css","./lessons/lesson-098.js","./lessons/lesson-099.html","./lessons/lesson-099.css","./lessons/lesson-099.js","./lessons/lesson-100.html","./lessons/lesson-100.css","./lessons/lesson-100.js",
  "./lesson.js"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(CORE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith((async () => {
    const cached = await caches.match(request, { ignoreSearch: true });
    // Navigation requests must be network-first. This prevents an old cached
    // homepage from hiding the current landing page after a deployment while
    // preserving the requested URL on refresh. Use the cached page only offline.
    if (request.mode === "navigate") {
      try {
        const response = await fetch(new Request(request, { cache: "reload" }));
        if (response.ok) {
          const cache = await caches.open(CACHE);
          await cache.put(request, response.clone());
          return response;
        }
        if (cached) return cached;
        return response;
      } catch {
        if (cached) return cached;
        return Response.error();
      }
    }
    // Always refresh the shared theme stylesheet so stale query-string URLs
    // from older lesson pages cannot keep serving the previous palette.
    // Game assets are network-first so old cached game markup cannot reappear.
    if (/\/(campus-quest\.js|campus-quest-page\.css)$/.test(url.pathname)) {
      try {
        const response = await fetch(new Request(request, { cache: "reload" }));
        if (response.ok) {
          const cache = await caches.open(CACHE);
          await cache.put(request, response.clone());
          return response;
        }
      } catch {}
      if (cached) return cached;
      return Response.error();
    }
    if (url.pathname.endsWith("/glass-system.css") || url.pathname.endsWith("glass-system.css")) {
      try {
        const freshUrl = new URL("./glass-system.css?v=palette-60-30-10-v1", self.location.href);
        const response = await fetch(new Request(freshUrl.href, { cache: "reload" }));
        if (response.ok) {
          const cache = await caches.open(CACHE);
          await cache.put(request, response.clone());
          return response;
        }
      } catch {}
      if (cached) return cached;
      return Response.error();
    }
    if (cached) return cached;
    // Keep failed navigations on their requested URL. Never redirect a refresh
    // to the landing page; if this page is unavailable offline, show offline state.
    try {
      return await fetch(request);
    } catch {
      return Response.error();
    }
  })());
});
