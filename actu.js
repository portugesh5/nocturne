/* ===================== Le monde du jour (actu.json, mis à jour chaque matin) =====================
   Édition : {d, brief, items (le monde), be (autour de toi : Belgique, IA, règles), bank (banque et plaintes)}
   Chaque actu : {cat, ic, t, s, why, x (explication simple), mots:[{m,d}], src:{n,u}, q, a, w:[2 leurres]} */
(function(){
let A=null;let tab='items';
try{A=JSON.parse(localStorage.getItem('hn_actu')||'null')}catch(e){}
const TABS=[['items','🌍','Le monde','✨ Pourquoi c\'est fascinant'],['be','🇧🇪','Autour de toi','💡 Ce que ça change'],['bank','🏦','Banque & plaintes','💡 Ce que ça change'],['good','☀️','Ça va mieux','🌱 Pourquoi ça fait du bien']];
function st(){if(!S.actu)S.actu={seen:'',r:{},qz:{}};S.actu.r=S.actu.r||{};S.actu.qz=S.actu.qz||{};return S.actu}
function eds(){return A&&A.editions?A.editions.slice().sort((a,b)=>a.d<b.d?1:-1):[]}
function latest(){return eds()[0]}
function fdate(d){try{return new Date(d+'T12:00:00').toLocaleDateString('fr-BE',{weekday:'long',day:'numeric',month:'long'})}catch(e){return d}}
let lastLoad=0;function load(){if(Date.now()-lastLoad<18e5)return;lastLoad=Date.now();fetch('actu.json?'+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(!j||!j.editions)return;
  const old=A&&A.updated;A=j;try{localStorage.setItem('hn_actu',JSON.stringify(j))}catch(e){}
  if(old!==j.updated){if(cur==="home"||cur==="actu")R[cur]()}}).catch(()=>{})}
function idOf(e,key,k){return e.d+'-'+(key==='items'?'':key+'-')+k}
function lab(key){return(TABS.find(t=>t[0]===key)||TABS[0])[3]}

function itemHTML(e,key,it,k,open){const id=idOf(e,key,k);const r=st().r[id];
  const xpl=it.x||(it.mots&&it.mots.length);
  return `<details class="card actu-it"${open?' open':''}><summary><span class="actu-ic">${it.ic||'🗞️'}</span><span><span class="chip">${esc(it.cat||'')}</span><b>${esc(it.t)}</b></span></summary>
  <p>${esc(it.s)}</p>${it.why?`<div class="actu-why"><b>${lab(key)}</b><br>${esc(it.why)}</div>`:''}
  ${xpl?`<button class="actu-xb" data-x="${id}">🤔 Je ne comprends pas, explique-moi</button><div class="actu-x" id="x-${id}" hidden>
    ${it.x?`<p>${esc(it.x)}</p>`:''}${it.mots&&it.mots.length?`<div class="actu-mots">${it.mots.map(w=>`<div><b>${esc(w.m)}</b> : ${esc(w.d)}</div>`).join('')}</div>`:''}</div>`:''}
  ${it.src&&it.src.u?`<a class="actu-src" href="${esc(it.src.u)}" target="_blank" rel="noopener">Source : ${esc(it.src.n||'lien')} ↗</a>`:''}
  ${open?(r?`<div class="muted small actu-done">${r==='new'?'Une découverte de plus 🤯':'Tu le savais déjà, bravo 🌸'}</div>`:
  `<div class="row actu-btns"><button class="btn" data-id="${id}" data-v="new">Je l'ignorais 🤯</button><button class="btn ghost" data-id="${id}" data-v="knew">Je savais</button></div>`):''}</details>`}

function quizFor(e){const all=[];TABS.forEach(([key])=>(e[key]||[]).forEach(it=>{if(it.q&&it.a&&it.w&&it.w.length)all.push(it)}));
  return shuffle(all).slice(0,6).map(it=>{const o=shuffle([it.a].concat(it.w));const q={q:it.q,o,a:o.indexOf(it.a),e:it.t};
    if(window.rcTag){const T=TABS.find(([key])=>(e[key]||[]).includes(it))||TABS[0];rcTag(q,{k:'actu',it,d:e.d,ic:it.ic||T[1],tab:T[0]==='items'?'':T[2]})}return q})}

R.actu=function(arg){const L=eds(),e=L[0];const s=st();if(arg&&TABS.some(t=>t[0]===arg))tab=arg;
  if(!e){V().innerHTML=`${backBtn()}<h2>Le monde du jour</h2><div class="card"><div class="muted">Les nouvelles arrivent… reviens dans un instant 🌸</div></div>`;load();return}
  if(s.seen!==e.d){s.seen=e.d;save()}
  const tabs=TABS.filter(t=>(e[t[0]]||[]).length);if(!tabs.some(t=>t[0]===tab))tab='items';
  const prev=L[1],qd=prev&&!(prev.d in s.qz)?quizFor(prev):[];
  V().innerHTML=`${backBtn()}<h2 style="font-size:30px">Le monde du jour</h2>
  <div class="muted small">${fdate(e.d)} · des nouvelles qui changent des infos habituelles</div>
  <div class="card actu-brief"><div class="chip">L'essentiel</div><div>${esc(e.brief||'')}</div></div>
  ${qd.length?`<div class="card" id="aq"><h3>🧠 Le quiz de l'actu d'hier</h3><div class="muted small">${qd.length} questions sur les nouvelles du ${fdate(prev.d)}. +5 🌸 par bonne réponse.</div><button class="btn gold" id="aqs">Je me teste</button></div>`:''}
  ${tabs.length>1?`<div class="tabs actu-tabs">${tabs.map(t=>`<button data-t="${t[0]}" class="${t[0]===tab?'on':''}">${t[1]} ${t[2]}</button>`).join('')}</div>`:''}
  ${(e[tab]||[]).map((it,k)=>itemHTML(e,tab,it,k,true)).join('')}
  ${L.length>1?`<details class="card actu-arch"><summary><b>📚 Les jours d'avant</b></summary>${L.slice(1).map(x=>`<div class="muted small actu-ad">${fdate(x.d)}</div>${TABS.map(([key])=>(x[key]||[]).map((it,k)=>itemHTML(x,key,it,k,false)).join('')).join('')}`).join('')}</details>`:''}`;
  V().querySelectorAll('.actu-tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;R.actu();window.scrollTo(0,0)});
  V().querySelectorAll('.actu-xb').forEach(b=>b.onclick=()=>{const x=document.getElementById('x-'+b.dataset.x);x.hidden=!x.hidden;b.classList.toggle('on',!x.hidden)});
  V().querySelectorAll('.actu-btns .btn').forEach(b=>b.onclick=()=>{const id=b.dataset.id;if(st().r[id])return;st().r[id]=b.dataset.v;save();
    addXP(b.dataset.v==='new'?3:2);if(b.dataset.v==='new'&&window.petals)try{petals()}catch(x){}
    b.parentNode.outerHTML=`<div class="muted small actu-done">${b.dataset.v==='new'?'Une découverte de plus 🤯':'Tu le savais déjà, bravo 🌸'}</div>`});
  const qs=$('#aqs');if(qs)qs.onclick=()=>{const box=$('#aq');quiz(box,qd,{rc:1,end(sc){st().qz[prev.d]=sc;save();if(sc)addXP(sc*5);
    box.innerHTML=`<h3>Quiz terminé : ${sc} / ${qd.length}</h3><div class="muted small">${sc===qd.length?'Tout juste, quelle mémoire 🌟':'Ce que tu as lu hier est resté, et c\'est ça qui compte.'}</div>`}})};
  load()};

/* carte sur l'accueil */
const hm=R.home;R.home=function(){const r=hm.apply(this,arguments);try{const e=latest();if(e&&!V().querySelector('.actuhome')){
  const nw=st().seen!==e.d;const h=V().querySelectorAll('.card')[1]||V().querySelector('.card');
  const nb=(e.bank||[]).length,nbe=(e.be||[]).length,ng=(e.good||[]).length;
  if(h)h.insertAdjacentHTML('afterend',`<div class="card actuhome"><button class="actuhome-main" onclick="go('actu','items')"><span class="actu-ic">🗞️</span><span><b>Le monde du jour</b>${nw?'<i class="actu-dot"></i>':''}<span class="muted small" style="display:block">${esc(e.brief||'')}</span></span></button>
  ${nb||nbe||ng?`<div class="actuhome-links">${ng?`<button onclick="go('actu','good')">☀️ Ça va mieux</button>`:''}${nbe?`<button onclick="go('actu','be')">🇧🇪 Autour de toi</button>`:''}${nb?`<button onclick="go('actu','bank')">🏦 Banque & plaintes</button>`:''}</div>`:''}</div>`)}}catch(x){}return r};

load();
})();
