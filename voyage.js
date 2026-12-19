// Hanami — Voyage au Japon, tampons à collectionner, omikuji, curiosités du jour.
"use strict";
(function(){
NOC.livres={};
S.hn=Object.assign({v:0,tk:0,st:{},om:{},cur:{}},S.hn||{});
const H=()=>S.hn;
const dispo=()=>S.xp-((S.kai&&S.kai.spent)||0);
function spend(n){S.kai=S.kai||{};S.kai.spent=(S.kai.spent||0)+n;save();hdr()}
const COST=i=>50+i*15;
const POCHETTE=60;
function seed(s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return h}

/* ---------- Le tampon (encre sur papier) ---------- */
window.stampSVG=function(o,size){size=size||96;const rot=(seed(o.id||o.n)%13)-6;const fid='ink'+Math.abs(seed(o.id||o.n));
  if(o.locked)return `<svg viewBox="0 0 120 120" width="${size}" height="${size}"><circle cx="60" cy="60" r="50" fill="none" stroke="#d8c8cc" stroke-width="2" stroke-dasharray="5 6"/><text x="60" y="70" text-anchor="middle" font-size="26" fill="#cdbcc1" font-family="var(--serif)">?</text></svg>`;
  return `<svg viewBox="0 0 120 120" width="${size}" height="${size}" style="transform:rotate(${rot}deg)"><defs><filter id="${fid}"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="${Math.abs(seed(o.n))%50}"/><feDisplacementMap in="SourceGraphic" scale="2.6"/></filter></defs>
  <g filter="url(#${fid})" opacity=".92"><circle cx="60" cy="60" r="52" fill="${o.col}" fill-opacity=".07" stroke="${o.col}" stroke-width="4"/><circle cx="60" cy="60" r="44" fill="none" stroke="${o.col}" stroke-width="1.4"/>
  <text x="60" y="36" text-anchor="middle" font-size="${String(o.k).length>4?10:14}" fill="${o.col}" font-family="'Kiwi Maru',serif" font-weight="700">${esc(o.k)}</text>
  <text x="60" y="76" text-anchor="middle" font-size="30">${o.i}</text>
  <text x="60" y="97" text-anchor="middle" font-size="${o.n.length>14?7:8.5}" fill="${o.col}" font-family="'Zen Maru Gothic',sans-serif" font-weight="700" letter-spacing=".5">${esc(o.n.toUpperCase().slice(0,22))}</text></g></svg>`};

/* ---------- Grand moment : un tampon apparaît ---------- */
function stampMoment(st,title,body,extra){const w=document.createElement('div');w.className='seal-wrap hn-pop';
  w.innerHTML=`<div class="card" style="max-width:380px;width:100%;text-align:center"><div class="chip">${esc(title)}</div><div class="stamp-in">${stampSVG(st,150)}</div><h3>${esc(st.n)}</h3><div class="muted" style="margin:6px 0">${body}</div>${extra||''}<button class="btn" id="hnok">Le coller dans mon carnet</button></div>`;
  document.body.appendChild(w);const cl=()=>{w.style.transition='opacity .3s';w.style.opacity=0;setTimeout(()=>w.remove(),300)};w.querySelector('#hnok').onclick=cl;w.addEventListener('click',e=>{if(e.target===w)cl()});if(window.petals)setTimeout(()=>petals(12),500)}

/* ---------- Tampons bonus ---------- */
function nyOn(d){d=d||new Date();const md=String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');return md>='12-28'||md<='01-07'}
window.nyOn=nyOn;
function allBonus(){const ny=nyOn();const ser=NOC.series.filter(s=>!s.win||ny);const nyl=ny?(NOC.series.find(s=>s.id==='ny')||{st:[]}).st.filter(x=>!H().st[x.id]):[];if(nyl.length&&Math.random()<.6)return nyl.map(x=>Object.assign({col:'#c8463c',serie:'Nouvel An',sid:'ny'},x));return ser.flatMap(s=>s.st.map(x=>Object.assign({col:s.col,serie:s.n,sid:s.id},x)))}
window.bonusStamp=function(minR,why){minR=minR||1;const pool=allBonus().filter(x=>x.r>=minR);const roll=Math.random();const want=roll<.1?3:roll<.4?2:1;
  let cand=pool.filter(x=>x.r===Math.max(want,minR));if(!cand.length)cand=pool;const st=cand[Math.floor(Math.random()*cand.length)];
  const dup=H().st[st.id];H().st[st.id]=(H().st[st.id]||0)+1;save();if(dup)addXP(10);
  stampMoment(st,why||'Nouveau tampon',`${esc(st.t)}<br><span class="small">Série « ${esc(st.serie)} » · ${['','commun','rare','précieux'][st.r]}${dup?' · déjà dans ton carnet : +10 🌸':''}</span>`)};

/* ---------- Omikuji ---------- */
window.omikuji=function(){const all=NOC.sagesse;const fresh=all.map((x,i)=>i).filter(i=>!H().om[i]);const i=(fresh.length&&Math.random()<.75)?fresh[Math.floor(Math.random()*fresh.length)]:Math.floor(Math.random()*all.length);
  const dup=!!H().om[i];H().om[i]=1;save();if(dup)addXP(5);const x=all[i];const f=NOC.fortunes[Math.floor(Math.random()*NOC.fortunes.length)];
  const w=document.createElement('div');w.className='seal-wrap hn-pop';
  w.innerHTML=`<div class="omi"><div class="omi-top">おみくじ · Omikuji</div><div class="omi-f">${f[0]}</div><div class="omi-fl">${f[1]}</div><div class="omi-t">« ${esc(x.t)} »</div><div class="omi-a">${esc(x.a)}</div><div class="omi-m">${esc(x.m)}</div><div class="small muted" style="margin-top:8px">Série « ${esc(x.s)} »${dup?' · déjà dans ta collection : +5 🌸':' · nouveau ✨'}</div><button class="btn" id="omok">Le garder</button></div>`;
  document.body.appendChild(w);const cl=()=>{w.style.transition='opacity .3s';w.style.opacity=0;setTimeout(()=>w.remove(),300)};w.querySelector('#omok').onclick=cl;w.addEventListener('click',e=>{if(e.target===w)cl()})};

/* ---------- Le voyage ---------- */
R.voyage=function(){const v=H().v,V0=NOC.voyage;const done=v>=V0.length;const nx=V0[v];const c=done?0:COST(v);const d=dispo();
  V().innerHTML=`<h2 style="font-size:30px;margin:6px 0 2px">Le voyage</h2><div class="muted small">De Tokyo à Hokkaidō, vingt étapes. Chacune t'offre un lieu, une spécialité, une curiosité… et son tampon.</div>
  <div class="route">${V0.map((s,i)=>`<button class="stop ${i<v?'ok':''} ${i===v?'next':''}" onclick="${i<v?`voyStop(${i})`:''}"><span class="dot"></span><span class="sn">${i+1}</span></button>`).join('')}</div>
  ${done?`<div class="card" style="text-align:center"><h3>Voyage accompli 🗾</h3><div class="muted">Tu as traversé tout le Japon. Ton carnet est plein de souvenirs.</div></div>${window.koreaCard()}`:
  `<div class="card" style="text-align:center"><div class="chip">Prochaine étape · ${v+1}/20</div><h3>${esc(nx.n)}</h3><div style="opacity:.35;margin:6px auto;width:110px">${stampSVG(Object.assign({id:'v'+v},nx),110)}</div>
   <div class="rank">${c} 🌸</div><div class="muted small">Tu as ${d} pétale${d>1?'s':''}${H().tk?` · ${H().tk} billet${H().tk>1?'s':''} de train 🎫`:''}</div><div class="prog"><i style="width:${Math.min(100,d/c*100)}%"></i></div>
   <button class="btn" id="vgo" ${d<c?'disabled':''}>${d<c?'Encore '+(c-d)+' pétales':'Partir pour '+esc(nx.n.split(' · ')[0])}</button>
   ${H().tk?`<button class="btn gold" id="vtk">🎫 Utiliser un billet de train</button>`:`<div class="muted small" style="margin-top:8px">Chaque examen réussi t'offre un billet de train gratuit 🎫</div>`}</div>`}
  <div class="grid2"><button class="tile" onclick="go('collection')"><div class="ic">📮</div><div><b>Mon carnet</b><span>${Object.keys(H().st).length+v} tampons</span></div></button><button class="tile" onclick="go('sagesse')"><div class="ic">🎴</div><div><b>Omikuji</b><span>${Object.keys(H().om).length}/${NOC.sagesse.length} sagesses</span></div></button></div>
  <div class="card" style="text-align:center"><h3>🎁 Pochette surprise</h3><div class="muted small">Un tampon bonus au hasard : Japon fun, sciences, Belgique, gourmandises, nature zen… et des lettres d'autrefois.</div><button class="btn ghost" id="poch" ${d<POCHETTE?'disabled':''}>Ouvrir · ${POCHETTE} 🌸</button></div>
  ${v?`<div class="card"><h3>Étapes visitées</h3>${V0.slice(0,v).map((s,i)=>`<div class="check done" style="cursor:pointer" onclick="voyStop(${i})"><div class="dot">✓</div><div class="lbl">${i+1}. ${esc(s.n)}</div></div>`).reverse().join('')}</div>`:''}`;
  let go1=0;const arrive=()=>{if(go1++)return;H().v=v+1;save();voyStop(v,true);setTimeout(()=>R.voyage(),50);if(H().v>=NOC.voyage.length)setTimeout(()=>window.koreaTeaser(),1500)};
  const g=$('#vgo');if(g)g.onclick=()=>{if(go1||dispo()<c)return;spend(c);arrive()};
  const t=$('#vtk');if(t)t.onclick=()=>{if(go1||!H().tk)return;H().tk--;save();arrive()};
  const p=$('#poch');if(p)p.onclick=()=>{if(dispo()<POCHETTE)return;spend(POCHETTE);bonusStamp(1,'Pochette surprise');setTimeout(()=>R.voyage(),50)}};
window.voyStop=function(i,fresh){const s=NOC.voyage[i];stampMoment(Object.assign({id:'v'+i},s),fresh?`Étape ${i+1} · tu es arrivée !`:`Étape ${i+1}`,`<img class="pcard" src="img/pc-${i}.webp" alt="Carte postale : ${esc(s.n)}" decoding="async">${esc(s.d)}<div class="expl" style="text-align:left;margin-top:10px">🍱 <b>Spécialité</b> : ${esc(s.sp)}<br>✨ <b>Le savais-tu ?</b> ${esc(s.f)}</div>`)};

/* ---------- Teasing : la suite du voyage, la Corée ---------- */
const KO={id:'ko-teaser',n:'Séoul · bientôt',k:'한국',i:'🌺',col:'#3d5a8c'};
function koreaCard(){return `<div class="card ko-card" style="text-align:center"><div class="chip" style="color:#3d5a8c;border-color:#c9d6ea;background:#f3f6fb">Prochaine destination</div>
  <div style="opacity:.9">${stampSVG(KO,120)}</div><h3>안녕, la Corée 🇰🇷</h3>
  <div class="muted">Un nouveau pays, un nouveau carnet. Ton appli changera d'habit : bleu nuit, mugunghwa et palais de Séoul. De nouvelles récompenses t'y attendent.</div>
  <div class="expl" style="text-align:left;margin-top:10px">🎐 Le savais-tu ? La fleur nationale de la Corée, le mugunghwa, s'appelle « la fleur qui ne fane jamais » : un arbuste peut fleurir chaque jour pendant plus de trois mois.</div>
  <div class="small muted" style="margin-top:8px">Les préparatifs sont en cours… ✈️</div></div>`}
function koreaTeaser(){if(H().ko)return;H().ko=today();save();const w=document.createElement('div');w.className='seal-wrap hn-pop';
  w.innerHTML=`<div style="max-width:380px;width:100%">${koreaCard()}<button class="btn" id="kok">J'ai hâte</button></div>`;document.body.appendChild(w);
  if(window.petals)petals(30);$('#kok').onclick=()=>{w.style.transition='opacity .3s';w.style.opacity=0;setTimeout(()=>w.remove(),300)}}
window.koreaTeaser=koreaTeaser;window.koreaCard=koreaCard;

/* ---------- Le carnet de tampons ---------- */
R.collection=function(tab){tab=tab||'voyage';const tabs=[['voyage','Voyage','#c0505f']].concat(NOC.series.map(s=>[s.id,s.n,s.col]));
  let grid='';if(tab==='voyage')grid=NOC.voyage.map((s,i)=>`<button class="stampcell" ${i<H().v?`onclick="voyStop(${i})"`:''}>${stampSVG(Object.assign({id:'v'+i,locked:i>=H().v},s),84)}<span>${i<H().v?esc(s.n.split(' · ').pop()):'?'}</span></button>`).join('');
  else{const S0=NOC.series.find(s=>s.id===tab);grid=S0.st.map(x=>{const has=H().st[x.id];const o=Object.assign({col:S0.col,locked:!has},x);return `<button class="stampcell" ${has?`onclick="showStamp('${S0.id}','${x.id}')"`:''}>${stampSVG(o,84)}<span>${has?esc(x.n):['','commun','rare','précieux'][x.r]}</span></button>`}).join('')}
  const tot=NOC.voyage.length+NOC.series.reduce((a,s)=>a+s.st.length,0),have=H().v+Object.keys(H().st).length;
  V().innerHTML=`<button class="back" onclick="go('voyage')">‹ Le voyage</button><h2 style="font-size:30px">Mon carnet</h2><div class="muted small">${have} / ${tot} tampons collectés</div><div class="prog"><i style="width:${have/tot*100}%"></i></div>
  <div class="tabs" style="overflow-x:auto;flex-wrap:nowrap">${tabs.map(([k,n])=>`<button class="${k===tab?'on':''}" style="flex:0 0 auto;padding:8px 12px" onclick="R.collection('${k}')">${esc(n)}</button>`).join('')}</div>
  <div class="stampgrid">${grid}</div>`};
window.showStamp=function(sid,id){const S0=NOC.series.find(s=>s.id===sid),x=S0.st.find(y=>y.id===id);stampMoment(Object.assign({col:S0.col},x),`Série « ${S0.n} »`,esc(x.t))};

/* ---------- La boîte à omikuji ---------- */
R.sagesse=function(){const ser=[...new Set(NOC.sagesse.map(x=>x.s))];
  V().innerHTML=`<button class="back" onclick="go('voyage')">‹ Le voyage</button><h2 style="font-size:30px">Mes omikuji</h2><div class="muted small">Chaque leçon réussie te fait tirer un papier de sagesse. ${Object.keys(H().om).length} / ${NOC.sagesse.length} collectés.</div>
  ${ser.map(s=>{const L=NOC.sagesse.map((x,i)=>[x,i]).filter(([x])=>x.s===s);const n=L.filter(([x,i])=>H().om[i]).length;return `<div class="card"><div class="row" style="align-items:center"><h3>${esc(s)}</h3><div class="muted small" style="text-align:right">${n}/${L.length}${n===L.length?' ✓':''}</div></div>${L.map(([x,i])=>H().om[i]?`<div class="fact"><div class="letter" style="font-size:17px">« ${esc(x.t)} »</div><div class="small muted">${esc(x.a)} · ${esc(x.m)}</div></div>`:`<div class="fact muted small">🎴 Encore scellé…</div>`).join('')}</div>`}).join('')}`};

/* ---------- 7 curiosités par jour ---------- */
R.curio=function(){const C=NOC.curiosites,dn=dayNum();const ids=[...Array(7)].map((_,k)=>(dn*7+k)%C.length);const d=dayRec();d.cur=d.cur||{};
  V().innerHTML=`${backBtn()}<h2 style="font-size:30px">Curiosités du jour</h2><div class="muted small">7 choses que la plupart des gens ignorent. Nouvelles demain.</div>
  ${ids.map((i,k)=>{const x=C[i];const r=d.cur[i];return `<div class="card"><div class="chip">${esc(x.c)}</div><div style="font-size:16px">${esc(x.t)}</div>${r?`<div class="muted small" style="margin-top:8px">${r===2?'🤯 Tu ne le savais pas !':'😌 Tu le savais déjà'}</div>`:`<div class="row" style="margin-top:6px"><button class="btn ghost" onclick="curRate(${i},1)">Je savais</button><button class="btn" onclick="curRate(${i},2)">Je l'ignorais ! 🤯</button></div>`}</div>`}).join('')}`};
window.curRate=function(i,v){const d=dayRec();d.cur=d.cur||{};if(d.cur[i])return;d.cur[i]=v;addXP(v===2?3:2);save();const y=scrollY;R.curio();scrollTo(0,y)};
})();
