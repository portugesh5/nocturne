// Hanami : la Corée, deuxième destination du voyage.
// Débloquée automatiquement quand les 20 étapes du Japon sont faites (S.hn.v >= 20).
// État : S.hn.kr = {v: étapes faites, d: date du déblocage, fin: date de fin}, S.hn.dest = 'jp' | 'kr'.
"use strict";
(function(){
/* ---------- Les 20 étapes (faits vérifiés) ---------- */
NOC.coree=[
{n:"Séoul · Gyeongbokgung",k:"경복궁",i:"🏯",d:"Le plus grand des cinq palais royaux de Séoul, construit en 1395 au début de la dynastie Joseon. Devant sa porte, la relève de la garde se fait en costumes d'époque.",sp:"Le tteokbokki, petits bâtons de gâteau de riz. Sa version la plus ancienne, douce et à la sauce soja, se servait à la cour royale.",f:"Si tu portes un hanbok, la tenue traditionnelle, l'entrée des palais de Séoul est gratuite.",w:["안녕하세요","annyeonghaseyo","bonjour"]},
{n:"Séoul · Bukchon",k:"북촌",i:"🏘️",d:"Des centaines de hanok, les maisons traditionnelles aux toits de tuiles courbes, serrées entre deux palais. Des familles y vivent encore : on s'y promène à voix basse.",sp:"Le bingsu, une montagne de glace pilée au lait, garnie de haricots rouges sucrés et de fruits.",f:"Le sol des hanok est chauffé par en dessous : c'est l'ondol, un chauffage par le sol utilisé en Corée depuis l'Antiquité. Voilà pourquoi on y retire ses chaussures.",w:["감사합니다","gamsahamnida","merci"]},
{n:"Séoul · Namsan",k:"남산",i:"🗼",d:"La tour N Séoul veille sur la ville du haut de la colline Namsan. Les amoureux accrochent des cadenas aux grilles de la terrasse.",sp:"Le donkatsu, la grande escalope panée, spécialité des petits restaurants au pied de la colline.",f:"Namsan veut dire « la montagne du sud » : elle gardait le palais royal de ce côté-là.",w:["사랑해","saranghae","je t'aime"]},
{n:"Séoul · Changdeokgung",k:"창덕궁",i:"🪷",d:"Ce palais classé à l'UNESCO cache le Jardin secret, où les rois venaient lire, pêcher et écrire des poèmes au bord d'un étang de lotus.",sp:"Le sikhye, une boisson sucrée au riz, servie bien fraîche.",f:"Au lieu d'aplanir la colline, les architectes ont suivi ses courbes : le palais devait respecter la nature.",w:["예뻐요","yeppeoyo","c'est joli"]},
{n:"Suwon",k:"수원",i:"🏰",d:"La forteresse de Hwaseong, bâtie entre 1794 et 1796 par le roi Jeongjo, enlace la ville de près de 6 km de remparts.",sp:"Le galbi de Suwon, de grandes côtes de bœuf marinées puis grillées.",f:"Les plans de sa construction ont été notés avec tant de détails qu'ils ont servi à la reconstruire après la guerre de Corée.",w:["네 · 아니요","ne · aniyo","oui · non"]},
{n:"Nami",k:"남이섬",i:"🌳",d:"Une petite île en forme de demi-lune sur la rivière, célèbre pour ses longues allées de grands arbres. Pour rire, elle s'est proclamée « république », avec son propre passeport.",sp:"Le dakgalbi de la ville voisine de Chuncheon : du poulet épicé sauté au chou sur une grande plaque.",f:"L'île est devenue célèbre dans toute l'Asie grâce à un feuilleton romantique tourné sous ses arbres, « Winter Sonata », en 2002.",w:["나무","namu","arbre"]},
{n:"Seoraksan",k:"설악산",i:"⛰️",d:"Des pics de granit, des cascades et le temple Sinheungsa, gardé par un grand Bouddha de bronze assis.",sp:"Le gamja-jeon, une galette de pommes de terre, spécialité de cette région de montagne.",f:"Seorak veut dire à peu près « les rochers de neige » : la neige reste longtemps sur ses sommets.",w:["산","san","montagne"]},
{n:"Gangneung",k:"강릉",i:"☕",d:"Une ville au bord de la mer de l'Est devenue la capitale du café en Corée : la rue des cafés d'Anmok fait face à la plage.",sp:"Le chodang sundubu, un tofu tout doux caillé à l'eau de mer.",f:"Gangneung a accueilli les épreuves sur glace des Jeux olympiques d'hiver de 2018.",w:["커피","keopi","café"]},
{n:"Andong · Hahoe",k:"하회",i:"🎭",d:"Un village classé à l'UNESCO où la rivière fait une boucle autour des maisons au toit de chaume ou de tuiles. On y joue encore une très vieille danse masquée.",sp:"Le jjimdak d'Andong, du poulet braisé aux légumes et aux nouilles transparentes.",f:"Hahoe veut dire « la rivière qui tourne autour ».",w:["집","jip","maison"]},
{n:"Gyeongju · Bulguksa",k:"불국사",i:"🛕",d:"Un temple bouddhiste du VIIIe siècle, avec ses escaliers de pierre en forme de ponts et deux pagodes célèbres, classé à l'UNESCO.",sp:"Le pain de Gyeongju, un petit gâteau rond fourré aux haricots rouges.",f:"Gyeongju a été la capitale du royaume de Silla pendant près de mille ans. On la surnomme « le musée sans murs ».",w:["절","jeol","temple"]},
{n:"Gyeongju · Cheomseongdae",k:"첨성대",i:"✨",d:"Une tour de pierre du VIIe siècle, considérée comme le plus ancien observatoire astronomique encore debout en Asie de l'Est.",sp:"Le ssambap : du riz et plein de petits plats qu'on enroule dans des feuilles de salade.",f:"Elle compte environ 362 pierres : certains y voient les jours de l'année lunaire.",w:["별","byeol","étoile"]},
{n:"Boseong",k:"보성",i:"🍵",d:"Des collines couvertes de théiers taillés en longues vagues vertes : c'est la première région de thé vert de Corée.",sp:"Le nokcha, le thé vert, qu'on y goûte aussi en glace et en pâtisserie.",f:"Les premières feuilles du printemps sont les plus tendres : ce sont elles qui donnent le thé le plus doux.",w:["차","cha","thé"]},
{n:"Jeonju",k:"전주",i:"🍲",d:"Un village de plus de 700 hanok et la patrie du bibimbap. L'UNESCO l'a nommée ville créative de la gastronomie.",sp:"Le bibimbap de Jeonju : du riz, des légumes de toutes les couleurs, un jaune d'œuf et la sauce pimentée gochujang.",f:"Bibimbap veut dire tout simplement « riz mélangé ».",w:["맛있어요","masisseoyo","c'est délicieux"]},
{n:"Busan · Gamcheon",k:"감천",i:"🎨",d:"Un village de maisons pastel accrochées à la colline, devenu une galerie d'art à ciel ouvert. On y cherche les sculptures cachées dans les ruelles.",sp:"Le ssiat hotteok, une crêpe sucrée fourrée de graines grillées, la gourmandise des rues de Busan.",f:"On le surnomme souvent « le Machu Picchu de Busan ».",w:["색깔","saekkal","couleur"]},
{n:"Busan · Haeundae",k:"해운대",i:"🏖️",d:"La plage la plus célèbre de Corée, bordée de tours. Chaque hiver, des courageux s'y baignent pour le festival de l'ours polaire.",sp:"Le dwaeji gukbap, une soupe de porc au riz : le plat réconfort de Busan.",f:"La plage porte le nom de plume d'un lettré d'il y a plus de mille ans, Choi Chi-won, qui aimait ce rivage.",w:["바다","bada","mer"]},
{n:"Busan · Jagalchi",k:"자갈치",i:"🐙",d:"Le plus grand marché aux poissons de Corée. On choisit son poisson en bas, on le fait préparer et on le mange à l'étage.",sp:"Le hoe, du poisson cru tranché fin, à rouler dans une feuille avec un peu de sauce.",f:"Le slogan du marché, c'est « Oiso, boiso, saiso » en dialecte de Busan : « Venez, regardez, achetez ! »",w:["물고기","mulgogi","poisson"]},
{n:"Tongyeong",k:"통영",i:"⛵",d:"Un port entouré d'îles innombrables, qu'on surnomme « la Naples de Corée ».",sp:"Le chungmu gimbap : de petits rouleaux de riz nature, servis avec du calmar épicé et du radis.",f:"En 1592, tout près d'ici, l'amiral Yi Sun-sin a remporté une grande bataille navale. On le connaît aussi pour ses bateaux-tortues couverts de piques.",w:["배","bae","bateau (et aussi poire, et ventre !)"]},
{n:"Jeju · Seongsan",k:"성산",i:"🌅",d:"Un cratère de volcan surgi de la mer il y a environ 5 000 ans. On le gravit en une demi-heure pour voir le soleil se lever.",sp:"Le porc noir de Jeju, grillé au barbecue.",f:"Son nom complet, Seongsan Ilchulbong, veut dire « le pic du lever du soleil ».",w:["해","hae","soleil"]},
{n:"Jeju · Haenyeo",k:"해녀",i:"🤿",d:"Les haenyeo sont des plongeuses qui pêchent sans bouteille, en retenant leur souffle, souvent bien après 70 ans. Leur culture est inscrite au patrimoine immatériel de l'UNESCO.",sp:"Le jeonbok-juk, une bouillie de riz aux ormeaux, les coquillages qu'elles pêchent.",f:"Elles sifflent en remontant à la surface : c'est le sumbisori, leur façon de reprendre leur souffle.",w:["할머니","halmeoni","grand-mère"]},
{n:"Jeju · Hallasan",k:"한라산",i:"🌋",d:"Le plus haut sommet de Corée du Sud, 1 947 m : un volcan endormi qui garde un lac dans son cratère.",sp:"Les mandarines de Jeju et la hallabong, une grosse mandarine coiffée d'un petit chapeau.",f:"Le lac du cratère s'appelle Baengnokdam, « le lac du cerf blanc » : selon la légende, des immortels venaient y faire boire des cerfs blancs.",w:["꽃","kkot","fleur"]}];
NOC.coree.forEach(s=>s.col='#4f8a78');
// Une phrase en plus (w2), affichée sous le mot de l'étape quand elle existe.
[["예뻐요","yeppeoyo","c'est joli"],["안녕히 계세요","annyeonghi gyeseyo","au revoir (à quelqu'un qui reste)"],["같이 가요","gachi gayo","allons-y ensemble"],["아름다워요","areumdawoyo","c'est magnifique"]].forEach((w,i)=>{if(NOC.coree[i])NOC.coree[i].w2=w});
// Étapes 5 à 8 (Suwon, Nami, Seoraksan, Gangneung).
[["맛있게 드세요","masitge deuseyo","bon appétit"],["천천히","cheoncheonhi","doucement, sans se presser"],["힘내세요","himnaeseyo","courage !"],["커피 한 잔 주세요","keopi han jan juseyo","un café, s'il vous plaît"]].forEach((w,i)=>{const s=NOC.coree[i+4];if(s&&!s.w2)s.w2=w});
// Étapes 9 à 12 (Andong Hahoe, Bulguksa, Cheomseongdae, Boseong).
[["재미있어요","jaemiisseoyo","c'est amusant"],["조용히 해 주세요","joyonghi hae juseyo","silence, s'il vous plaît"],["별이 예뻐요","byeori yeppeoyo","les étoiles sont belles"],["차 한 잔 주세요","cha han jan juseyo","une tasse de thé, s'il vous plaît"]].forEach((w,i)=>{const s=NOC.coree[i+8];if(s&&!s.w2)s.w2=w});

const H=()=>S.hn;
const I=f=>`img/${f}.webp`;
const img=(f,c,a)=>`<img class="${c||''}" src="${I(f)}" alt="${a||''}" loading="lazy" decoding="async">`;
const view=document.getElementById('view');
const KR=()=>H().kr;
const unlocked=()=>!!KR();
const inKr=()=>unlocked()&&H().dest!=='jp'&&H().dest!=='cn';
const jpDone=()=>H().v>=NOC.voyage.length;
const COST=i=>120+i*15;
const dispo=()=>S.xp-((S.kai&&S.kai.spent)||0);
function spend(n){S.kai=S.kai||{};S.kai.spent=(S.kai.spent||0)+n;save();hdr()}
function shut(w){w.style.transition='opacity .3s';w.style.opacity=0;setTimeout(()=>w.remove(),300)}
// Étapes sur la carte illustrée (x %, y % de la hauteur de l'image)
const PIN=HN_SPREAD([[36,31.5],[42,30],[38.5,35.5],[44.5,34],[39,40.5],[52,31],[66,27.5],[79,37],[63,47.5],[75,56],[69.5,59.5],[40,69],[41,58],[72.5,65.5],[80,62.5],[75.5,68.5],[63,70.5],[36,88],[24.5,89.5],[30,87.3]]);

/* ---------- Habillage : décors et bandeau coréens ---------- */
const M=new Date().getMonth()+1;
const SAISON=window.HN_SAISON||(M>=3&&M<=5?'printemps':M>=6&&M<=8?'ete':M>=9&&M<=11?'automne':'hiver');
function dress(){if(H().dest==='cn'&&H().cn&&window.cnDress)return cnDress();document.body.classList.remove('cn');const on=inKr();document.body.classList.toggle('kr',on);
  const bg=document.getElementById('bgart');if(bg){const k=bg.dataset.k||'accueil';bg.style.backgroundImage=`url(${I((on?'kr-bg-':'bg-')+k)})`}
  const se=document.querySelector('.season');if(se)se.style.backgroundImage=`url(${I((on?'kr-saison-':'saison-')+SAISON)})`;
  if(on)view.querySelectorAll('img.mcard').forEach(m=>{const x=/carte-(\d+)\.webp/.exec(m.getAttribute('src')||'');if(x&&!/kr-/.test(m.src))m.src=I('kr-carte-'+x[1])})}
new MutationObserver(dress).observe(document.body,{attributes:true,attributeFilter:['data-scr']});
new MutationObserver(()=>{if(inKr())dress()}).observe(view,{childList:true,subtree:true});
window.hnDest=function(x){H().dest=x;save();dress();R.voyage();scrollTo(0,0)};

/* ---------- Tampons coréens (encre céladon) ---------- */
const sv=window.stampSVG;
window.stampSVG=function(o,size){const m=/^k(\d+)$/.exec(o.id||'');if(!m)return sv(o,size);size=size||96;
  const rot=((+m[1]*7)%9)-4;const lab=o.locked?'?':String(o.k||'');
  return `<span class="stimg kr${o.locked?' lk':''}" style="width:${size}px;height:${size}px;transform:rotate(${rot}deg)">${img('kr-st-'+m[1])}<b style="font-size:${Math.max(8,Math.round(size*(lab.length>3?.08:.1)))}px">${esc(lab)}</b></span>`};

/* ---------- Une étape coréenne : tampon, carte postale, mot du jour ---------- */
window.krStop=function(i,fresh){const s=NOC.coree[i];const w=document.createElement('div');w.className='seal-wrap hn-pop';
  w.innerHTML=`<div class="card" style="max-width:380px;width:100%;text-align:center"><div class="chip krchip">${fresh?`Étape ${i+1} · tu es arrivée !`:`Corée · étape ${i+1}`}</div><div class="stamp-in">${stampSVG(Object.assign({id:"k"+i},s),120)}</div><h3>${esc(s.n)}</h3>
  <div class="muted" style="margin:6px 0"><img class="pcard" src="${I('kr-pc-'+i)}" alt="Carte postale : ${esc(s.n)}" decoding="async">${esc(s.d)}
  <div class="expl" style="text-align:left;margin-top:10px">🍲 <b>Spécialité</b> : ${esc(s.sp)}<br>✨ <b>Le savais-tu ?</b> ${esc(s.f)}</div>
  <div class="krword"><span class="kw-h">${esc(s.w[0])}</span><span class="kw-r">${esc(s.w[1])}</span><span class="kw-f">${esc(s.w[2])}</span><button class="kw-say" aria-label="Écouter">🔊</button></div>${s.w2?`<div class="krword kr2"><span class="kw-h">${esc(s.w2[0])}</span><span class="kw-r">${esc(s.w2[1])}</span><span class="kw-f">🗣️ ${esc(s.w2[2])}</span><button class="kw-say" data-w="2" aria-label="Écouter la phrase">🔊</button></div>`:''}</div>
  <button class="btn" id="krok">Le coller dans mon carnet</button></div>`;
  document.body.appendChild(w);
  w.querySelectorAll('.kw-say').forEach(b=>b.onclick=()=>{try{const u=new SpeechSynthesisUtterance((b.dataset.w?s.w2:s.w)[0].replace(' · ',', '));u.lang='ko-KR';u.rate=.8;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}});
  w.querySelector('#krok').onclick=()=>shut(w);if(window.petals)setTimeout(()=>petals(12),500);
  if(fresh&&window.chunPop)setTimeout(()=>chunPop('ticket',2200),400)};

/* ---------- La carte du monde : Belgique → Japon → Corée → … ---------- */
const WORLD=[['Belgique',47.3,41,'🏠',''],['Japon',85.2,45.4,'🗾','tr'],['Corée',80.9,46.7,'🇰🇷','bl'],['Chine',75.5,50,'🇨🇳','bl']];
function worldCard(){const cn=H().cn;const step=!jpDone()?1:!unlocked()||KR().v<NOC.coree.length?2:!cn||cn.v<20?3:4;
  const pts=WORLD.map(([n,x,y],i)=>`<span class="wpin ${WORLD[i][4]} ${i===0||i<step?'ok':''} ${i===step?'cur':''} ${i>step?'lock':''}" style="left:${x}%;top:${y}%"><i>${i>step?'?':WORLD[i][3]}</i><b>${i>step?'???':n}</b></span>`).join('');
  const cur=WORLD[Math.min(step,3)];
  const txt=['','Première escale : le Japon. Une autre destination se cache sur la carte…','Deux pays dans ton carnet de voyage. La Corée est ta nouvelle escale.','Japon, Corée… et maintenant la Chine ! Ton tour d\'Asie continue.','Japon, Corée, Chine : trois carnets remplis ! Chun prépare déjà la suite…'][step];
  return `<div class="card wcard"><h3>Mon tour du monde</h3><div class="muted small">${txt}</div>
  <div class="wmap"><div class="win">${img('monde','wbg','Carte du monde')}<svg viewBox="0 0 100 100" preserveAspectRatio="none" class="wroute"><path d="M47.3 41 Q66 30 85.2 45.4" class="${step>=1?'on':''}"/><path d="M85.2 45.4 Q83 49 80.9 46.7" class="${step>=2?'on':''}"/><path d="M80.9 46.7 Q78 47 75.5 50" class="${step>=3?'on':''}"/></svg>${pts}<span class="wplane" style="left:${cur[1]}%;top:${cur[2]}%">✈️</span></div></div></div>`}
window.krWorld=worldCard;

/* ---------- Cérémonie : la Corée est débloquée ---------- */
function krUnlock(){if(unlocked()||!jpDone())return;
  H().kr={v:0,d:today()};H().dest='kr';H().tk=(H().tk||0)+1;save();dress();
  const night=document.documentElement.classList.contains('night');
  const w=document.createElement('div');w.className='seal-wrap hn-pop krcere';
  w.innerHTML=`<div class="krc">${img(night?'kr-splash-night':'kr-splash-day','krc-bg')}<div class="krc-in">
   <div class="chip krchip">Nouvelle destination débloquée</div><div class="krc-k">한국</div><h3>Bienvenue en Corée !</h3>
   <div class="muted">Tu as traversé tout le Japon, de Tokyo à Hokkaidō. Bravo ! Chun a refait sa valise : 20 nouvelles étapes, 20 tampons couleur céladon, des cartes postales et un mot de coréen à chaque escale.</div>
   ${img('chun-hanbok','krc-chun','Chun en hanbok')}
   <div class="expl">🎁 Cadeau de bienvenue : un billet de train 🎫 pour ta première étape, Séoul.</div>
   <button class="btn" id="krgo">Embarquer pour Séoul ✈️</button></div></div>`;
  document.body.appendChild(w);try{navigator.vibrate&&navigator.vibrate([20,80,20,80,40])}catch(e){}
  if(window.petals){petals(30);setTimeout(()=>petals(20),1200)}
  w.querySelector('#krgo').onclick=()=>{shut(w);go('voyage')}}
const whenFree=f=>{const t=()=>document.querySelector('.seal-wrap,.hn-env,#splash:not(.sp-out)')?setTimeout(t,800):f();t()};
window.koreaTeaser=()=>whenFree(krUnlock);
window.koreaCard=function(){return unlocked()?`<div class="card" style="text-align:center"><h3>La Corée t'attend 🇰🇷</h3><button class="btn" onclick="hnDest('kr')">Reprendre mon voyage en Corée</button></div>`:
  `<div class="card" style="text-align:center"><h3>Une nouvelle destination 🇰🇷</h3><button class="btn" onclick="koreaTeaser()">Découvrir</button></div>`};

function krDone(){const w=document.createElement('div');w.className='seal-wrap hn-pop';
  w.innerHTML=`<div class="card" style="max-width:380px;width:100%;text-align:center"><div class="chip krchip">Voyage accompli</div><div class="krc-k">수고했어요</div><div class="muted small">« soukoheosseoyo » : tu as bien travaillé !</div><h3>Tu as traversé toute la Corée 🇰🇷</h3>
  ${img('chun-plage','krc-chun','Chun à la plage')}<div class="muted">De Séoul jusqu'au sommet du Hallasan : 20 tampons céladon dans ton carnet. Chun regarde déjà la carte du monde… La prochaine destination se prépare ✈️</div><button class="btn" id="krf">Admirer mon carnet</button></div>`;
  document.body.appendChild(w);if(window.petals)petals(30);w.querySelector('#krf').onclick=()=>{shut(w);if(window.cnUnlock)setTimeout(()=>whenFree(cnUnlock),900);go('collection');setTimeout(()=>R.collection('kr'),30)}}
window.hnWhenFree=whenFree;

/* ---------- L'écran du voyage ---------- */
function tabs(){const d=H().cn&&H().dest==='cn'?'cn':inKr()?'kr':'jp';return `<div class="desttabs"><button class="${d==='jp'?'on':''}" onclick="hnDest('jp')">🗾 Japon <small>${Math.min(H().v,20)}/20</small></button><button class="${d==='kr'?'on':''}" onclick="hnDest('kr')">🇰🇷 Corée <small>${KR().v}/20</small></button>${H().cn?`<button class="${d==='cn'?'on':''}" onclick="hnDest('cn')">🇨🇳 Chine <small>${H().cn.v}/20</small></button>`:''}</div>`}
window.hnTabs=tabs;
function krVoyage(){const k=KR(),v=k.v,V0=NOC.coree,done=v>=V0.length,nx=V0[v],c=done?0:COST(v),d=dispo();
  const pins=PIN.map(([x,y],i)=>`<button class="pin ${i<v?'ok':''} ${i===v?'next':''}" style="left:${x}%;top:${y}%" ${i<v?`onclick="krStop(${i})"`:''} aria-label="Étape ${i+1}">${i+1}</button>`).join('');
  const cur=PIN[Math.min(v,PIN.length-1)];
  V().innerHTML=`${tabs()}<h2 style="font-size:30px;margin:6px 0 2px">Le voyage en Corée</h2><div class="muted small">De Séoul à l'île de Jeju, vingt étapes. Chacune t'offre un lieu, une spécialité, un mot de coréen… et son tampon.</div>
  <div class="jmap kmap"><div class="jin">${img('kr-carte','jbg','Carte de la Corée')}<svg class="jroute" viewBox="0 0 100 177.7" preserveAspectRatio="none"><polyline points="${PIN.map(([x,y])=>x+','+(y*1.777)).join(' ')}"/></svg>${pins}<img class="jtrain" src="${I('kr-train')}" alt="" style="left:${cur[0]}%;top:${cur[1]}%"></div><div class="jchun">${img('chun-hanbok')}</div></div>
  ${done?`<div class="card" style="text-align:center"><h3>Tour de Corée accompli 🇰🇷</h3><div class="muted">Tu as traversé toute la Corée. ${H().cn?'La Chine t\'attend 🇨🇳':'La prochaine destination se dévoile… ✈️'}</div>${H().cn?'<button class="btn" onclick="hnDest(\'cn\')">Partir en Chine</button>':''}</div>`:
  `<div class="card" style="text-align:center"><div class="chip krchip">Prochaine étape · ${v+1}/20</div><h3>${esc(nx.n)}</h3><div style="opacity:.4;margin:6px auto;width:110px">${stampSVG(Object.assign({id:'k'+v},nx),110)}</div>
   <div class="rank">${c} 🌸</div><div class="muted small">Tu as ${d} pétale${d>1?'s':''}${H().tk?` · ${H().tk} billet${H().tk>1?'s':''} de train 🎫`:''}</div><div class="prog"><i style="width:${Math.min(100,d/c*100)}%"></i></div>
   <button class="btn" id="kgo" ${d<c?'disabled':''}>${d<c?'Encore '+(c-d)+' pétales':'Partir pour '+esc(nx.n.split(' · ').pop())}</button>
   ${H().tk?`<button class="btn gold" id="ktk">🎫 Utiliser un billet de train</button>`:`<div class="muted small" style="margin-top:8px">Chaque examen réussi t'offre un billet de train gratuit 🎫</div>`}</div>`}
  <div class="grid2"><button class="tile" onclick="go('collection');setTimeout(()=>R.collection('kr'),30)"><div class="ic">📮</div><div><b>Mon carnet</b><span>${v} tampons de Corée</span></div></button><button class="tile" onclick="go('sagesse')"><div class="ic">🎴</div><div><b>Omikuji</b><span>${Object.keys(H().om).length}/${NOC.sagesse.length} sagesses</span></div></button></div>
  ${v?`<div class="card"><h3>Étapes visitées</h3>${V0.slice(0,v).map((s,i)=>`<div class="check done" style="cursor:pointer" onclick="krStop(${i})"><div class="dot">✓</div><div class="lbl">${i+1}. ${esc(s.n)} <span class="muted small">· ${esc(s.w[0])}</span></div></div>`).reverse().join('')}</div>`:''}
  ${worldCard()}`;
  let go1=0;const arrive=()=>{if(go1++)return;k.v=v+1;if(k.v>=V0.length)k.fin=today();save();krStop(v,true);setTimeout(()=>R.voyage(),50);if(k.v>=V0.length)setTimeout(()=>whenFree(krDone),1800)};
  const g=$('#kgo');if(g)g.onclick=()=>{if(go1||dispo()<c)return;spend(c);arrive()};
  const t=$('#ktk');if(t)t.onclick=()=>{if(go1||!H().tk)return;H().tk--;save();arrive()}}
const vy=R.voyage;R.voyage=function(){if(inKr())return krVoyage();const r=vy.apply(this,arguments);try{
  const h=view.querySelector('h2');if(unlocked()&&h)h.insertAdjacentHTML('beforebegin',tabs());
  const left=NOC.voyage.length-H().v;
  if(!unlocked()&&left>0&&left<=6){const m=view.querySelector('.jmap');if(m)m.insertAdjacentHTML('afterend',`<div class="card krtease">${img('kr-sceau','krt-img')}<div><b>${left===1?'Dernière étape du Japon !':'Plus que '+left+' étapes au Japon'}</b><div class="muted small">${left===1?'Après elle, une nouvelle destination se dévoile… 🤫':'Ensuite, une nouvelle destination t\'attend. Indice : 안녕 ✈️'}</div></div></div>`)}
  view.insertAdjacentHTML('beforeend',worldCard())}catch(e){console.error(e)}return r};

/* ---------- Le carnet : un onglet Corée ---------- */
const col=R.collection;R.collection=function(tab){const kr=tab==='kr'&&unlocked();const r=col.call(this,kr?'voyage':tab);try{if(unlocked()){
  const tb=view.querySelector('.tabs');if(tb){tb.children[0].insertAdjacentHTML('afterend',`<button class="${kr?'on':''}" style="flex:0 0 auto;padding:8px 12px" onclick="R.collection('kr')">Corée</button>`);if(kr)tb.children[0].classList.remove('on')}
  if(kr){const v=KR().v;view.querySelector('.stampgrid').innerHTML=NOC.coree.map((s,i)=>`<button class="stampcell" ${i<v?`onclick="krStop(${i})"`:''}>${stampSVG(Object.assign({id:'k'+i,locked:i>=v},s),84)}<span>${i<v?esc(s.n.split(' · ').pop()):'?'}</span></button>`).join('')}
  const tot=NOC.voyage.length+NOC.coree.length+NOC.series.reduce((a,s)=>a+s.st.length,0),have=H().v+KR().v+Object.keys(H().st).length;
  const m=view.querySelector('h2+.muted.small');if(m)m.textContent=`${have} / ${tot} tampons collectés`;const p=view.querySelector('.prog i');if(p)p.style.width=(have/tot*100)+'%'}}catch(e){console.error(e)}return r};

/* ---------- Accueil : le billet pour Séoul ---------- */
const hm=R.home;R.home=function(){const r=hm.apply(this,arguments);try{if(unlocked()&&KR().v===0&&!view.querySelector('.krhome')){
  const h=view.querySelector('h2,.card');if(h)h.insertAdjacentHTML('beforebegin',`<button class="card krhome" onclick="hnDest('kr');go('voyage')">${img('kr-billet','krt-img')}<div><b>Ton billet pour Séoul t'attend 🇰🇷</b><div class="muted small">Ta première étape en Corée est offerte.</div></div></button>`)}}catch(e){}return r};

/* ---------- Japon déjà fini avant cette mise à jour : on annonce la Corée ---------- */
if(jpDone()&&!unlocked())setTimeout(()=>whenFree(krUnlock),2500);
dress();if(inKr()&&document.body.dataset.scr==='voyage')R.voyage();
})();
