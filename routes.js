// Hanami : les 3 routes de chaque pays. Classique (les 20 étapes) → Thèmes (3) → Expert.
// Finir le classique d'un pays ouvre le pays suivant ET un thème de plus dans chaque pays déjà fini.
// Ex. : Japon fini → thème 1 du Japon. Corée finie → Chine, thème 1 de la Corée, thème 2 du Japon. Etc.
// État : S.hn.th = {'jp-table': nb d'étapes faites, ...}, S.hn.thSeen = {jp: nb de thèmes déjà annoncés}.
"use strict";
(function(){
const H=()=>S.hn;
const I=f=>`img/${f}.webp`;
const img=(f,c,a)=>`<img class="${c||''}" src="${I(f)}" alt="${a||''}" loading="lazy" decoding="async">`;
const view=document.getElementById('view');
const dispo=()=>S.xp-((S.kai&&S.kai.spent)||0);
function spend(n){S.kai=S.kai||{};S.kai.spent=(S.kai.spent||0)+n;save();hdr()}
function shut(w){w.style.transition='opacity .3s';w.style.opacity=0;setTimeout(()=>w.remove(),300)}

/* ---------- Les thèmes (faits vérifiés) ---------- */
// Chaque étape : im (image), n, k, d, f (le savais-tu), q/a/w (petite question, 2 leurres)
NOC.themes={
jp:[
{id:'table',n:'À table',ic:'rt-table',cover:'jt-cover',col:'#c0703c',intro:"La cuisine japonaise, de la soupe du matin au saké des grandes fêtes.",st:[
{im:'jt-0',n:'Le washoku',k:'和食',d:"Le repas japonais traditionnel : un bol de riz, une soupe miso et de petits plats de saison, posés sur un plateau.",f:"Le washoku est inscrit au patrimoine culturel immatériel de l'UNESCO depuis 2013.",q:"Que trouve-t-on toujours dans un repas washoku ?",a:"Du riz et une soupe",w:["Du pain et du fromage","Une salade de fruits"]},
{im:'jt-1',n:'Le dashi',k:'出汁',d:"Le bouillon de base de la cuisine japonaise, fait d'algue kombu et de flocons de bonite séchée.",f:"Le goût umami a été identifié en 1908 par le chimiste Kikunae Ikeda, en étudiant un bouillon de kombu.",q:"Quelle saveur a été découverte grâce au bouillon de kombu ?",a:"L'umami",w:["L'amer","L'acide"]},
{im:'jt-2',n:'Uji et le matcha',k:'宇治',d:"Près de Kyoto, la ville d'Uji cultive du thé depuis des siècles. Son matcha est une poudre de feuilles moulues, fouettée au fouet de bambou.",f:"Quelques semaines avant la récolte, les théiers du matcha sont mis à l'ombre : les feuilles deviennent plus vertes et plus douces.",q:"Pourquoi met-on les théiers du matcha à l'ombre ?",a:"Pour des feuilles plus vertes et plus douces",w:["Pour les protéger de la pluie","Pour qu'ils poussent plus vite"]},
{im:'jt-3',n:'Le natto de Mito',k:'納豆',d:"Des graines de soja fermentées, gluantes et filantes. Mito, au nord de Tokyo, en a fait sa grande spécialité.",f:"Avant de le manger, on le mélange longuement avec des baguettes pour faire monter ses fils.",q:"Le natto, ce sont des graines de…",a:"Soja fermentées",w:["Riz grillées","Sésame sucrées"]},
{im:'jt-4',n:'Les umeboshi de Minabe',k:'梅干し',d:"Des prunes ume salées puis séchées au soleil sur des claies de bambou. Elles sont très acides.",f:"La préfecture de Wakayama, où se trouve Minabe, produit plus de la moitié des ume du Japon.",q:"Quel goût a l'umeboshi ?",a:"Très acide et salé",w:["Très sucré","Fumé et doux"]},
{im:'jt-5',n:'Les soba de Nagano',k:'蕎麦',d:"Des nouilles de sarrasin, qui pousse bien dans le climat frais des montagnes de Nagano. On les mange froides sur un plateau de bambou, ou dans un bouillon chaud.",f:"Le soir du 31 décembre, on mange des toshikoshi soba, les « soba du passage de l'année ».",q:"Avec quelle farine fait-on les soba ?",a:"Le sarrasin",w:["Le blé dur","La farine de riz"]},
{im:'jt-6',n:'Le bœuf de Kobe',k:'神戸牛',d:"Une viande très persillée, fondante, qu'on grille à peine.",f:"Pour s'appeler « bœuf de Kobe », la bête doit être de race Tajima, née et élevée dans la préfecture de Hyōgo.",q:"Où doit naître un vrai bœuf de Kobe ?",a:"Dans la préfecture de Hyōgo",w:["N'importe où au Japon","À Tokyo"]},
{im:'jt-7',n:'Les ekiben',k:'駅弁',d:"Les boîtes-repas vendues dans les gares. Chaque gare a sa spécialité, à déguster en regardant défiler le paysage.",f:"Le mot ekiben vient de eki, la gare, et bentō, la boîte-repas.",q:"Où achète-t-on un ekiben ?",a:"Dans une gare",w:["Au marché aux poissons","Au temple"]},
{im:'jt-8',n:'Le saké de Fushimi',k:'伏見',d:"Un quartier de Kyoto plein de vieilles brasseries de saké, alignées le long des canaux.",f:"Le saké se fait avec du riz, de l'eau et un champignon, le kōji. Fushimi est réputé pour son eau de source douce.",q:"Avec quelle céréale fait-on le saké ?",a:"Le riz",w:["L'orge","Le maïs"]},
{im:'jt-9',n:'Okinawa et le hara hachi bu',k:'腹八分',d:"Dans les îles d'Okinawa, connues pour leurs nombreux centenaires, on mange beaucoup de légumes, de patate douce violette et de tofu.",f:"Un vieux dicton d'Okinawa dit hara hachi bu : « le ventre rempli à huit dixièmes ». On s'arrête avant d'être plein.",q:"Que veut dire hara hachi bu ?",a:"Le ventre rempli à huit dixièmes",w:["Huit repas par jour","Manger en huit minutes"]}]},
{id:'mains',n:'Les mains',ic:'rt-mains',cover:'jm-cover',col:'#3d5a8c',intro:"Les artisans du Japon : papier, porcelaine, indigo, or, acier et laque.",st:[
{im:'jm-0',n:'Le washi de Mino',k:'美濃和紙',d:"Un papier fait à la main avec l'écorce du kōzo, un arbuste de la famille du mûrier, en secouant la pâte dans un cadre de bambou.",f:"Le savoir-faire du washi est inscrit au patrimoine immatériel de l'UNESCO depuis 2014.",q:"Avec quoi fait-on le washi ?",a:"L'écorce d'un arbuste",w:["Du coton","Des feuilles de bambou"]},
{im:'jm-1',n:"La porcelaine d'Arita",k:'有田焼',d:"Arita, sur l'île de Kyūshū, est le berceau de la porcelaine japonaise. Ses pièces bleu et blanc partaient vers l'Europe par le port d'Imari.",f:"Selon la tradition, c'est un potier venu de Corée qui y a découvert le kaolin, l'argile blanche de la porcelaine, au début du XVIIe siècle.",q:"D'où venait, selon la tradition, le potier qui lança la porcelaine d'Arita ?",a:"De Corée",w:["De France","Des Pays-Bas"]},
{im:'jm-2',n:"L'indigo de Tokushima",k:'阿波藍',d:"Sur l'île de Shikoku, on teint les tissus dans des cuves d'indigo fermenté. Plus on les trempe, plus le bleu est profond.",f:"Ce bleu était si présent au Japon que des visiteurs étrangers l'ont surnommé le « bleu du Japon ».",q:"Quelle couleur donne l'indigo ?",a:"Le bleu",w:["Le rouge","Le jaune"]},
{im:'jm-3',n:'Le kintsugi',k:'金継ぎ',d:"L'art de réparer une céramique cassée avec de la laque saupoudrée d'or.",f:"On ne cache pas la cassure, on la met en valeur : l'objet réparé devient plus précieux qu'avant.",q:"Que fait-on de la fissure avec le kintsugi ?",a:"On la souligne avec de l'or",w:["On la cache avec de la peinture","On jette l'objet"]},
{im:'jm-4',n:'Les couteaux de Seki',k:'関',d:"Depuis environ 800 ans, la ville de Seki forge des lames. Aujourd'hui, on y fabrique une grande partie des couteaux de cuisine japonais.",f:"Chaque année en octobre, la ville fête ses forgerons avec un festival des couteaux.",q:"Pour quoi la ville de Seki est-elle célèbre ?",a:"Ses lames et couteaux",w:["Ses poupées","Ses éventails"]},
{im:'jm-5',n:'La laque de Wajima',k:'輪島塗',d:"Sur la presqu'île de Noto, des bols laqués rouge et noir, solides et brillants, décorés à la feuille d'or.",f:"Une pièce passe par plus de cent étapes. On mélange à la laque une poudre de terre locale qui la rend très résistante.",q:"Combien d'étapes pour un bol laqué de Wajima ?",a:"Plus de cent",w:["Trois","Une dizaine"]}]},
{id:'nature',n:'Nature et bien-être',ic:'rt-nature',cover:'jn-4',col:'#5c8a4e',intro:"Forêts sacrées, sources chaudes et chemins de pèlerins.",st:[
{im:'jn-0',n:'Yakushima',k:'屋久島',d:"Une île couverte d'une forêt de mousse et de cèdres géants, au sud du Japon.",f:"Le plus célèbre, le Jōmon Sugi, aurait au moins 2 000 ans, peut-être bien plus. L'île est inscrite à l'UNESCO depuis 1993.",q:"Quel arbre géant vit à Yakushima ?",a:"Un cèdre",w:["Un baobab","Un séquoia"]},
{im:'jn-1',n:'Shirakawa-gō',k:'白川郷',d:"Un village de montagne aux maisons à grands toits de chaume, sous la neige l'hiver.",f:"Ces toits s'appellent gasshō-zukuri : ils ressemblent à des mains jointes en prière.",q:"À quoi ressemblent les toits de Shirakawa-gō ?",a:"Des mains jointes en prière",w:["Des chapeaux de paille","Des bateaux à l'envers"]},
{im:'jn-2',n:'Beppu',k:'別府',d:"Une ville de vapeur : des milliers de sources chaudes, et des bassins si colorés qu'on les appelle les « enfers ».",f:"Beppu compte plus de 2 000 sources, l'un des plus grands nombres au monde.",q:"Comment surnomme-t-on les bassins colorés de Beppu ?",a:"Les enfers",w:["Les miroirs","Les jardins"]},
{im:'jn-3',n:'Le Kumano Kodō',k:'熊野古道',d:"De vieux chemins de pèlerins dans la forêt de la péninsule de Kii, pavés de pierres moussues.",f:"Il est jumelé avec le chemin de Saint-Jacques-de-Compostelle : ce sont les deux seuls chemins de pèlerinage inscrits à l'UNESCO.",q:"Avec quel chemin le Kumano Kodō est-il jumelé ?",a:"Saint-Jacques-de-Compostelle",w:["La Route de la soie","Le chemin de fer du Transsibérien"]},
{im:'jn-4',n:'Le shinrin-yoku',k:'森林浴',d:"Le « bain de forêt » : marcher lentement parmi les arbres, respirer, écouter, sans but.",f:"Le mot a été inventé au Japon en 1982 pour encourager les gens à se promener en forêt.",q:"Que veut dire shinrin-yoku ?",a:"Bain de forêt",w:["Course en montagne","Sieste au soleil"]}]}],
kr:[
{id:'table',n:'À table',ic:'rt-table',cover:'kt-3',col:'#b8443a',intro:"Des nouilles de Chinatown au kimchi de famille.",st:[
{im:'kt-0',n:'Incheon · le jajangmyeon',k:'짜장면',d:"Des nouilles à la sauce de haricots noirs, nées dans le quartier chinois d'Incheon, fondé par des immigrés chinois.",f:"Le 14 avril, le « Black Day », les célibataires coréens se consolent avec un bol de jajangmyeon.",q:"Qui mange du jajangmyeon le 14 avril ?",a:"Les célibataires",w:["Les jeunes mariés","Les écoliers"]},
{im:'kt-1',n:'Séoul · le marché Gwangjang',k:'광장시장',d:"L'un des plus anciens marchés de Séoul, ouvert en 1905. On y mange au comptoir des bindaetteok, galettes de haricots mungo.",f:"Les galettes sont moulues et frites devant toi, sur de grandes plaques fumantes.",q:"Avec quoi fait-on les bindaetteok ?",a:"Des haricots mungo",w:["Des pommes de terre","Du maïs"]},
{im:'kt-2',n:'Ulleungdo · les calamars',k:'울릉도',d:"Une île volcanique au large de la côte est. Les calamars y sèchent au vent, suspendus à des cordes.",f:"La nuit, les bateaux pêchent avec de grosses lampes qui attirent les calamars vers la surface.",q:"Comment pêche-t-on les calamars la nuit ?",a:"Avec de grosses lampes",w:["Avec des filets en soie","Avec des cormorans"]},
{im:'kt-3',n:'La cuisine royale',k:'궁중음식',d:"À la cour de la dynastie Joseon, le roi recevait de nombreux petits plats dans des bols de laiton.",f:"Cette cuisine est protégée en Corée comme patrimoine immatériel depuis 1970.",q:"Comment étaient servis les repas royaux ?",a:"En nombreux petits plats",w:["En un seul grand plat","Sur des brochettes"]},
{im:'kt-4',n:'Le kimjang',k:'김장',d:"À la fin de l'automne, familles et voisins se réunissent pour préparer ensemble le kimchi de tout l'hiver.",f:"Le kimjang est inscrit au patrimoine immatériel de l'UNESCO depuis 2013.",q:"Quand fait-on le kimjang ?",a:"À la fin de l'automne",w:["Au printemps","En plein été"]}]},
{id:'mains',n:'Les mains',ic:'rt-mains',cover:'km-2',col:'#4f8a78',intro:"L'alphabet, le hanbok, le papier et les bois gravés.",st:[
{im:'km-0',n:'Le roi Sejong et le hangeul',k:'세종대왕',d:"Au XVe siècle, le roi Sejong fait créer le hangeul, un alphabet simple pour que tout le peuple puisse lire. Sa statue trône sur la place Gwanghwamun.",f:"Le 9 octobre, la Corée du Sud fête le jour du hangeul.",q:"Qu'a fait créer le roi Sejong ?",a:"L'alphabet coréen, le hangeul",w:["Le premier palais de Séoul","Le kimchi"]},
{im:'km-1',n:'Le hanbok',k:'한복',d:"La tenue traditionnelle : une petite veste, le jeogori, et une jupe ample nouée haut, la chima.",f:"Le hanbok n'a pas de poches : on portait une petite bourse brodée, le jumeoni.",q:"Où rangeait-on ses affaires avec un hanbok ?",a:"Dans une petite bourse brodée",w:["Dans les manches","Dans un chapeau"]},
{im:'km-2',n:'Le hanji',k:'한지',d:"Le papier coréen fait à la main avec l'écorce du mûrier à papier. On en fait des portes, des lanternes et même des meubles.",f:"Un vieux dicton coréen dit : « La soie dure cinq cents ans, le papier mille ans ».",q:"Selon le dicton, combien de temps dure le hanji ?",a:"Mille ans",w:["Dix ans","Cent ans"]},
{im:'km-3',n:'Haeinsa · les planches gravées',k:'해인사',d:"Dans ce temple de montagne, plus de 80 000 planches de bois gravées au XIIIe siècle gardent les textes bouddhistes : le Tripitaka Koreana.",f:"Les bâtiments qui les abritent sont si bien aérés que le bois s'est conservé plus de 750 ans. Ils sont inscrits à l'UNESCO.",q:"Combien de planches gravées garde Haeinsa ?",a:"Plus de 80 000",w:["Une centaine","Environ 500"]},
{im:'km-4',n:'Le royaume de Baekje',k:'백제',d:"Un ancien royaume du sud-ouest de la péninsule, célèbre pour ses artisans. Ses sites de Gongju, Buyeo et Iksan sont inscrits à l'UNESCO depuis 2015.",f:"En 1993, on a retrouvé à Buyeo un grand brûle-parfum en bronze doré, chef-d'œuvre de Baekje.",q:"Quel trésor a-t-on retrouvé à Buyeo en 1993 ?",a:"Un brûle-parfum en bronze doré",w:["Une couronne de plumes","Un bateau en or"]}]},
{id:'nature',n:'Nature et bien-être',ic:'rt-nature',cover:'kn-3',col:'#6f8f4a',intro:"Bains chauds, temples, bambous et lever de soleil.",st:[
{im:'kn-0',n:'Le jjimjilbang',k:'찜질방',d:"Le sauna coréen : bains chauds, salles chauffées et grandes pièces où l'on se repose sur des nattes, en famille.",f:"On y roule sa serviette en « tête de mouton », le yangmeori, et on mange des œufs cuits dans le four du sauna.",q:"Comment roule-t-on sa serviette au jjimjilbang ?",a:"En tête de mouton",w:["En nœud papillon","En turban de pirate"]},
{im:'kn-1',n:'La templestay',k:'템플스테이',d:"Dormir dans un temple de montagne, se lever à l'aube avec les moines, méditer et partager leur repas simple.",f:"Ce programme a été ouvert en 2002, quand la Corée a accueilli la Coupe du monde de football.",q:"Quand est née la templestay ?",a:"En 2002",w:["En 1950","En 2020"]},
{im:'kn-2',n:'Damyang · la forêt de bambous',k:'담양',d:"Une forêt de bambous géants où la lumière filtre en vert. Le vent y fait un bruit de pluie douce.",f:"Le bambou est une herbe géante : certaines espèces grandissent de plusieurs dizaines de centimètres par jour.",q:"Le bambou est en fait…",a:"Une herbe géante",w:["Un arbre fruitier","Un champignon"]},
{im:'kn-3',n:'Suncheon · la baie aux roseaux',k:'순천만',d:"Une immense mer de roseaux dorés sur un marais au bord de la mer, traversée par des passerelles de bois.",f:"Chaque hiver, des grues rares viennent s'y reposer. Ses vasières font partie des « getbol » inscrits à l'UNESCO en 2021.",q:"Quels oiseaux viennent à Suncheon en hiver ?",a:"Des grues",w:["Des flamants roses","Des pingouins"]},
{im:'kn-4',n:'Homigot · la main dans la mer',k:'호미곶',d:"Sur un cap de la côte est, une grande main de bronze sort de la mer. Une autre lui répond sur la terre.",f:"Le nom veut dire « le cap de la queue du tigre ». Des milliers de gens y viennent voir le premier lever de soleil de l'année.",q:"Pourquoi vient-on à Homigot le 1er janvier ?",a:"Pour le premier lever de soleil",w:["Pour un feu d'artifice","Pour une course de bateaux"]}]}],
cn:[]
};
const ORDER=['jp','kr','cn'];
const NAME={jp:'Japon',kr:'Corée',cn:'Chine'};
const classDone=c=>c==='jp'?H().v>=20:c==='kr'?!!(H().kr&&H().kr.v>=20):!!(H().cn&&H().cn.v>=20);
function opened(c){if(!classDone(c))return 0;return Math.min(3,1+ORDER.slice(ORDER.indexOf(c)+1).filter(classDone).length)}
const TH=()=>(H().th=H().th||{});
const done=(c,t)=>TH()[c+'-'+t.id]||0;
const full=(c,t)=>done(c,t)>=t.st.length;
const cur=()=>H().cn&&H().dest==='cn'?'cn':H().kr&&H().dest!=='jp'?'kr':'jp';
const COST=i=>80+i*10;

/* ---------- La carte des 3 routes, dans l'écran du voyage ---------- */
function routesCard(c){const T=NOC.themes[c]||[],o=opened(c),cd=classDone(c);
  const allT=T.length&&T.every(t=>full(c,t));
  const row=(ic,title,sub,cls,act)=>`<button class="rtrow ${cls}" ${act?`onclick="${act}"`:''}>${img(ic,'rtic')}<span><b>${title}</b><small>${sub}</small></span><i>${cls.includes('lock')?'🔒':cls.includes('ok')?'✓':'›'}</i></button>`;
  const cl=c==='jp'?Math.min(H().v,20):c==='kr'?(H().kr?H().kr.v:0):(H().cn?H().cn.v:0);
  return `<div class="card rtcard"><h3>Mes routes · ${NAME[c]}</h3><div class="muted small">Classique, puis les thèmes, puis la route des experts.</div>
  ${row('rt-classique','Route classique',cd?'Terminée · 20 étapes':`${cl}/20 étapes`,cd?'ok':'',"")}
  ${T.map((t,i)=>i<o?row(t.ic,'Thème · '+t.n,full(c,t)?`Terminé · ${t.st.length} étapes`:`${done(c,t)}/${t.st.length} étapes`,full(c,t)?'ok':'open',`hnTheme('${c}','${t.id}')`):row(t.ic,'Thème · '+(i===o?t.n:'???'),i===o?(cd?nextHint(c):'Finis d\'abord la route classique'):'Encore caché','lock',"")).join('')}
  ${T.length?row('rt-expert','Route expert',allT?'Chun prépare les questions des habitants… bientôt !':'Après les 3 thèmes : ce que seuls les habitants savent','lock',""):''}</div>`}
function nextHint(c){const nx=ORDER.slice(ORDER.indexOf(c)+1).find(x=>!classDone(x));return nx?`S'ouvre quand tu finis le classique ${nx==='kr'?'de la Corée':nx==='cn'?'de la Chine':'du pays suivant'}`:'S\'ouvre avec la prochaine destination'}
const vy=R.voyage;R.voyage=function(){const r=vy.apply(this,arguments);try{const c=cur();if(NOC.themes[c]&&NOC.themes[c].length&&!view.querySelector('.rtcard')){const g=view.querySelector('.grid2');if(g)g.insertAdjacentHTML('beforebegin',routesCard(c))}announce()}catch(e){console.error(e)}return r};

/* ---------- Un nouveau thème s'ouvre : petite cérémonie ---------- */
function announce(){const seen=(H().thSeen=H().thSeen||{});let ch=0;
  for(const c of ORDER){const o=opened(c),T=NOC.themes[c]||[];if(!T.length)continue;const s=seen[c]||0;if(o>s){const t=T[o-1];seen[c]=o;save();ch=1;
    setTimeout(()=>(window.hnWhenFree||(f=>f()))(()=>keyPop(c,t)),600);break}}}
function keyPop(c,t){const w=document.createElement('div');w.className='seal-wrap hn-pop';
  w.innerHTML=`<div class="card" style="max-width:380px;width:100%;text-align:center"><div class="chip">Nouveau thème débloqué</div>${img('rt-cle','rtkey','Une clé')}<h3>${NAME[c]} · ${esc(t.n)}</h3>
  <img class="pcard" src="${I(t.cover)}" alt="" decoding="async"><div class="muted">${esc(t.intro)} ${t.st.length} nouvelles étapes, chacune avec sa carte postale, une histoire et une petite question.</div>
  <button class="btn" id="rtgo">Ouvrir le thème</button><button class="btn ghost" id="rtno">Plus tard</button></div>`;
  document.body.appendChild(w);if(window.petals)petals(16);
  w.querySelector('#rtgo').onclick=()=>{shut(w);hnTheme(c,t.id)};w.querySelector('#rtno').onclick=()=>shut(w)}

/* ---------- L'écran d'un thème ---------- */
window.hnTheme=function(c,id){const t=(NOC.themes[c]||[]).find(x=>x.id===id);if(!t)return;const n=done(c,t),fin=n>=t.st.length,nx=t.st[n],cost=fin?0:COST(n),d=dispo();
  const sto=(s,i,lk)=>Object.assign({id:`t-${c}-${t.id}-${i}`,col:t.col,i:'',locked:lk},s);
  V().innerHTML=`<button class="back" onclick="R.voyage()">‹ Le voyage</button><h2 style="font-size:28px;margin:6px 0 2px">${NAME[c]} · ${esc(t.n)}</h2><div class="muted small">${esc(t.intro)}</div>
  <div class="rtstrip">${t.st.map((s,i)=>`<button class="rtpc ${i<n?'ok':''} ${i===n?'next':''}" ${i<n?`onclick="hnThStop('${c}','${t.id}',${i})"`:''}>${i<n?img(s.im):`<span>${i+1}</span>`}</button>`).join('')}</div>
  ${fin?`<div class="card" style="text-align:center">${img(t.cover,'pcard')}<h3>Thème terminé ✓</h3><div class="muted">${t.st.length} cartes postales et ${t.st.length} tampons de plus dans ton carnet. Bravo !</div></div>`:
  `<div class="card" style="text-align:center"><div class="chip">Étape ${n+1}/${t.st.length}</div><h3>${esc(nx.n)}</h3><div style="opacity:.35;margin:6px auto;width:100px">${stampSVG(sto(nx,n,false),100)}</div>
   <div class="rank">${cost} 🌸</div><div class="muted small">Tu as ${d} pétale${d>1?'s':''}${H().tk?` · ${H().tk} billet${H().tk>1?'s':''} 🎫`:''}</div><div class="prog"><i style="width:${Math.min(100,d/cost*100)}%"></i></div>
   <button class="btn" id="thgo" ${d<cost?'disabled':''}>${d<cost?'Encore '+(cost-d)+' pétales':'Découvrir'}</button>
   ${H().tk?`<button class="btn gold" id="thtk">🎫 Utiliser un billet</button>`:''}</div>`}
  ${n?`<div class="card"><h3>Mes tampons du thème</h3><div class="stampgrid">${t.st.slice(0,n).map((s,i)=>`<button class="stampcell" onclick="hnThStop('${c}','${t.id}',${i})">${stampSVG(sto(s,i,false),76)}<span>${esc(s.n.split(' · ').pop())}</span></button>`).join('')}</div></div>`:''}`;
  scrollTo(0,0);
  let go1=0;const arrive=()=>{if(go1++)return;TH()[c+'-'+t.id]=n+1;save();hnThStop(c,t.id,n,true);setTimeout(()=>hnTheme(c,id),50)};
  const g=$('#thgo');if(g)g.onclick=()=>{if(go1||dispo()<cost)return;spend(cost);arrive()};
  const k=$('#thtk');if(k)k.onclick=()=>{if(go1||!H().tk)return;H().tk--;save();arrive()}};

/* ---------- Une étape de thème : carte postale, histoire, petite question ---------- */
window.hnThStop=function(c,id,i,fresh){const t=NOC.themes[c].find(x=>x.id===id),s=t.st[i];
  const ch=[s.a,...s.w].map(x=>[x,Math.random()]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
  const w=document.createElement('div');w.className='seal-wrap hn-pop';
  w.innerHTML=`<div class="card" style="max-width:380px;width:100%;text-align:center"><div class="chip">${fresh?'Nouvelle étape !':esc(t.n)}</div><div class="stamp-in">${stampSVG({id:`t-${c}-${id}-${i}`,col:t.col,k:s.k,n:s.n,i:''},110)}</div><h3>${esc(s.n)}</h3>
  <div class="muted" style="margin:6px 0"><img class="pcard" src="${I(s.im)}" alt="Carte postale : ${esc(s.n)}" decoding="async">${esc(s.d)}
  <div class="expl" style="text-align:left;margin-top:10px">✨ <b>Le savais-tu ?</b> ${esc(s.f)}</div></div>
  ${fresh?`<div class="rtq"><b>${esc(s.q)}</b>${ch.map(x=>`<button class="btn ghost" data-a="${esc(x)}">${esc(x)}</button>`).join('')}</div>`:''}
  <button class="btn" id="thok" ${fresh?'style="display:none"':''}>Le coller dans mon carnet</button></div>`;
  document.body.appendChild(w);
  w.querySelectorAll('.rtq button').forEach(b=>b.onclick=()=>{const ok=b.dataset.a===s.a;w.querySelectorAll('.rtq button').forEach(x=>{x.disabled=true;if(x.dataset.a===s.a)x.classList.add('good')});
    if(!ok)b.classList.add('bad');w.querySelector('.rtq').insertAdjacentHTML('beforeend',`<div class="small" style="margin-top:6px">${ok?'Bravo ! +5 🌸':'Presque ! Maintenant tu sais 😉'}</div>`);if(ok)addXP(5);w.querySelector('#thok').style.display=''});
  w.querySelector('#thok').onclick=()=>{shut(w);if(fresh&&document.querySelector('.rtstrip'))hnTheme(c,id)};if(window.petals)setTimeout(()=>petals(10),500)};

/* ---------- Pluies de chaque pays (pétales de fond et de récompense) ---------- */
// Corée : mugunghwa et ginkgo. Chine : fleurs de prunier et petites lanternes. (Le mode Noël garde ses flocons.)
const PL={kr:['pl-kr-petale','pl-kr-fleur','pl-kr-ginkgo','pl-kr-petale','pl-kr-erable'],cn:['pl-cn-petale','pl-cn-fleur','pl-cn-petale','pl-cn-lanterne','pl-cn-papier']};
function rain(el){if(window.HN_XMAS)return;const c=document.body.classList.contains('cn')?'cn':document.body.classList.contains('kr')?'kr':'';
  if(!c){if(el.dataset.pl){el.style.backgroundImage='';delete el.dataset.pl}return}if(el.dataset.pl===c)return;const L=PL[c];const f=L[Math.floor(Math.random()*L.length)];el.dataset.pl=c;el.style.backgroundImage=`url(${I(f)})`}
const em=document.getElementById('embers');const redo=()=>{if(em)em.querySelectorAll('i').forEach(rain)};redo();
new MutationObserver(redo).observe(document.body,{attributes:true,attributeFilter:['class']});
new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.classList&&n.classList.contains('petal'))rain(n)}))).observe(document.body,{childList:true});
})();
