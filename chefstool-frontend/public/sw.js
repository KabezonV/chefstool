const CACHE = 'mermia-v2'
const SHELL = ['/', '/index.html', '/manifest.webmanifest']

// Ficheros sin hash: si cambia la marca, deben pedirse siempre a la red.
function sinHash(pathname) {
  return (
    pathname === '/manifest.webmanifest' ||
    pathname === '/favicon.svg' ||
    pathname === '/apple-touch-icon.png' ||
    pathname.startsWith('/icono-')
  )
}

self.addEventListener('install', (evento) => {
  evento.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(SHELL))
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (evento) => {
  evento.waitUntil(
    caches
      .keys()
      .then((claves) =>
        Promise.all(claves.filter((clave) => clave !== CACHE).map((clave) => caches.delete(clave))),
      )
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (evento) => {
  const peticion = evento.request
  const url = new URL(peticion.url)

  // La API siempre va a red: nunca se sirven datos financieros cacheados.
  if (peticion.method !== 'GET' || url.pathname.startsWith('/api/')) {
    return
  }

  // Iconos y manifest no llevan hash: red primero para que un cambio de marca se
  // vea al instante y la caché solo actúe si no hay conexión.
  if (sinHash(url.pathname)) {
    evento.respondWith(
      fetch(peticion)
        .then((respuesta) => {
          const copia = respuesta.clone()
          caches.open(CACHE).then((cache) => cache.put(peticion, copia))
          return respuesta
        })
        .catch(() => caches.match(peticion)),
    )
    return
  }

  // El index.html va a red primero: si el despliegue trae otros bundles, el
  // service worker viejo no puede dejar la app apuntando a ficheros que ya no existen.
  if (peticion.mode === 'navigate') {
    evento.respondWith(
      fetch(peticion)
        .then((respuesta) => {
          const copia = respuesta.clone()
          caches.open(CACHE).then((cache) => cache.put('/index.html', copia))
          return respuesta
        })
        .catch(() => caches.match('/index.html')),
    )
    return
  }

  evento.respondWith(
    caches.match(peticion).then((cacheada) => {
      if (cacheada) return cacheada
      return fetch(peticion)
        .then((respuesta) => {
          const copia = respuesta.clone()
          caches.open(CACHE).then((cache) => cache.put(peticion, copia))
          return respuesta
        })
        .catch(() => caches.match('/index.html'))
    }),
  )
})
