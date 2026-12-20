/* endowed.js (2026-12-19, demandé par João) : le « progrès offert » (endowed progress), version HONNÊTE.
   On finit plus volontiers une barre déjà entamée. Ici, la 1re case n'est jamais inventée : c'est un vrai pas déjà accompli,
   qui a ouvert ce qui commence. Les comptes affichés restent exacts (0/10 leçons reste 0/10 leçons).
   1. Parcours : quand un niveau s'ouvre, sa barre commence par « ✓ A1 » (l'examen du niveau précédent, réussi) :
      dans « Mes parcours », dans l'écran du parcours (1re ligne cochée « Examen … réussi ») et dans la carte Reprendre de l'accueil,
      qui propose aussi le niveau tout neuf (« Commencer ») dans les 21 jours qui suivent l'examen.
   2. Voyage : la Corée commence par « ✓ Japon » (traversé), la Chine par « ✓ Corée ». Le billet offert est cité tel quel (pas compté comme étape).
   3. Thèmes de voyage : la bande des cartes postales commence par la route classique du pays, déjà finie.
   Aucune récompense ne change, rien n'est stocké. Chargé après resume.js. */
(function(){
"use strict";
const E=t=>typeof esc==='function'?esc(t):String(t);
const P=()=>window.PARC;
const H=()=>S.hn||{};
const NAME={jp:'Japon',kr:'Corée',cn:'Chine'};

/* la barre : un pas offert (vrai) puis les cases de ce qui commence */
function segs(gift,full,n,m,u){const k=Math.max(0,Math.min(n,m));
  return `<div class="eo" role="progressbar" aria-valuemin="0" aria-valuemax="${m}" aria-valuenow="${k}" aria-label="${E(full)}, puis ${k} sur ${m} ${E(u)}">`+
   `<span class="eo-gift" title="${E(full)}">✓ ${E(gift)}</span><span class="eo-segs">${Array.from({length:m},(_,i)=>`<i class="${i<k?'on':''}"></i>`).join('')}</span>`+
   `<em>${k}/${m} ${E(u)}</em></div>`}
window.eoBar=segs;

/* ---------- 1. Parcours ---------- */
/* le pas offert d'un niveau : l'examen du niveau précédent, s'il est vraiment réussi */
function lvlGift(c,l){const p=P();if(!p||!p.COURSES[c])return null;const L=p.levels(c),i=L.indexOf(l);if(i<1)return null;
  const pl=L[i-1];if(!p.examOK(c,pl))return null;const C=p.COURSES[c];
  const pn=p.lvlName(c,pl);
  return{gift:C.lang?pl:pn.length<=14?pn:'Niveau '+i,full:`Examen « ${p.lvlName(c,pl)} » réussi`,prev:pl,last:(S.parc.exam[p.K(c,pl)]||{}).last}}

function parcoursTiles(){const p=P(),v=document.getElementById('view');if(!p||!v)return;
  v.querySelectorAll('button.tile[onclick^="R.course"]').forEach(b=>{if(b.querySelector('.eo'))return;const c=(b.getAttribute('onclick').match(/'(\w+)'/)||[])[1];if(!c||!p.COURSES[c])return;
    const l=p.levels(c)[p.curLevel(c)],L=p.lessonsOf(c,l),g=lvlGift(c,l);if(!g||!L||p.examOK(c,l))return;
    const pr=b.querySelector('.prog');if(!pr)return;const x=document.createElement('div');x.innerHTML=segs(g.gift,g.full,p.done(c,l).length,L.length,'leçons');pr.replaceWith(x.firstChild)})}

function courseLevels(c){const p=P(),v=document.getElementById('view');if(!p||!v||!p.COURSES[c])return;
  p.levels(c).forEach(l=>{const g=lvlGift(c,l),L=p.lessonsOf(c,l);if(!g||!L||p.examOK(c,l))return;
    const nm=p.lvlName(c,l);const h=[...v.querySelectorAll('.card h3')].find(x=>x.textContent===nm);const card=h&&h.closest('.card');if(!card||card.querySelector('.eo'))return;
    const row=h.closest('.row')||h;
    /* le compte n/m est déjà au bout de la barre : on ne le répète pas dans l'en-tête */
    const cnt=row!==h&&[...row.children].find(e=>e!==h&&/^\d+\/\d+$/.test(e.textContent.trim()));if(cnt)cnt.remove();
    const x=document.createElement('div');x.innerHTML=segs(g.gift,g.full,p.done(c,l).length,L.length,'leçons');row.insertAdjacentElement('afterend',x.firstChild);
    const first=card.querySelector('.check');if(first)first.insertAdjacentHTML('beforebegin',`<div class="check done eo-first"><div class="dot">✓</div><div class="lbl">${E(g.full)}<div class="small muted">Ton 1er pas dans ce niveau, déjà fait.</div></div></div>`)})}

/* carte Reprendre : le niveau tout neuf (examen réussi ces 21 jours, aucune leçon faite) */
function newLevelCand(){const p=P();if(!p)return null;let best=null;
  Object.keys(p.COURSES).forEach(c=>{const l=p.levels(c)[p.curLevel(c)],L=p.lessonsOf(c,l);if(!L||!L.length||p.examOK(c,l)||p.done(c,l).length)return;
    const g=lvlGift(c,l);if(!g||!g.last)return;const ts=Date.parse(g.last+'T12:00:00');if(!ts||Date.now()-ts>21*864e5)return;
    const C=p.COURSES[c];const x={ts,ic:C.ic,what:`${C.n} · ${p.lvlName(c,l)}`,t:`Nouveau niveau ! La 1re leçon t'attend : « ${L[0].t} »`,n:0,m:L.length,u:'leçons',btn:'Commencer',go:()=>openLesson(c,l,0),kind:'new',c,l};
    if(!best||x.ts>best.ts)best=x});
  return best}
const rn=window.resumeNext;
if(typeof rn==='function'){window.resumeNext=function(){const a=rn.apply(this,arguments),b=newLevelCand();
  if(!b)return a;if(!a||a.kind==='voy'||b.ts>a.ts)return b;return a}}

function resumeCard(){const p=P(),v=document.getElementById('view');if(!p||!v)return;const el=v.querySelector('.rs-card');if(!el||el.querySelector('.eo'))return;
  const k=el.dataset.kind;if(!/^(les|lvl|new)$/.test(k))return;const x=window.resumeNext();if(!x||x.kind!==k||!x.c)return;
  const g=lvlGift(x.c,x.l);if(!g)return;const row=el.querySelector('.rs-row');if(!row)return;
  const d=document.createElement('div');d.innerHTML=segs(g.gift,g.full,p.done(x.c,x.l).length,x.m,'leçons');d.firstChild.classList.add('eo-rs');row.replaceWith(d.firstChild)}

/* ---------- 2. Voyage : la destination suivante commence par la précédente, traversée ---------- */
function destGift(){const h=H();if(h.cn&&h.dest==='cn')return{d:'cn',prev:'kr',v:h.cn.v||0,ok:!!(h.kr&&h.kr.v>=20)};
  if(h.kr&&h.dest!=='jp')return{d:'kr',prev:'jp',v:h.kr.v||0,ok:(h.v||0)>=20};return null}
function voyage(){const v=document.getElementById('view');if(!v||v.querySelector('.eo'))return;const g=destGift();if(!g||!g.ok||g.v>=20)return;
  const b=v.querySelector(g.d==='cn'?'#cgo':'#kgo');const card=b&&b.closest('.card');if(!card)return;
  const full=`${NAME[g.prev]} traversé${g.prev==='kr'?'e':''} : 20 étapes`;
  const x=document.createElement('div');x.innerHTML=segs(NAME[g.prev],full,g.v,20,'étapes');const bar=x.firstChild;
  if(g.v===0&&H().tk)bar.insertAdjacentHTML('beforeend',`<small class="eo-note">🎫 Ton billet offert t'attend pour la 1re étape.</small>`);
  const anchor=card.querySelector('.pe-goal')||card.querySelector('.chip');(anchor||card.firstChild).insertAdjacentElement('afterend',bar)}

/* ---------- 3. Thèmes : la route classique, déjà faite, ouvre la bande ---------- */
function theme(c){const v=document.getElementById('view');if(!v)return;const st=v.querySelector('.rtstrip');if(!st||st.querySelector('.eo-pre'))return;
  const cd=c==='jp'?(H().v||0)>=20:!!(H()[c]&&H()[c].v>=20);if(!cd)return;
  st.insertAdjacentHTML('afterbegin',`<button class="rtpc ok eo-pre" onclick="R.voyage()" aria-label="Route classique ${NAME[c]} : terminée"><img src="img/rt-classique.webp" alt="" loading="lazy" decoding="async"><b>✓</b></button>`);
  const n=st.children.length;st.style.gridTemplateColumns=`repeat(${n<=7?n:6},1fr)`;
  st.insertAdjacentHTML('beforebegin',`<div class="eo-cap">✓ Ta route classique ${c==='jp'?'du Japon':c==='kr'?'de Corée':'de Chine'} ouvre la marche : ce thème part de là.</div>`)}

/* ---------- branchements ---------- */
const wrap=(o,k,f)=>{const g=o[k];if(typeof g!=='function')return;o[k]=function(){const r=g.apply(this,arguments);try{f.apply(null,arguments)}catch(e){console.error(e)}return r}};
wrap(R,'parcours',parcoursTiles);
wrap(R,'course',courseLevels);
wrap(R,'voyage',voyage);
wrap(R,'home',resumeCard);
wrap(window,'hnTheme',theme);
try{if(typeof cur!=='undefined'){if(cur==='home')resumeCard();else if(cur==='voyage')voyage();else if(cur==='parcours')parcoursTiles()}}catch(e){}
})();
