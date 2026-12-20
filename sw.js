// DUO BUDGET service worker (PWA, web only — never registered inside the Capacitor app).
// Generated at build time by vite.config.ts (VERSION and the list of hashed files).
// Safe by design: it only caches the APP's files (HTML, JS, CSS, fonts, icons). It never touches the user's data, which
// lives encrypted in localStorage, and never caches requests to other origins (Supabase, anything else).
// Updates are controlled: a new version waits until the app asks for it (the user taps «Actualizar»).
const VERSION = "79efcf222bd2";
const CACHE = `duo-budget-app-${VERSION}`;
const PRECACHE = ["./","./index.html","./assets/index-BlHhognM.js","./assets/Analysis-zLa1tomk.js","./assets/Assistant-C_w3nnVH.js","./assets/Budgets-BkEvdt3f.js","./assets/Goals-C_gzm95U.js","./assets/GroupedList-BnrqPasV.js","./assets/Guide-1Wi025L-.js","./assets/Home-TtWYEk0P.js","./assets/ImportSheet-CWWFHINR.js","./assets/Inbox-DAHQlCuc.js","./assets/Legal-DARllbnF.js","./assets/More-wpeX66VF.js","./assets/Movements-abvhq6Vi.js","./assets/Plan-ahZe6BYo.js","./assets/Settings-NDJ2mdSy.js","./assets/Stats-CLpwSCdI.js","./assets/TransactionRow-BuKwt-3m.js","./assets/ViewSwitch-Dunrhu-E.js","./assets/archive-CdDP5Imy.js","./assets/arrow-up-right-o6_Se4-Q.js","./assets/bridge-CVGegesD.js","./assets/charts-DioLwmAL.js","./assets/csv-CTDuQAqF.js","./assets/dist-C1HyX-4M.js","./assets/download-LyRbG9OJ.js","./assets/en-CpMOWBVB.js","./assets/esm-BdK3L7GN.js","./assets/esm-D0lnGVQx.js","./assets/esm-Oz3EWXI_.js","./assets/esm-R7IoPYvS.js","./assets/esm-kzoZugI1.js","./assets/esm-mrW2aujO.js","./assets/file-up-BwWFCr-Z.js","./assets/fr-CPBy3zCn.js","./assets/link-horizontal-CoNVKLzX.js","./assets/nativeStorage-5m_jxKc5.js","./assets/pdf-BtDmaPWW.js","./assets/pdf-CHfEUMyb.js","./assets/pdf.worker.min-KjUCs6t_.js","./assets/pdfText-CkL4V8IO.js","./assets/pencil-DcF7dFzF.js","./assets/play-ZIV4LQki.js","./assets/remoteAccount-iOLRP6S0.js","./assets/rotate-ccw-d985jNzw.js","./assets/scale-BPtxuREf.js","./assets/sliders-horizontal-Cbp-n5w0.js","./assets/subscriptions-DJ4OZK6D.js","./assets/supabaseSync-B8f-UNHb.js","./assets/trash-BIf0M7sa.js","./assets/useAnalysis-BdisxrV2.js","./assets/usePlanning-D-Z9DIQG.js","./assets/users-BdwNV3h1.js","./assets/web-6y7iJq0h.js","./assets/web-CZHoXq7O.js","./assets/web-DrTroYyU.js","./assets/web-HHfAG76f.js","./assets/web-deDXdhXG.js","./assets/web-yoIERdB4.js","./assets/index-DkEis8-k.css","./assets/inter-cyrillic-ext-wght-normal-BOeWTOD4.woff2","./assets/inter-cyrillic-wght-normal-DqGufNeO.woff2","./assets/inter-greek-ext-wght-normal-DlzME5K_.woff2","./assets/inter-greek-wght-normal-CkhJZR-_.woff2","./assets/inter-latin-ext-wght-normal-DO1Apj_S.woff2","./assets/inter-latin-wght-normal-Dx4kXJAl.woff2","./assets/inter-vietnamese-wght-normal-CBcvBZtf.woff2","./assets/newsreader-latin-ext-wght-normal-C-3rgBeH.woff2","./assets/newsreader-latin-wght-normal-CCVVNp6i.woff2","./assets/newsreader-vietnamese-wght-normal-Czsa-EzN.woff2","./assets/pdf.worker.min-B5Yc7dP4.mjs","./manifest.webmanifest","./icons/icon-192.png","./icons/icon-512.png","./icons/apple-touch-icon.png"];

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
