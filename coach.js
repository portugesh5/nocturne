// Hanami — le coach : apprentissage adapté à l'évolution de Fabienne.
// Niveau par domaine, précision récente, tendance, plan du jour, révisions espacées des leçons validées.
"use strict";
(function(){
const P=window.PARC;if(!P)return;
const C=P.COURSES,CIDS=Object.keys(C);
S.st=S.st||{};S.parc.rev=S.parc.rev||{};
const DAY=864e5;
const dnum=s=>Math.floor(new Date(s+'T12:00:00').getTime()/DAY);
const ago=s=>s?dnum(today())-dnum(s):999;
const INTV=[3,7,15,30,60];

/* Leçons validées avant cette version : on les inscrit aux révisions. */
CIDS.forEach(c=>P.levels(c).forEach(l=>P.done(c,l).forEach(i=>{const k=P.K(c,l)+'-'+i;if(!S.parc.rev[k])S.parc.rev[k]={d:today(),n:0}})));save();

/* ---------- Mesures ---------- */
window.mastery=function(c){const o=S.st[c];if(!o||o.r.length<8)return null;return o.r.reduce((a,b)=>a+b,0)/o.r.length};
function weekAcc(c,from,to){const o=S.st[c];if(!o)return null;let a=0,n=0;Object.entries(o.h).forEach(([d,v])=>{const g=ago(d);if(g>=from&&g<to){a+=v[0];n+=v[1]}});return n>=5?a/n:null}
function trend(c){const a=weekAcc(c,0,7),b=weekAcc(c,7,14);return a==null||b==null?null:Math.round((a-b)*100)}
function lastSeen(c){const o=S.st[c];let l=o&&o.last;P.levels(c).forEach(lv=>P.done(c,lv).forEach(i=>{const r=S.parc.rev[P.K(c,lv)+'-'+i];if(r&&(!l||r.d>l))l=r.d}));return l}
function weakOf(c){return (S.weak||[]).filter(w=>(w.src||'').startsWith(C[c].n)).length}
const STAGES={en:['Débutante','Débutante','Intermédiaire','Intermédiaire','Avancée'],nl:['Débutante','Débutante','Intermédiaire','Intermédiaire','Avancée'],nu:['Débutante','Intermédiaire','Avancée'],me:['Débutante','Intermédiaire'],cy:['Débutante','Intermédiaire','Avancée']};
function stage(c){const L=P.levels(c);const i=P.curLevel(c);const all=P.examOK(c,L[L.length-1]);return all?'Experte':(STAGES[c]||[])[i]||'Débutante'}
function curInfo(c){const L=P.levels(c);const i=P.curLevel(c);const l=L[i];const les=P.lessonsOf(c,l);const d=P.done(c,l);let next=-1;if(les)for(let j=0;j<les.length;j++)if(!d.includes(j)){next=j;break}return{l,les,d,next,all:les&&d.length>=les.length,ok:P.examOK(c,l)}}

/* ---------- Révisions espacées ---------- */
function dueRev(){return Object.entries(S.parc.rev).filter(([k,r])=>ago(r.d)>=INTV[Math.min(r.n,INTV.length-1)]).map(([k])=>k)}
function parseKey(k){const m=k.match(/^(\w+)-(.+)-(\d+)$/);return m?{c:m[1],l:m[2],i:+m[3]}:null}

/* ---------- Plan du jour ---------- */
function plan(){const out=[];
  CIDS.forEach(c=>{const x=curInfo(c);if(x.les&&x.all&&!x.ok&&!P.examToday(c,x.l))out.push({p:100,ic:'🎓',t:`Tu es prête pour l'examen ${C[c].n} · ${P.lvlName(c,x.l)}`,s:'Relis la fiche récap 5 min, puis lance-toi.',a:`startExam('${c}','${x.l}')`})});
  const W=(S.weak||[]).length;if(W>=3){const top=CIDS.map(c=>[c,weakOf(c)]).sort((a,b)=>b[1]-a[1])[0];out.push({p:80+Math.min(W,15),ic:'🎯',t:`${W} points faibles à consolider`,s:top[1]?`Surtout en ${C[top[0]].n}. 10 questions, 4 min.`:'10 questions, 4 min.',a:'weakReview()'})}
  const due=dueRev();if(due.length)out.push({p:75,ic:'🔁',t:`Révision express · ${due.length} leçon${due.length>1?'s':''} à consolider`,s:'Ce que tu as validé revient juste avant que tu l\'oublies.',a:'revExpress()'});
  CIDS.forEach(c=>{const m=mastery(c),x=curInfo(c);if(m!=null&&m<.7&&x.d.length){const j=x.d[x.d.length-1];out.push({p:70,ic:'🌱',t:`${C[c].ic} ${C[c].n} : ta précision est à ${Math.round(m*100)} %`,s:`Reprends « ${x.les[j].t} » : les exercices s'adaptent, plus de reconnaissance et moins de pièges.`,a:`openLesson('${c}','${x.l}',${j})`})}});
  const started=CIDS.filter(c=>S.st[c]||P.levels(c).some(l=>P.done(c,l).length));
  CIDS.forEach(c=>{const x=curInfo(c);if(!x.les||x.next<0)return;const g=ago(lastSeen(c));const prog=started.includes(c);
    if(prog&&g<=6)out.push({p:60-x.next,ic:C[c].ic,t:`Continue ${C[c].n} : leçon ${x.next+1}/${x.les.length}`,s:`« ${x.les[x.next].t} » · ${P.lvlName(c,x.l)}`,a:`openLesson('${c}','${x.l}',${x.next})`});
    else if(prog)out.push({p:65,ic:'🍃',t:`${g} jours sans ${C[c].n}`,s:`Une petite leçon pour ne pas perdre le fil : « ${x.les[x.next].t} ».`,a:`openLesson('${c}','${x.l}',${x.next})`});
    else out.push({p:30,ic:C[c].ic,t:`Découvre ${C[c].n}`,s:`Première leçon : « ${x.les[0].t} ».`,a:`openLesson('${c}','${x.l}',0)`})});
  const seen=new Set();return out.sort((a,b)=>b.p-a.p).filter(x=>!seen.has(x.a)&&seen.add(x.a)).slice(0,3)}
window.coachPlan=plan;
window.planCard=function(home){const pl=plan();if(!pl.length)return '';
  return `<div class="card"><div class="chip">Ton plan du jour</div><div class="muted small" style="margin-bottom:4px">Choisi d'après tes résultats récents.</div>${pl.map(x=>`<div class="check"><div class="dot" style="border:none;font-size:18px">${x.ic}</div><div class="lbl"><b>${esc(x.t)}</b><div class="small muted">${esc(x.s)}</div></div><button onclick="${x.a}">Go</button></div>`).join('')}${home?`<button class="btn ghost" onclick="go('coach')">📈 Mon évolution</button>`:''}</div>`};

/* ---------- Écran « Mon évolution » ---------- */
R.coach=function(){
  V().innerHTML=`${backBtn()}<h2 style="font-size:30px">Mon évolution</h2><div class="muted small">Ton niveau dans chaque domaine, ta précision sur les 40 dernières réponses et ta tendance sur 7 jours. Les exercices s'ajustent tout seuls.</div>
  ${planCard(false)}
  ${CIDS.map(c=>{const x=curInfo(c);const m=mastery(c);const t=trend(c);const w=weakOf(c);const L=P.levels(c);const li=P.curLevel(c);
    const mode=m==null?'Calibrage en cours':m<.65?'Mode consolidation : plus d\'exercices de reconnaissance':m>=.88?'Mode défi : plus de phrases à construire et d\'écoute':'Mode équilibré';
    return `<div class="card"><div class="row" style="align-items:center"><h3>${C[c].ic} ${C[c].n}</h3><span class="chip" style="margin:0;flex:0 0 auto">${stage(c)}</span></div>
     <div class="muted small">${P.lvlName(c,x.l)} · niveau ${li+1}/${L.length}${x.les?` · ${x.d.length}/${x.les.length} leçons`:''}</div>
     <div class="prog"><i style="width:${m==null?0:Math.round(m*100)}%"></i></div>
     <div class="small">${m==null?'Fais quelques exercices pour mesurer ta précision.':`Précision <b>${Math.round(m*100)} %</b>`}${t!=null?` · ${t>0?'↗ +'+t:t<0?'↘ '+t:'→ stable'} pts vs semaine passée`:''}${w?` · 🎯 ${w} point${w>1?'s':''} faible${w>1?'s':''}`:''}</div>
     <div class="small muted" style="margin-top:4px">${mode}</div></div>`}).join('')}
  <button class="btn gold" onclick="go('parcours')">🎓 Mes parcours</button>`};

/* ---------- Révision express ---------- */
window.revExpress=function(){const due=shuffle(dueRev()).slice(0,4);if(!due.length){toast('Rien à réviser aujourd\'hui ✓');return}
  const exs=[],from=[];due.forEach(k=>{const q=parseKey(k);if(!q)return;const les=P.lessonsOf(q.c,q.l);if(!les||!les[q.i])return;const x=les[q.i];let e;
    if(C[q.c].lang){const pool=les.flatMap(y=>y.items);e=P.exercises(q.c,x.items,pool,3)}
    else e=shuffle(x.qz||[]).slice(0,3).map(z=>{const o=shuffle(z.o.map((t,k)=>k));return{type:'qcm',q:z.q,o:o.map(k=>z.o[k]),a:o.indexOf(z.a),e:z.e}});
    e.forEach(y=>{y._rk=k;y._c=q.c;exs.push(y)});from.push(`${C[q.c].ic} ${x.t}`)});
  const res={};
  V().innerHTML=`${backBtn('home','Accueil')}<div class="chip">Révision express</div><h2 style="font-size:26px">On consolide</h2><div class="muted small">${from.map(esc).join(' · ')}</div><div class="card" id="rz"></div>`;
  drill($('#rz'),shuffle(exs),{rc:1,label:'Révision',src:'Révision',onEach:(e,ok)=>{const r=res[e._rk]=res[e._rk]||[0,0];r[0]+=ok?1:0;r[1]++;
      const o=S.st[e._c]=S.st[e._c]||{r:[],h:{}};o.r.push(ok?1:0);if(o.r.length>40)o.r.shift();const t=today();o.h[t]=o.h[t]||[0,0];o.h[t][0]+=ok?1:0;o.h[t][1]++;o.last=t;
      if(!ok){const key=e.q||e.fr;S.weak=S.weak||[];if(!S.weak.find(x=>x.key===key))S.weak.push({key,ex:e,src:C[e._c].n+' (révision)',n:0})}save()},
    end:(s,n)=>{let up=0,back=0;Object.entries(res).forEach(([k,[a,b]])=>{const r=S.parc.rev[k];if(!r)return;if(a/b>=.67){r.n++;up++}else{r.n=0;back++}r.d=today()});addXP(s*2);save();
      $('#rz').innerHTML=`<h2>${s} / ${n}</h2><div class="muted">${up?`${up} leçon${up>1?'s':''} consolidée${up>1?'s':''} : elle${up>1?'s':''} reviendr${up>1?'ont':'a'} plus tard.`:''} ${back?`${back} à revoir bientôt, c'est normal : c'est comme ça que la mémoire se construit.`:''} +${s*2} 🌸</div><button class="btn" onclick="go('home')">Retour</button>`}})};

/* ---------- Le mot du coach après chaque série ---------- */
window.coachAfter=function(c,s,n){const m=mastery(c),t=trend(c);if(m==null)return '';
  const pct=Math.round(m*100);let msg;
  if(m>=.88)msg=`Précision ${pct} % en ${C[c].n} : je passe en mode défi, avec plus de phrases à construire.`;
  else if(m<.65)msg=`Précision ${pct} % en ${C[c].n} : je simplifie un peu les prochains exercices pour consolider. Tes erreurs sont dans tes points faibles.`;
  else msg=`Précision ${pct} % en ${C[c].n}${t!=null&&t>0?`, en hausse de ${t} point${t>1?"s":""} cette semaine 🌱`:''}. Continue comme ça.`;
  return `<div class="expl" style="margin-top:10px">📈 ${esc(msg)}</div>`};

/* Le plan aussi en haut de « Mes parcours » */
const rp=R.parcours;R.parcours=function(){rp.apply(this,arguments);const v=V();const d=document.createElement('div');d.innerHTML=planCard(false)+`<button class="btn ghost" onclick="go('coach')">📈 Mon évolution</button>`;const h=v.querySelector('h2');const after=h&&h.nextElementSibling;if(after)after.after(d);else v.prepend(d)};
})();
