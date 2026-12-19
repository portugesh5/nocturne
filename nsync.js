// Nocturne — lien avec Claude via un dépôt GitHub PRIVÉ (par défaut portugesh5/nocturne-data).
// L'appli écrit journal.json (la progression de Fabienne). Claude écrit status.json (son mot) que l'appli affiche.
// Le jeton reste uniquement sur le téléphone, jamais dans le dépôt public.
"use strict";
(function(){
const KEY='nocturne-sync';
const cfg=()=>{try{return JSON.parse(localStorage.getItem(KEY))||{}}catch(e){return{}}};
const setCfg=c=>{try{localStorage.setItem(KEY,JSON.stringify(c))}catch(e){}};
const enc=t=>btoa(unescape(encodeURIComponent(t)));
const dec=b=>decodeURIComponent(escape(atob(b.replace(/\n/g,''))));
function gh(path,opt){const c=cfg();opt=opt||{};return fetch(`https://api.github.com/repos/${c.repo}/contents/${path}`,Object.assign({},opt,{cache:'no-store',headers:Object.assign({Authorization:`Bearer ${c.token}`,Accept:'application/vnd.github+json'},opt.headers||{})}))}
async function getFile(p){const r=await gh(p);if(r.status===404)return null;if(!r.ok)throw new Error('GitHub '+r.status);const j=await r.json();return{sha:j.sha,text:dec(j.content)}}
async function putFile(p,text,sha,msg,tries){tries=tries||0;const r=await gh(p,{method:'PUT',body:JSON.stringify(Object.assign({message:msg,content:enc(text)},sha?{sha}:{}))});
  if((r.status===409||r.status===422)&&tries<2){const f=await getFile(p);return putFile(p,text,f&&f.sha,msg,tries+1)}if(!r.ok)throw new Error('GitHub '+r.status);return(await r.json()).content.sha}
let timer=null,busy=false,sha=null,again=false;
async function push(){const c=cfg();if(!c.token)return;if(busy){again=true;return}busy=true;again=false;
  try{if(!sha){const f=await getFile('journal.json');sha=f&&f.sha}const data=Object.assign({},S);delete data.claude;data._ts=Date.now();
    sha=await putFile('journal.json',JSON.stringify(data,null,1),sha,'journal : mise à jour depuis Nocturne');c.last=new Date().toISOString();delete c.err;setCfg(c)}
  catch(e){sha=null;c.err=e.message;setCfg(c)}finally{busy=false;if(again)schedule()}}
function schedule(){if(!cfg().token)return;clearTimeout(timer);timer=setTimeout(push,5000)}
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden'&&timer){clearTimeout(timer);timer=null;push()}});
// Chaque sauvegarde locale programme un envoi
const _save=window.save;window.save=function(){_save();schedule()};
// Poids : ce qui ne fait que grandir (roses gagnées, leçons, cartes)
function weight(x){const les=Object.values((x.parc&&x.parc.les)||{}).reduce((a,v)=>a+v.length,0);return (x.xp||0)+20*les+Object.keys(x.cards||{}).length}
async function start(){const c=cfg();if(!c.token)return;
  try{const j=await getFile('journal.json');if(j){sha=j.sha;const remote=JSON.parse(j.text);
      if(weight(remote)>weight(S)){const keep=JSON.parse(JSON.stringify(S));Object.keys(S).forEach(k=>delete S[k]);
        /* les champs par défaut restent si la copie en ligne ne les a pas */
        Object.keys(keep).forEach(k=>{if(!(k in remote))S[k]=keep[k]});Object.assign(S,remote);delete S._ts;_save();
        /* on ne coupe pas une leçon ou un jeu : l'accueil se redessine seulement s'il est affiché */
        if(typeof cur!=='undefined'&&cur==='home'&&typeof go==='function')go('home')}
      else if(weight(S)>weight(remote))schedule()}
    else schedule();
    const st=await getFile('status.json');if(st){S.claude=JSON.parse(st.text);_save();const h=document.getElementById('motclaude');if(h)h.outerHTML=motClaude()}
    delete c.err;setCfg(c)}catch(e){c.err=e.message;setCfg(c)}}
// Le mot de Claude sur l'accueil
window.motClaude=function(){const m=S.claude;if(!m||!m.mot)return '<div id="motclaude"></div>';return `<div class="card" id="motclaude"><div class="chip">Un mot pour toi</div><div class="letter" style="font-size:18px">${esc(m.mot)}</div>${m.updated?`<div class="muted small" style="margin-top:6px">${esc(m.updated)}</div>`:''}</div>`};
// Panneau de connexion (dans Mon bilan)
window.syncPanel=function(){const c=cfg();
  if(!c.token)return `<div class="card"><h3>🔗 Connecter Nocturne à Claude</h3><div class="muted small">Ta progression sera envoyée dans un dépôt GitHub privé, pour que Claude prépare la suite à ton rythme. Le jeton reste sur ce téléphone.</div>
    <input class="ans" id="srepo" style="font-size:14px;letter-spacing:0;text-transform:none;margin-top:10px" value="${esc(c.repo||'portugesh5/nocturne-data')}" autocomplete="off">
    <input class="ans" id="stok" type="password" style="font-size:14px;letter-spacing:0;text-transform:none;margin-top:8px" placeholder="Colle le jeton GitHub ici" autocomplete="off">
    <button class="btn" onclick="syncLink()">Connecter</button><div class="muted small" id="smsg" style="margin-top:6px"></div></div>`;
  return `<div class="card"><h3>🔗 Connectée à Claude ✓</h3><div class="muted small">${c.err?'⚠️ Synchro : '+esc(c.err):c.last?'Dernier envoi : '+new Date(c.last).toLocaleString('fr-BE'):'Envoi en attente'}</div><div class="row"><button class="btn ghost" onclick="syncNow()">Envoyer maintenant</button><button class="btn ghost" onclick="syncUnlink()">Déconnecter</button></div></div>`};
window.syncLink=async function(){const repo=$('#srepo').value.trim(),token=$('#stok').value.trim(),m=$('#smsg');if(!repo||!token){m.textContent='Il manque le dépôt ou le jeton.';return}m.textContent='Vérification…';
  try{const r=await fetch(`https://api.github.com/repos/${repo}`,{headers:{Authorization:`Bearer ${token}`,Accept:'application/vnd.github+json'}});if(!r.ok)throw new Error(r.status===404?'dépôt introuvable ou jeton sans accès':'erreur '+r.status);
    const j=await r.json();if(!j.private)throw new Error('ce dépôt est public : il doit être privé');setCfg({repo,token});await start();await push();toast('Nocturne est connectée à Claude 🔗');monBilan()}
  catch(e){m.textContent='Échec : '+e.message}};
window.syncNow=async function(){await push();toast(cfg().err?'Échec : '+cfg().err:'Progression envoyée ✓');monBilan()};
window.syncUnlink=function(){setCfg({repo:cfg().repo});toast('Déconnectée');monBilan()};
start();
})();
