// DUO BUDGET service worker (PWA, web only — never registered inside the Capacitor app).
// Generated at build time by vite.config.ts (VERSION and the list of hashed files).
// Safe by design: it only caches the APP's files (HTML, JS, CSS, fonts, icons). It never touches the user's data, which
// lives encrypted in localStorage, and never caches requests to other origins (Supabase, anything else).
// Updates are controlled: a new version waits until the app asks for it (the user taps «Actualizar»).
const VERSION = "b1716e5fae73";
const CACHE = `duo-budget-app-${VERSION}`;
const PRECACHE = ["./","./index.html","./assets/index-CCEq9S0l.js","./assets/Analysis-CIxnq-eG.js","./assets/Assistant-Du9Pe1oP.js","./assets/Billing-UNziDs_Q.js","./assets/Budgets-BJTBekVp.js","./assets/Goals-B4kzo1b_.js","./assets/GroupedList-CozGR0xn.js","./assets/Guide-CL_qscBd.js","./assets/Home-Bd26mLPn.js","./assets/ImportSheet-CbeZNEfD.js","./assets/Inbox-DSHBL-HQ.js","./assets/Legal-C5xdId9l.js","./assets/More-Ba7Xgmrg.js","./assets/Movements-BfcPRiYl.js","./assets/Plan-BE6kG_4g.js","./assets/Settings-CsxoSnQK.js","./assets/Stats-D5OP7xOg.js","./assets/TransactionRow-DzX3bcwW.js","./assets/ViewSwitch-DFR-JL6e.js","./assets/archive-hmrescef.js","./assets/arrow-up-right-BjJd0bJ8.js","./assets/bridge-DfSvOyTN.js","./assets/charts-Db2wk1eP.js","./assets/credit-card-DcPiE_oP.js","./assets/csv-CTDuQAqF.js","./assets/dist-C1HyX-4M.js","./assets/download-o79wze9Q.js","./assets/en-TX8OXXaE.js","./assets/esm-B7PGOIzn.js","./assets/esm-Cr1zwnM0.js","./assets/esm-DKSJ6IaK.js","./assets/esm-Da914gSS.js","./assets/esm-DxoH5QTJ.js","./assets/esm-cxUyKipY.js","./assets/file-up-C5SOx-Aa.js","./assets/fr-BzezPIZk.js","./assets/link-horizontal-CgSH8hDg.js","./assets/nativeStorage-Ba1bbZAk.js","./assets/pdf-BtDmaPWW.js","./assets/pdf-BtwCVQ6C.js","./assets/pdf.worker.min-KjUCs6t_.js","./assets/pdfText-9EAEr0J5.js","./assets/pencil-Ctzye7Dh.js","./assets/play-KVdszFp8.js","./assets/refresh-cw-DcU7y6fq.js","./assets/remoteAccount-B2fKv3KE.js","./assets/rotate-ccw-Bcoy7a6c.js","./assets/scale-D0sEPY2C.js","./assets/sliders-horizontal-7HY6ThBg.js","./assets/subscriptions-COR3GkXf.js","./assets/supabaseSync-DFvMf7V_.js","./assets/trash-CWnRJguT.js","./assets/useAnalysis-D5Dw2IiG.js","./assets/usePlanning-DcJA-jls.js","./assets/users-BCnVzO2n.js","./assets/web-Bb7nSkWK.js","./assets/web-Buca-Led.js","./assets/web-C-3KjN8R.js","./assets/web-CYITCWrk.js","./assets/web-D8P8FSav.js","./assets/web-DLyXwrRE.js","./assets/index-MZ7wb5b4.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","./assets/newsreader-latin-wght-normal-CCVVNp6i.woff2","./assets/newsreader-vietnamese-wght-normal-Czsa-EzN.woff2","./assets/pdf.worker.min-B5Yc7dP4.mjs","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"];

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
