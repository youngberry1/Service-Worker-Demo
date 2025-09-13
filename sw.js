const CACHE_NAME = "demo-cache-v1";
const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./script.js",
  "./offline.html"
];


// Install SW and cache assets
self.addEventListener("install", event => {
  console.log("SW: Installing...");
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
  );
});

// Activate and clean old caches
self.addEventListener("activate", event => {
  console.log("SW: Activated");
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key))
      )
    )
  );
});

// Fetch: Try network, then cache, fallback to offline.html
self.addEventListener("fetch", event => {
  event.respondWith(
    fetch(event.request).catch(() => {
      return caches.match(event.request).then(res => {
        return res || caches.match("./offline.html");
      });
    })
  );
});
