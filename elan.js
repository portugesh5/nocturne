/* elan.js (2026-12-19, demandé par João) : deux lois de l'UX.
   1. Peak-end : chaque séance (leçon de parcours, cyber, piano, défi express, quiz, examen, révisions) finit sur un beau moment :
      Chun apparaît avec une phrase qui rappelle CE QU'ELLE VIENT D'APPRENDRE et les pétales gagnés, et une petite floraison.
      Branché par peakWrap() en tête de drill() (parcours.js) et de quiz() (index.html) ; peakShow() pour les autres fins (Carnet).
      Rien ne change dans les récompenses : on affiche seulement ce qui a été gagné pendant la séance.
   2. Goal gradient : le prochain but paraît tout proche. « Plus que N étapes avant <étape phare> » (voyage de la destination en cours)
      et « Encore N pétales avant <rang suivant> », avec une barre qui se remplit et une lueur quand il reste moins de 20 %.
      Sur l'accueil, intégré dans la carte d'accueil (.has-chun) ; dans le voyage, dans la carte « Prochaine étape ».
   Aucune donnée ajoutée dans S. Chargé en dernier. */
(function(){
"use strict";
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const pickR=a=>a[Math.floor(Math.random()*a.length)];
const cut=(t,n)=>{t=String(t||'').replace(/\s+/g,' ').trim();if(t.length<=n)return t;const c=t.slice(0,n);return c.slice(0,Math.max(c.lastIndexOf(' '),n-12)).replace(/[,;:.]$/,'')+'…'};
const E=t=>typeof esc==='function'?esc(t):String(t);
const NB=t=>String(t).replace(/« /g,'«\u00a0').replace(/ ([»!?:;→])/g,'\u00a0$1'); /* pas de « ! » ni de « » » orphelin en fin de ligne */

/* ---------------- 1. Peak-end ---------------- */
const T_WIN=[
  t=>`Aujourd'hui, tu as découvert « ${t} ».`,
  t=>`« ${t} » : une fleur de plus dans ton jardin.`,
  t=>`Tu viens de cueillir « ${t} ». Je suis fière de toi, chun !`,
  t=>`Encore un pas de géante : « ${t} » est à toi.`,
  t=>`« ${t} », c'est rangé dans ta tête. Bravo !`];
const T_TOP=[t=>`Sans faute sur « ${t} » ! Je danse, chun chun !`,t=>`Parfait sur « ${t} ». Quelle élève !`];
const T_SOFT=[t=>`Tu as semé « ${t} ». La prochaine fois, ça fleurit.`,t=>`« ${t} » commence à germer. On y revient bientôt, ensemble.`];
const T_E=[e=>`À garder en tête : ${e}`,e=>`Petit trésor du jour : ${e}`,e=>`Ce qui reste : ${e}`];
const T_SAY=[a=>`Tu sais maintenant dire « ${a} ».`,a=>`Tu sais dire « ${a} », et ça sonne bien !`];
const T_QA=[(q,a)=>`Tu sais maintenant répondre à « ${q} ? » : ${a}.`,(q,a)=>`Retiens bien : « ${q} ? » → ${a}.`];

function factOf(q){if(!q)return '';
  if(q.type==='or'&&q.ans)return pickR(T_SAY)(E(cut(q.ans,70)));
  if(q.say&&!q.listen&&q.o&&q.a!=null&&/^Comment dis-tu/.test(q.q||''))return pickR(T_SAY)(E(cut(q.o[q.a],70)));
  if(q.e&&String(q.e).length>12)return pickR(T_E)(E(cut(q.e,150)));
  if(q.q&&q.o&&q.a!=null)return pickR(T_QA)(E(cut(String(q.q).replace(/[ ?]+$/,''),70)),E(cut(q.o[q.a],50)));
  return ''}

const GENERIC=/^(l'épreuve finale|apprendre|défis express)$/i;
function titleFor(opts){if(opts.peak)return opts.peak;
  const h=document.querySelector('#view h2');const t=h&&h.textContent.trim();
  if(t&&!GENERIC.test(t))return t;return opts.src||'ta séance'}

window.peakWrap=function(el,qs,opts){opts=opts||{};if(opts.peak===false||opts._pk||!qs||qs.length<2)return opts;
  const o=Object.assign({},opts,{_pk:1});const x0=S.xp,got=[];const title=titleFor(opts);
  const rec=(q,ok)=>{if(ok&&q)got.push(q)};
  if(opts.onAnswer){const f=opts.onAnswer;o.onAnswer=function(q,ok){rec(q,ok);return f.apply(this,arguments)}}else o.onAnswer=rec;
  if(opts.onEach){const f=opts.onEach;o.onEach=function(e,ok){rec(e,ok);return f.apply(this,arguments)}}else o.onEach=rec;
  const end=opts.end;o.end=function(s,n){const r=end?end.apply(this,arguments):undefined;
    try{peakShow(el,{title,s,n:n==null?qs.length:n,xp:S.xp-x0,got})}catch(e){console.error(e)}return r};
  return o};

function bloom(host){if(RM)return;const xm=document.body.classList.contains('xmas');const G=xm?['❄','❅','✻','❆']:['🌸','✿','❀','🌸'];
  const b=document.createElement('div');b.className='pe-bloom';b.setAttribute('aria-hidden','true');
  for(let k=0;k<12;k++){const s=document.createElement('i');s.textContent=G[k%G.length];const a=(k/12)*Math.PI*2+Math.random()*.4,d=46+Math.random()*34;
    s.style.setProperty('--x',Math.cos(a)*d+'px');s.style.setProperty('--y',Math.sin(a)*d+'px');s.style.setProperty('--r',(Math.random()*240-120)+'deg');s.style.animationDelay=(k%4)*60+'ms';b.appendChild(s)}
  host.appendChild(b);setTimeout(()=>b.remove(),1900)}

window.peakShow=function(el,o){if(!el||!el.isConnected)return;const old=el.querySelector('.pe-card');if(old)old.remove();
  const n=o.n||1,s=o.s||0,r=s/n,top=s===n&&n>1,soft=r<.5;const t=E(cut(o.title||'ta séance',60));
  const line=(top?pickR(T_TOP):soft?pickR(T_SOFT):pickR(T_WIN))(t);
  const fact=factOf(o.got&&o.got.length?pickR(o.got):null);
  const xp=Math.max(0,o.xp||0);const pose=top?'fete':soft?'pense':'bravo';
  const c=document.createElement('div');c.className='pe-card'+(RM?'':' pe-in');c.setAttribute('role','status');
  c.innerHTML=`<div class="pe-chun"><img src="img/chun-${pose}.webp" alt="Chun"></div><div class="pe-txt"><b>${NB(line)}</b>${fact?`<span>${NB(fact)}</span>`:''}<em class="pe-xp">${xp?`+${xp} 🌸 gagnés pendant cette séance`:'Chaque essai fait pousser quelque chose 🌱'}</em></div>`;
  el.insertAdjacentElement('afterbegin',c);
  bloom(c.querySelector('.pe-chun'));
  try{navigator.vibrate&&navigator.vibrate([10,40,10])}catch(e){}
  try{if(c.getBoundingClientRect().top<0||c.getBoundingClientRect().top>innerHeight*.6)c.scrollIntoView({behavior:RM?'auto':'smooth',block:'center'})}catch(e){}
  return c};

/* ---------------- 2. Goal gradient ---------------- */
/* étapes phares (index 0-based) et leur nom court, par destination */
const PHARES={
  jp:[[4,'le mont Fuji'],[9,'Kyoto'],[12,'Osaka'],[15,'Hiroshima'],[19,'Hokkaidō']],
  kr:[[3,'le palais Changdeokgung'],[6,'les monts Seoraksan'],[9,'Gyeongju'],[13,'Busan'],[17,'Jeju'],[19,'le mont Hallasan']],
  cn:[[2,'la Grande Muraille'],[5,'l\'armée de terre cuite'],[9,'les pandas de Chengdu'],[12,'la rivière Li'],[17,'Shanghai'],[19,'Hong Kong']]};
const H=()=>S.hn||{};
function dest(){const h=H();if(h.cn&&h.dest==='cn')return 'cn';if(h.kr&&h.dest!=='jp'&&h.dest!=='cn')return 'kr';return 'jp'}
function stepsOf(d){const h=H();return d==='cn'?((h.cn||{}).v||0):d==='kr'?((h.kr||{}).v||0):(h.v||0)}
const FLAG={jp:'🗾',kr:'🇰🇷',cn:'🇨🇳'};
window.voyageGoal=function(d){d=d||dest();const v=stepsOf(d);if(v>=20)return null;const P=PHARES[d];
  let prev=0,ph=P[P.length-1];for(const p of P){if(p[0]+1>v){ph=p;break}prev=p[0]+1}
  const left=ph[0]+1-v,span=ph[0]+1-prev,pct=Math.round((v-prev)/span*100);
  return{d,v,left,name:ph[1],pct,near:left===1||pct>=80,
    txt:left===1?`Plus qu'une étape avant ${ph[1]}`:`Plus que ${left} étapes avant ${ph[1]}`}};
window.rankGoal=function(){if(typeof rangOf!=='function')return null;const {r,n}=rangOf(S.xp);if(!n)return null;
  const left=n[0]-S.xp,pct=Math.round((S.xp-r[0])/(n[0]-r[0])*100);
  return{left,name:n[1],pct,near:pct>=80,txt:`Encore ${left} pétale${left>1?'s':''} avant « ${n[1]} »`}};
function bar(g,ic){return `<div class="pe-goal${g.near?' near':''}"><div class="pe-gl"><span>${ic} ${NB(E(g.txt))}</span>${g.near?'<small>tout près ✨</small>':''}</div><div class="pe-bar"><i style="--w:${Math.max(4,g.pct)}%"></i></div></div>`}

function homeGoals(){const v=document.getElementById('view');if(!v)return;const card=v.querySelector('.card.has-chun');if(!card||card.querySelector('.pe-goals'))return;
  const vg=voyageGoal(),rg=rankGoal();if(!vg&&!rg)return;
  const w=document.createElement('div');w.className='pe-goals';w.innerHTML=(vg?bar(vg,FLAG[vg.d]):'')+(rg?bar(rg,'🌱'):'');
  if(vg){const g=w.querySelector('.pe-goal');g.setAttribute('role','button');g.tabIndex=0;g.onclick=()=>go('voyage')}
  card.appendChild(w);
  // raccourci Voyage : le compteur suit la destination en cours
  const q=[...v.querySelectorAll('.hm-quick button')].find(b=>/voyage/.test(b.getAttribute('onclick')||''));
  if(q){const sm=q.querySelector('small');const d=dest();if(sm)sm.textContent=(FLAG[d]==='🗾'?'':FLAG[d]+' ')+Math.min(20,stepsOf(d))+'/20';if(vg&&vg.near)q.classList.add('pe-near')}
  // la carte « Ton rang » rangée dans « Plus » brille aussi quand le rang est tout proche
  if(rg&&rg.near){const rk=[...v.querySelectorAll('.card')].find(e=>/Ton rang/.test(e.textContent)&&e.querySelector('.prog'));if(rk)rk.querySelector('.prog').classList.add('pe-glow')}}

function voyGoals(){const v=document.getElementById('view');if(!v||v.querySelector('.pe-goal'))return;
  const b=v.querySelector('#vgo,#kgo,#cgo');if(!b)return;const card=b.closest('.card');if(!card)return;
  const g=voyageGoal();if(g){const h=card.querySelector('h3');const x=document.createElement('div');x.innerHTML=bar(g,FLAG[g.d]);(h||card.firstChild).insertAdjacentElement('afterend',x.firstChild)}
  // la barre de pétales de l'étape : lueur quand il ne manque presque plus rien
  const pr=card.querySelector('.prog i');if(pr){const w=parseFloat(pr.style.width)||0;if(w>=80&&w<100)pr.parentNode.classList.add('pe-glow')}}

const hm=R.home;R.home=function(){const r=hm.apply(this,arguments);try{homeGoals()}catch(e){console.error(e)}return r};
const vy=R.voyage;R.voyage=function(){const r=vy.apply(this,arguments);try{voyGoals()}catch(e){console.error(e)}return r};
try{if(typeof cur!=='undefined'){if(cur==='home')homeGoals();else if(cur==='voyage')voyGoals()}}catch(e){}
})();
