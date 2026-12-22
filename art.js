// Hanami : branche les illustrations dessinées (img/) partout dans l'appli.
"use strict";
(function(){
const I=f=>`img/${f}.webp`;
const img=(f,c,a)=>`<img class="${c||''}" src="${I(f)}" alt="${a||''}" loading="lazy" decoding="async">`;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.body.classList.add('has-art');

/* ---- Saison (bandeau d'en-tête et tenue de Chun) ---- */
const M=new Date().getMonth()+1;
const SAISON=M>=3&&M<=5?'printemps':M<=8&&M>=6?'ete':M>=9&&M<=11?'automne':'hiver';
window.HN_SAISON=SAISON;
const top=document.querySelector('.top');if(top){const s=document.createElement('div');s.className='season';s.style.backgroundImage=`url(${I('saison-'+SAISON)})`;top.prepend(s)}

/* ---- Décor de fond selon l'écran ---- */
const bg=document.createElement('div');bg.id='bgart';document.body.prepend(bg);
const BG={home:'accueil',voyage:'accueil',sagesse:'accueil',games:'jeux',sudoku:'jeux',memory:'jeux',cw:'jeux',defis:'jeux',carnet:'carnet',collection:'carnet',bilan:'carnet'};
function setBg(){const k=BG[document.body.dataset.scr]||(document.body.dataset.scr?'apprendre':'accueil');const u=`url(${I('bg-'+k)})`;if(bg.dataset.k!==k){bg.dataset.k=k;bg.style.backgroundImage=u}}
new MutationObserver(setBg).observe(document.body,{attributes:true,attributeFilter:['data-scr']});setBg();

/* ---- Barre du bas ---- */
const NAV={home:'ic-home',learn:'ic-learn',games:'ic-games',voyage:'ic-voyage',carnet:'ic-carnet'};
document.querySelectorAll('nav.bar button').forEach(b=>{const f=NAV[b.dataset.go];const s=b.querySelector('svg');if(f&&s)s.outerHTML=img(f,'navic')});

/* ---- En-tête : pétale et lanterne de série ---- */
const pt=document.querySelector('.petals');if(pt)pt.innerHTML=pt.innerHTML.replace(' 🌸',' '+img('ic-petale','hic'));
const h0=window.hdr;window.hdr=function(){const r=h0.apply(this,arguments);try{const e=document.getElementById('streakTop');const live=S.streak.last===today();e.innerHTML=esc(e.textContent.replace(' 🌸',''))+' '+img(live?'obj-lanterne-on':'obj-lanterne','hic')}catch(x){}return r};hdr();

/* ---- Tampons dessinés ---- */
const HAS=new Set('kado kagami hatsu chunny neko ramen shink jihan origami daruma pi phi fibo zero inf prime atom gaufre choco frites bd sax mochi matcha dora taiya specu sakuramochi koi bambou grue lune momiji lotus rosen cle sceau bougie lettre'.split(' '));
function sd(s){let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))|0;return Math.abs(h)}
const sv=window.stampSVG;
window.stampSVG=function(o,size){size=size||96;const m=/^v(\d+)$/.exec(o.id||'');const f=m?'st-v'+m[1]:HAS.has(o.id)?'st-'+o.id:null;if(!f)return sv(o,size);
  const rot=(sd(o.id)%9)-4;const lab=o.locked?'?':String(o.k||'');
  return `<span class="stimg${o.locked?' lk':''}" style="width:${size}px;height:${size}px;transform:rotate(${rot}deg)">${img(f)}<b style="font-size:${Math.max(8,Math.round(size*(lab.length>4?.075:.1)))}px">${esc(lab)}</b></span>`};

/* ---- Icônes des tuiles (emoji remplacés) ---- */
const TILE={parcours:'ic-parcours',coach:'ic-evolution',curio:'ic-curio',defis:'ic-defis',nut:'ic-nut',mem:'ic-mem',cul:'ic-cul',lang:'ic-lang',cyber:'ic-cyber',carnet:'ic-carnet',sudoku:'ic-sudoku',cw:'ic-cw',memory:'ic-memory',voyage:'ic-voyage',collection:'ic-passeport',sagesse:'obj-omikuji',fr:'ic-fr',cy:'ic-cyber',mix:'ic-defis'};
const MEMO={'🌸':0,'🍵':1,'🎐':2,'🏯':3,'⛩️':4,'🗻':5,'🍡':6,'🎎':7,'🎏':8,'🍙':9};
function deco(root){
  root.querySelectorAll('.tile .ic:not([data-a])').forEach(ic=>{const t=ic.closest('.tile');const oc=t.getAttribute('onclick')||'';const k=(oc.match(/(?:go|runDefi)\('(\w+)'/)||[])[1]||(oc.includes('monBilan')?'bilan':oc.includes('faibles')?'faibles':'');
    const f=k==='bilan'?'ic-bilan':k==='faibles'?'ic-check':TILE[k];ic.dataset.a=1;if(f){ic.innerHTML=img(f);ic.classList.add('ica')}});
  root.querySelectorAll('.mem button.up:not([data-a])').forEach(b=>{const n=MEMO[b.textContent.trim()];if(n!=null){b.dataset.a=1;b.innerHTML=img('carte-'+n,'mcard')}});
  root.querySelectorAll('.mem button:not(.up)[data-a]').forEach(b=>b.removeAttribute('data-a'));
}
const view=document.getElementById('view');new MutationObserver(()=>deco(view)).observe(view,{childList:true,subtree:true});deco(view);

/* ---- Accueil : branche du jour et médaille de rang ---- */
const home=R.home;R.home=function(){const r=home.apply(this,arguments);try{
  if(window.nyOn&&nyOn()&&!view.querySelector('.nycard')){const ny=(NOC.series.find(x=>x.id==='ny')||{st:[]}).st,got=ny.filter(x=>S.hn&&S.hn.st&&S.hn.st[x.id]).length;
    const h=view.querySelector('h2,.card');if(h)h.insertAdjacentHTML('beforebegin',`<div class="card nycard"><div class="nyrow">${ny.map(x=>`<img class="${S.hn&&S.hn.st&&S.hn.st[x.id]?'':'nyoff'}" src="img/st-${x.id}.webp" alt="${esc(x.n)}">`).join('')}</div><b>あけましておめでとう · Bonne année !</b><div class="muted small">Jusqu'au 7 janvier, 4 tampons du Nouvel An se cachent dans tes récompenses : ${got}/4 trouvés.</div></div>`)}
  const d=dayRec();const n=['nut','cul','lang','mem'].filter(k=>d[k]).length;
  const lc=[...view.querySelectorAll('.card h3')].find(h=>/lettre du jour/i.test(h.textContent));
  if(lc){const c=lc.closest('.card');c.classList.add('has-branch');c.insertAdjacentHTML('afterbegin',img('obj-branche-'+[0,1,2,2,3][n],'branch'+(n===4?' full':''),'Branche du jour'))}
  const rk=view.querySelector('.card .rank');if(rk){const c=rk.closest('.card');const i=Math.max(0,NOC.rangs.findIndex(x=>x[1]===rangOf(S.xp).r[1]));
    c.insertAdjacentHTML('afterbegin',`<div class="medals">${NOC.rangs.map((x,j)=>img(j<=i?'rang-'+j:'rang-lock',j===i?'cur':'',x[1])).join('')}</div>`);
    rk.insertAdjacentHTML('beforebegin',img('rang-'+i,'rmedal'))}
  const night=document.documentElement.classList.contains('night');
  view.insertAdjacentHTML('beforeend',`<button class="btn ghost themebtn" onclick="hnTheme()">${night?'☀️ Revenir au thème jour':'🌙 Passer au thème nuit'}</button>`+(window.HN_XMAS_SEASON?`<button class="btn ghost themebtn" onclick="hnXmas()">${window.HN_XMAS?'🌸 Remettre les pétales':'❄️ Remettre la neige de Noël'}</button>`:''));
}catch(e){}return r};
window.hnXmas=function(){try{localStorage.setItem('hn_xmas',window.HN_XMAS?'off':'on')}catch(e){}location.reload()};
window.hnTheme=function(){const h=document.documentElement;const n=!h.classList.contains('night');h.classList.toggle('night',n);try{localStorage.setItem('hn_theme',n?'night':'day')}catch(e){}
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=n?'#1a1418':'#fbf6f3';R.home()};

/* ---- Passage de rang : grand coup de tampon ---- */
window.hanko=function(main,stamp,title,sub){const w=document.createElement('div');w.className='seal-wrap hn-hanko';
  w.innerHTML=`<div class="hk-box">${img(main,'hk-main')}${stamp?img(stamp,'hk-stamp'):''}</div><div class="hk-t">${esc(title)}</div><div class="hk-s">${esc(sub||'')}</div><button class="btn" style="max-width:260px">Continuer</button>`;
  document.body.appendChild(w);try{navigator.vibrate&&navigator.vibrate([10,60,20])}catch(e){}if(window.petals)setTimeout(()=>petals(22),350);
  w.querySelector('button').onclick=()=>{w.style.transition='opacity .3s';w.style.opacity=0;setTimeout(()=>w.remove(),300)}};
const ax=window.addXP;window.addXP=function(n){const a=rangOf(S.xp).r[1];const r=ax.apply(this,arguments);const b=rangOf(S.xp).r[1];
  if(a!==b){const i=NOC.rangs.findIndex(x=>x[1]===b);setTimeout(()=>hanko('rang-'+i,'ok-rang','Nouveau rang : '+b,'Ton jardin grandit. Chun est fière de toi.'),900)}return r};

/* ---- Voyage : la carte illustrée ---- */
/* Écarte les étapes trop proches (Tokyo, Kyoto) pour qu'on puisse les lire et les toucher : au moins 8 % de la largeur entre deux ronds */
window.HN_SPREAD=window.HN_SPREAD||function(P,min){min=min||8;const Q=P.map(p=>[p[0],p[1]*1.777]);
  for(let t=0;t<400;t++){let moved=false;for(let i=0;i<Q.length;i++)for(let j=i+1;j<Q.length;j++){let dx=Q[j][0]-Q[i][0],dy=Q[j][1]-Q[i][1],d=Math.hypot(dx,dy);if(d>=min-.05)continue;if(d<.01){dx=.1;dy=.1;d=.14}
    const m=(min-d)/2/d;Q[i][0]-=dx*m;Q[i][1]-=dy*m;Q[j][0]+=dx*m;Q[j][1]+=dy*m;moved=true}if(!moved)break}
  return Q.map(q=>[+Math.max(5,Math.min(95,q[0])).toFixed(2),+(q[1]/1.777).toFixed(2)])};
const PIN=HN_SPREAD([[75.5,61],[77,58.8],[73.4,62.6],[70.4,60.6],[68,56.8],[64,63.6],[57.6,63.4],[55.2,68.4],[51.2,67.6],[49.2,66.2],[50.4,64.2],[46.8,64.4],[46,67.6],[41.4,66.4],[25.6,69.8],[28.6,67.4],[48.6,70.6],[52.4,60.4],[74,57],[72,26.4]]);
window.HN_PIN=PIN;
const vy=R.voyage;R.voyage=function(){const r=vy.apply(this,arguments);try{const rt=view.querySelector('.route');if(rt){const v=S.hn.v;
  const pins=PIN.map(([x,y],i)=>`<button class="pin ${i<v?'ok':''} ${i===v?'next':''}" style="left:${x}%;top:${y}%" ${i<v?`onclick="voyStop(${i})"`:''} aria-label="Étape ${i+1}">${i+1}</button>`).join('');
  const cur=PIN[Math.min(v,PIN.length-1)];
  rt.outerHTML=`<div class="jmap"><div class="jin">${img('carte-japon','jbg','Carte du Japon')}<svg class="jroute" viewBox="0 0 100 177.7" preserveAspectRatio="none"><polyline points="${PIN.map(([x,y])=>x+','+(y*1.777)).join(' ')}"/></svg>${pins}${img('obj-train','jtrain')}</div><div class="jchun">${img('chun-voyageur')}</div></div>`;
  const t=view.querySelector('.jtrain');t.style.left=cur[0]+'%';t.style.top=cur[1]+'%'}}catch(e){console.error(e)}return r};
const vs=window.voyStop;if(vs)window.voyStop=function(i,fresh){const r=vs.apply(this,arguments);if(fresh&&window.chunPop)setTimeout(()=>chunPop('ticket',2200),400);return r};

/* ---- Omikuji et parcours : un peu de décor ---- */
const sg=R.sagesse;if(sg)R.sagesse=function(){const r=sg.apply(this,arguments);const h=view.querySelector('h2');if(h)h.insertAdjacentHTML('beforebegin',img('obj-arbre','hd-art'));return r};
const pc=R.parcours;if(pc)R.parcours=function(){const r=pc.apply(this,arguments);const h=view.querySelector('h2');if(h&&!view.querySelector('.hd-art'))h.insertAdjacentHTML('beforebegin',img('chun-pinceau','hd-art'));return r};
// L'accueil a été affiché avant le chargement des illustrations : on le redessine
if(document.body.dataset.scr==='home'||typeof cur!=='undefined'&&cur==='home')R.home();
})();
