const CACHE='hanami-v42';
const FILES=['./','./index.html','./content.js','./courses.js','./cursus2.js','./cursus3.js','./parcours.js','./fx.js','./nsync.js','./hanami.js','./voyage.js','./coach.js','./ouverture.js','./chun.js','./art.js','./jardin.js','./coree.js','./chine.js','./routes.js','./piano.js','./motion.js','./vivid.js','./accueil.js','./elan.js','./resume.js','./endowed.js','./recognize.js','./zen.css','./actu.js','./actu.json','./img/ic-home.webp','./img/ic-learn.webp','./img/ic-games.webp','./img/ic-voyage.webp','./img/ic-carnet.webp','./img/ic-petale.webp','./img/bg-accueil.webp','./img/carte-japon.webp','./img/chun-salut.webp','./img/chun-bravo.webp','./img/chun-pense.webp','./img/chun-dort.webp','./img/chun-parchemin.webp','./img/chun-fete.webp','./img/logo.webp','./img/splash-day.webp','./img/splash-night.webp','./img/env-closed.webp','./img/env-open.webp','./img/seal.webp','./img/seal-broken.webp','./hn-icon-180.png','./manifest.webmanifest','./hn-icon-192.png','./hn-icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(u.origin!==location.origin)return; /* GitHub (synchro privée), polices : jamais dans notre cache */
  const put=r=>{if(r&&r.ok&&r.type==='basic'){const c=r.clone();const key=u.pathname.endsWith('/actu.json')?new Request('./actu.json'):q;caches.open(CACHE).then(ca=>ca.put(key,c)).catch(()=>{})}return r};
  const img=/\.(webp|png|jpg|svg)$/.test(u.pathname);
  if(img){e.respondWith(caches.match(q).then(m=>m||fetch(q).then(put)));return}
  e.respondWith(fetch(q).then(put).catch(()=>caches.match(u.pathname.endsWith('/actu.json')?'./actu.json':q,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));
});
