/* resume.js (2026-12-19, demandé par João) : effet Zeigarnik, on revient plus volontiers à ce qui est inachevé.
   Sur l'accueil, juste sous « Ta lettre du jour », UNE carte compacte « 🌸 Reprendre là où tu t'es arrêtée » qui pointe vers
   la chose commencée et pas finie la plus récente : leçon de parcours ouverte mais pas réussie (langues, cyber, piano, nutrition,
   mémoire), grille de sudoku ou de mots croisés entamée, niveau de parcours où il reste 1 à 3 leçons ; à défaut, une étape de
   voyage presque payée (70 % des pétales). Une barre N/M et un seul bouton qui y mène. Rien d'entamé = pas de carte.
   Mémoire : localStorage « hn_resume » {les:{c,l,j,ts}, sdk:ts, cw:ts} (jamais dans S). Aucune récompense ne change. Chargé en dernier. */
(function(){
"use strict";
const LS='hn_resume';
const E=t=>typeof esc==='function'?esc(t):String(t);
const mem=()=>{try{return JSON.parse(localStorage.getItem(LS)||'{}')||{}}catch(e){return {}}};
const put=f=>{try{const m=mem();f(m);localStorage.setItem(LS,JSON.stringify(m))}catch(e){}};
const P=()=>window.PARC;

/* 1. On note ce qu'elle ouvre (jamais dans S) */
function wrapLesson(name,map){const f=window[name];if(typeof f!=='function'||f._rs)return;
  const w=function(){try{const x=map.apply(null,arguments);if(x)put(m=>{m.les=Object.assign(x,{ts:Date.now()})})}catch(e){}return f.apply(this,arguments)};
  w._rs=1;window[name]=w}
wrapLesson('openLesson',(c,l,j)=>({c,l,j:+j}));
wrapLesson('cyLesson',i=>({c:'cy',l:'intro',j:+i}));
['sudoku','cw'].forEach(k=>{const f=R[k];if(typeof f!=='function')return;const key=k==='sudoku'?'sdk':'cw';
  R[k]=function(){const r=f.apply(this,arguments);put(m=>{m[key]=Date.now()});return r}});
/* une case remplie ou une nouvelle grille de sudoku compte aussi (fonctions globales de index.html) */
['sdkStart','sdkInput'].forEach(n=>{const f=window[n];if(typeof f!=='function'||f._rs)return;const w=function(){put(m=>{m.sdk=Date.now()});return f.apply(this,arguments)};w._rs=1;window[n]=w});

/* 2. Les candidats */
function lessonCand(){const p=P(),x=mem().les;if(!p||!x||!p.COURSES[x.c])return null;
  const L=p.lessonsOf(x.c,x.l);if(!L||!L[x.j]||p.done(x.c,x.l).includes(x.j)||p.examOK(x.c,x.l))return null;
  const C=p.COURSES[x.c],d=p.done(x.c,x.l).length;
  return{ts:x.ts||0,ic:C.ic,what:`${C.n} · leçon ${x.j+1}`,t:L[x.j].t,n:d,m:L.length,u:'leçons',btn:'Reprendre la leçon',go:()=>openLesson(x.c,x.l,x.j),kind:'les',c:x.c,l:x.l}}

function levelCands(){const p=P();if(!p)return [];const rev=(S.parc&&S.parc.rev)||{},out=[];
  Object.keys(p.COURSES).forEach(c=>{const l=p.levels(c)[p.curLevel(c)];const L=p.lessonsOf(c,l);if(!L||p.examOK(c,l))return;
    const d=p.done(c,l),left=L.length-d.length;if(!d.length||left<1||left>3)return;
    let j=0;while(j<L.length&&d.includes(j))j++;
    let ts=0;d.forEach(i=>{const r=rev[p.K(c,l)+'-'+i];if(r&&r.d){const t=Date.parse(r.d+'T12:00:00');if(t>ts)ts=t}});
    const C=p.COURSES[c];
    out.push({ts,ic:C.ic,what:`${C.n} · ${p.lvlName(c,l)}`,t:left===1?`Plus qu'une leçon : « ${L[j].t} »`:`Plus que ${left} leçons, la prochaine : « ${L[j].t} »`,n:d.length,m:L.length,u:'leçons',btn:'Continuer',go:()=>openLesson(c,l,j),kind:'lvl',c,l})});
  return out}

function gameCands(){const m=mem(),G=S.games||{},out=[];
  const s=G.sudoku;if(s&&s.cur&&s.puz){const free=s.puz.filter(v=>!v).length,fill=s.cur.filter((v,i)=>v&&!s.puz[i]).length;
    if(fill>0&&fill<free)out.push({ts:m.sdk||0,ic:'🔢',what:'Sudoku · '+(['','Facile','Moyen','Diabolique'][s.lv]||''),t:'Ta grille t\'attend, là où tu l\'as laissée.',n:fill,m:free,u:'cases',btn:'Reprendre la grille',go:()=>go('sudoku'),kind:'sdk'})}
  const w=G.cw;if(w&&w.words&&w.found&&w.found.length>0&&w.found.length<w.words.length)
    out.push({ts:m.cw||0,ic:'✒️',what:'Mots croisés'+(w.theme?' · '+w.theme:''),t:'Il te reste quelques mots à trouver.',n:w.found.length,m:w.words.length,u:'mots',btn:'Reprendre la grille',go:()=>go('cw'),kind:'cw'});
  return out}

/* l'étape de voyage presque payée : seulement si rien d'autre n'est entamé */
function voyageCand(){const h=S.hn||{};let d='jp';if(h.cn&&h.dest==='cn')d='cn';else if(h.kr&&h.dest!=='jp'&&h.dest!=='cn')d='kr';
  const V0=d==='cn'?NOC.chine:d==='kr'?NOC.coree:NOC.voyage;const v=d==='cn'?((h.cn||{}).v||0):d==='kr'?((h.kr||{}).v||0):(h.v||0);
  if(!V0||v>=V0.length)return null;const cost=(d==='cn'?150:d==='kr'?120:50)+v*15;
  const have=S.xp-((S.kai&&S.kai.spent)||0);if(have<cost*.7)return null;const nm=String(V0[v].n||'').split(' · ')[0];
  return{ts:-1,ic:{jp:'🗾',kr:'🇰🇷',cn:'🇨🇳'}[d],what:'Voyage · étape '+(v+1),t:have>=cost?`Ton billet pour ${nm} est prêt.`:`Encore ${cost-have} pétales avant ${nm}.`,n:Math.min(have,cost),m:cost,u:'🌸',btn:have>=cost?'Partir':'Voir le voyage',go:()=>go('voyage'),kind:'voy'}}

window.resumeNext=function(){const all=[lessonCand(),...levelCands(),...gameCands()].filter(Boolean);
  if(!all.length)return voyageCand();
  /* la plus récente ; à égalité, la leçon ouverte passe devant */
  const rank={les:3,sdk:2,cw:2,lvl:1};all.sort((a,b)=>(b.ts-a.ts)||(rank[b.kind]-rank[a.kind]));return all[0]};

/* 3. La carte */
function card(){const v=document.getElementById('view');if(!v||v.querySelector('.rs-card')||!v.querySelector('.card.has-chun'))return;
  const x=resumeNext();if(!x)return;
  const pct=Math.max(4,Math.min(100,Math.round(x.n/x.m*100)));
  const el=document.createElement('div');el.className='card rs-card'+(x.kind==='voy'?' rs-voy':'');el.dataset.kind=x.kind;
  el.innerHTML=`<div class="rs-top"><span class="rs-ic" aria-hidden="true">${x.ic}</span><div class="rs-tx"><b>🌸 Reprendre là où tu t'es arrêtée</b><small>${E(x.what)}</small><span>${E(x.t)}</span></div></div>
  <div class="rs-row"><div class="rs-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${x.m}" aria-valuenow="${x.n}"><i style="--w:${pct}%"></i></div><em>${x.n}/${x.m} ${E(x.u)}</em></div>
  <button class="btn rs-go">${E(x.btn)}</button>`;
  el.querySelector('.rs-go').onclick=()=>x.go();
  const kids=[...v.children];
  const anchor=kids.find(e=>e.classList.contains('has-branch')||/lettre du jour/i.test((e.querySelector&&e.querySelector('h3,h2')||{}).textContent||''))
    ||kids.find(e=>e.id==='motclaude')||v.querySelector('.card.has-chun');
  anchor.insertAdjacentElement('afterend',el)}

const hm=R.home;R.home=function(){const r=hm.apply(this,arguments);try{card()}catch(e){console.error(e)}return r};
try{if(typeof cur!=='undefined'&&cur==='home')card()}catch(e){}
})();
