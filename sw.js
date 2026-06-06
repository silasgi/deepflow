const CACHE = 'deepflow-v1';

const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './icon-192.png',
  './icon-512.png',
  './breath-in.mp3',
  './breath-out.mp3',
  './transition-gong.wav',
  './voice-emot-anchor.mp3',
  './voice-emot-audio.mp3',
  './voice-emot-body.mp3',
  './voice-emot-details.mp3',
  './voice-emot-smell.mp3',
  './voice-emot-start.mp3',
  './voice-emotion.mp3',
  './voice-focus-evening.mp3',
  './voice-focus-morning.mp3',
  './voice-phase1.mp3',
  './voice-phase2.mp3',
  './voice-phase3.mp3',
  './voice-phase4.mp3',
  './voice-phase5.mp3',
  './voice-phase6.mp3',
  './voice-silence-start.mp3',
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  // Cache-first for same-origin assets, network-only for everything else
  if (e.request.url.startsWith(self.location.origin)) {
    e.respondWith(
      caches.match(e.request).then(cached => cached || fetch(e.request).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, copy));
        return res;
      }))
    );
  }
});
