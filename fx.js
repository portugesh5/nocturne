// Hanami — ambiance : transitions d'écran, rideaux, épigraphes, pétales qui tombent.
"use strict";
(function(){
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const view=document.getElementById('view');

/* --- Noël : du 1er décembre au 6 janvier, flocons à la place des pétales (désactivable) --- */
const _d=new Date(),_m=_d.getMonth()+1,_j=_d.getDate();
window.HN_XMAS_SEASON=_m===12||(_m===1&&_j<=6);
let _xo='';try{_xo=localStorage.getItem('hn_xmas')||''}catch(e){}
window.HN_XMAS=window.HN_XMAS_SEASON&&_xo!=='off';
if(window.HN_XMAS)document.body.classList.add('xmas');
const FLK=['❄','❅','❆','✻'];
const flake=el=>{el.textContent=FLK[Math.floor(Math.random()*FLK.length)];el.style.setProperty('--s',(10+Math.random()*12).toFixed(0)+'px')};
/* --- Pétales qui tombent doucement en fond (id historique #embers) --- */
if(!RM){const em=document.createElement('div');em.id='embers';for(let i=0;i<(window.HN_XMAS?14:7);i++){const s=document.createElement('i');if(window.HN_XMAS)flake(s);s.style.left=(Math.random()*100)+'vw';s.style.animationDelay=(-Math.random()*18)+'s';s.style.animationDuration=(14+Math.random()*12)+'s';s.style.setProperty('--dx',(Math.random()*60-30)+'px');s.style.opacity=(.25+Math.random()*.5).toFixed(2);em.appendChild(s)}document.body.prepend(em)}

/* --- Pétales (récompenses) --- */
window.petals=function(n){if(RM)return;n=n||10;for(let i=0;i<n;i++){const p=document.createElement('div');p.className='petal';if(window.HN_XMAS)flake(p);p.style.left=(Math.random()*96)+'vw';p.style.animationDelay=(Math.random()*.6)+'s';p.style.animationDuration=(2.4+Math.random()*1.6)+'s';p.style.setProperty('--r',(Math.random()*540-270)+'deg');p.style.setProperty('--dx',(Math.random()*120-60)+'px');document.body.appendChild(p);setTimeout(()=>p.remove(),4800)}};
const _fg=window.floatGain;if(_fg)window.floatGain=function(n){_fg(n);if(n>=20)petals(Math.min(18,6+Math.floor(n/10)))};


/* --- Rideau de chapitre pour les moments forts --- */
function curtain(title,sub){if(RM)return;const c=document.createElement('div');c.className='curtain';c.innerHTML=`<div class="cin"><div class="cfl">❦</div><div class="ct">${esc(title)}</div>${sub?`<div class="cs">${esc(sub)}</div>`:''}</div>`;document.body.appendChild(c);setTimeout(()=>c.remove(),1500)}

/* --- Épigraphes : une phrase par écran, qui change chaque jour --- */
const EPI={
learn:["Apprendre, c'est planter un cerisier pour soi-même.","Un peu chaque jour, comme la rosée sur les feuilles.","Le savoir fleurit là où l'on revient."],
games:["Jouer aussi, c'est entraîner son esprit.","Un esprit détendu apprend mieux.","Le jeu est la récréation du sage."],
carnet:["Ce que l'on revoit ne s'envole plus.","La mémoire est un jardin : on y revient pour qu'il fleurisse."],
defis:["Une minute, cinq questions, des pétales.","Vite et bien, comme un trait de pinceau."],
parcours:["Une marche après l'autre, jusqu'au sommet du Fuji.","Chaque leçon réussie est un pas sur la route.","La patience est la sœur du savoir."],
nut:["Connaître son corps, c'est en prendre soin.","Ce que tu manges raconte une histoire. Apprends à la lire."],
cul:["Dix vérités par jour, et le monde s'ouvre.","La curiosité est la plus belle des saisons."],
lang:["Chaque langue est une nouvelle fenêtre sur le monde.","Les mots justes ouvrent toutes les portes."],
mem:["Ce que l'on retient nous appartient pour toujours.","Un esprit entraîné est un jardin bien tenu."],
cyber:["La vigilance est une forme de sagesse.","Le meilleur pare-feu, c'est un esprit attentif."],
voyage:["Le voyage compte autant que la destination.","De Tokyo à Hokkaidō, une étape à la fois."],
curio:["Le monde est plus étonnant qu'on ne le croit.","Chaque jour, sept raisons de s'émerveiller."]};
function epigraph(k){const L=EPI[k];if(!L)return;const h=view.querySelector('h2');if(!h||view.querySelector('.epi'))return;const t=L[(dayNum()+k.length)%L.length];h.insertAdjacentHTML('afterend',`<div class="epi">« ${esc(t)} »</div>`)}

/* --- Transition à chaque changement d'écran --- */
function enter(){if(RM)return;view.classList.remove('enter');void view.offsetWidth;view.classList.add('enter')}
const CURT={parcours:()=>["Mes parcours","学 · apprendre pas à pas"],voyage:()=>["Le voyage","旅 · de Tokyo à Hokkaidō"]};
let lastCurt='';
function wrap(obj,name,key,opt){const f=obj[name];if(typeof f!=='function'||f._fx)return;const g=function(){enter();const r=f.apply(this,arguments);try{if(opt&&opt.epi)epigraph(opt.epi);if(opt&&opt.curt){const c=opt.curt.apply(null,arguments);if(c&&c[0]+c[1]!==lastCurt){lastCurt=c[0]+c[1];curtain(c[0],c[1])}}}catch(e){}return r};g._fx=1;obj[name]=g}
const epiKeys={learn:'learn',games:'games',carnet:'carnet',defis:'defis',parcours:'parcours',nut:'nut',cul:'cul',lang:'lang',mem:'mem',cyber:'cyber',voyage:'voyage',curio:'curio'};
Object.keys(R).concat(['voyage','collection','sagesse','curio']).forEach(k=>wrap(R,k,k,{epi:epiKeys[k],curt:CURT[k]}));
window.addEventListener('load',()=>{});
['openLesson','practiceLesson','startExam','cyLesson','cyOrient','runDefi'].forEach(n=>wrap(window,n,n));
wrap(window,'readLivre','readLivre',{curt:(k)=>{const b=NOC.livres[k];return b?[b.titre,b.sous]:null}});
// Le nom de l'écran courant sur le body, pour des fonds légèrement différents
const _go=window.go;window.go=function(v,a){document.body.dataset.scr=v;return _go(v,a)};
// La lettre du jour reçoit son épigraphe au premier rendu
enter();
})();
