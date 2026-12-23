// fix 52
// Minimale service worker voor de installeerbare beheer-app. Bewust GEEN cache:
// alle verzoeken gaan gewoon naar het netwerk, zodat de beheerpagina nooit verouderd of
// met oude gegevens uit een cache wordt getoond (en er niets gevoeligs lokaal wordt bewaard).
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () { /* geen cache: standaard netwerkgedrag */ });
