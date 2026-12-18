// DUO BUDGET service worker (PWA, web only — never registered inside the Capacitor app).
// Generated at build time by vite.config.ts (VERSION and the list of hashed files).
// Safe by design: it only caches the APP's files (HTML, JS, CSS, fonts, icons). It never touches the user's data, which
// lives encrypted in localStorage, and never caches requests to other origins (Supabase, anything else).
// Updates are controlled: a new version waits until the app asks for it (the user taps «Actualizar»).
const VERSION = "4ae32bb5ac73";
const CACHE = `duo-budget-app-${VERSION}`;
const PRECACHE = ["./","./index.html","./assets/index-Pi_NhyeR.js","./assets/Analysis-trEz6fUE.js","./assets/Assistant-B3v404ov.js","./assets/Budgets-BDL0rUyo.js","./assets/Goals-Bj5jFtuD.js","./assets/GroupedList-CVpQRiDN.js","./assets/Guide-DNtE1E0V.js","./assets/Home-DBhKxv2P.js","./assets/ImportSheet-D3AKuAB1.js","./assets/Inbox-DhpBysKK.js","./assets/Legal-C0PrjAX4.js","./assets/More-KU5vXKeJ.js","./assets/Movements-DgdzXf1J.js","./assets/Plan-Z_GeMgx4.js","./assets/Settings-BBadoy1H.js","./assets/Stats-DpxRf4mn.js","./assets/TransactionRow-DRFsVUaN.js","./assets/ViewSwitch-6xDSsKAK.js","./assets/archive-Ci8PROLa.js","./assets/arrow-up-right-wsgN9yMX.js","./assets/bridge-CskBT3Gz.js","./assets/charts-BQVFTJ0X.js","./assets/csv-CTDuQAqF.js","./assets/dist-C1HyX-4M.js","./assets/download-B6QpdXGE.js","./assets/en-C6jilZuo.js","./assets/esm-B_d-ZnvQ.js","./assets/esm-C3KfDRKn.js","./assets/esm-C6OcnYVV.js","./assets/esm-CJKCylVn.js","./assets/esm-CdKuk-Y1.js","./assets/esm-wPpL1eIl.js","./assets/file-up-BFzoIIqS.js","./assets/fr-UhX_w_Bn.js","./assets/link-horizontal-Dquyjgy1.js","./assets/lock-DMUSx6Je.js","./assets/nativeStorage-Oe67DtR_.js","./assets/pdf-BtDmaPWW.js","./assets/pdf-Ct8nFoO8.js","./assets/pdf.worker.min-KjUCs6t_.js","./assets/pdfText-beJ1WseL.js","./assets/pencil-CPyycGgQ.js","./assets/play-CDH5FQE-.js","./assets/remoteAccount-BuC0zow1.js","./assets/rotate-ccw-B71l5gvL.js","./assets/scale-DCyYejxC.js","./assets/sliders-horizontal-DMubMWem.js","./assets/subscriptions-DV-UaKB7.js","./assets/supabaseSync-BydwAeh5.js","./assets/trash-CuPRktfa.js","./assets/useAnalysis-C_lf4naE.js","./assets/usePlanning-e6dFngJx.js","./assets/users-FS1zbzVJ.js","./assets/web-B2mwtLJe.js","./assets/web-CbEM_s5c.js","./assets/web-CgLCerpS.js","./assets/web-D7UT8FQB.js","./assets/web-VuJWeWxZ.js","./assets/web-cB-_-pkW.js","./assets/index-CkoSeCGF.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","./assets/newsreader-latin-wght-normal-CCVVNp6i.woff2","./assets/newsreader-vietnamese-wght-normal-Czsa-EzN.woff2","./assets/pdf.worker.min-B5Yc7dP4.mjs","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"];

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
