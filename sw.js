// DUO BUDGET service worker (PWA, web only — never registered inside the Capacitor app).
// Generated at build time by vite.config.ts (VERSION and the list of hashed files).
// Safe by design: it only caches the APP's files (HTML, JS, CSS, fonts, icons). It never touches the user's data, which
// lives encrypted in localStorage, and never caches requests to other origins (Supabase, anything else).
// Updates are controlled: a new version waits until the app asks for it (the user taps «Actualizar»).
const VERSION = "610a1b6b5887";
const CACHE = `duo-budget-app-${VERSION}`;
const PRECACHE = ["./","./index.html","./assets/index-BD_G3VBf.js","./assets/Analysis-BEXCjp5f.js","./assets/Assistant-CNrnM6eX.js","./assets/Budgets-X7LU8D9X.js","./assets/Goals-Bmpb86GW.js","./assets/GroupedList-Drzbsejh.js","./assets/Guide-CNSICNF6.js","./assets/Home-fN95B66z.js","./assets/ImportSheet-B8BLs26U.js","./assets/Inbox-xcAoCHfF.js","./assets/Legal-CEKFmGXH.js","./assets/More-BBhr_RFT.js","./assets/Movements-BKOGg1pU.js","./assets/Plan-B_62k5rj.js","./assets/Settings-Cwj6Dk09.js","./assets/Stats-BwQF7u8c.js","./assets/TransactionRow-D1yOjGQN.js","./assets/ViewSwitch-DSz8GLjT.js","./assets/archive-HiZ5Pmpd.js","./assets/arrow-up-right-BUuu-dfa.js","./assets/bridge-CLypOLPZ.js","./assets/charts-BoIIaF17.js","./assets/csv-CTDuQAqF.js","./assets/dist-C1HyX-4M.js","./assets/download-Do5m_JFx.js","./assets/en-BCGPoPkV.js","./assets/esm-BAdqqIa5.js","./assets/esm-Br13EnfC.js","./assets/esm-BrNCR7Nd.js","./assets/esm-CKxYV0f4.js","./assets/esm-DKll7gcR.js","./assets/esm-mMPfvDkh.js","./assets/file-up-Dkco7-v_.js","./assets/fr-D3JH4IJG.js","./assets/link-horizontal-D3oJ3lpj.js","./assets/nativeStorage-NOPaZ4ZP.js","./assets/pdf-BI3MhNI2.js","./assets/pdf-BtDmaPWW.js","./assets/pdf.worker.min-KjUCs6t_.js","./assets/pdfText-O1N6n2_u.js","./assets/pencil-BqDjR0Wf.js","./assets/play-DxM1MPw5.js","./assets/remoteAccount-ebl0v0c0.js","./assets/rotate-ccw-DruX1J4K.js","./assets/scale-0azuq-XH.js","./assets/sliders-horizontal-9lLU9Ac6.js","./assets/subscriptions-DPTfe7lI.js","./assets/supabaseSync-CEB8NbEG.js","./assets/trash-Cs9zoURw.js","./assets/useAnalysis-BxZaDkhH.js","./assets/usePlanning-w-MPZmT-.js","./assets/users-DnAhPS4V.js","./assets/web-08c6MGV9.js","./assets/web-Baza0fqu.js","./assets/web-BiQpGZuf.js","./assets/web-CTN1TKa0.js","./assets/web-CWpa-6Se.js","./assets/web-D_x5LqAg.js","./assets/index-C1ayb6bg.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","./assets/newsreader-latin-wght-normal-CCVVNp6i.woff2","./assets/newsreader-vietnamese-wght-normal-Czsa-EzN.woff2","./assets/pdf.worker.min-B5Yc7dP4.mjs","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"];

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
