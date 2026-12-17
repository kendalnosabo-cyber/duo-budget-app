// DUO BUDGET service worker (PWA, web only — never registered inside the Capacitor app).
// Generated at build time by vite.config.ts (VERSION and the list of hashed files).
// Safe by design: it only caches the APP's files (HTML, JS, CSS, fonts, icons). It never touches the user's data, which
// lives encrypted in localStorage, and never caches requests to other origins (Supabase, anything else).
// Updates are controlled: a new version waits until the app asks for it (the user taps «Actualizar»).
const VERSION = "56284070f60e";
const CACHE = `duo-budget-app-${VERSION}`;
const PRECACHE = ["./","./index.html","./assets/index-DvT0zsr_.js","./assets/AlertsList-BdCl1NgR.js","./assets/Analysis-CV_yN72o.js","./assets/Assistant-D8QpqcOC.js","./assets/Budgets-CdygBiAI.js","./assets/Goals-B_AtmOv9.js","./assets/Guide-DJHZrpQf.js","./assets/Home-D5aWVAzz.js","./assets/ImportSheet-DaS058YY.js","./assets/Inbox-CK4C1CgI.js","./assets/Movements-CKA5eGYO.js","./assets/Plan-DUsKTP2I.js","./assets/Recommendations-BM-I0tYC.js","./assets/Settings-BD6C8BUr.js","./assets/Stats-Dxxhn4CS.js","./assets/TransactionRow-Bd79vWRo.js","./assets/ViewSwitch-CqOQHK0n.js","./assets/arrow-up-right-bWhfUOr0.js","./assets/bridge-DWqb3nkN.js","./assets/charts-CrKO4i3p.js","./assets/csv-BEeO8z_0.js","./assets/dist-C1HyX-4M.js","./assets/download-DxT8niRP.js","./assets/en-UzieNXa6.js","./assets/esm-BY5zV5kd.js","./assets/esm-BtiMyp5q.js","./assets/esm-Cbosp3HJ.js","./assets/esm-CnY6q8AO.js","./assets/esm-DBSjc7VC.js","./assets/esm-DPrP_Pmu.js","./assets/file-up-Bbbm84Di.js","./assets/fr-B3adwsfH.js","./assets/link-horizontal-BO2gqGD5.js","./assets/nativeStorage-DH6Xf4lK.js","./assets/pdf-BtDmaPWW.js","./assets/pdf-DBZGsQJ3.js","./assets/pdf.worker.min-KjUCs6t_.js","./assets/pdfText-DJXHPRZk.js","./assets/pencil-Do-flRW6.js","./assets/play-D8Ks4i8e.js","./assets/remoteAccount-BC-NM3mk.js","./assets/rotate-ccw-C7hmOGBF.js","./assets/sliders-horizontal-ekU1-pJo.js","./assets/subscriptions-CG84CePY.js","./assets/supabaseSync-BwkjXHm3.js","./assets/trash-DwxeOZ4E.js","./assets/useAnalysis-onHDx40l.js","./assets/usePlanning-CPnGMkhb.js","./assets/web-BdChqaHb.js","./assets/web-CAJGMpbQ.js","./assets/web-CksGMU3U.js","./assets/web-DQY1oHWQ.js","./assets/web-Djd8Dx07.js","./assets/web-p1Vzz3Aj.js","./assets/index-BUpvdaOK.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","./assets/newsreader-latin-wght-normal-CCVVNp6i.woff2","./assets/newsreader-vietnamese-wght-normal-Czsa-EzN.woff2","./assets/pdf.worker.min-B5Yc7dP4.mjs","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"];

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
