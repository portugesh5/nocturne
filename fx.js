// Nocturne — ambiance : transitions d'écran, rideaux, épigraphes, braises, pétales.
"use strict";
(function(){
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const view=document.getElementById('view');

/* --- Braises qui montent doucement en fond --- */
if(!RM){const em=document.createElement('div');em.id='embers';for(let i=0;i<14;i++){const s=document.createElement('i');s.style.left=(Math.random()*100)+'vw';s.style.animationDelay=(-Math.random()*18)+'s';s.style.animationDuration=(14+Math.random()*12)+'s';s.style.setProperty('--dx',(Math.random()*60-30)+'px');s.style.opacity=(.25+Math.random()*.5).toFixed(2);em.appendChild(s)}document.body.prepend(em)}

/* --- Pétales (récompenses) --- */
window.petals=function(n){if(RM)return;n=n||10;for(let i=0;i<n;i++){const p=document.createElement('div');p.className='petal';p.style.left=(Math.random()*96)+'vw';p.style.animationDelay=(Math.random()*.6)+'s';p.style.animationDuration=(2.4+Math.random()*1.6)+'s';p.style.setProperty('--r',(Math.random()*540-270)+'deg');p.style.setProperty('--dx',(Math.random()*120-60)+'px');document.body.appendChild(p);setTimeout(()=>p.remove(),4800)}};
const _fg=window.floatGain;if(_fg)window.floatGain=function(n){_fg(n);if(n>=20)petals(Math.min(18,6+Math.floor(n/10)))};

/* --- Rideau de chapitre pour les moments forts --- */
function curtain(title,sub){if(RM)return;const c=document.createElement('div');c.className='curtain';c.innerHTML=`<div class="cin"><div class="cfl">❦</div><div class="ct">${esc(title)}</div>${sub?`<div class="cs">${esc(sub)}</div>`:''}</div>`;document.body.appendChild(c);setTimeout(()=>c.remove(),1500)}

/* --- Épigraphes : une phrase par écran, qui change chaque jour --- */
const EPI={
learn:["Le savoir est la seule rose dont les épines te protègent.","Chaque page apprise est une porte qui ne se refermera plus.","On ne naît pas redoutable. On le devient, leçon après leçon."],
games:["Même les reines jouent. Surtout les reines.","Un esprit qui joue est un esprit qui s'aiguise.","Le hasard n'existe pas ici. Seulement ton talent."],
carnet:["Ce que tu revois ne t'échappe plus.","La mémoire est un jardin : on y revient pour qu'il fleurisse.","Les souvenirs qu'on soigne deviennent des armes."],
defis:["Une minute. Cinq questions. Des roses pour Kai.","Vite, et bien. Comme une lame.","Le défi du soir n'attend que toi."],
parcours:["Les livres les plus sombres se méritent.","Chaque leçon réussie tourne une page d'un secret.","Le dénouement ne se donne pas. Il se gagne."],
nut:["Connaître son corps, c'est ne plus jamais être à sa merci.","Ce que tu manges raconte une histoire. Apprends à la lire."],
cul:["Une femme cultivée n'est jamais à court de répliques.","Dix vérités par jour, et le monde n'a plus de secrets."],
lang:["Chaque langue apprise est une porte dérobée de plus.","Les mots justes ouvrent toutes les serrures."],
mem:["Ce que l'on retient nous appartient pour toujours.","L'oubli n'aime pas les esprits entraînés."],
cyber:["Dans l'ombre des écrans, les plus attentives gagnent.","Le meilleur pare-feu, c'est un esprit vif."],
kai:["Il attend. Il a toujours su attendre.","Derrière le fer, un cœur qui compte tes pas."]};
function epigraph(k){const L=EPI[k];if(!L)return;const h=view.querySelector('h2');if(!h||view.querySelector('.epi'))return;const t=L[(dayNum()+k.length)%L.length];h.insertAdjacentHTML('afterend',`<div class="epi">« ${esc(t)} »</div>`)}

/* --- Transition à chaque changement d'écran --- */
function enter(){if(RM)return;view.classList.remove('enter');void view.offsetWidth;view.classList.add('enter')}
const CURT={kai:()=>{const T=NOC.tomes[(S.kai&&S.kai.tome)||0];return[T.serie,T.titre.split('·').pop().trim()]},biblio:()=>["Ta bibliothèque","Chaque livre, une victoire"],parcours:()=>["Mes parcours","Apprendre pour mériter la suite"]};
let lastCurt='';
function wrap(obj,name,key,opt){const f=obj[name];if(typeof f!=='function'||f._fx)return;const g=function(){enter();const r=f.apply(this,arguments);try{if(opt&&opt.epi)epigraph(opt.epi);if(opt&&opt.curt){const c=opt.curt.apply(null,arguments);if(c&&c[0]+c[1]!==lastCurt){lastCurt=c[0]+c[1];curtain(c[0],c[1])}}}catch(e){}return r};g._fx=1;obj[name]=g}
const epiKeys={learn:'learn',games:'games',carnet:'carnet',defis:'defis',parcours:'parcours',nut:'nut',cul:'cul',lang:'lang',mem:'mem',cyber:'cyber',kai:'kai'};
Object.keys(R).forEach(k=>wrap(R,k,k,{epi:epiKeys[k],curt:CURT[k]}));
window.addEventListener('load',()=>{});
['openLesson','practiceLesson','startExam','cyLesson','cyOrient','runDefi','forceLock'].forEach(n=>wrap(window,n,n));
wrap(window,'readLivre','readLivre',{curt:(k)=>{const b=NOC.livres[k];return b?[b.titre,b.sous]:null}});
wrap(window,'readTome','readTome',{curt:(i)=>{const t=NOC.tomes[i];return t?[t.serie,t.titre.split('·').pop().trim()]:null}});
// Le nom de l'écran courant sur le body, pour des fonds légèrement différents
const _go=window.go;window.go=function(v,a){document.body.dataset.scr=v;return _go(v,a)};
// La lettre du jour reçoit son épigraphe au premier rendu
enter();
})();
