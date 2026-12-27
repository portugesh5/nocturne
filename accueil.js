/* accueil.js : un accueil épuré (2026-12-18, demandé par João : « trop de choses, plus user-friendly »).
   Rien n'est supprimé : l'essentiel reste en haut, le reste est rangé dans « Plus pour toi » (repliable).
   Corrige aussi les boutons muets du voyage (étapes à venir, routes verrouillées). Chargé en dernier. */
(function(){
/* on ne lit QUE le titre propre de la carte (h3/h2, sinon la pastille .chip), jamais son texte libre (le mot de Claude parle souvent de « parcours ») */
const head=e=>{const h=e.querySelector&&(e.querySelector(':scope>h3,:scope>h2')||e.querySelector(':scope>.chip')||e.querySelector('h3,h2'));return h?h.textContent:''};
const has=(e,re)=>re.test(head(e));
const LS='hn_home_more';

function tidy(){const v=document.getElementById('view');if(!v||v.querySelector('.hm-quick'))return;
  const kids=[...v.children];if(!kids.length)return;
  const greet=kids.find(e=>e.classList.contains('has-chun'))||kids[0];
  const mot=kids.find(e=>e.id==='motclaude');
  const lettre=kids.find(e=>e.classList.contains('has-branch')||has(e,/lettre du jour/i));
  const actu=kids.find(e=>e.classList.contains('actuhome'));
  const fixed=[greet,mot,lettre,actu];
  const pick=f=>kids.find(e=>!fixed.includes(e)&&f(e));
  const due=pick(e=>has(e,/à réviser/i));
  const plan=pick(e=>has(e,/plan du jour/i));
  const parc=pick(e=>has(e,/parcours/i));
  const tiles=pick(e=>e.classList.contains('grid2'));
  const defis=pick(e=>has(e,/envie de pétales/i));
  const rang=pick(e=>e.classList.contains('card')&&/Ton rang/.test(e.textContent)&&!e.classList.contains('hm-more'));
  const garden=pick(e=>e.classList.contains('vv-garden'));
  const travel=kids.filter(e=>e.classList.contains('krhome')||e.classList.contains('cnhome'));
  const themes=kids.filter(e=>e.classList.contains('themebtn'));

  // 1. Petite ligne rang + série dans la carte d'accueil (la carte complète reste dans « Plus »)
  try{const {r}=rangOf(S.xp);const sn=S.streak&&(S.streak.last===today()||S.streak.last===addDays(today(),-1))?S.streak.n:0;
    greet.insertAdjacentHTML('beforeend',`<div class="hm-stat"><span>🌱 ${esc(r[1])}</span><span>🔥 Série ${sn}</span></div>`)}catch(e){}

  // 1b. Te revoilà (2026-12-27) : après 2 jours ou plus sans venir, une seule petite chose douce, sans reproche (rien dans S)
  try{const l=S.streak&&S.streak.last;if(l&&l!==today()){const n=Math.round((new Date(today())-new Date(l))/864e5);
    if(n>=2){const p=[['✨','Une curiosité','curio','1 min'],['📰','Le monde du jour','actu','2 min'],['🧩','Les mots croisés','cw','5 min']][n%3];
      greet.insertAdjacentHTML('beforeend',`<div class="hm-back"><span>🌸 Te revoilà ! ${n} jours sans se voir : une seule petite chose suffit aujourd'hui.</span><button class="btn" onclick="go('${p[2]}')">${p[0]} ${p[1]} · ${p[3]}</button></div>`)}}}catch(e){}

  // 2. Raccourcis : une rangée de 4 au lieu de 4 cartes
  const nv=(S.hn&&S.hn.v)||0;
  const q=[['🎓','Parcours','parcours'],['⚡','Défi express','defis'],['✨','Curiosités','curio'],['🗾','Voyage','voyage',nv+'/20']];
  const quick=document.createElement('div');quick.className='hm-quick';
  quick.innerHTML=q.map(([i,t,g,s])=>`<button onclick="go('${g}')"><i>${i}</i><b>${t}</b>${s?`<small>${s}</small>`:''}</button>`).join('');

  // 3. Le reste, rangé et repliable
  const more=document.createElement('details');more.className='card hm-more';
  if(localStorage.getItem(LS)==='1')more.open=true;
  more.innerHTML='<summary><b>Plus pour toi</b><small>plan du jour, jardin, rang, réglages</small></summary><div class="hm-in"></div>';
  more.addEventListener('toggle',()=>localStorage.setItem(LS,more.open?'1':'0'));
  const inn=more.querySelector('.hm-in');
  [plan,garden,parc,defis,tiles,rang].forEach(e=>{if(e)inn.appendChild(e)});
  if(themes.length){const t=document.createElement('div');t.className='hm-themes';themes.forEach(b=>t.appendChild(b));inn.appendChild(t)}

  // Ordre final : accueil, mot de Claude, révisions dues, lettre du jour, raccourcis, monde du jour, plus
  const order=[greet,mot,due,lettre,...travel,quick,actu].filter(Boolean);
  const rest=kids.filter(e=>!order.includes(e)&&!inn.contains(e)&&e!==more&&e.isConnected&&e.parentNode===v);
  order.concat(rest,[more]).forEach(e=>v.appendChild(e));
}

window.HN_TIDY=tidy;
const hm=R.home;R.home=function(){const r=hm.apply(this,arguments);try{tidy()}catch(e){console.error(e)}return r};
if(document.getElementById('view')&&document.querySelector('#view .has-chun'))try{tidy()}catch(e){}

/* ---- Voyage : plus aucun bouton muet ---- */
document.addEventListener('click',e=>{
  const tr=e.target.closest('#view .jtrain');
  const pin=tr?document.querySelector('#view .pin.next'):e.target.closest('#view .pin:not([onclick])');
  if(pin){const g=document.getElementById('vgo')||document.querySelector('#view .btn:not(.ghost)');
    if(pin.classList.contains('next')&&g){g.scrollIntoView({behavior:'smooth',block:'center'});toast('Ta prochaine étape : le bouton ci-dessous 🚆')}
    else toast(`Étape ${pin.textContent.trim()} : encore à découvrir, continue le voyage 🗾`);return}
  const stop=e.target.closest('#view .stop:not(.ok)');
  if(stop){toast('Encore à découvrir, continue le voyage 🗾');return}
  const row=e.target.closest('#view .rtrow:not([onclick])');
  if(row){const s=row.querySelector('small');
    if(row.classList.contains('lock'))toast('🔒 '+(s?s.textContent:'Encore caché'));
    else{const g=document.querySelector('#vgo,#kgo,#cgo,#thgo');if(g)g.scrollIntoView({behavior:'smooth',block:'center'});else toast(s?s.textContent:'')}
    return}
},true);
// un bouton désactivé ne reçoit pas le clic : on écoute son parent
document.addEventListener('pointerup',e=>{const b=document.elementFromPoint(e.clientX,e.clientY);const d=b&&b.closest&&b.closest('#view .btn[disabled]');if(d&&/pétales|🌸/.test(d.textContent))toast('Gagne des pétales avec la lettre du jour ou un défi express ⚡')},true);
/* au démarrage, l'accueil a été dessiné avant que actu.js, vivid.js et accueil.js ne s'y branchent : on le redessine une fois, complet */
if(typeof cur!=='undefined'&&cur==='home'&&typeof R!=='undefined'&&R.home)try{R.home()}catch(e){}

/* ---------- Bouton retour du téléphone (Android) : revient à l'écran d'avant au lieu de fermer l'appli ---------- */
if(typeof window.go==='function'&&window.RETOUR){
  const g0=window.go;let now=['home'],own=null;const args={};
  const key=(v,a)=>{const k=a===undefined?v:v+'|'+JSON.stringify(a);args[k]=[v,a];return k};
  const bk=()=>document.querySelector('#view .back');
  const go2=function(v,a){now=[v,a];const r=g0.apply(this,arguments);own=bk();return r};
  window.go=go2;now=[typeof cur!=='undefined'?cur:'home'];own=bk();
  const pops=()=>[...document.querySelectorAll('.hn-pop,.txtpop')];
  /* un « ‹ » que go() n'a pas dessiné = un sous-écran (leçon, fiche, route) : le retour appuie dessus */
  const sub=()=>{const b=bk();return b&&b!==own?b:null};
  RETOUR.init({home:'home',id:()=>key(now[0],now[1]),go:id=>{const x=args[id]||['home'];go2(x[0],x[1])},
    layers:()=>(document.getElementById('pfx')?1:0)+pops().length+(sub()?1:0),
    up:()=>{const pf=document.getElementById('pfx');if(pf)return pf.click();const p=pops().pop();if(p)return p.remove();const b=sub();if(b)b.click()}});
}
})();
