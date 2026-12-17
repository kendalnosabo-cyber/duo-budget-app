// DUO BUDGET service worker (PWA, web only — never registered inside the Capacitor app).
// Generated at build time by vite.config.ts (VERSION and the list of hashed files).
// Safe by design: it only caches the APP's files (HTML, JS, CSS, fonts, icons). It never touches the user's data, which
// lives encrypted in localStorage, and never caches requests to other origins (Supabase, anything else).
// Updates are controlled: a new version waits until the app asks for it (the user taps «Actualizar»).
const VERSION = "ed25bbdea232";
const CACHE = `duo-budget-app-${VERSION}`;
const PRECACHE = ["./","./index.html","./assets/index-CBsqXuOR.js","./assets/AlertsList-C432BGXj.js","./assets/Analysis-BXLbIESq.js","./assets/Assistant-Dmr2AcIn.js","./assets/Budgets-C2xK43RM.js","./assets/Goals-Bh7IYGxt.js","./assets/Guide-5SpJU67s.js","./assets/Home-DkMqqewo.js","./assets/ImportSheet-B9sVTKcV.js","./assets/Inbox-C4yZxNZa.js","./assets/Legal-CS7HF_0y.js","./assets/More-BxczoD0t.js","./assets/Movements-ma5jnuUX.js","./assets/Plan-BazGS1vr.js","./assets/Recommendations-Dt6tC3us.js","./assets/Settings-lmDOkGzX.js","./assets/Stats-coux6JU7.js","./assets/TransactionRow-COBNLA-5.js","./assets/ViewSwitch-1Lsrn-Ax.js","./assets/arrow-up-right-CCNz7Gk6.js","./assets/bridge-BR4HAi_1.js","./assets/charts-DBBpf1HC.js","./assets/csv-CTDuQAqF.js","./assets/dist-C1HyX-4M.js","./assets/download-B1EJ6OuQ.js","./assets/download-D3vkvgNm.js","./assets/en-Njys-nob.js","./assets/esm-ChquY4eh.js","./assets/esm-CnFw46h7.js","./assets/esm-DA3HfvmI.js","./assets/esm-DCkL1rJ2.js","./assets/esm-DqUZtYYl.js","./assets/esm-H00XAf0S.js","./assets/file-up-BPD7FZeB.js","./assets/fr-CJeYZSnx.js","./assets/link-horizontal-YmxJe8v9.js","./assets/lock-C3OwT35G.js","./assets/nativeStorage-BXrmU1Bu.js","./assets/pdf-BtDmaPWW.js","./assets/pdf-Dp20GHa2.js","./assets/pdf.worker.min-KjUCs6t_.js","./assets/pdfText-BHvWPpXT.js","./assets/pencil-cVZIItbp.js","./assets/play-r1iLh7jJ.js","./assets/remoteAccount-BcdIPk-q.js","./assets/rotate-ccw-BX-Of8uc.js","./assets/scale-B5fhtO0G.js","./assets/search-Bi0ROLIa.js","./assets/sliders-horizontal-Dw4BTtO5.js","./assets/smartphone-CLGvAWaK.js","./assets/subscriptions-CIKbbk0L.js","./assets/supabaseSync-BmndXA9F.js","./assets/trash-ConKPdT-.js","./assets/useAnalysis-B6XC-X6J.js","./assets/usePlanning-DpkaP8bV.js","./assets/users-BF25gGd2.js","./assets/web-BOOIiQGw.js","./assets/web-C3KDcF9a.js","./assets/web-CqxaUiSG.js","./assets/web-D0l4YYT8.js","./assets/web-DPWyNFhn.js","./assets/web-Dgf69ojw.js","./assets/index-BmghfTOp.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","./assets/newsreader-latin-wght-normal-CCVVNp6i.woff2","./assets/newsreader-vietnamese-wght-normal-Czsa-EzN.woff2","./assets/pdf.worker.min-B5Yc7dP4.mjs","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.addAll(PRECACHE)));
});
self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("duo-budget-app-") && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener("message", (event) => { if (event.data === "SKIP_WAITING") self.skipWaiting(); });
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // never other origins
  if (req.mode === "navigate") {
    // network first (to get new versions), the cached shell when offline
    event.respondWith(fetch(req).catch(async () => (await caches.match("./index.html", { ignoreSearch: true, ignoreVary: true })) || (await caches.match("./", { ignoreVary: true }))));
    return;
  }
  event.respondWith(caches.match(req, { ignoreVary: true }).then((hit) => hit || fetch(req)));
});
