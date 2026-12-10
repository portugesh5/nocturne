// Hanami : Chun, la petite compagne moineau (6 poses dessinées dans img/chun-*.webp).
"use strict";
(function(){
const P=k=>`img/chun-${k}.webp`;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOTS=["Chun chun ! On y va ?","Une petite leçon, et je danse.","Tu es plus forte qu'hier.","Je garde ta série au chaud.","Un pétale à la fois.","Le Japon nous attend !","Je crois en toi, chun !"];
function pose(){const d=dayRec(),h=new Date().getHours();if(d.all)return h>=21||h<6?'dort':'fete';if(h>=23||h<6)return 'dort';const m=new Date().getMonth()+1;return m===12||m<=2?'hiver':m>=6&&m<=8?'yukata':m>=9&&m<=11?'momiji':'salut'}
// Accueil : Chun se pose sur la carte du jour ; on la touche, elle répond
const home=R.home;R.home=function(){const r=home.apply(this,arguments);try{
  const c=V().querySelector('.card');if(c&&!c.querySelector('.chun-home')){c.classList.add('has-chun');
    const b=document.createElement('button');b.className='chun-home';b.setAttribute('aria-label','Chun');b.innerHTML=`<img src="${P(pose())}" alt="">`;
    b.onclick=()=>{const i=b.querySelector('img');i.src=P('bravo');b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');toast(MOTS[Math.floor(Math.random()*MOTS.length)]);try{navigator.vibrate&&navigator.vibrate(8)}catch(e){}setTimeout(()=>i.src=P(pose()),1400)};
    c.appendChild(b)}}catch(e){}return r};
// Petite apparition dans le coin
let pt=null;function pop(k,ms){let e=document.querySelector('.chun-pop');if(!e){e=document.createElement('div');e.className='chun-pop';e.innerHTML='<img alt="">';document.body.appendChild(e)}
  e.querySelector('img').src=P(k);e.classList.remove('on');void e.offsetWidth;e.classList.add('on');clearTimeout(pt);pt=setTimeout(()=>e.classList.remove('on'),ms||1200)}
window.chunPop=pop;
// Quiz : bravo si juste, réfléchit si faux
const q=window.quiz;if(q)window.quiz=function(el,qs,opts){opts=Object.assign({},opts);const oa=opts.onAnswer;
  opts.onAnswer=function(qq,ok){const r=oa?oa.apply(this,arguments):undefined;pop(ok?'bravo':'pense',ok?1000:1500);return r};
  return q.call(this,el,qs,opts)};
// Pensée du jour : Chun apporte le parchemin
const pt0=window.popTexte;if(pt0)window.popTexte=function(){const r=pt0.apply(this,arguments);const c=document.querySelector('.txtpop .card');
  if(c&&!c.querySelector('.chun-scroll')){c.style.position='relative';c.insertAdjacentHTML('afterbegin',`<img class="chun-scroll" src="${P('parchemin')}" alt="">`)}return r};
// Journée accomplie : la grande fête
const m=window.mission;if(m)window.mission=function(k){const before=!!dayRec().all;const r=m.apply(this,arguments);
  if(!before&&dayRec().all)setTimeout(()=>{const w=document.createElement('div');w.className='chun-fete';w.innerHTML=`<img src="${P('fete')}" alt=""><div>Journée accomplie !</div>`;
    document.body.appendChild(w);w.onclick=()=>w.remove();setTimeout(()=>{w.classList.add('out');setTimeout(()=>w.remove(),500)},2200)},300);return r};
// Préchargement discret
if(!RM)setTimeout(()=>['bravo','pense','parchemin','fete','dort'].forEach(k=>{const i=new Image();i.src=P(k)}),1500);
})();
