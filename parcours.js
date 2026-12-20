// Nocturne — moteur des parcours : niveaux, leçons, exercices, examens, livres du savoir.
"use strict";
(function(){
S.parc=S.parc||{les:{},exam:{}};S.parc.les=S.parc.les||{};S.parc.exam=S.parc.exam||{};
const PASS_LESSON=.8, PASS_EXAM=.8, EXAM_N=15;
const COURSES={
 en:{n:"Anglais",ic:"🇬🇧",lang:true},
 nl:{n:"Néerlandais",ic:"🇧🇪",lang:true},
 nu:{n:"Corps & nutrition",ic:"🌿",lang:false,lv:NOC.cursusLv.nu},
 me:{n:"Mémoire",ic:"🗝️",lang:false,lv:NOC.cursusLv.me},
 pi:{n:"Piano",ic:"🎹",lang:false,lv:[["p1","Découvrir le clavier"],["p2","Lire et compter"],["p3","Premiers morceaux"]]},
 cy:{n:"Cybersécurité",ic:"🛡️",lang:false,lv:[["intro","Introduction"],["bases","Les bases"],["grc","Défense & gouvernance"]]}
};
function levels(c){return COURSES[c].lang?NIVEAUX.map(x=>x[0]):COURSES[c].lv.map(x=>x[0])}
function lvlName(c,l){return COURSES[c].lang?(l+" · "+NIVEAUX.find(x=>x[0]===l)[1]):COURSES[c].lv.find(x=>x[0]===l)[1]}
function K(c,l){return c+"-"+l}
function lessonsOf(c,l){if(COURSES[c].lang)return NOC.lessons[l]||null;if(c==="cy")return l==="intro"?NOC.cyber:l==="bases"?NOC.cyberBases:(NOC.cyberGRC||null);return (NOC.cursus[c]||{})[l]||null}
function done(c,l){if(c==="cy"&&l==="intro")return Object.keys(S.cyber.done).map(Number);return S.parc.les[K(c,l)]||[]}
function markDone(c,l,i){S.parc.rev=S.parc.rev||{};const rk=K(c,l)+'-'+i;if(!S.parc.rev[rk])S.parc.rev[rk]={d:today(),n:0};if(c==="cy"&&l==="intro"){S.cyber.done[i]=1}else{const a=S.parc.les[K(c,l)]=S.parc.les[K(c,l)]||[];if(!a.includes(i))a.push(i)}save()}
function examOK(c,l){return !!(S.parc.exam[K(c,l)]||{}).ok}
function examToday(c,l){return (S.parc.exam[K(c,l)]||{}).last===today()}
function lvlOpen(c,i){const L=levels(c);return i===0||examOK(c,L[i-1])}
function chapters(c,l){const L=lessonsOf(c,l);if(!L)return 0;return Math.floor(done(c,l).length*5/L.length)}
function curLevel(c){const L=levels(c);let i=0;while(i<L.length-1&&examOK(c,L[i]))i++;return i}

/* ---------- Liste des parcours ---------- */
R.parcours=function(){
  V().innerHTML=`${backBtn()}<h2 style="font-size:30px">Mes parcours</h2><div class="muted small">Un vrai cycle : chaque leçon se réussit à 80 % pour débloquer la suivante, puis un examen pour passer au niveau suivant. Chaque leçon réussie te fait tirer un omikuji 🎴, chaque examen réussi t'offre un billet de train 🎫 et un tampon rare.</div>
  ${Object.keys(COURSES).map(c=>{const L=levels(c);const i=curLevel(c);const l=L[i];const les=lessonsOf(c,l);const d=done(c,l).length;const tot=les?les.length:0;const bk=NOC.livres[K(c,l)];
    return `<button class="card tile" style="width:100%;min-height:0;display:block" onclick="R.course('${c}')"><div class="row" style="align-items:center"><div style="flex:0 0 40px;font-size:30px">${COURSES[c].ic}</div><div style="flex:1"><b>${COURSES[c].n}</b><span>${lvlName(c,l)}${les?` · ${d}/${tot} leçons`:' · en préparation'}</span></div></div>${les?`<div class="prog"><i style="width:${tot?d/tot*100:0}%"></i></div>`:''}${bk?`<span>📖 ${esc(bk.titre)} · ${chapters(c,l)+(examOK(c,l)?1:0)}/6 chapitres</span>`:''}</button>`}).join('')}
  <button class="btn gold" onclick="go('voyage')">🗾 Mon voyage et mes tampons</button>`};

/* ---------- Un parcours : niveaux ---------- */
R.course=function(c){const L=levels(c);
  V().innerHTML=`<button class="back" onclick="R.parcours()">‹ Mes parcours</button><h2 style="font-size:30px">${COURSES[c].ic} ${COURSES[c].n}</h2>
  ${L.map((l,i)=>{const open=lvlOpen(c,i);const les=lessonsOf(c,l);const ok=examOK(c,l);
    if(!open)return `<div class="card" style="opacity:.45"><div class="row"><b>🔒 ${lvlName(c,l)}</b></div><div class="muted small">Réussis l'examen du niveau précédent.</div></div>`;
    if(!les)return `<div class="card"><b>${lvlName(c,l)}</b><div class="muted small">Ce niveau est en préparation. Il arrive bientôt.</div></div>`;
    const d=done(c,l);const all=d.length>=les.length;const bk=NOC.livres[K(c,l)];
    return `<div class="card"><div class="row" style="align-items:center"><h3>${lvlName(c,l)}</h3><div class="muted small" style="text-align:right">${ok?'✓ Validé':d.length+'/'+les.length}</div></div>
      ${les.map((x,j)=>{const op=j===0||d.includes(j-1)||d.includes(j);return `<div class="check ${d.includes(j)?'done':''}" style="${op?'':'opacity:.45'}"><div class="dot">${d.includes(j)?'✓':''}</div><div class="lbl">${j+1}. ${esc(x.t)}${op?'':'<div class="small muted">Réussis la leçon précédente</div>'}</div>${op?`<button onclick="openLesson('${c}','${l}',${j})">${d.includes(j)?'Revoir':'Étudier'}</button>`:'<span>🔒</span>'}</div>`}).join('')}
      ${ok?`<div class="expl">Examen réussi. Niveau validé.</div>`:all?(examToday(c,l)?`<div class="expl">Tu as déjà tenté l'examen aujourd'hui. Reviens demain : révise en attendant !</div>`:`<button class="btn" onclick="startExam('${c}','${l}')">🎓 Passer l'examen (${EXAM_N} questions, 80 % requis)</button><div class="muted small" style="margin-top:6px">Une seule tentative par jour. La réussite débloque le niveau suivant, un billet de train 🎫 et un tampon rare.</div>`):`<div class="muted small" style="margin-top:8px">L'examen se débloque quand toutes les leçons sont réussies.</div>`}
      <button class="btn ghost" onclick="ficheRecap('${c}','${l}')">📄 Fiche récap du niveau</button>${bk?`<button class="btn ghost" onclick="readLivre('${K(c,l)}')">📖 ${esc(bk.titre)} · ${chapters(c,l)+(ok?1:0)}/6 chapitres</button>`:''}</div>`}).join('')}`};

/* ---------- Leçon de langue ---------- */
window.openLesson=function(c,l,j){if(!COURSES[c].lang){cyCourseLesson(c,l,j);return}
  const x=NOC.lessons[l][j];const v=LANGS[c].v;
  V().innerHTML=`<button class="back" onclick="R.course('${c}')">‹ ${COURSES[c].n} ${l}</button><div class="chip">Leçon ${j+1} · ${l}</div><h2 style="font-size:28px">${esc(x.t)}</h2>
  <div class="card"><div class="chip">Le point clé</div><p style="margin:4px 0">${esc(x.g[c])}</p></div>
  <div class="card"><h3>Les phrases</h3><div class="muted small">Écoute chacune, répète-la à voix haute.</div>${x.items.map((it,k)=>`<div class="fact"><div class="small muted">${esc(it[0])}</div><div class="say" style="font-size:18px">${esc(it[c==='en'?1:2])} <button class="iconbtn" style="padding:3px 8px" onclick="speak(NOC.lessons['${l}'][${j}].items[${k}][${c==='en'?1:2}],'${v}')">🔊</button></div></div>`).join('')}</div>
  <button class="btn" onclick="practiceLesson('${c}','${l}',${j})">S'entraîner · 12 exercices</button><div class="muted small" style="text-align:center;margin:6px 0 16px">80 % pour valider la leçon, débloquer la suivante et tirer un omikuji 🎴.</div>`};

function gqs(c,l,idx){const G=(NOC.gq&&NOC.gq[l])||[];return (idx==null?G:[G[idx]]).filter(Boolean).flatMap(x=>x[c]||[]).map(q=>{const o=shuffle(q.o.map((t,k)=>k));return{type:'qcm',q:q.q,o:o.map(k=>q.o[k]),a:o.indexOf(q.a),e:q.e,kb:q.kb,play:q.play}})}
function exercises(c,items,pool,n){const t=c==='en'?1:2;const ex=[];const m=window.mastery?mastery(c):null;const types=m==null?['t2','f2','li','or']:m<.65?['t2','f2','t2','li']:m>=.88?['or','li','or','t2']:['t2','f2','li','or'];const src=shuffle(items);
  for(let k=0;k<n;k++){const it=src[k%src.length];const ty=types[k%4];const others=shuffle(pool.filter(p=>p!==it)).slice(0,2);
    if(ty==='or'){ex.push({type:'or',fr:it[0],ans:it[t],l:c});continue}
    const opts=shuffle([it,...others]);
    if(ty==='t2')ex.push({type:'qcm',q:'Comment dis-tu : « '+it[0]+' » ?',o:opts.map(p=>p[t]),a:opts.indexOf(it),say:it[t],l:c});
    if(ty==='f2')ex.push({type:'qcm',q:'Que signifie : « '+it[t]+' » ?',o:opts.map(p=>p[0]),a:opts.indexOf(it),say:it[t],l:c});
    if(ty==='li')ex.push({type:'qcm',listen:true,q:'🔊 Écoute et choisis le sens',o:opts.map(p=>p[0]),a:opts.indexOf(it),say:it[t],l:c})}
  return shuffle(ex)}

window.drill=drill;function drill(el,exs,opts){if(window.peakWrap)opts=peakWrap(el,exs,opts);let i=0,score=0;
  function head(){return `<div class="muted small">${opts.label||'Exercice'} ${i+1} / ${exs.length} · ${score} ✓</div><div class="prog"><i style="width:${i/exs.length*100}%"></i></div>${window.rcHead?rcHead(exs[i],opts):''}`}
  function next(){i++;draw()}
  function after(ok,ans,say,l,ex){if(ok)score++;try{const e=exs[i];if(!opts.weakReview&&e){const key=e.q||e.fr;S.weak=S.weak||[];const w=S.weak.find(x=>x.key===key);if(!ok){if(w)w.n=0;else{S.weak.push({key,ex:e,src:opts.src||'',n:0});if(S.weak.length>80)S.weak.shift()}}save()}if(opts.cid){const st=S.st=S.st||{};const o=st[opts.cid]=st[opts.cid]||{r:[],h:{}};o.r.push(ok?1:0);if(o.r.length>40)o.r.shift();const t=today();o.h[t]=o.h[t]||[0,0];o.h[t][0]+=ok?1:0;o.h[t][1]++;o.last=t;save()}if(opts.onEach)opts.onEach(e,ok)}catch(_){}el.querySelector('#dx').innerHTML=`<div class="expl">${ok?'✓ Exact.':'✗ Réponse : '+esc(ans)}${ex?' · '+esc(ex):''}${say?` <button class="iconbtn" style="padding:2px 8px" id="rs">🔊</button>`:''}</div>${window.rcMore?rcMore(exs[i],opts,ok):''}<button class="btn" id="dn">${i+1<exs.length?'Suivant':'Voir le résultat'}</button>`;if(window.rcWire)rcWire(el);
    if(say){speak(say,LANGS[l].v);el.querySelector('#rs').onclick=()=>speak(say,LANGS[l].v)}el.querySelector('#dn').onclick=next}
  function draw(){if(i>=exs.length){opts.end(score,exs.length);if(opts.cid&&window.coachAfter){const x=document.createElement('div');x.innerHTML=coachAfter(opts.cid,score,exs.length);el.appendChild(x)}return}const e=exs[i];
    if(e.type==='qcm'){el.innerHTML=head()+`<h3 style="margin:10px 0">${esc(e.q)}</h3>${e.kb&&window.PIANO?PIANO.kbHTML(e.kb):''}${e.play&&window.PIANO?`<button class="iconbtn" id="pp" style="margin-bottom:6px">🔊 Écouter</button>`:''}${e.listen?`<button class="iconbtn" id="pl" style="margin-bottom:6px">🔊 Réécouter</button>`:''}${e.o.map((o,k)=>`<button class="opt" data-k="${k}">${esc(o)}</button>`).join('')}<div id="dx"></div>`;
      if(e.play&&window.PIANO){const pl=()=>PIANO.seq(e.play,650);el.querySelector('#pp').onclick=pl;setTimeout(pl,250)}if(e.listen){speak(e.say,LANGS[e.l].v);el.querySelector('#pl').onclick=()=>speak(e.say,LANGS[e.l].v)}
      el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(el.querySelector('.opt.ok'))return;const k=+b.dataset.k;el.querySelectorAll('.opt')[e.a].classList.add('ok');if(k!==e.a)b.classList.add('ko');after(k===e.a,e.o[e.a],e.listen||!e.say?null:e.say,e.l,e.e)})}
    else{const words=e.ans.split(' ');let sh=shuffle(words.map((w,k)=>k));if(words.length>1)while(sh.every((v,k)=>v===k))sh=shuffle(sh);const pick=[];
      const render=()=>{el.querySelector('#built').textContent=pick.map(k=>words[k]).join(' ')||'…';el.querySelectorAll('[data-w]').forEach(b=>b.style.visibility=pick.includes(+b.dataset.w)?'hidden':'visible')};
      el.innerHTML=head()+`<h3 style="margin:10px 0">Remets la phrase dans l'ordre</h3><div class="muted small">« ${esc(e.fr)} »</div><div class="big say" id="built" style="min-height:40px;margin:10px 0;font-size:20px">…</div><div style="display:flex;flex-wrap:wrap;gap:8px">${sh.map(k=>`<button class="iconbtn" data-w="${k}">${esc(words[k])}</button>`).join('')}</div><div class="row"><button class="btn ghost" id="clr">Effacer</button><button class="btn" id="chk">Vérifier</button></div><div id="dx"></div>`;
      el.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{pick.push(+b.dataset.w);render()});
      el.querySelector('#clr').onclick=()=>{pick.length=0;render()};
      el.querySelector('#chk').onclick=()=>{if(el.querySelector('#dn'))return;const got=pick.map(k=>words[k]).join(' ');const ok=got===e.ans;el.querySelector('#chk').disabled=true;el.querySelector('#clr').disabled=true;after(ok,e.ans,e.ans,e.l)};}}
  draw()}

window.practiceLesson=function(c,l,j){const lv=NOC.lessons[l];const items=lv[j].items;const pool=lv.flatMap(x=>x.items);const exs=shuffle(exercises(c,items,pool,10).concat(gqs(c,l,j)));
  V().innerHTML=`<button class="back" onclick="openLesson('${c}','${l}',${j})">‹ Leçon</button><div class="card" id="dz"></div>`;
  drill($('#dz'),exs,{cid:c,src:COURSES[c].n+' '+l,peak:lv[j].t,end:(s,n)=>{const ok=s/n>=PASS_LESSON;const first=ok&&!done(c,l).includes(j);const chBefore=chapters(c,l);if(ok)markDone(c,l,j);if(first){addXP(20);setTimeout(()=>window.omikuji&&omikuji(),900)}const newCh=false&&chapters(c,l)>chBefore;
    $('#dz').innerHTML=`<h2>${s} / ${n}</h2>${ok?`<div class="letter" style="font-size:19px">Leçon validée.${first?' +20 🌸':''}</div>${newCh?`<div class="expl">📖 Un nouveau chapitre de « ${esc(NOC.livres[K(c,l)].titre)} » s'est débloqué.</div><button class="btn gold" onclick="readLivre('${K(c,l)}')">Lire le chapitre</button>`:''}`:`<div class="muted">Il faut 80 % (10 sur 12) pour valider. Relis le point clé et les phrases à voix haute, puis retente : tu y es presque.</div><button class="btn" onclick="practiceLesson('${c}','${l}',${j})">Recommencer</button>`}<button class="btn ghost" onclick="R.course('${c}')">Retour au parcours</button>`}})};

/* ---------- Leçon cyber ---------- */
function cyCourseLesson(c,l,j){const les=lessonsOf(c,l);const x=les[j];
  V().innerHTML=`<button class="back" onclick="R.course('${c}')">‹ ${COURSES[c].n}</button><div class="card"><div class="chip">${lvlName(c,l)} · leçon ${j+1} · ${x.m} min</div><h2>${esc(x.t)}</h2>${x.x.map(p=>`<p>${p}</p>`).join('')}${x.demo&&window.PIANO?PIANO.kbHTML(x.demo):''}</div><div class="card" id="cq"><h3>${x.qz.length} questions pour valider</h3><div class="muted small">${Math.ceil(x.qz.length*PASS_LESSON)} bonnes réponses sur ${x.qz.length} pour valider la leçon (80 % requis).</div><button class="btn" id="go">C'est parti</button></div>`;
  $('#go').onclick=()=>{const qs=x.qz.map(q=>{const o=shuffle(q.o.map((t,k)=>k));return{type:'qcm',q:q.q,o:o.map(k=>q.o[k]),a:o.indexOf(q.a),e:q.e,kb:q.kb,play:q.play}});
    drill($('#cq'),qs,{cid:c,label:'Question',src:COURSES[c].n,peak:x.t,end:(s,n)=>{const ok=s/n>=PASS_LESSON;const first=ok&&!done(c,l).includes(j);const chBefore=chapters(c,l);if(ok)markDone(c,l,j);if(first){addXP(20);setTimeout(()=>window.omikuji&&omikuji(),900)}const newCh=false&&chapters(c,l)>chBefore;
      $('#cq').innerHTML=`<h3>${s} / ${n}</h3>${ok?`<div class="muted">Leçon validée.${first?' +20 🌸':''}</div>${newCh?`<div class="expl">📖 Un nouveau chapitre de « ${esc(NOC.livres[K(c,l)].titre)} » s'est débloqué.</div><button class="btn gold" onclick="readLivre('${K(c,l)}')">Lire le chapitre</button>`:''}${j+1<les.length?`<button class="btn" onclick="openLesson('${c}','${l}',${j+1})">Leçon suivante</button>`:''}`:`<div class="muted">Relis la leçon, puis retente.</div><button class="btn" onclick="openLesson('${c}','${l}',${j})">Relire</button>`}<button class="btn ghost" onclick="R.course('${c}')">Retour au parcours</button>`}})}}

/* ---------- Examen ---------- */
window.startExam=function(c,l){if(examToday(c,l)&&!examOK(c,l))return;S.parc.exam[K(c,l)]=Object.assign(S.parc.exam[K(c,l)]||{},{last:today()});save();
  let exs;if(COURSES[c].lang){const pool=NOC.lessons[l].flatMap(x=>x.items);exs=shuffle(exercises(c,shuffle(pool).slice(0,11),pool,11).concat(shuffle(gqs(c,l)).slice(0,4)))}
  else{const qz=lessonsOf(c,l).flatMap(x=>x.qz);exs=shuffle(qz).slice(0,EXAM_N).map(q=>{const o=shuffle(q.o.map((t,k)=>k));return{type:'qcm',q:q.q,o:o.map(k=>q.o[k]),a:o.indexOf(q.a),e:q.e,kb:q.kb,play:q.play}})}
  const need=Math.ceil(exs.length*PASS_EXAM);
  V().innerHTML=`<div class="chip">Examen · ${COURSES[c].n} · ${lvlName(c,l)}</div><h2 style="font-size:26px">L'épreuve finale</h2><div class="muted small">${need} bonnes réponses sur ${exs.length} pour réussir. Une seule tentative aujourd'hui.</div><div class="card" id="ez"></div>`;
  drill($('#ez'),exs,{cid:c,label:'Question',src:COURSES[c].n+' (examen)',peak:COURSES[c].n+' · '+lvlName(c,l),end:(s,n)=>{const ok=s/n>=PASS_EXAM;const bk=NOC.livres[K(c,l)];
    if(ok){S.parc.exam[K(c,l)].ok=true;S.hn=S.hn||{};S.hn.tk=(S.hn.tk||0)+1;save();addXP(100);setTimeout(()=>window.bonusStamp&&bonusStamp(2,'Examen réussi · tampon rare'),1200)}
    $('#ez').innerHTML=ok?`<h2>${s} / ${n}</h2><div class="letter" style="font-size:20px">Examen réussi. Le niveau est à toi. +100 🌸 et un billet de train 🎫 pour ton voyage.</div>${bk?`<div class="expl">📖 Le dénouement de « ${esc(bk.titre)} » est débloqué.</div><button class="btn gold" onclick="readLivre('${K(c,l)}',true)">Lire la fin</button>`:''}<button class="btn ghost" onclick="R.course('${c}')">Voir le niveau suivant</button>`
      :`<h2>${s} / ${n}</h2><div class="muted">Il fallait ${need}. Révise la fiche récap et tes points faibles, puis reviens demain : le billet de train t'attend.</div><button class="btn" onclick="R.course('${c}')">Réviser</button>`}})};


/* ---------- Points faibles : on reprend ce qui a été raté ---------- */
window.weakReview=function(){const W=(S.weak||[]).slice();
  if(!W.length){V().innerHTML=`<button class="back" onclick="go('carnet')">‹ Carnet</button><h2 style="font-size:28px">Mes points faibles</h2><div class="card"><h3>Aucun point faible ✓</h3><div class="muted small">Chaque erreur faite dans un parcours arrive ici. Il faut la réussir 2 fois de suite pour qu'elle disparaisse.</div></div>`;return}
  const pick=shuffle(W).slice(0,10);const exs=pick.map(w=>{const e=Object.assign({},w.ex);if(e.type==='qcm'){const o=shuffle(e.o.map((t,k)=>k));e.o=o.map(k=>w.ex.o[k]);e.a=o.indexOf(w.ex.a)}return e});
  V().innerHTML=`<button class="back" onclick="go('carnet')">‹ Carnet</button><h2 style="font-size:28px">Mes points faibles</h2><div class="muted small">${W.length} à retravailler. Réussis-en un 2 fois de suite pour qu'il disparaisse.</div><div class="card" id="wz"></div>`;
  drill($('#wz'),exs,{weakReview:true,rc:1,label:'Point faible',peak:'tes points faibles',onEach:(e,ok)=>{const key=e.q||e.fr;const w=(S.weak||[]).find(x=>x.key===key);if(!w)return;if(ok){w.n++;if(w.n>=2)S.weak=S.weak.filter(x=>x!==w)}else w.n=0;save()},
    end:(s,n)=>{addXP(s*3);$('#wz').innerHTML=`<h2>${s} / ${n}</h2><div class="muted">${(S.weak||[]).length} point${(S.weak||[]).length>1?'s':''} faible${(S.weak||[]).length>1?'s':''} restant${(S.weak||[]).length>1?'s':''}. +${s*3} 🌸</div><button class="btn" onclick="weakReview()">Continuer</button><button class="btn ghost" onclick="go('carnet')">Retour</button>`}})};

/* ---------- Fiche récap d'un niveau ---------- */
window.ficheRecap=function(c,l){const les=lessonsOf(c,l);if(!les)return;const t=c==='en'?1:2;
  V().innerHTML=`<button class="back" onclick="R.course('${c}')">‹ ${COURSES[c].n}</button><div class="chip">Fiche récap</div><h2 style="font-size:28px">${COURSES[c].ic} ${lvlName(c,l)}</h2><div class="muted small">L'essentiel du niveau sur un seul écran. Idéal la veille de l'examen.</div>
  ${les.map((x,j)=>COURSES[c].lang?`<div class="card"><h3>${j+1}. ${esc(x.t)}</h3><div class="expl">${esc(x.g[c])}</div>${x.items.map((it,k)=>`<div class="fact" style="padding:6px 0"><span class="small muted">${esc(it[0])}</span><br><span class="say">${esc(it[t])}</span> <button class="iconbtn" style="padding:2px 7px" onclick="speak(NOC.lessons['${l}'][${j}].items[${k}][${t}],'${LANGS[c].v}')">🔊</button></div>`).join('')}</div>`
    :`<div class="card"><h3>${j+1}. ${esc(x.t)}</h3>${x.x.map(s=>`<div class="fact" style="padding:6px 0">${s}</div>`).join('')}</div>`).join('')}`};

/* ---------- Mon bilan : résumé à partager avec João ---------- */
window.monBilan=function(){const lines=[];
  Object.keys(COURSES).forEach(c=>{levels(c).forEach(l=>{const les=lessonsOf(c,l);if(!les)return;const d=done(c,l).length;if(!d&&!examOK(c,l))return;lines.push(`${COURSES[c].n} ${l} : ${d}/${les.length} leçons${examOK(c,l)?' · examen ✓':''}`)})});
  const nutOk=Object.keys(S.nut.ok||{}).length;const cards=Object.keys(S.cards||{}).length;
  const txt=`Bilan Hanami · ${today()}\nPétales gagnés : ${S.xp} · rang ${rangOf(S.xp).r[1]} · série ${S.streak.n} (record ${S.streak.best})\n${lines.length?lines.join('\n'):'Parcours : pas encore commencés'}\nVoyage : ${(S.hn&&S.hn.v)||0}/20 étapes · ${Object.keys((S.hn&&S.hn.st)||{}).length} tampons bonus · ${Object.keys((S.hn&&S.hn.om)||{}).length} omikuji\nCulture G : ${S.cul.idx}/${NOC.culture.length} faits vus · Nutrition du jour : ${nutOk}/${NOC.nutrition.length} notions\nCarnet : ${cards} cartes · Points faibles : ${(S.weak||[]).length}\nJeux : ${Object.entries(S.games.wins).map(([k,v])=>k+' '+v).join(', ')}`;
  V().innerHTML=`<button class="back" onclick="go('carnet')">‹ Carnet</button><h2 style="font-size:28px">Mon bilan</h2><div class="muted small">Envoie-le à João : Claude s'en servira pour préparer la suite à ton rythme.</div><div class="card"><pre style="white-space:pre-wrap;font-family:var(--sans);font-size:13px;margin:0;color:#d9cfc6">${esc(txt)}</pre></div><button class="btn" id="shb">Envoyer à João</button><button class="btn ghost" id="cpb">Copier</button>${window.syncPanel?syncPanel():''}`;
  $('#cpb').onclick=()=>{navigator.clipboard.writeText(txt).then(()=>toast('Bilan copié')).catch(()=>toast('Copie impossible'))};
  $('#shb').onclick=()=>{if(navigator.share)navigator.share({text:txt}).catch(()=>{});else $('#cpb').click()}};

/* ---------- Livres du savoir ---------- */
function keyParts(k){const i=k.indexOf('-');return[k.slice(0,i),k.slice(i+1)]}
window.readLivre=function(k,toEnd){const b=NOC.livres[k];const[c,l]=keyParts(k);const n=chapters(c,l);const fin=examOK(c,l);
  V().innerHTML=`<button class="back" onclick="R.course('${c}')">‹ ${COURSES[c].n}</button><div class="card"><div class="chip">Livre du savoir · ${COURSES[c].n} ${COURSES[c].lang?l:''}</div><h2>${esc(b.titre)}</h2><div class="muted">${esc(b.sous)}</div><div class="fleuron">❦</div>
  ${b.ch.map((t,i)=>i<n?`<div class="chap"><b>Chapitre ${i+1}</b>${esc(t)}</div>`:`<div class="chap" style="opacity:.45;border-color:var(--line)"><b>Chapitre ${i+1} 🔒</b>Réussis la leçon ${i+1} pour le lire.</div>`).join('')}
  <div class="chap" id="fin" style="${fin?'':'opacity:.45;border-color:var(--line)'}"><b>Dénouement ${fin?'':'🔒'}</b>${fin?esc(b.fin):"Réussis l'examen du niveau (80 %) pour connaître la fin. Une tentative par jour."}</div></div>`;
  if(toEnd)setTimeout(()=>{const f=$('#fin');if(f)f.scrollIntoView({behavior:'smooth'})},200)};
window.livresShelf=function(){const ks=Object.keys(NOC.livres);return `<h3 style="margin-top:18px">Les livres du savoir</h3><div class="muted small">Débloqués en apprenant.</div><div class="library">${ks.map((_,i)=>i).filter(i=>i%5===0).map(s=>`<div class="shelf">${ks.slice(s,s+5).map(k=>{const b=NOC.livres[k];const[c,l]=keyParts(k);const n=chapters(c,l)+(examOK(c,l)?1:0);
  return n?`<button class="book" onclick="readLivre('${k}')" style="background:linear-gradient(90deg,${b.couleur[1]},${b.couleur[0]} 30%,${b.couleur[0]} 70%,${b.couleur[1]})"><span class="bt">${esc(b.titre.split(' · ')[0])}</span><span class="bn">${n}/6</span><span class="be">${n===6?'✦':'·'}</span></button>`:`<div class="book empty"><span>${esc(COURSES[c].ic)}</span></div>`}).join('')}</div>`).join('')}</div>`};
window.PARC={COURSES,levels,lvlName,lessonsOf,done,examOK,examToday,curLevel,K,exercises,gqs,PASS_LESSON};
})();
