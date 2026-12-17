// DUO BUDGET service worker (PWA, web only — never registered inside the Capacitor app).
// Generated at build time by vite.config.ts (VERSION and the list of hashed files).
// Safe by design: it only caches the APP's files (HTML, JS, CSS, fonts, icons). It never touches the user's data, which
// lives encrypted in localStorage, and never caches requests to other origins (Supabase, anything else).
// Updates are controlled: a new version waits until the app asks for it (the user taps «Actualizar»).
const VERSION = "960bd33ac8fd";
const CACHE = `duo-budget-app-${VERSION}`;
const PRECACHE = ["./","./index.html","./assets/index-D40ahOY0.js","./assets/AlertsList-7qAJilmt.js","./assets/Analysis-BMO28-iO.js","./assets/Assistant-DTIzcdFQ.js","./assets/Budgets-BT6302k7.js","./assets/Goals-BZ2kQu3N.js","./assets/Guide-Dl1lMRQp.js","./assets/Home-DkhXpoFB.js","./assets/ImportSheet-Bq-pOpyM.js","./assets/Inbox-a4Ztnuh-.js","./assets/More-d1KH-d2K.js","./assets/Movements-CCMnMFN1.js","./assets/Plan-Cir2MUkd.js","./assets/Recommendations-DbH6sIxs.js","./assets/Settings-jVzXZLgi.js","./assets/Stats-CVp7bmp4.js","./assets/TransactionRow-0H3qPjHQ.js","./assets/ViewSwitch-DVNR4i6n.js","./assets/arrow-up-right-0zlckasy.js","./assets/bridge-C3P-EIif.js","./assets/charts-BtY_ZPXQ.js","./assets/csv-CTDuQAqF.js","./assets/dist-C1HyX-4M.js","./assets/download-BpBAvRai.js","./assets/download-CX2zaDC_.js","./assets/en-BtK1dju1.js","./assets/esm-4g85ln6G.js","./assets/esm-BJwnUeFk.js","./assets/esm-BRrDHzUh.js","./assets/esm-D2RDtByr.js","./assets/esm-DCUYSqrZ.js","./assets/esm-d5fL2UKD.js","./assets/file-up-DxY7z038.js","./assets/fr-4-66-wAl.js","./assets/link-horizontal-ChbgRC3L.js","./assets/lock-BVlOQe3C.js","./assets/nativeStorage-nXT_oFD3.js","./assets/pdf--xrFz6rl.js","./assets/pdf-BtDmaPWW.js","./assets/pdf.worker.min-KjUCs6t_.js","./assets/pdfText-BGecUcqR.js","./assets/pencil-B_JJi4FM.js","./assets/play-Dxm_HZKM.js","./assets/remoteAccount-DErCRkif.js","./assets/rotate-ccw-DeWNPZ7l.js","./assets/search-B8LY9fw6.js","./assets/sliders-horizontal-f53WQof6.js","./assets/smartphone-CFANyUa3.js","./assets/subscriptions-DI-B9TEL.js","./assets/supabaseSync-DHgC3wE-.js","./assets/trash-Jy-heEbf.js","./assets/useAnalysis-Q9pQtfj0.js","./assets/usePlanning-CC6CUWu7.js","./assets/users-A8PcMy4K.js","./assets/web-4mrxjcHw.js","./assets/web-B7smIa9t.js","./assets/web-D1TjAk7U.js","./assets/web-DhfwmsMA.js","./assets/web-DsDOeh3Y.js","./assets/web-qJjpA_K0.js","./assets/index-C1JMwAKx.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","./assets/newsreader-latin-wght-normal-CCVVNp6i.woff2","./assets/newsreader-vietnamese-wght-normal-Czsa-EzN.woff2","./assets/pdf.worker.min-B5Yc7dP4.mjs","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"];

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
