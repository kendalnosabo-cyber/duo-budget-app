// DUO BUDGET service worker (PWA, web only — never registered inside the Capacitor app).
// Generated at build time by vite.config.ts (VERSION and the list of hashed files).
// Safe by design: it only caches the APP's files (HTML, JS, CSS, fonts, icons). It never touches the user's data, which
// lives encrypted in localStorage, and never caches requests to other origins (Supabase, anything else).
// Updates are controlled: a new version waits until the app asks for it (the user taps «Actualizar»).
const VERSION = "b49f4937acfe";
const CACHE = `duo-budget-app-${VERSION}`;
const PRECACHE = ["./","./index.html","./assets/index-qaZKrNSX.js","./assets/AlertsList-BZEDcoZF.js","./assets/Analysis-Dk34sTLg.js","./assets/Assistant-shyZ2ErR.js","./assets/Budgets-rONL5NCq.js","./assets/Goals-BuJtSiXH.js","./assets/Guide-BSaPOgSf.js","./assets/Home-BPRDnjgc.js","./assets/ImportSheet-CmQHwbWC.js","./assets/Inbox-D8DPaTaH.js","./assets/More-DSs12kG1.js","./assets/Movements-DQLtF7Gz.js","./assets/Plan-CGCQwcLF.js","./assets/Recommendations-Bq_SvMFo.js","./assets/Settings-C1aNZ6Vo.js","./assets/Stats-B0hw5uMo.js","./assets/TransactionRow-BUTLTVAN.js","./assets/ViewSwitch-CcqyX7Tr.js","./assets/arrow-up-right-DgeCI1q_.js","./assets/bridge-tFoJo97Z.js","./assets/charts-itRbCwf_.js","./assets/csv-CTDuQAqF.js","./assets/dist-C1HyX-4M.js","./assets/download-B_P6DmNb.js","./assets/download-BqTjN75k.js","./assets/en-2B-aXjuJ.js","./assets/esm-BobF761p.js","./assets/esm-C1u_rCtG.js","./assets/esm-CCgUBT8L.js","./assets/esm-CZj8JX_f.js","./assets/esm-D8JiY8Kn.js","./assets/esm-DexICKCX.js","./assets/file-up-13k8WMMq.js","./assets/fr-C5g5gCag.js","./assets/link-horizontal-Bs_IkTeF.js","./assets/lock-CYR909pu.js","./assets/nativeStorage-Bdmdn6Qb.js","./assets/pdf-BtDmaPWW.js","./assets/pdf-P-uI-ADy.js","./assets/pdf.worker.min-KjUCs6t_.js","./assets/pdfText-B5YohzMQ.js","./assets/pencil-BINAmnsH.js","./assets/play-Bc5UJaYA.js","./assets/remoteAccount-Ddh1wT8q.js","./assets/rotate-ccw-B9jSbOSp.js","./assets/search-Dnf2J9UH.js","./assets/sliders-horizontal-BIsyBaUi.js","./assets/smartphone-BM24meOs.js","./assets/subscriptions-ClQe-NeB.js","./assets/supabaseSync-BLuGuILq.js","./assets/trash-Djwt7GQ1.js","./assets/useAnalysis-Btoo-K1U.js","./assets/usePlanning-DTiw81BB.js","./assets/users-D0AGmO-F.js","./assets/web-B98xvJM9.js","./assets/web-DaZDjxTn.js","./assets/web-DfJy5goi.js","./assets/web-DwnkI4CR.js","./assets/web-OhhTYHuT.js","./assets/web-mNCk1ROD.js","./assets/index-D9-d08x6.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","./assets/newsreader-latin-wght-normal-CCVVNp6i.woff2","./assets/newsreader-vietnamese-wght-normal-Czsa-EzN.woff2","./assets/pdf.worker.min-B5Yc7dP4.mjs","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"];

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
