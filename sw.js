// Service Worker: hält die App-Dateien offline bereit. Daten laufen nie über den Cache.
const VERSION = 'volo-0.24.1';
const DATEIEN = ['./', './index.html', './styles.css', './app.js', './qr.js', './config.js', './manifest.webmanifest',
  './icons/icon-192-v2.png', './icons/icon-512-v2.png', './icons/icon-180-v2.png'];
// Seit 0.24.1: Antwortet das Netz so lange nicht, kommt die gespeicherte Datei (schwaches Internet, z. B. im Kursraum).
// Die neue Version holt das Netz im Hintergrund trotzdem und legt sie für den nächsten Start ab.
const NETZ_WARTEN_MS = 3000;

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(DATEIEN.map((d) => new Request(d, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k !== VERSION && k !== 'volo-meta').map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return; // Schnittstelle nie cachen
  const gespeichert = () => caches.match(e.request, { ignoreSearch: true }).then((r) => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : undefined));
  // no-cache: immer beim Server nachfragen, ob es eine neuere Datei gibt (umgeht GitHubs 10-Minuten-Puffer)
  const netz = fetch(e.request.mode === 'navigate' ? e.request.url : e.request, { cache: 'no-cache' }).then((r) => {
    // Seit 0.24.1: nur gültige Antworten ablegen – eine Fehlerseite (z. B. 404 während GitHub die neue Version verteilt)
    // würde sonst die funktionierende Datei im Speicher überschreiben; dann lieber die gespeicherte Datei zeigen.
    if (r && r.ok) { const kopie = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, kopie)); return r; }
    return gespeichert().then((alt) => alt || r);
  });
  e.waitUntil(netz.catch(() => {}));
  e.respondWith(new Promise((fertig) => {
    let erledigt = false;
    const geben = (r) => { if (!erledigt && r) { erledigt = true; fertig(r); } };
    const uhr = setTimeout(() => { gespeichert().then(geben); }, NETZ_WARTEN_MS);
    netz.then((r) => { clearTimeout(uhr); geben(r); })
      .catch(() => { clearTimeout(uhr); gespeichert().then((r) => { if (r) geben(r); else if (!erledigt) { erledigt = true; fertig(Response.error()); } }); });
  }));
});

// ── Push-Benachrichtigungen ───────────────────────────────────
// Die Benachrichtigung selbst enthält keine Daten. Der Text wird mit dem Geräteschlüssel bei der Schnittstelle abgeholt.
async function nachrichtHolen() {
  try {
    const c = await caches.open('volo-meta');
    const r = await c.match(new URL('__volo_meta', self.registration.scope).href);
    if (r) {
      const m = await r.json();
      const a = await fetch(m.apiUrl, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'push_abholen', key: m.key }) });
      const j = await a.json();
      if (j && j.ok && j.titel) return j;
    }
  } catch (e) { /* dann allgemeiner Text */ }
  return { titel: 'Volo-App', text: 'Es gibt Neues. Tippen zum Öffnen.', ziel: '#/aktuell' };
}

self.addEventListener('push', (e) => {
  e.waitUntil(nachrichtHolen().then((n) => self.registration.showNotification(n.titel || 'Volo-App', {
    body: n.text || '', icon: 'icons/icon-192-v2.png', badge: 'icons/icon-192-v2.png', tag: 'volo', renotify: true, data: { ziel: n.ziel || '#/aktuell' },
  })));
});

self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const ziel = (e.notification.data && e.notification.data.ziel) || '#/aktuell';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((liste) => {
    for (const c of liste) {
      if (c.url.indexOf(self.registration.scope) === 0) { c.postMessage({ ziel: ziel }); return c.focus(); }
    }
    return self.clients.openWindow(new URL(ziel, self.registration.scope).href);
  }));
});
