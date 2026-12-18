const CACHE='hanami-v34';
const FILES=['./','./index.html','./content.js','./courses.js','./cursus2.js','./cursus3.js','./parcours.js','./fx.js','./nsync.js','./hanami.js','./voyage.js','./coach.js','./ouverture.js','./chun.js','./art.js','./jardin.js','./coree.js','./chine.js','./routes.js','./piano.js','./motion.js','./vivid.js','./accueil.js','./zen.css','./actu.js','./actu.json','./img/ic-home.webp','./img/ic-learn.webp','./img/ic-games.webp','./img/ic-voyage.webp','./img/ic-carnet.webp','./img/ic-petale.webp','./img/bg-accueil.webp','./img/carte-japon.webp','./img/chun-salut.webp','./img/chun-bravo.webp','./img/chun-pense.webp','./img/chun-dort.webp','./img/chun-parchemin.webp','./img/chun-fete.webp','./img/logo.webp','./img/splash-day.webp','./img/splash-night.webp','./img/env-closed.webp','./img/env-open.webp','./img/seal.webp','./img/seal-broken.webp','./hn-icon-180.png','./manifest.webmanifest','./hn-icon-192.png','./hn-icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(ca=>ca.put(e.request,c)).catch(()=>{});return r}).catch(()=>caches.match(e.request).then(m=>m||caches.match('./index.html'))));
});
