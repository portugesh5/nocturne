// Hanami : la Chine, troisième destination du voyage.
// Débloquée quand les 20 étapes de la Corée sont faites (S.hn.kr.v >= 20).
// État : S.hn.cn = {v: étapes faites, d: date du déblocage, fin: date de fin}, S.hn.dest = 'cn'.
// Chaque étape a son image p (cn-pc-p, cn-st-p) : l'ordre du trajet suit la carte, de Pékin à Hong Kong.
"use strict";
(function(){
/* ---------- Les 20 étapes (faits vérifiés) ---------- */
NOC.chine=[
{p:0,n:"Pékin · la Cité interdite",k:"故宫",i:"🏯",d:"Le palais des empereurs des dynasties Ming et Qing, achevé en 1420. Près de 1 000 bâtiments, interdits au peuple pendant cinq siècles.",sp:"Le canard laqué de Pékin, servi en fines tranches avec des crêpes, de la ciboule et une sauce sucrée.",f:"Les toits jaunes étaient réservés à l'empereur : le jaune était la couleur impériale.",w:["你好","nǐ hǎo","bonjour"]},
{p:1,n:"Pékin · le Temple du Ciel",k:"天坛",i:"⛩️",d:"Chaque hiver, l'empereur, « Fils du Ciel », venait y prier pour de bonnes récoltes. Le grand temple rond aux tuiles bleues est le symbole de Pékin.",sp:"Le jianbing, la crêpe du matin vendue dans la rue, garnie d'un œuf et d'une feuille croustillante.",f:"Le temple est rond et son enceinte du sud est carrée : pour les anciens Chinois, le ciel est rond et la terre est carrée.",w:["谢谢","xièxie","merci"]},
{p:2,n:"La Grande Muraille",k:"长城",i:"🧱",d:"Des murs construits et reconstruits pendant plus de deux mille ans pour protéger le nord du pays. Près de Pékin, elle serpente sur les crêtes des montagnes.",sp:"Les jiaozi, raviolis du nord de la Chine, que les familles préparent ensemble pour le Nouvel An.",f:"Contrairement à la légende, on ne la voit pas à l'œil nu depuis l'espace : elle est très longue, mais trop étroite.",w:["再见","zàijiàn","au revoir"]},
{p:3,n:"Pékin · le Palais d'été",k:"颐和园",i:"⛵",d:"Le jardin impérial au bord du lac Kunming. On s'y promène sous la Longue Galerie, 728 mètres de couloir couvert.",sp:"Le tanghulu, des fruits enrobés de sucre cuit et piqués sur une brochette.",f:"La Longue Galerie est décorée de plus de 14 000 peintures. Au bout du lac, un bateau en marbre qui ne naviguera jamais.",w:["好吃","hǎochī","c'est bon !"]},
{p:4,n:"Pékin · les hutong",k:"胡同",i:"🛺",d:"Les vieilles ruelles de Pékin, bordées de siheyuan, des maisons fermées autour d'une cour carrée. On les visite à pied ou en cyclo-pousse.",sp:"Le thé au jasmin, le préféré des Pékinois.",f:"Le mot hutong viendrait du mongol : un souvenir de l'époque où Pékin était la capitale de Kubilai Khan.",w:["茶","chá","thé"]},
{p:5,n:"Xi'an · l'armée de terre cuite",k:"兵马俑",i:"🗿",d:"Des milliers de soldats grandeur nature, enterrés il y a plus de 2 200 ans pour garder le tombeau du premier empereur de Chine.",sp:"Les nouilles biangbiang, larges comme une ceinture, dont le nom s'écrit avec un des caractères les plus compliqués du chinois.",f:"Elle a été découverte par hasard en 1974, par des paysans qui creusaient un puits.",w:["一 二 三","yī èr sān","un, deux, trois"]},
{p:6,n:"Xi'an · les remparts",k:"城墙",i:"🚲",d:"Les remparts du XIVe siècle entourent toujours la vieille ville : près de 14 km de tour, si larges qu'on y fait du vélo.",sp:"Le roujiamo, souvent appelé le « hamburger chinois » : un petit pain garni de viande mijotée.",f:"Xi'an était le point de départ de la Route de la soie, vers l'Asie centrale et l'Europe.",w:["自行车","zìxíngchē","vélo"]},
{p:7,n:"Xi'an · la Grande Pagode de l'oie sauvage",k:"大雁塔",i:"🛕",d:"Une pagode de briques construite en 652 pour garder les textes bouddhistes rapportés d'Inde par le moine Xuanzang.",sp:"Les jiaozi en forme de fleurs et d'animaux des restaurants de Xi'an.",f:"Le long voyage de Xuanzang a inspiré un grand roman chinois, La Pérégrination vers l'Ouest, avec son roi des singes.",w:["书","shū","livre"]},
{p:14,n:"Sichuan · Jiuzhaigou",k:"九寨沟",i:"💧",d:"Une vallée de lacs turquoise et de cascades dans les montagnes. Son nom veut dire « la vallée des neuf villages », des villages tibétains.",sp:"La tsampa, farine d'orge grillée des villages tibétains.",f:"L'eau est si claire qu'on voit les troncs d'arbres couchés au fond des lacs.",w:["九","jiǔ","neuf"]},
{p:12,n:"Chengdu · les pandas",k:"熊猫",i:"🐼",d:"La ville des pandas géants : au centre de recherche de Chengdu, on les voit grignoter du bambou dès le matin.",sp:"La fondue sichuanaise et le poivre du Sichuan, qui fait fourmiller les lèvres.",f:"En chinois, panda se dit xióngmāo : « ours-chat ».",w:["熊猫","xióngmāo","panda"]},
{p:13,n:"Leshan · le Grand Bouddha",k:"乐山大佛",i:"🙏",d:"Un Bouddha de 71 mètres sculpté dans une falaise, là où trois rivières se rejoignent. Il a fallu environ 90 ans pour le terminer, en 803.",sp:"Les tiandan bo bo ji, brochettes froides dans une huile pimentée, spécialité de Leshan.",f:"Un moine voulait que le Bouddha calme les courants dangereux qui renversaient les bateaux.",w:["大","dà","grand"]},
{p:17,n:"Lijiang · la vieille ville",k:"丽江",i:"🏘️",d:"Une ville de canaux et de maisons de bois au pied du mont du Dragon de jade, aux sommets enneigés. C'est le pays du peuple naxi.",sp:"Le baba de Lijiang, une galette dorée à la poêle.",f:"Les Naxi ont une écriture faite de petits dessins, le dongba, encore utilisée par quelques prêtres.",w:["雪","xuě","neige"]},
{p:15,n:"Guilin · la rivière Li",k:"漓江",i:"🛶",d:"On descend la rivière en radeau de bambou entre des pitons calcaires couverts de verdure, jusqu'à Yangshuo.",sp:"Les nouilles de riz de Guilin, servies dans un bouillon parfumé.",f:"Ce paysage est imprimé au dos du billet chinois de 20 yuans.",w:["水","shuǐ","eau"]},
{p:16,n:"Zhangjiajie",k:"张家界",i:"⛰️",d:"Des milliers de piliers de grès qui jaillissent de la forêt et de la brume. En 1982, c'est devenu le premier parc forestier national de Chine.",sp:"Le tujia baba, galette de riz gluant du peuple tujia.",f:"En 2010, l'un de ses piliers a été rebaptisé « montagne Alléluia d'Avatar », en hommage au film.",w:["云","yún","nuage"]},
{p:11,n:"Huangshan · les Montagnes jaunes",k:"黄山",i:"🌲",d:"Des pics de granit qui percent une mer de nuages, des pins tordus accrochés à la roche : le paysage des peintures chinoises.",sp:"Le thé Huangshan Maofeng, un thé vert cueilli sur ses pentes.",f:"Les pins de Huangshan poussent directement dans les fissures du granit, sans presque aucune terre.",w:["山","shān","montagne"]},
{p:10,n:"Hangzhou · le lac de l'Ouest",k:"西湖",i:"🌿",d:"Un lac de saules, de digues et de pagodes que les poètes chantent depuis mille ans.",sp:"Le thé Longjing, « puits du dragon », cueilli sur les collines autour du lac.",f:"Un proverbe dit : « Au ciel il y a le paradis, sur terre il y a Suzhou et Hangzhou ».",w:["龙","lóng","dragon"]},
{p:9,n:"Suzhou · les jardins",k:"苏州园林",i:"🌸",d:"Des jardins de lettrés où chaque fenêtre encadre un tableau : rochers, bassins, ponts courbés et portes en forme de lune.",sp:"Les gâteaux de Suzhou, petites pâtisseries délicates à la pâte de haricot.",f:"On appelle Suzhou « la Venise de l'Orient » à cause de ses canaux.",w:["花","huā","fleur"]},
{p:8,n:"Shanghai · le Bund",k:"外滩",i:"🌃",d:"Sur une rive, les vieux immeubles européens du Bund. En face, les gratte-ciel de Pudong, qui n'étaient presque que des champs il y a quarante ans.",sp:"Les xiaolongbao, petits raviolis remplis de bouillon : on les mord doucement pour ne pas se brûler.",f:"Shanghai veut dire « sur la mer ».",w:["上海","shànghǎi","sur la mer (Shanghai)"]},
{p:19,n:"Fujian · les tulou",k:"土楼",i:"🏰",d:"De grandes maisons rondes en terre où vivait tout un clan hakka, autour d'une cour centrale. Certaines comptent plusieurs centaines de pièces.",sp:"Le thé oolong du Fujian, comme le Tieguanyin.",f:"Leurs murs de terre peuvent dépasser un mètre d'épaisseur : frais l'été, doux l'hiver.",w:["家","jiā","maison, famille"]},
{p:18,n:"Hong Kong · le port",k:"香港",i:"⛴️",d:"Une forêt de gratte-ciel entre la mer et les montagnes. On traverse la baie de Victoria en ferry, comme les habitants.",sp:"Le dim sum : des dizaines de petites bouchées vapeur partagées autour du thé.",f:"Hong Kong veut dire « le port parfumé ».",w:["点心","diǎnxīn","dim sum"]}
];
NOC.chine.forEach(s=>s.col='#b8322a');

const H=()=>S.hn;
const I=f=>`img/${f}.webp`;
const img=(f,c,a)=>`<img class="${c||''}" src="${I(f)}" alt="${a||''}" loading="lazy" decoding="async">`;
const view=document.getElementById('view');
const CN=()=>H().cn;
const unlocked=()=>!!CN();
const inCn=()=>unlocked()&&H().dest==='cn';
const krDone=()=>!!(H().kr&&H().kr.v>=20);
const COST=i=>150+i*15;
const dispo=()=>S.xp-((S.kai&&S.kai.spent)||0);
function spend(n){S.kai=S.kai||{};S.kai.spent=(S.kai.spent||0)+n;save();hdr()}
function shut(w){w.style.transition='opacity .3s';w.style.opacity=0;setTimeout(()=>w.remove(),300)}
const whenFree=f=>{const t=()=>document.querySelector('.seal-wrap,.hn-env,#splash:not(.sp-out)')?setTimeout(t,800):f();t()};
// Étapes sur la carte (x %, y % de la hauteur), dans l'ordre du trajet
const PIN=HN_SPREAD([[67,35],[71.5,38.5],[64,30.5],[61,34],[73,33],[43.5,50],[48,53.5],[44,56],[24.5,54.5],[25.5,61],[21.5,67.5],[9,71],[55.5,75],[50.5,65],[77,63],[86,62],[84.5,58.3],[89.5,56],[76,77],[67,81.5]]);

/* ---------- Habillage chinois ---------- */
const M=new Date().getMonth()+1;
const SAISON=window.HN_SAISON||(M>=3&&M<=5?'printemps':M>=6&&M<=8?'ete':M>=9&&M<=11?'automne':'hiver');
window.cnDress=function(){const on=inCn();document.body.classList.toggle('cn',on);if(on)document.body.classList.remove('kr');
  const bg=document.getElementById('bgart');if(bg&&on){const k=bg.dataset.k||'accueil';bg.style.backgroundImage=`url(${I('cn-bg-'+k)})`}
  const se=document.querySelector('.season');if(se&&on)se.style.backgroundImage=`url(${I('saison-'+SAISON)})`;
  if(on)view.querySelectorAll('img.mcard').forEach(m=>{const x=/carte-(\d+)\.webp/.exec(m.getAttribute('src')||'');if(x&&!/cn-/.test(m.src))m.src=I('cn-carte-'+x[1])})};
new MutationObserver(()=>{if(inCn())cnDress()}).observe(document.body,{attributes:true,attributeFilter:['data-scr']});
new MutationObserver(()=>{if(inCn())cnDress()}).observe(view,{childList:true,subtree:true});
const hd=window.hnDest;window.hnDest=function(x){H().dest=x;save();if(x==='cn'){cnDress();R.voyage();scrollTo(0,0)}else{document.body.classList.remove('cn');hd(x)}};

/* ---------- Tampons chinois (vignettes dessinées) ---------- */
const sv=window.stampSVG;
window.stampSVG=function(o,size){const m=/^c(\d+)$/.exec(o.id||'');if(!m)return sv(o,size);size=size||96;
  const rot=((+m[1]*5)%9)-4;
  return `<span class="stimg cn${o.locked?' lk':''}" style="width:${size}px;height:${size}px;transform:rotate(${rot}deg)">${img(o.locked?'cn-st-cadre':'cn-st-'+m[1])}${o.locked?`<b style="font-size:${Math.round(size*.22)}px">?</b>`:''}</span>`};
const st=(s,locked)=>Object.assign({id:'c'+s.p,locked},s);

/* ---------- Une étape : tampon, carte postale, mot de mandarin ---------- */
window.cnStop=function(i,fresh){const s=NOC.chine[i];const w=document.createElement('div');w.className='seal-wrap hn-pop';
  w.innerHTML=`<div class="card" style="max-width:380px;width:100%;text-align:center"><div class="chip cnchip">${fresh?`Étape ${i+1} · tu es arrivée !`:`Chine · étape ${i+1}`}</div><div class="stamp-in">${stampSVG(st(s),120)}</div><h3>${esc(s.n)} <span class="cnk">${esc(s.k)}</span></h3>
  <div class="muted" style="margin:6px 0"><img class="pcard" src="${I('cn-pc-'+s.p)}" alt="Carte postale : ${esc(s.n)}" decoding="async">${esc(s.d)}
  <div class="expl" style="text-align:left;margin-top:10px">🥢 <b>Spécialité</b> : ${esc(s.sp)}<br>✨ <b>Le savais-tu ?</b> ${esc(s.f)}</div>
  <div class="krword cnword"><span class="kw-h">${esc(s.w[0])}</span><span class="kw-r">${esc(s.w[1])}</span><span class="kw-f">${esc(s.w[2])}</span><button class="kw-say" aria-label="Écouter">🔊</button></div></div>
  <button class="btn" id="cnok">Le coller dans mon carnet</button></div>`;
  document.body.appendChild(w);
  w.querySelector('.kw-say').onclick=()=>{try{const u=new SpeechSynthesisUtterance(s.w[0]);u.lang='zh-CN';u.rate=.75;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
  w.querySelector('#cnok').onclick=()=>shut(w);if(window.petals)setTimeout(()=>petals(12),500);
  if(fresh&&window.chunPop)setTimeout(()=>chunPop('ticket',2200),400)};

/* ---------- Cérémonie : la Chine est débloquée ---------- */
function cnUnlock(){if(unlocked()||!krDone())return;
  H().cn={v:0,d:today()};H().dest='cn';H().tk=(H().tk||0)+1;save();cnDress();
  const night=document.documentElement.classList.contains('night');
  const w=document.createElement('div');w.className='seal-wrap hn-pop krcere';
  w.innerHTML=`<div class="krc">${img(night?'cn-splash-night':'cn-splash-day','krc-bg')}<div class="krc-in">
   <div class="chip cnchip">Nouvelle destination débloquée</div><div class="krc-k cnk">中国</div><h3>Bienvenue en Chine !</h3>
   <div class="muted">Après le Japon et la Corée, Chun a sorti sa veste de soie rouge : 20 étapes de Pékin à Hong Kong, des tampons peints, des cartes postales et un mot de mandarin à chaque escale.</div>
   ${img('chun-lanterne','krc-chun','Chun avec une lanterne')}
   <div class="expl">🎁 Cadeau de bienvenue : un billet de train 🎫 pour ta première étape, Pékin. Et un nouveau thème s'ouvre en Corée et au Japon !</div>
   <button class="btn" id="cngo">Embarquer pour Pékin ✈️</button></div></div>`;
  document.body.appendChild(w);try{navigator.vibrate&&navigator.vibrate([20,80,20,80,40])}catch(e){}
  if(window.petals){petals(30);setTimeout(()=>petals(20),1200)}
  w.querySelector('#cngo').onclick=()=>{shut(w);go('voyage')}}
window.cnUnlock=cnUnlock;

function cnDone(){const w=document.createElement('div');w.className='seal-wrap hn-pop';
  w.innerHTML=`<div class="card" style="max-width:380px;width:100%;text-align:center"><div class="chip cnchip">Voyage accompli</div><div class="krc-k cnk">辛苦了</div><div class="muted small">« xīnkǔ le » : tu t'es donné du mal, bravo !</div><h3>Tu as traversé toute la Chine 🇨🇳</h3>
  ${img('chun-the','krc-chun','Chun boit son thé')}<div class="muted">De la Cité interdite au port de Hong Kong : 20 tampons dans ton carnet. Un nouveau thème s'ouvre dans chaque pays. Chun regarde déjà la carte du monde… ✈️</div><button class="btn" id="cnf">Admirer mon carnet</button></div>`;
  document.body.appendChild(w);if(window.petals)petals(30);w.querySelector('#cnf').onclick=()=>{shut(w);go('collection');setTimeout(()=>R.collection('cn'),30)}}

/* ---------- L'écran du voyage en Chine ---------- */
function cnVoyage(){const k=CN(),v=k.v,V0=NOC.chine,done=v>=V0.length,nx=V0[v],c=done?0:COST(v),d=dispo();
  const pins=PIN.map(([x,y],i)=>`<button class="pin ${i<v?'ok':''} ${i===v?'next':''}" style="left:${x}%;top:${y}%" ${i<v?`onclick="cnStop(${i})"`:''} aria-label="Étape ${i+1}">${i+1}</button>`).join('');
  const cur=PIN[Math.min(v,PIN.length-1)];
  V().innerHTML=`${window.hnTabs?hnTabs():''}<h2 style="font-size:30px;margin:6px 0 2px">Le voyage en Chine</h2><div class="muted small">De Pékin à Hong Kong, vingt étapes. Chacune t'offre un lieu, une spécialité, un mot de mandarin… et son tampon.</div>
  <div class="jmap cmap"><div class="jin">${img('cn-carte','jbg','Carte de la Chine')}<svg class="jroute" viewBox="0 0 100 177.7" preserveAspectRatio="none"><polyline points="${PIN.map(([x,y])=>x+','+(y*1.777)).join(' ')}"/></svg>${pins}<img class="jtrain" src="${I('cn-train')}" alt="" style="left:${cur[0]}%;top:${cur[1]}%"></div><div class="jchun">${img('chun-panda')}</div></div>
  ${done?`<div class="card" style="text-align:center"><h3>Tour de Chine accompli 🇨🇳</h3><div class="muted">Tu as traversé toute la Chine. La prochaine destination se prépare… ✈️</div></div>`:
  `<div class="card" style="text-align:center"><div class="chip cnchip">Prochaine étape · ${v+1}/20</div><h3>${esc(nx.n)}</h3><div style="opacity:.4;margin:6px auto;width:110px">${stampSVG(st(nx),110)}</div>
   <div class="rank">${c} 🌸</div><div class="muted small">Tu as ${d} pétale${d>1?'s':''}${H().tk?` · ${H().tk} billet${H().tk>1?'s':''} de train 🎫`:''}</div><div class="prog"><i style="width:${Math.min(100,d/c*100)}%"></i></div>
   <button class="btn" id="cgo" ${d<c?'disabled':''}>${d<c?'Encore '+(c-d)+' pétales':'Partir pour '+esc(nx.n.split(' · ')[0])}</button>
   ${H().tk?`<button class="btn gold" id="ctk">🎫 Utiliser un billet de train</button>`:`<div class="muted small" style="margin-top:8px">Chaque examen réussi t'offre un billet de train gratuit 🎫</div>`}</div>`}
  <div class="grid2"><button class="tile" onclick="go('collection');setTimeout(()=>R.collection('cn'),30)"><div class="ic">📮</div><div><b>Mon carnet</b><span>${v} tampons de Chine</span></div></button><button class="tile" onclick="go('sagesse')"><div class="ic">🎴</div><div><b>Omikuji</b><span>${Object.keys(H().om).length}/${NOC.sagesse.length} sagesses</span></div></button></div>
  ${v?`<div class="card"><h3>Étapes visitées</h3>${V0.slice(0,v).map((s,i)=>`<div class="check done" style="cursor:pointer" onclick="cnStop(${i})"><div class="dot">✓</div><div class="lbl">${i+1}. ${esc(s.n)} <span class="muted small">· ${esc(s.w[0])}</span></div></div>`).reverse().join('')}</div>`:''}
  ${window.krWorld?krWorld():''}`;
  let go1=0;const arrive=()=>{if(go1++)return;k.v=v+1;if(k.v>=V0.length)k.fin=today();save();cnStop(v,true);setTimeout(()=>R.voyage(),50);if(k.v>=V0.length)setTimeout(()=>whenFree(cnDone),1800)};
  const g=$('#cgo');if(g)g.onclick=()=>{if(go1||dispo()<c)return;spend(c);arrive()};
  const t=$('#ctk');if(t)t.onclick=()=>{if(go1||!H().tk)return;H().tk--;save();arrive()}}
const vy=R.voyage;R.voyage=function(){if(inCn())return cnVoyage();return vy.apply(this,arguments)};

/* ---------- Le carnet : un onglet Chine ---------- */
const col=R.collection;R.collection=function(tab){const cn=tab==='cn'&&unlocked();const r=col.call(this,cn?'voyage':tab);try{if(unlocked()){
  const tb=view.querySelector('.tabs');if(tb){const b=[...tb.children].find(x=>x.textContent==='Corée')||tb.children[0];b.insertAdjacentHTML('afterend',`<button class="${cn?'on':''}" style="flex:0 0 auto;padding:8px 12px" onclick="R.collection('cn')">Chine</button>`);if(cn)tb.children[0].classList.remove('on')}
  if(cn){const v=CN().v;view.querySelector('.stampgrid').innerHTML=NOC.chine.map((s,i)=>`<button class="stampcell" ${i<v?`onclick="cnStop(${i})"`:''}>${stampSVG(st(s,i>=v),84)}<span>${i<v?esc(s.n.split(' · ').pop()):'?'}</span></button>`).join('')}
  const m=view.querySelector('h2+.muted.small');const x=/^(\d+) \/ (\d+)/.exec(m?m.textContent:'');if(x){const have=+x[1]+CN().v,tot=+x[2]+NOC.chine.length;m.textContent=`${have} / ${tot} tampons collectés`;const p=view.querySelector('.prog i');if(p)p.style.width=(have/tot*100)+'%'}}}catch(e){console.error(e)}return r};

/* ---------- Accueil : le billet pour Pékin ---------- */
const hm=R.home;R.home=function(){const r=hm.apply(this,arguments);try{if(unlocked()&&CN().v===0&&!view.querySelector('.cnhome')){
  const h=view.querySelector('h2,.card');if(h)h.insertAdjacentHTML('beforebegin',`<button class="card krhome cnhome" onclick="hnDest('cn');go('voyage')">${img('cn-billet','krt-img')}<div><b>Ton billet pour Pékin t'attend 🇨🇳</b><div class="muted small">Ta première étape en Chine est offerte.</div></div></button>`)}}catch(e){}return r};

/* ---------- Corée déjà finie avant cette mise à jour : on annonce la Chine ---------- */
if(krDone()&&!unlocked())setTimeout(()=>whenFree(cnUnlock),2500);
if(inCn()){cnDress();if(document.body.dataset.scr==='voyage')R.voyage()}
})();
