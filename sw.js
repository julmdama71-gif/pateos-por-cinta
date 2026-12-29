/* Sube el número de CACHE al publicar cambios. */
const PREFIJO = 'pateos-';
const CACHE = PREFIJO + 'v25';
/* El lector de certificados pesa varios MB: se guarda al usarlo, en una caché que no se borra al actualizar.
   Cambiar el número solo si cambia algo de ocr/. */
const LECTOR = 'lector-pateos-v1';
const ARCHIVOS = [
  './', './index.html', './manifest.json', './datos.js', './videos.js', './certificado.js', './acceso-codigo.js', './frases.js', './entreno.js', './entreno.css', './sonidos/campana.mp3',
  './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png', './icons/apple-touch-icon.png',
  './fonts/montserrat-latin-700-normal.woff2', './fonts/montserrat-latin-800-normal.woff2',
  './fonts/source-sans-3-latin-400-normal.woff2', './fonts/source-sans-3-latin-600-normal.woff2',
  './fonts/source-sans-3-latin-700-normal.woff2'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE)
      .then(c => c.addAll(ARCHIVOS.map(u => new Request(u, {cache: 'reload'}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  /* Solo borra cachés de esta app: el dominio github.io se comparte entre proyectos. */
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIJO) && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

/* Responde al instante desde la caché y actualiza en segundo plano. */
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return;
  /* Los videos van directo a la red: son pesados y necesitan peticiones por partes. */
  if (req.url.startsWith(self.registration.scope + 'videos/')) return;
  if (req.url.startsWith(self.registration.scope + 'ocr/')) {
    e.respondWith(caches.open(LECTOR).then(async c => await c.match(req) || fetch(req).then(res => {
      if (res.ok) c.put(req, res.clone());
      return res;
    })));
    return;
  }
  const abrir = caches.open(CACHE);
  const red = abrir.then(c => fetch(req).then(res => {
    if (res.ok) return c.put(req, res.clone()).then(() => res);
    return res;
  }));
  e.waitUntil(red.catch(() => {}));
  e.respondWith(abrir.then(async c => {
    const guardado = await c.match(req, {ignoreSearch: true});
    if (guardado) return guardado;
    try { return await red; }
    catch (err) {
      if (req.mode === 'navigate') return c.match('./index.html');
      throw err;
    }
  }));
});
