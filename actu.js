/* ===================== Le monde du jour (actu.json, mis à jour chaque matin) ===================== */
(function(){
let A=null;
try{A=JSON.parse(localStorage.getItem('hn_actu')||'null')}catch(e){}
function st(){if(!S.actu)S.actu={seen:'',r:{},qz:{}};S.actu.r=S.actu.r||{};S.actu.qz=S.actu.qz||{};return S.actu}
function eds(){return A&&A.editions?A.editions.slice().sort((a,b)=>a.d<b.d?1:-1):[]}
function latest(){return eds()[0]}
function fdate(d){try{return new Date(d+'T12:00:00').toLocaleDateString('fr-BE',{weekday:'long',day:'numeric',month:'long'})}catch(e){return d}}
function load(){fetch('actu.json?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(!j||!j.editions)return;
  const old=A&&A.updated;A=j;try{localStorage.setItem('hn_actu',JSON.stringify(j))}catch(e){}
  if(old!==j.updated){if(cur==="home"||cur==="actu")R[cur]()}}).catch(()=>{})}

function itemHTML(e,it,k,open){const id=e.d+'-'+k;const r=st().r[id];
  return `<details class="card actu-it"${open?' open':''}><summary><span class="actu-ic">${it.ic||'🗞️'}</span><span><span class="chip">${esc(it.cat||'')}</span><b>${esc(it.t)}</b></span></summary>
  <p>${esc(it.s)}</p>${it.why?`<div class="actu-why"><b>✨ Pourquoi c'est fascinant</b><br>${esc(it.why)}</div>`:''}
  ${it.src&&it.src.u?`<a class="actu-src" href="${esc(it.src.u)}" target="_blank" rel="noopener">Source : ${esc(it.src.n||'lien')} ↗</a>`:''}
  ${open?(r?`<div class="muted small actu-done">${r==='new'?'Une découverte de plus 🤯':'Tu le savais déjà, bravo 🌸'}</div>`:
  `<div class="row actu-btns"><button class="btn" data-id="${id}" data-v="new">Je l'ignorais 🤯</button><button class="btn ghost" data-id="${id}" data-v="knew">Je savais</button></div>`):''}</details>`}

function quizFor(e){return e.items.filter(it=>it.q&&it.a&&it.w&&it.w.length).map(it=>{const o=shuffle([it.a].concat(it.w));return{q:it.q,o,a:o.indexOf(it.a),e:it.t}})}

R.actu=function(){const L=eds(),e=L[0];const s=st();
  if(!e){V().innerHTML=`${backBtn()}<h2>Le monde du jour</h2><div class="card"><div class="muted">Les nouvelles arrivent… reviens dans un instant 🌸</div></div>`;load();return}
  if(s.seen!==e.d){s.seen=e.d;save()}
  const prev=L[1],qd=prev&&!(prev.d in s.qz)?quizFor(prev):[];
  V().innerHTML=`${backBtn()}<h2 style="font-size:30px">Le monde du jour</h2>
  <div class="muted small">${fdate(e.d)} · des nouvelles qui changent des infos habituelles</div>
  <div class="card actu-brief"><div class="chip">L'essentiel</div><div>${esc(e.brief||'')}</div></div>
  ${qd.length?`<div class="card" id="aq"><h3>🧠 Le quiz de l'actu d'hier</h3><div class="muted small">${qd.length} questions sur les nouvelles du ${fdate(prev.d)}. +5 🌸 par bonne réponse.</div><button class="btn gold" id="aqs">Je me teste</button></div>`:''}
  ${e.items.map((it,k)=>itemHTML(e,it,k,true)).join('')}
  ${L.length>1?`<details class="card actu-arch"><summary><b>📚 Les jours d'avant</b></summary>${L.slice(1).map(x=>`<div class="muted small actu-ad">${fdate(x.d)}</div>${x.items.map((it,k)=>itemHTML(x,it,k,false)).join('')}`).join('')}</details>`:''}`;
  V().querySelectorAll('.actu-btns .btn').forEach(b=>b.onclick=()=>{const id=b.dataset.id;if(st().r[id])return;st().r[id]=b.dataset.v;save();
    addXP(b.dataset.v==='new'?3:2);if(b.dataset.v==='new'&&window.petals)try{petals()}catch(x){}
    b.parentNode.outerHTML=`<div class="muted small actu-done">${b.dataset.v==='new'?'Une découverte de plus 🤯':'Tu le savais déjà, bravo 🌸'}</div>`});
  const qs=$('#aqs');if(qs)qs.onclick=()=>{const box=$('#aq');quiz(box,qd,{end(sc){st().qz[prev.d]=sc;save();if(sc)addXP(sc*5);
    box.innerHTML=`<h3>Quiz terminé : ${sc} / ${qd.length}</h3><div class="muted small">${sc===qd.length?'Tout juste, quelle mémoire 🌟':'Ce que tu as lu hier est resté, et c\'est ça qui compte.'}</div>`}})};
  load()};

/* carte sur l'accueil */
const hm=R.home;R.home=function(){const r=hm.apply(this,arguments);try{const e=latest();if(e&&!V().querySelector('.actuhome')){
  const nw=st().seen!==e.d;const h=V().querySelectorAll('.card')[1]||V().querySelector('.card');
  if(h)h.insertAdjacentHTML('afterend',`<button class="card actuhome" onclick="go('actu')"><span class="actu-ic">🗞️</span><span><b>Le monde du jour</b>${nw?'<i class="actu-dot"></i>':''}<span class="muted small" style="display:block">${esc(e.brief||'')}</span></span></button>`)}}catch(x){}return r};

load();
})();
