/* recognize.js (2026-12-20, demandé par João) : « reconnaître plutôt que se souvenir » (heuristique de Nielsen).
   Dans les révisions, Fabienne retrouve d'abord D'OÙ vient la question, puis peut relire l'extrait d'origine après une erreur.
   1. Rappel de contexte discret au-dessus de la question (.rc-ctx) : icône du thème, source et quand (« Lu mardi dans Culture générale »,
      « Anglais A1 · leçon 3 « La famille » · réussie hier », « Paru dans Le monde du jour · vendredi 18 décembre »). Jamais la réponse.
   2. Après une erreur, un bouton doux « 🌸 Relire » qui déplie l'extrait d'origine : le fait de culture, l'actu (résumé + source),
      le paragraphe de la leçon le plus proche de la question.
   3. Langues (EN/NL) : « Relire » montre le point clé de la leçon et ses phrases, celle de la question surlignée, avec 🔊.
   Seulement là où on révise (opts.rc : Carnet, quiz d'hier, quiz de l'actu, révision express, points faibles).
   Mémoire des dates : localStorage « hn_reco » {s:{id:date}} (jamais dans S). Aucune récompense ne change. */
(function(){
"use strict";
const LS='hn_reco';
const E=t=>typeof esc==='function'?esc(t):String(t==null?'':t);
const mem=()=>{try{return JSON.parse(localStorage.getItem(LS)||'{}')||{}}catch(e){return {}}};
const put=f=>{try{const m=mem();m.s=m.s||{};f(m.s);const k=Object.keys(m.s);if(k.length>800)k.slice(0,k.length-800).forEach(x=>delete m.s[x]);localStorage.setItem(LS,JSON.stringify(m))}catch(e){}};
const seen=id=>(mem().s||{})[id]||null;
const P=()=>window.PARC;
const LG=()=>typeof LANGS!=='undefined'?LANGS:{};

/* « hier », « mardi », « le 12 décembre » */
function when(d){if(!d)return '';const t=today();if(d===t)return "aujourd'hui";if(d===addDays(t,-1))return 'hier';
  const n=Math.round((Date.parse(t+'T12:00:00')-Date.parse(d+'T12:00:00'))/864e5);
  try{const x=new Date(d+'T12:00:00');if(n>0&&n<7)return x.toLocaleDateString('fr-BE',{weekday:'long'});return 'le '+x.toLocaleDateString('fr-BE',{day:'numeric',month:'long'})}catch(e){return d}}

/* ---------- 0. On note quand elle a vu les choses ---------- */
const ac=window.addCard;
if(typeof ac==='function'&&!ac._rc){const w=function(id){try{if(!S.cards[id])put(s=>{s[id]=today()})}catch(e){}return ac.apply(this,arguments)};w._rc=1;window.addCard=w}
function markCul(){try{if(S.cul&&S.cul.date&&S.cul.ids)put(s=>S.cul.ids.forEach(i=>{if(!s['c:'+i])s['c:'+i]=S.cul.date}))}catch(e){}}
if(typeof R.cul==='function'){const f=R.cul;R.cul=function(){const r=f.apply(this,arguments);markCul();return r}}

/* ---------- 1. Retrouver l'origine d'une question ---------- */
const tags=new WeakMap();
window.rcTag=(q,c)=>{if(q&&typeof q==='object')tags.set(q,c);return q};
let IX=null;
function index(){if(IX)return IX;IX={};const p=P();
  (NOC.culture||[]).forEach((f,i)=>{if(f.q&&!IX['c|'+f.q])IX['c|'+f.q]={k:'cul',i}});
  (NOC.nutrition||[]).forEach((f,i)=>{if(f.q&&!IX['n|'+f.q])IX['n|'+f.q]={k:'nut',i}});
  if(p)Object.keys(p.COURSES).forEach(c=>p.levels(c).forEach(l=>{const L=p.lessonsOf(c,l);if(!L)return;
    L.forEach((x,j)=>{const o={k:'les',c,l,j};
      if(p.COURSES[c].lang){const t=c==='en'?1:2;(x.items||[]).forEach((it,k)=>{const key=c+'|'+it[t];if(!IX[key])IX[key]=Object.assign({hit:k},o)});
        const G=((NOC.gq||{})[l]||[])[j];((G&&G[c])||[]).forEach(z=>{if(!IX['g|'+c+'|'+z.q])IX['g|'+c+'|'+z.q]=o})}
      else (x.qz||[]).forEach(z=>{if(!IX['q|'+z.q])IX['q|'+z.q]=o})})}));
  return IX}
function origin(q){const t=tags.get(q);if(t)return t;const X=index();if(!q)return null;
  if(q.l&&(q.say||q.ans)){const o=X[q.l+'|'+(q.say||q.ans)];if(o)return o}
  if(q.q){for(const c of ['en','nl']){const o=X['g|'+c+'|'+q.q];if(o)return o}
    return X['q|'+q.q]||X['c|'+q.q]||X['n|'+q.q]||null}
  return null}

/* ---------- 2. La ligne de contexte ---------- */
function ctxOf(q){const o=origin(q);if(!o)return null;const p=P();
  if(o.k==='cul'){const f=NOC.culture[o.i];const d=seen('c:'+o.i);return{ic:'📜',t:`Culture générale · ${f.c}`,w:d?`lu ${when(d)}`:''}}
  if(o.k==='nut'){const f=NOC.nutrition[o.i];const d=seen('n:'+o.i);return{ic:'🌿',t:`Corps & nutrition · questions du jour${f.n?' · niveau '+f.n:''}`,w:d?`vue ${when(d)}`:''}}
  if(o.k==='actu')return{ic:o.ic||'🗞️',t:`Le monde du jour${o.tab?' · '+o.tab:''}`,w:o.d?`paru ${when(o.d)}`:''};
  if(o.k==='les'&&p&&p.COURSES[o.c]){const C=p.COURSES[o.c],L=p.lessonsOf(o.c,o.l),x=L&&L[o.j];if(!x)return null;
    const r=((S.parc&&S.parc.rev)||{})[p.K(o.c,o.l)+'-'+o.j];const nm=C.lang?`${C.n} ${o.l}`:C.n;
    return{ic:C.ic,t:`${nm} · leçon ${o.j+1} « ${x.t} »`,w:r&&r.d?`${r.n?'révisée':'réussie'} ${when(r.d)}`:''}}
  return null}
window.rcHead=function(q,opts){if(!opts||!opts.rc)return '';const c=ctxOf(q);if(!c)return '';
  return `<div class="rc-ctx" title="D'où vient cette question"><span class="rc-ic" aria-hidden="true">${c.ic}</span><span class="rc-t">${E(c.t)}${c.w?`<small> · ${E(c.w)}</small>`:''}</span></div>`};

/* ---------- 3. « 🌸 Relire » l'extrait d'origine ---------- */
const words=s=>String(s||'').replace(/<[^>]+>/g,' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').split(/[^a-z0-9%]+/).filter(w=>w.length>3);
function bestParas(paras,q){const ans=q.o&&q.o[q.a];const A=new Set(words(ans)),Q=new Set(words(q.q));
  const sc=paras.map((p,i)=>{const W=words(p);let s=0;W.forEach(w=>{if(A.has(w))s+=3;else if(Q.has(w))s+=1});return{i,s}}).sort((a,b)=>b.s-a.s);
  const top=sc.filter(x=>x.s>0).slice(0,2).map(x=>x.i).sort((a,b)=>a-b);return top.length?top:[0]}
function extract(q){const o=origin(q);if(!o)return '';const p=P();
  if(o.k==='cul'){const f=NOC.culture[o.i];return `<div class="chip">${E(f.c)}</div><p>${E(f.t)}</p>`}
  if(o.k==='actu'){const it=o.it||{};return `<b>${E(it.t)}</b><p>${E(it.s)}</p>${it.src&&it.src.u?`<a class="actu-src" href="${E(it.src.u)}" target="_blank" rel="noopener">Source : ${E(it.src.n||'lien')} ↗</a>`:''}`}
  if(o.k==='les'&&p&&p.COURSES[o.c]){const C=p.COURSES[o.c],x=(p.lessonsOf(o.c,o.l)||[])[o.j];if(!x)return '';
    if(C.lang){const t=o.c==='en'?1:2,v=(LG()[o.c]||{}).v||'';
      return `<div class="chip">Le point clé · ${E(x.t)}</div><p>${E((x.g||{})[o.c]||'')}</p><div class="rc-ph">${(x.items||[]).map((it,k)=>`<div class="rc-li${k===o.hit?' rc-hit':''}"><small>${E(it[0])}</small><span class="say">${E(it[t])}</span><button class="iconbtn rc-say" data-say="${E(it[t])}" data-v="${E(v)}" aria-label="Écouter">🔊</button></div>`).join('')}</div>`}
    const pa=x.x||[];if(!pa.length)return '';return `<div class="chip">${E(x.t)}</div>${bestParas(pa,q).map(i=>`<p>${pa[i]}</p>`).join('')}`}
  return ''}
window.rcMore=function(q,opts,good){if(good||!opts||!opts.rc)return '';const h=extract(q);if(!h)return '';
  return `<button class="rc-re" aria-expanded="false">🌸 Relire</button><div class="rc-box" hidden>${h}</div>`};
window.rcWire=function(el){const b=el&&el.querySelector('.rc-re');if(!b||b._rc)return;b._rc=1;const box=b.nextElementSibling;
  b.onclick=()=>{box.hidden=!box.hidden;b.setAttribute('aria-expanded',String(!box.hidden));b.classList.toggle('on',!box.hidden);if(!box.hidden)try{box.scrollIntoView({block:'nearest',behavior:'smooth'})}catch(e){}};
  box.querySelectorAll('.rc-say').forEach(s=>s.onclick=()=>{try{speak(s.dataset.say,s.dataset.v)}catch(e){}})};

/* ---------- 4. Carnet : la carte de langue dit d'où vient la phrase ---------- */
window.rcPhrase=function(id,p,l){const d=seen(id);const n=(LG()[l]||{}).n||l;
  return `<div class="rc-ctx"><span class="rc-ic" aria-hidden="true">${l==='en'?'🇬🇧':l==='nl'?'🇧🇪':'🌸'}</span><span class="rc-t">${E(n)} · phrases du jour${p.c?' · '+E(p.c):''}<small> · mise « à revoir »${d?' '+E(when(d)):''}</small></span></div>`};

window.RECO={when,origin,ctxOf,seen};
})();
