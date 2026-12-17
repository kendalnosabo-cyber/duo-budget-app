// DUO BUDGET service worker (PWA, web only — never registered inside the Capacitor app).
// Generated at build time by vite.config.ts (VERSION and the list of hashed files).
// Safe by design: it only caches the APP's files (HTML, JS, CSS, fonts, icons). It never touches the user's data, which
// lives encrypted in localStorage, and never caches requests to other origins (Supabase, anything else).
// Updates are controlled: a new version waits until the app asks for it (the user taps «Actualizar»).
const VERSION = "7a3cda349a7a";
const CACHE = `duo-budget-app-${VERSION}`;
const PRECACHE = ["./","./index.html","./assets/index-WMV_bvAT.js","./assets/AlertsList-CKgeBtHl.js","./assets/Analysis-0r8uF7Ox.js","./assets/Assistant-C2W_kpO3.js","./assets/Budgets-D2h1ec5t.js","./assets/Goals-Du0Awoy_.js","./assets/Guide-CSFkFTkw.js","./assets/Home-BwFNksUd.js","./assets/ImportSheet-CoLZbHF_.js","./assets/Inbox-CvAdit1u.js","./assets/Legal-7l2jL_ca.js","./assets/More-CAuE1olb.js","./assets/Movements-Izv8eajn.js","./assets/Plan-BAaZ_s7D.js","./assets/Recommendations-Cle1pwdc.js","./assets/Settings-yV7vp_iA.js","./assets/Stats-DqwV0QhG.js","./assets/TransactionRow-B0TE47SZ.js","./assets/ViewSwitch-C4_2Fdl8.js","./assets/arrow-up-right-C7u7gCFw.js","./assets/bridge-BfWtPXRx.js","./assets/charts-CuiQ8unl.js","./assets/csv-CTDuQAqF.js","./assets/dist-C1HyX-4M.js","./assets/download-B39E65_m.js","./assets/download-C_lDMngk.js","./assets/en-Cg4SZnzX.js","./assets/esm-BFzhqcgw.js","./assets/esm-BGetrXgC.js","./assets/esm-Ch1HeA8H.js","./assets/esm-Ck4IhY0Z.js","./assets/esm-D01fBDDk.js","./assets/esm-m1A5rNO3.js","./assets/file-up-5OjCHirf.js","./assets/fr-BvrNZuOm.js","./assets/link-horizontal-BA5qspRG.js","./assets/lock-C7jf4sFn.js","./assets/nativeStorage-XWhb1inp.js","./assets/pdf-B_RA0tih.js","./assets/pdf-BtDmaPWW.js","./assets/pdf.worker.min-KjUCs6t_.js","./assets/pdfText-COK8Absz.js","./assets/pencil-CmkTrO4Y.js","./assets/play-CKjr66Iu.js","./assets/remoteAccount-DP2oZKK7.js","./assets/rotate-ccw-BDwEE7DL.js","./assets/scale-CAhYwo3q.js","./assets/search-clgRe57u.js","./assets/sliders-horizontal-BbQt3SSc.js","./assets/smartphone-Cb7V9IQ_.js","./assets/subscriptions-P_9tE_RO.js","./assets/supabaseSync-fy8euDiO.js","./assets/trash-CvrDpU0h.js","./assets/useAnalysis-BNPW14-L.js","./assets/usePlanning-CHSDxHfd.js","./assets/users-CHQAGARC.js","./assets/web-ABDhWv_E.js","./assets/web-C-3CKR5x.js","./assets/web-CJ_Cdppi.js","./assets/web-ChdfDmL2.js","./assets/web-DP9X-MCL.js","./assets/web-DyF9Feag.js","./assets/index-BmghfTOp.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","./assets/newsreader-latin-wght-normal-CCVVNp6i.woff2","./assets/newsreader-vietnamese-wght-normal-Czsa-EzN.woff2","./assets/pdf.worker.min-B5Yc7dP4.mjs","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"];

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
