const CACHE='hanami-v50';
/* Images : cache à part (IMG), gardé d'une version à l'autre. Une fois par version, on compare juste la taille
   en ligne (HEAD, quelques octets) : l'image n'est retéléchargée que si elle a vraiment changé.
   Les 3 applis partagent la même adresse (github.io) : on ne touche JAMAIS aux caches des autres (préfixe). */
const IMG='hanami-img-1',isImg=p=>/\.(webp|png|jpe?g|svg)$/i.test(p);
let chain=Promise.resolve();
async function keepImages(){try{const to=await caches.open(IMG);for(const k of await caches.keys()){if(!k.startsWith('hanami-')||k===IMG)continue;const c=await caches.open(k);
  for(const q of await c.keys()){const u=new URL(q.url);if(u.origin!==location.origin||!isImg(u.pathname))continue;if(!(await to.match(u.pathname))){const r=await c.match(q);if(r)await to.put(u.pathname,r)}}}}catch(e){}}
async function checkImage(path){const c=await caches.open(CACHE),mark=path+'?vu';if(await c.match(mark))return;
  const h=await fetch(path,{method:'HEAD',cache:'no-store'});if(!h.ok)return;const im=await caches.open(IMG),old=await im.match(path),n=h.headers.get('content-length');
  if(!old||!n||n!==old.headers.get('content-length')){const r=await fetch(path,{cache:'reload'});if(!r.ok)return;await im.put(path,r)}
  await c.put(mark,new Response(''))}
async function image(e){const path=new URL(e.request.url).pathname,im=await caches.open(IMG),m=await im.match(path);
  if(m){chain=chain.then(()=>checkImage(path)).catch(()=>{});return m}
  const r=await fetch(e.request);if(r.ok&&r.type==='basic'){im.put(path,r.clone()).catch(()=>{});caches.open(CACHE).then(c=>c.put(path+'?vu',new Response(''))).catch(()=>{})}return r}
const serveImage=e=>{const p=image(e);e.respondWith(p);e.waitUntil(p.then(()=>chain).catch(()=>{}))};
const FILES=['./','./index.html','./content.js','./courses.js','./cursus2.js','./cursus3.js','./parcours.js','./fx.js','./nsync.js','./hanami.js','./voyage.js','./coach.js','./ouverture.js','./chun.js','./art.js','./jardin.js','./coree.js','./chine.js','./routes.js','./piano.js','./motion.js','./vivid.js','./retour.js','./accueil.js','./elan.js','./resume.js','./endowed.js','./recognize.js','./zen.css','./epure.css','./actu.js','./actu.json','./img/ic-home.webp','./img/ic-learn.webp','./img/ic-games.webp','./img/ic-voyage.webp','./img/ic-carnet.webp','./img/ic-petale.webp','./img/bg-accueil.webp','./img/carte-japon.webp','./img/chun-salut.webp','./img/chun-bravo.webp','./img/chun-pense.webp','./img/chun-dort.webp','./img/chun-parchemin.webp','./img/chun-fete.webp','./img/logo.webp','./img/splash-day.webp','./img/splash-night.webp','./img/env-closed.webp','./img/env-open.webp','./img/seal.webp','./img/seal-broken.webp','./hn-icon-180.png','./manifest.webmanifest','./hn-icon-192.png','./hn-icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil((async()=>{await keepImages();const c=await caches.open(CACHE),im=await caches.open(IMG);
  await c.addAll(FILES.filter(f=>!isImg(f)));
  await Promise.all(FILES.filter(isImg).map(async f=>{const p=new URL(f,location.href).pathname;if(!(await im.match(p)))await im.add(p)}));
  await self.skipWaiting()})())});
self.addEventListener('activate',e=>{e.waitUntil(keepImages().then(()=>caches.keys()).then(ks=>Promise.all(ks.filter(k=>k.startsWith('hanami-')&&k!==CACHE&&k!==IMG).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const q=e.request;if(q.method!=='GET')return;const u=new URL(q.url);
  if(u.origin!==location.origin)return; /* GitHub (synchro privée), polices : jamais dans notre cache */
  const put=r=>{if(r&&r.ok&&r.type==='basic'){const c=r.clone();const key=u.pathname.endsWith('/actu.json')?new Request('./actu.json'):q;caches.open(CACHE).then(ca=>ca.put(key,c)).catch(()=>{})}return r};
  if(isImg(u.pathname)){serveImage(e);return}
  e.respondWith(fetch(q).then(put).catch(()=>caches.match(u.pathname.endsWith('/actu.json')?'./actu.json':q,{ignoreSearch:true}).then(m=>m||caches.match('./index.html'))));
});
