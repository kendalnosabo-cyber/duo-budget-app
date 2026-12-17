// DUO BUDGET service worker (PWA, web only — never registered inside the Capacitor app).
// Generated at build time by vite.config.ts (VERSION and the list of hashed files).
// Safe by design: it only caches the APP's files (HTML, JS, CSS, fonts, icons). It never touches the user's data, which
// lives encrypted in localStorage, and never caches requests to other origins (Supabase, anything else).
// Updates are controlled: a new version waits until the app asks for it (the user taps «Actualizar»).
const VERSION = "253a8f036b2b";
const CACHE = `duo-budget-app-${VERSION}`;
const PRECACHE = ["./","./index.html","./assets/index-Cauh7cYj.js","./assets/AlertsList-Dkb7d5vy.js","./assets/Analysis-JL71PoG1.js","./assets/Assistant-qdtLhfAZ.js","./assets/Budgets-ChklcRYG.js","./assets/Goals-Bwmn6ZwU.js","./assets/Guide-DAnmxdzi.js","./assets/Home-CQsmfScd.js","./assets/ImportSheet-Bm39OPyf.js","./assets/Inbox-ChMwRzi2.js","./assets/Movements-htKev3mk.js","./assets/Plan-rzwKNLCT.js","./assets/Recommendations-rDBkxQ4R.js","./assets/Settings-oCRyYGuE.js","./assets/Stats-BaNdgtsU.js","./assets/TransactionRow-CWvyfcv1.js","./assets/ViewSwitch-Ba1oLS24.js","./assets/arrow-up-right-CnZiBsTi.js","./assets/bridge-DRivteCK.js","./assets/charts-DI8TQcyt.js","./assets/csv-BhpYp2qv.js","./assets/dist-C1HyX-4M.js","./assets/download-CKzENSYp.js","./assets/en-DTvyP3v5.js","./assets/esm-B3c4UsxO.js","./assets/esm-Bct-AKaC.js","./assets/esm-CJWxnjdQ.js","./assets/esm-Cj_cxA_m.js","./assets/esm-D2kjgqtZ.js","./assets/esm-Dx1bTQnJ.js","./assets/file-up-BQUPrL8N.js","./assets/fr-D_GwU2TM.js","./assets/link-horizontal-CRzQSy9n.js","./assets/nativeStorage-DevQUAC8.js","./assets/pdf-BtDmaPWW.js","./assets/pdf-D5Q-Qc1c.js","./assets/pdf.worker.min-KjUCs6t_.js","./assets/pdfText-i-F9gyoA.js","./assets/pencil-BAJ-XS3A.js","./assets/play-Bb4ZlmlN.js","./assets/remoteAccount-CCsBADgj.js","./assets/rotate-ccw-jpW800Sa.js","./assets/sliders-horizontal-wq4VbGr8.js","./assets/subscriptions-BIp8iX20.js","./assets/supabaseSync-CaFb2bio.js","./assets/trash-DBJYCQe6.js","./assets/useAnalysis-B2JOB_oT.js","./assets/usePlanning-CJbWcu-o.js","./assets/web-CkJdYiCb.js","./assets/web-D0jrUteW.js","./assets/web-DGs5xEVs.js","./assets/web-DUoc3xYm.js","./assets/web-DZPCMp3g.js","./assets/web-yY0oKF9u.js","./assets/index-BUpvdaOK.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","./assets/newsreader-latin-wght-normal-CCVVNp6i.woff2","./assets/newsreader-vietnamese-wght-normal-Czsa-EzN.woff2","./assets/pdf.worker.min-B5Yc7dP4.mjs","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"];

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
