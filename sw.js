/* 纠结食堂 Service Worker - PWA 离线支持 */
const CACHE_NAME = 'food-decider-v1.0.0'
const ASSETS = [
  '/food-decider/',
  '/food-decider/index.html',
  '/food-decider/manifest.json',
  '/food-decider/icon-192.png',
  '/food-decider/icon-512.png',
]

// Install: 预缓存核心资源
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS).catch(() => {}))
  )
  self.skipWaiting()
})

// Activate: 清理旧缓存
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(
      keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
    ))
  )
  self.clients.claim()
})

// Fetch: 网络优先，失败时回退到缓存
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return
  event.respondWith(
    fetch(event.request)
      .then((response) => {
        const clone = response.clone()
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone))
        return response
      })
      .catch(() => caches.match(event.request))
  )
})
