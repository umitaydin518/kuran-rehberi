// Kur'an Rehberi — Çevrimdışı PWA Service Worker (v2.2.0)
const CACHE_NAME = "kuran-rehberi-pwa-v2.2.0";

const CORE_ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./icon-192.png",
  "./apple-touch-icon.png",
  "./play-store-icon-512.png",
  "./fonts/KuranBilgisayarHatti.ttf",
  "./fonts/KuranBilgisayarHatti-Dark.ttf",
  "./fonts/ScheherazadeNew-Regular.ttf",
  "./fonts/ScheherazadeNew-Bold.ttf",
  "./fonts/AmiriQuran-Regular.ttf",
  "./fonts/Lora-Variable.ttf",
  "./fonts/Lora-Italic-Variable.ttf",
  "./fonts/PlusJakartaSans-Variable.ttf",
  "./data/quran-data.js",
  "./data/nuzul-hikayeleri.js",
  "./data/esbab-kaynakli.js",
  "./data/esbab-ek21.js",
  "./data/esbab-ek40.js",
  "./data/hikaye-kronoloji.js",
  "./data/vahiy-sirasi.js",
  "./data/siyer-atlasi.js",
  "./data/siyer-detay.js",
  "./data/siyer-ek13.js",
  "./data/siyer-derinlik.js",
  "./data/ana-sayfa-veri.js",
  "./data/takvim-yapragi.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req).then((resp) => {
        if (resp && resp.status === 200 && resp.type === "basic") {
          const clone = resp.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone));
        }
        return resp;
      }).catch(() => caches.match("./index.html"));
    })
  );
});
