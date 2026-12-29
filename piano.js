// Hanami : le piano de zéro. Parcours « pi » (3 niveaux, moteur de parcours.js), clavier jouable (Web Audio)
// et « Mon petit piano » : jouer librement ou suivre une chanson touche par touche.
"use strict";
(function(){
/* ---------- Son : un petit piano synthétisé, aucun fichier audio ---------- */
const FR={C:'Do',D:'Ré',E:'Mi',F:'Fa',G:'Sol',A:'La',B:'Si'};
const SEMI={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
function midi(n){const m=/^([A-G])(#?)(\d)$/.exec(n);return 12*(+m[3]+1)+SEMI[m[1]]+(m[2]?1:0)}
function fr(n){const m=/^([A-G])(#?)/.exec(n);return FR[m[1]]+(m[2]?'♯':'')}
let ac=null,quietUntil=0;
function play(n,dur){quietUntil=performance.now()+((dur||1.6)*1000)+200;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
  const f=440*Math.pow(2,(midi(n)-69)/12),t=ac.currentTime,d=dur||1.6;const g=ac.createGain();g.connect(ac.destination);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.32,t+.008);g.gain.exponentialRampToValueAtTime(.12,t+.25);g.gain.exponentialRampToValueAtTime(.0008,t+d);
  [[1,'triangle',1],[2,'sine',.35],[3,'sine',.12],[4,'sine',.05]].forEach(([h,ty,a])=>{const o=ac.createOscillator(),og=ac.createGain();o.type=ty;o.frequency.value=f*h;og.gain.value=a;o.connect(og);og.connect(g);o.start(t);o.stop(t+d+.05)})}catch(e){}}
function seq(ns,gap){ns.forEach((n,i)=>setTimeout(()=>{(Array.isArray(n)?n:[n]).forEach(x=>play(x,1.2));flash(Array.isArray(n)?n:[n])},i*(gap||420)))}
function flash(ns){ns.forEach(n=>document.querySelectorAll(`.pk[data-n="${n}"]`).forEach(k=>{k.classList.add('down');setTimeout(()=>k.classList.remove('down'),260)}))}

/* ---------- Le clavier dessiné ---------- */
const WH=['C','D','E','F','G','A','B'];
function range(from,to){const out=[];for(let m=midi(from);m<=midi(to);m++){const o=Math.floor(m/12)-1,s=m%12;const L=Object.keys(SEMI).find(k=>SEMI[k]===s);out.push(L?L+o:Object.keys(SEMI).find(k=>SEMI[k]===s-1)+'#'+o)}return out}
// o : {from, to, hi:[notes surlignées], labels:true|false, id}
function kbHTML(o){o=o||{};const ns=range(o.from||'C4',o.to||'B4');const hi=new Set([].concat(o.hi||[]));const w=ns.filter(n=>!n.includes('#'));const W=100/w.length;
  let wi=0;const keys=ns.map(n=>{if(!n.includes('#')){const x=wi*W;wi++;return `<button class="pk w${hi.has(n)?' hi':''}${n==='C4'&&o.labels!==false?' mid':''}" data-n="${n}" style="left:${x}%;width:${W}%" aria-label="${fr(n)}">${o.labels!==false?`<i>${fr(n)}</i>`:''}</button>`}
    return `<button class="pk b${hi.has(n)?' hi':''}" data-n="${n}" style="left:${wi*W-W*.3}%;width:${W*.6}%" aria-label="${fr(n)}"></button>`}).join('');
  return `<div class="pkb" ${o.id?`id="${o.id}"`:''}>${keys}</div>`}
document.addEventListener('pointerdown',e=>{const k=e.target.closest('.pk');if(!k)return;play(k.dataset.n);k.classList.add('down');setTimeout(()=>k.classList.remove('down'),200);const kb=k.closest('.pkb');if(kb&&kb._tap)kb._tap(k.dataset.n,k)});
window.PIANO={play,seq,kbHTML,fr,range};

/* ---------- Le parcours : 3 niveaux, 18 leçons ---------- */
NOC.cursus=NOC.cursus||{};
NOC.cursus.pi={
p1:[
{t:"Le clavier, touches blanches et noires",m:4,demo:{from:'C4',to:'B4',labels:false,hi:['C#4','D#4','F#4','G#4','A#4']},x:[
"Un piano complet a <b>88 touches</b> : 52 blanches et 36 noires.","Les touches noires vont par <b>groupes de 2</b> et par <b>groupes de 3</b>, toujours dans cet ordre. Ce motif se répète tout le long du clavier.","C'est ton GPS : on ne compte jamais les touches, on se repère aux groupes de noires.","👉 Touche le clavier ci-dessous : chaque touche joue sa note."],
qz:[{q:"Combien de touches a un piano complet ?",o:["88","100","64"],a:0},{q:"Les touches noires sont groupées par…",o:["2 et 3","4 et 4","1 et 2"],a:0},{q:"Pour se repérer sur le clavier, on regarde…",o:["les groupes de touches noires","la couleur du bois","le nombre de pédales"],a:0},{q:"Sur un piano complet, il y a plus de…",o:["touches blanches","touches noires","autant des deux"],a:0}]},
{t:"Trouver le Do",m:4,demo:{from:'C4',to:'B4',hi:['C4']},x:[
"Le <b>Do</b> est la touche blanche juste <b>à gauche du groupe de 2 noires</b>.","Il y a un Do avant chaque groupe de 2 noires, donc plusieurs Do sur le clavier.","Le <b>Do central</b> est celui du milieu, souvent juste en face du nom de la marque. Dans l'appli, il a un petit point.","Les 7 notes suivent, sur les blanches : <b>Do, Ré, Mi, Fa, Sol, La, Si</b>, puis un nouveau Do recommence."],
qz:[{q:"Le Do est juste à gauche du groupe de…",o:["2 touches noires","3 touches noires","2 touches blanches"],a:0},{q:"Quelle note vient après Sol ?",o:["La","Fa","Si"],a:0},{q:"Combien de notes différentes sur les touches blanches ?",o:["7","8","12"],a:0},{q:"Quelle est cette touche surlignée ?",kb:{from:'C4',to:'B4',labels:false,hi:['C4']},o:["Do","Ré","Fa"],a:0},{q:"Après Si, on retrouve…",o:["Do","La","Ré"],a:0}]},
{t:"Le nom de chaque touche",m:5,demo:{from:'C4',to:'B4',hi:['F4']},x:[
"Autour des <b>2 noires</b> : <b>Do, Ré, Mi</b>. Ré est la blanche coincée entre les deux noires.","Autour des <b>3 noires</b> : <b>Fa, Sol, La, Si</b>. Le Fa est juste à gauche du groupe de 3.","Dans les tutos et les applis, on croise souvent les lettres anglaises : <b>C D E F G A B</b>, pour Do Ré Mi Fa Sol La Si.","Astuce : C comme « Commencement », c'est le Do."],
qz:[{q:"La blanche entre les 2 noires, c'est…",o:["Ré","Mi","Do"],a:0},{q:"Le Fa est juste à gauche du groupe de…",o:["3 noires","2 noires","4 noires"],a:0},{q:"En anglais, le Do s'écrit…",o:["C","D","A"],a:0},{q:"Et le La s'écrit…",o:["A","L","E"],a:0},{q:"Quelle est cette touche ?",kb:{from:'C4',to:'B4',labels:false,hi:['E4']},o:["Mi","Ré","Fa"],a:0},{q:"Quelle est cette touche ?",kb:{from:'C4',to:'B4',labels:false,hi:['G4']},o:["Sol","La","Fa"],a:0}]},
{t:"Grave, aigu et octave",m:4,demo:{from:'C4',to:'C5',hi:['C4','C5']},x:[
"À <b>gauche</b>, les sons sont <b>graves</b> ; à <b>droite</b>, ils sont <b>aigus</b>.","Entre un Do et le Do suivant, il y a une <b>octave</b> : c'est la même note, en plus aigu. Le son vibre deux fois plus vite.","Le <b>La</b> qui sert à accorder les instruments vibre à <b>440 fois par seconde</b> (440 Hz).","👉 Écoute les deux Do surlignés : même note, hauteurs différentes."],
qz:[{q:"Les sons graves sont à…",o:["gauche","droite","au milieu seulement"],a:0},{q:"Une octave sépare…",o:["deux notes du même nom","deux touches voisines","deux mains"],a:0},{q:"🔊 Écoute : la 2e note est-elle plus aiguë ou plus grave ?",play:['C4','C5'],o:["Plus aiguë","Plus grave","Pareille"],a:0},{q:"🔊 Écoute : la 2e note est-elle plus aiguë ou plus grave ?",play:['A4','D4'],o:["Plus grave","Plus aiguë","Pareille"],a:0},{q:"Le La d'accord vibre à…",o:["440 Hz","100 Hz","1 000 Hz"],a:0}]},
{t:"Bien s'asseoir, les doigts numérotés",m:4,x:[
"Assise sur la moitié avant du tabouret, le dos droit, les <b>avant-bras à hauteur du clavier</b>.","Les poignets restent souples, les doigts <b>arrondis</b> comme si tu tenais une petite balle.","Chaque doigt a un numéro, pour les deux mains : <b>pouce 1, index 2, majeur 3, annulaire 4, auriculaire 5</b>.","Sur les partitions, ces petits chiffres au-dessus des notes s'appellent le <b>doigté</b>."],
qz:[{q:"Le pouce porte le numéro…",o:["1","5","0"],a:0},{q:"Le doigt n° 5, c'est…",o:["l'auriculaire","le pouce","le majeur"],a:0},{q:"Les doigts doivent être…",o:["arrondis","bien à plat","tendus"],a:0},{q:"Les chiffres au-dessus des notes indiquent…",o:["quel doigt utiliser","combien de fois jouer","la vitesse"],a:0}]},
{t:"La position de Do",m:5,demo:{from:'C4',to:'G4',hi:['C4','D4','E4','F4','G4']},x:[
"Main droite : le <b>pouce (1) sur le Do central</b>, puis un doigt par touche : <b>Do Ré Mi Fa Sol</b> avec les doigts 1 2 3 4 5.","Main gauche : l'<b>auriculaire (5) sur le Do d'en dessous</b>, le pouce arrive sur le Sol.","C'est la « position de Do » : on peut jouer beaucoup de petites mélodies sans bouger la main.","👉 Joue Do Ré Mi Fa Sol puis redescends, lentement, en disant les notes à voix haute."],
qz:[{q:"Main droite en position de Do : le pouce est sur…",o:["Do","Sol","Mi"],a:0},{q:"Main droite : le doigt 3 tombe sur…",o:["Mi","Ré","Fa"],a:0},{q:"Main droite : l'auriculaire (5) tombe sur…",o:["Sol","La","Fa"],a:0},{q:"Main gauche : quel doigt sur le Do ?",o:["l'auriculaire (5)","le pouce (1)","l'index (2)"],a:0}]}],
p2:[
{t:"La portée et les clés",m:5,x:[
"La musique s'écrit sur une <b>portée</b> : 5 lignes. Les notes se posent sur les lignes ou dans les espaces entre elles.","Plus une note est <b>haute</b> sur la portée, plus elle est <b>aiguë</b>.","La <b>clé de sol</b> 𝄞 (souvent la main droite) dit que la 2e ligne en partant du bas est un Sol.","La <b>clé de fa</b> 𝄢 (souvent la main gauche) dit que la 4e ligne en partant du bas est un Fa."],
qz:[{q:"Une portée compte…",o:["5 lignes","4 lignes","7 lignes"],a:0},{q:"Une note placée plus haut sur la portée est…",o:["plus aiguë","plus grave","plus longue"],a:0},{q:"En clé de sol, la 2e ligne est un…",o:["Sol","Do","Fa"],a:0},{q:"La clé de fa sert surtout à…",o:["la main gauche","la main droite","la pédale"],a:0}]},
{t:"Lire les notes en clé de sol",m:6,x:[
"Le <b>Do central</b> se pose sur une petite ligne ajoutée juste sous la portée.","Sur les <b>lignes</b>, de bas en haut : <b>Mi, Sol, Si, Ré, Fa</b>.","Dans les <b>espaces</b>, de bas en haut : <b>Fa, La, Do, Mi</b>.","Pour t'en souvenir : lignes = « <b>MI</b>rabelles, <b>SOL</b>eil, <b>SI</b>este, <b>RÊ</b>veries, <b>FA</b>rniente », espaces = « <b>FA</b>bienne <b>LA</b>isse <b>DO</b>rmir <b>MI</b>nou ».","En montant d'un cran (ligne puis espace puis ligne…), on monte d'une note : Do, Ré, Mi, Fa…","La portée en image, du Do central au Fa du haut : <svg viewBox=\"0 0 320 100\" style=\"width:100%;max-width:420px;display:block;margin:6px auto\" role=\"img\" aria-label=\"Portée en clé de sol avec le nom des notes\"><line x1=\"6\" x2=\"314\" y1=\"20\" y2=\"20\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".55\"/><line x1=\"6\" x2=\"314\" y1=\"30\" y2=\"30\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".55\"/><line x1=\"6\" x2=\"314\" y1=\"40\" y2=\"40\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".55\"/><line x1=\"6\" x2=\"314\" y1=\"50\" y2=\"50\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".55\"/><line x1=\"6\" x2=\"314\" y1=\"60\" y2=\"60\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".55\"/><text x=\"8\" y=\"62\" font-size=\"46\" fill=\"currentColor\" opacity=\".7\">𝄞</text><line x1=\"43\" x2=\"61\" y1=\"70\" y2=\"70\" stroke=\"currentColor\" stroke-width=\"1\" opacity=\".55\"/><ellipse cx=\"52\" cy=\"70\" rx=\"6\" ry=\"4.5\" fill=\"#d94f7a\" stroke=\"#d94f7a\" stroke-width=\"1.6\"/><text x=\"52\" y=\"94\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\">Do</text><ellipse cx=\"77\" cy=\"65\" rx=\"6\" ry=\"4.5\" fill=\"none\" stroke=\"#d94f7a\" stroke-width=\"1.6\"/><text x=\"77\" y=\"94\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\">Ré</text><ellipse cx=\"102\" cy=\"60\" rx=\"6\" ry=\"4.5\" fill=\"#d94f7a\" stroke=\"#d94f7a\" stroke-width=\"1.6\"/><text x=\"102\" y=\"94\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\">Mi</text><ellipse cx=\"127\" cy=\"55\" rx=\"6\" ry=\"4.5\" fill=\"none\" stroke=\"#d94f7a\" stroke-width=\"1.6\"/><text x=\"127\" y=\"94\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\">Fa</text><ellipse cx=\"152\" cy=\"50\" rx=\"6\" ry=\"4.5\" fill=\"#d94f7a\" stroke=\"#d94f7a\" stroke-width=\"1.6\"/><text x=\"152\" y=\"94\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\">Sol</text><ellipse cx=\"177\" cy=\"45\" rx=\"6\" ry=\"4.5\" fill=\"none\" stroke=\"#d94f7a\" stroke-width=\"1.6\"/><text x=\"177\" y=\"94\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\">La</text><ellipse cx=\"202\" cy=\"40\" rx=\"6\" ry=\"4.5\" fill=\"#d94f7a\" stroke=\"#d94f7a\" stroke-width=\"1.6\"/><text x=\"202\" y=\"94\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\">Si</text><ellipse cx=\"227\" cy=\"35\" rx=\"6\" ry=\"4.5\" fill=\"none\" stroke=\"#d94f7a\" stroke-width=\"1.6\"/><text x=\"227\" y=\"94\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\">Do</text><ellipse cx=\"252\" cy=\"30\" rx=\"6\" ry=\"4.5\" fill=\"#d94f7a\" stroke=\"#d94f7a\" stroke-width=\"1.6\"/><text x=\"252\" y=\"94\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\">Ré</text><ellipse cx=\"277\" cy=\"25\" rx=\"6\" ry=\"4.5\" fill=\"none\" stroke=\"#d94f7a\" stroke-width=\"1.6\"/><text x=\"277\" y=\"94\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\">Mi</text><ellipse cx=\"302\" cy=\"20\" rx=\"6\" ry=\"4.5\" fill=\"#d94f7a\" stroke=\"#d94f7a\" stroke-width=\"1.6\"/><text x=\"302\" y=\"94\" font-size=\"10\" text-anchor=\"middle\" fill=\"currentColor\">Fa</text></svg><small>● plein = sur une <b>ligne</b> (Mi, Sol, Si, Ré, Fa) · ○ vide = dans un <b>espace</b> (Fa, La, Do, Mi). La clé de sol s'enroule autour de la 2e ligne : le <b>Sol</b>.</small>"],
qz:[{q:"Le Do central s'écrit…",o:["sur une petite ligne sous la portée","sur la 3e ligne","au-dessus de la portée"],a:0},{q:"La 1re ligne (en bas) en clé de sol, c'est…",o:["Mi","Do","Sol"],a:0},{q:"Le 1er espace (en bas) en clé de sol, c'est…",o:["Fa","Ré","La"],a:0},{q:"La ligne du milieu (3e) en clé de sol, c'est…",o:["Si","La","Do"],a:0},{q:"Juste au-dessus du Do central, on trouve…",o:["Ré","Si","Mi"],a:0},{q:"La clé de sol s'enroule autour de la 2e ligne, qui est donc…",o:["Sol","Mi","La"],a:0},{q:"La 5e ligne, tout en haut de la portée, c'est…",o:["Fa","Do","Si"],a:0}]},
{t:"Les durées : ronde, blanche, noire, croche",m:6,x:[
"La <b>ronde</b> (un rond vide) dure <b>4 temps</b>.","La <b>blanche</b> (rond vide avec une hampe) dure <b>2 temps</b>.","La <b>noire</b> (rond plein avec une hampe) dure <b>1 temps</b>.","La <b>croche</b> (noire avec un crochet) dure <b>un demi-temps</b> : deux croches font un temps.","Les silences aussi ont une durée : le <b>soupir</b> vaut 1 temps, la <b>demi-pause</b> 2 temps, la <b>pause</b> une mesure entière."],
qz:[{q:"Une blanche dure…",o:["2 temps","1 temps","4 temps"],a:0},{q:"Une ronde vaut combien de noires ?",o:["4","2","8"],a:0},{q:"Deux croches font…",o:["1 temps","2 temps","4 temps"],a:0},{q:"Le soupir est…",o:["un silence d'un temps","une note longue","un accord"],a:0},{q:"La note pleine avec une hampe, c'est…",o:["la noire","la blanche","la ronde"],a:0}]},
{t:"La mesure et le rythme",m:5,x:[
"La musique est découpée en <b>mesures</b>, séparées par des barres verticales.","Au début, deux chiffres : <b>4/4</b> veut dire 4 temps de noire par mesure. C'est le plus courant.","<b>3/4</b>, c'est 3 temps par mesure : le rythme de la valse.","Compte à voix haute « 1, 2, 3, 4 » en jouant : c'est le meilleur réflexe de débutant. Le <b>métronome</b> fait tic-tac pour garder un tempo régulier."],
qz:[{q:"En 4/4, une mesure contient…",o:["4 temps","3 temps","8 temps"],a:0},{q:"Le rythme de la valse, c'est…",o:["3/4","4/4","2/2"],a:0},{q:"Les mesures sont séparées par…",o:["des barres verticales","des clés","des points"],a:0},{q:"L'appareil qui bat le tempo, c'est…",o:["le métronome","le diapason","la pédale"],a:0}]},
{t:"Dièses, bémols et touches noires",m:6,demo:{from:'C4',to:'B4',hi:['C#4']},x:[
"Le <b>dièse ♯</b> monte une note d'un <b>demi-ton</b> : la touche juste à droite. Do♯ est la noire à droite du Do.","Le <b>bémol ♭</b> descend d'un demi-ton : la touche juste à gauche. Ré♭ est la même noire que Do♯.","Entre <b>Mi et Fa</b>, et entre <b>Si et Do</b>, il n'y a pas de noire : ce sont déjà des demi-tons.","Le <b>bécarre ♮</b> annule un dièse ou un bémol."],
qz:[{q:"Le dièse ♯…",o:["monte d'un demi-ton","descend d'un demi-ton","double la durée"],a:0},{q:"Do♯ et Ré♭ sont…",o:["la même touche","deux touches éloignées","des touches blanches"],a:0},{q:"Il n'y a pas de touche noire entre…",o:["Mi et Fa","Do et Ré","Sol et La"],a:0},{q:"Le signe qui annule un dièse, c'est…",o:["le bécarre","le bémol","le soupir"],a:0},{q:"Quelle est cette touche ?",kb:{from:'C4',to:'B4',labels:false,hi:['F#4']},o:["Fa♯","Mi♯","Sol"],a:0}]},
{t:"La gamme de Do majeur",m:6,demo:{from:'C4',to:'C5',hi:['C4','D4','E4','F4','G4','A4','B4','C5']},x:[
"Une <b>gamme</b>, c'est 8 notes qui montent d'un Do au Do suivant. La gamme de <b>Do majeur</b> n'utilise que des <b>touches blanches</b>.","Son secret : l'écart entre les notes suit le motif <b>ton, ton, demi-ton, ton, ton, ton, demi-ton</b>.","Main droite, doigté : <b>1 2 3, puis le pouce passe sous la main</b> pour jouer le Fa, et <b>1 2 3 4 5</b> jusqu'au Do.","👉 Joue la gamme lentement sur le clavier ci-dessous."],
qz:[{q:"La gamme de Do majeur utilise…",o:["seulement les touches blanches","seulement les noires","les deux"],a:0},{q:"Une gamme majeure compte… notes (avec le Do d'arrivée)",o:["8","5","12"],a:0},{q:"Main droite : quel doigt passe sous la main ?",o:["le pouce","l'auriculaire","le majeur"],a:0},{q:"Le motif de la gamme majeure commence par…",o:["ton, ton, demi-ton","demi-ton, demi-ton, ton","ton, demi-ton, ton"],a:0}]}],
p3:[
{t:"Les accords",m:5,demo:{from:'C4',to:'B4',hi:['C4','E4','G4']},x:[
"Un <b>accord</b>, ce sont plusieurs notes jouées <b>ensemble</b>.","La recette de l'accord majeur le plus simple : une touche, <b>on en saute une</b>, une touche, on en saute une, une touche.","<b>Do majeur = Do Mi Sol</b>, avec les doigts 1 3 5 de la main droite.","Même recette : <b>Fa majeur = Fa La Do</b>, <b>Sol majeur = Sol Si Ré</b>."],
qz:[{q:"Un accord, c'est…",o:["plusieurs notes jouées ensemble","une note très longue","une gamme rapide"],a:0},{q:"L'accord de Do majeur, c'est…",o:["Do Mi Sol","Do Ré Mi","Do Fa La"],a:0},{q:"L'accord de Sol majeur, c'est…",o:["Sol Si Ré","Sol La Si","Sol Do Mi"],a:0},{q:"🔊 Écoute : une note seule ou un accord ?",play:[['C4','E4','G4']],o:["Un accord","Une note seule"],a:0},{q:"Pour Do Mi Sol, la main droite utilise les doigts…",o:["1 3 5","1 2 3","2 3 4"],a:0}]},
{t:"Les trois accords magiques",m:5,x:[
"En Do, trois accords suffisent pour accompagner des centaines de chansons : <b>Do, Fa et Sol</b>.","On les appelle <b>I, IV et V</b> : ils sont bâtis sur la 1re, la 4e et la 5e note de la gamme.","Beaucoup de chansons pour enfants, de chants de Noël et de vieux rock tournent avec ces trois-là.","Un bon exercice : enchaîne Do, Fa, Sol, Do en comptant 4 temps sur chacun."],
qz:[{q:"Les trois accords magiques en Do sont…",o:["Do, Fa, Sol","Do, Ré, Mi","La, Si, Do"],a:0},{q:"L'accord IV en Do est bâti sur…",o:["Fa","Ré","La"],a:0},{q:"L'accord V en Do est bâti sur…",o:["Sol","Si","Mi"],a:0},{q:"Ces trois accords servent à…",o:["accompagner beaucoup de chansons","accorder le piano","lire la clé de fa"],a:0}]},
{t:"Les deux mains ensemble",m:5,x:[
"Le plus souvent, la <b>main droite</b> joue la <b>mélodie</b> et la <b>main gauche</b> l'<b>accompagnement</b> : une note grave ou un accord.","Commence toujours <b>main par main</b>, puis assemble <b>très lentement</b>.","Au début, la main gauche peut se contenter de tenir une seule note grave par mesure.","Ton cerveau apprend pendant le sommeil : ce qui coince le soir passe souvent mieux le lendemain."],
qz:[{q:"En général, la main droite joue…",o:["la mélodie","les basses","les pédales"],a:0},{q:"Pour assembler les deux mains, on commence…",o:["main par main, lentement","les deux mains, vite","par la fin du morceau"],a:0},{q:"Pour débuter, la main gauche peut…",o:["tenir une seule note grave","jouer toute la mélodie","rester sur la pédale"],a:0}]},
{t:"Doux, fort et les pédales",m:5,x:[
"« <b>Piano</b> » veut dire <b>doux</b> en italien, « <b>forte</b> » veut dire <b>fort</b>. Sur les partitions : <i>p</i> et <i>f</i>.","L'instrument s'appelait d'abord <b>pianoforte</b> : il pouvait jouer doux ET fort selon la force du doigt. Il a été inventé en Italie vers 1700 par <b>Bartolomeo Cristofori</b>.","La <b>pédale de droite</b> laisse les notes résonner après qu'on a levé les doigts.","La <b>pédale de gauche</b> adoucit le son."],
qz:[{q:"« Piano » veut dire…",o:["doux","fort","vite"],a:0},{q:"Le signe f sur une partition veut dire…",o:["fort","fin","fa"],a:0},{q:"Qui a inventé le piano ?",o:["Bartolomeo Cristofori","Mozart","Chopin"],a:0},{q:"La pédale de droite…",o:["fait résonner les notes","coupe le son","change d'octave"],a:0}]},
{t:"Bien s'entraîner",m:4,x:[
"<b>10 à 15 minutes chaque jour</b> valent mieux qu'une heure une fois par semaine.","<b>Lentement d'abord</b> : on accélère seulement quand c'est juste trois fois de suite.","On découpe : 2 mesures à la fois, puis on les relie.","Et on se fait plaisir : une petite mélodie qu'on aime motive plus qu'un exercice."],
qz:[{q:"Le meilleur rythme d'entraînement :",o:["un peu chaque jour","une longue séance par semaine","seulement avant le cours"],a:0},{q:"On accélère quand…",o:["c'est juste plusieurs fois de suite","on a fini la page","dès le début"],a:0},{q:"Un passage difficile, on le travaille…",o:["par petits morceaux","en entier, vite","jamais"],a:0}]},
{t:"Choisir son premier clavier",m:5,x:[
"Un <b>piano numérique</b> est parfait pour commencer : pas d'accordage, et un casque pour jouer sans déranger.","Idéalement <b>88 touches</b> et un <b>toucher lourd</b> (touches « lestées » ou « marteaux ») : les doigts prennent les bons réflexes pour un vrai piano.","Un clavier de 61 touches légères suffit pour découvrir, mais le toucher est différent.","Une <b>pédale de sustain</b> (la pédale de droite) est souvent fournie, sinon elle coûte peu."],
qz:[{q:"Pour garder les bons réflexes d'un vrai piano, on cherche…",o:["un toucher lourd","des touches très légères","le moins de touches possible"],a:0},{q:"Un clavier complet compte…",o:["88 touches","61 touches","49 touches"],a:0},{q:"Un avantage du piano numérique :",o:["jouer au casque","il faut l'accorder souvent","il est plus lourd"],a:0}]}]};

/* ---------- « Mon petit piano » : jouer librement ou suivre une chanson ---------- */
const SONGS=[
 {id:'clair',n:"Au clair de la lune",d:"Tout en position de Do.",x:'C4 C4 C4 D4 E4 D4 C4 E4 D4 D4 C4 C4 C4 C4 D4 E4 D4 C4 E4 D4 D4 C4'},
 {id:'ode',n:"L'Ode à la joie",d:"Beethoven, 9e symphonie.",x:'E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4 D4 D4 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4 C4 C4'},
 {id:'jacques',n:"Frère Jacques",d:"Attention au Sol grave à la fin.",x:'C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4 E4 F4 G4 G4 A4 G4 F4 E4 C4 G4 A4 G4 F4 E4 C4 C4 G3 C4 C4 G3 C4'},
 {id:'maman',n:"Ah ! Vous dirai-je, maman",d:"La mélodie de « Twinkle twinkle ».",x:'C4 C4 G4 G4 A4 A4 G4 F4 F4 E4 E4 D4 D4 C4 G4 G4 F4 F4 E4 E4 D4 G4 G4 F4 F4 E4 E4 D4 C4 C4 G4 G4 A4 A4 G4 F4 F4 E4 E4 D4 D4 C4'},
 {id:'nuit',n:"Douce nuit",d:"Noël 🎄 Ta première touche noire : Fa♯.",x:'D4 E4 D4 B3 D4 E4 D4 B3 A4 A4 F#4 G4 G4 D4 E4 E4 G4 F#4 E4 D4 E4 D4 B3 E4 E4 G4 F#4 E4 D4 E4 D4 B3 A4 A4 C5 A4 F#4 G4 B4 G4 D4 B3 D4 C4 A3 G3'},
 {id:'vent',n:"Vive le vent",d:"Pour les fêtes 🎄",x:'E4 E4 E4 E4 E4 E4 E4 G4 C4 D4 E4 F4 F4 F4 F4 F4 E4 E4 E4 E4 D4 D4 E4 D4 G4'}];
R.piano=function(){S.piano=S.piano||{songs:{}};
  V().innerHTML=`${backBtn()}<h2 style="font-size:30px">🎹 Mon petit piano</h2><div class="muted small">Touche les touches pour jouer. Le petit point marque le Do central. Monte le son du téléphone 🔊</div>
  <div class="card">${kbHTML({from:'G3',to:'E5',id:'free'})}<div class="row" style="margin-top:8px"><button class="btn ghost" id="lab">Cacher les noms</button><button class="btn ghost" onclick="R.course('pi')">🎓 Le parcours</button></div></div>
  <h3>Joue une chanson</h3><div class="muted small">La touche à jouer s'allume : suis-la, sans chrono. Sur un vrai piano, touche 🎤 : l'appli t'écoute et avance avec toi.</div>
  ${SONGS.map(s=>`<button class="card tile" style="width:100%;min-height:0;display:block" onclick="pianoSong('${s.id}')"><b>${S.piano.songs[s.id]?'✓ ':''}${esc(s.n)}</b><span>${esc(s.d)} · ${s.x.split(' ').length} notes</span></button>`).join('')}`;
  let on=true;$('#lab').onclick=()=>{on=!on;document.querySelectorAll('#free .pk i').forEach(i=>i.style.visibility=on?'':'hidden');$('#lab').textContent=on?'Cacher les noms':'Montrer les noms'}};
/* ---------- Suivre une chanson : écran « focus », tout tient sur un écran, sans chrono ----------
   On avance en touchant la bonne touche, avec « Suivante » / barre espace / flèche, ou en jouant sur un vrai piano (micro). */
const POS=['C4','D4','E4','F4','G4'];
function finger(n,base){const r=range(base,'C6').filter(x=>!x.includes('#')).slice(0,5);const k=r.indexOf(n);return k<0?0:k+1}
function songBase(N){for(const b of ['C4','G3','D4','F4','G4']){const r=range(b,'C6').filter(x=>!x.includes('#')).slice(0,5);if(N.every(n=>r.includes(n)))return b}return ''}
let wake=null,mic=null;
function stopAll(){try{wake&&wake.release()}catch(e){}wake=null;if(mic){mic.stop();mic=null}document.removeEventListener('keydown',onKey);const o=$('#pfocus');if(o)o.remove();document.body.classList.remove('pf-on')}
let onKey=()=>{};
window.pianoSong=function(id){stopAll();const s=SONGS.find(x=>x.id===id),N=s.x.split(' ');let i=0,miss=0,done=false;const base=songBase(N);
  const el=document.createElement('div');el.id='pfocus';el.className='pfocus';document.body.appendChild(el);document.body.classList.add('pf-on');
  el.innerHTML=`<div class="pf-top"><button class="pf-x" id="pfx" aria-label="Fermer">‹</button><div class="pf-t"><b>${esc(s.n)}</b><div class="prog"><i id="pfp"></i></div></div><button class="pf-mic" id="pfm" title="Je joue sur mon vrai piano">🎤</button></div>
  <div class="pf-mid"><div class="pf-prev" id="pfa"></div><div class="pf-note" id="pfn"></div><div class="pf-fing" id="pff"></div><div class="pf-next" id="pfb"></div><div class="pf-msg" id="pfmsg">${base?`Pose ta main droite : le pouce sur le ${fr(base)}. Prends ton temps, il n'y a pas de chrono.`:`Prends ton temps, il n'y a pas de chrono.`}</div></div>
  <div class="pf-kb">${kbHTML({from:'G3',to:'E5',id:'sk'})}</div>
  <div class="pf-bar"><button id="pfprev" aria-label="Note précédente">‹</button><button id="pfhear">🔊 La note</button><button id="pfall">🎵 Tout</button><button id="pfnext" class="on">Suivante ›</button></div>`;
  const kb=$('#sk');
  function draw(){const n=N[i];kb.querySelectorAll('.pk').forEach(k=>k.classList.toggle('hi',!done&&k.dataset.n===n));
    $('#pfp').style.width=(i/N.length*100)+'%';
    $('#pfa').innerHTML=N.slice(Math.max(0,i-3),i).map(x=>`<span>${fr(x)}</span>`).join('');
    $('#pfn').textContent=done?'🎉':fr(n);const f=!done&&base?finger(n,base):0;$('#pff').textContent=done?'':(f?`doigt ${f}`:'');
    $('#pfb').innerHTML=done?'':N.slice(i+1,i+5).map((x,j)=>`<span style="opacity:${1-j*.18}">${fr(x)}</span>`).join('');
    $('#pfprev').disabled=i===0||done;$('#pfnext').textContent=done?'Rejouer':'Suivante ›'}
  function next(manual){if(done){pianoSong(id);return}i++;if(i>=N.length){finish();return}draw();if(manual&&!mic)play(N[i],.9)}
  function prev(){if(i>0&&!done){i--;draw()}}
  kb._tap=(n,k)=>{if(done)return;if(n===N[i])next();else{miss++;k.classList.add('nope');setTimeout(()=>k.classList.remove('nope'),350)}};
  function finish(){done=true;i=N.length;draw();const first=!S.piano.songs[id];S.piano.songs[id]=(S.piano.songs[id]||0)+1;const d=dayRec();const gain=d.piano?0:10;d.piano=1;save();if(gain)addXP(gain);if(window.petals)petals(16);
    $('#pfmsg').innerHTML=`Bravo, tu as joué « ${esc(s.n)} » jusqu'au bout${miss?` (${miss} fausse${miss>1?'s':''} note${miss>1?'s':''}, c'est normal)`:', sans une fausse note'} !${gain?' +10 🌸':''}${first&&!mic?`<br>Prochaine étape : sur un vrai clavier, touche 🎤 et joue, l'appli t'écoute.`:''}`}
  onKey=e=>{if(e.key===' '||e.key==='ArrowRight'||e.key==='Enter'){e.preventDefault();next(true)}else if(e.key==='ArrowLeft'){e.preventDefault();prev()}else if(e.key==='Escape')close()};
  document.addEventListener('keydown',onKey);
  function close(){stopAll();go('piano')}
  $('#pfx').onclick=close;$('#pfnext').onclick=()=>next(true);$('#pfprev').onclick=prev;$('#pfhear').onclick=()=>!done&&play(N[i]);$('#pfall').onclick=()=>seq(N,420);
  $('#pfm').onclick=()=>{if(mic){mic.stop();mic=null;$('#pfm').classList.remove('on');$('#pfmsg').textContent='Micro coupé. Touche les notes à l\'écran ou appuie sur « Suivante ».';return}
    $('#pfmsg').textContent='J\'active le micro… autorise-le si ton téléphone te le demande.';
    listen(m=>{if(done)return false;const t=midi(N[i]);if(m===t||m===t-12||m===t+12){flash([N[i]]);next();return true}return false}).then(h=>{mic=h;$('#pfm').classList.add('on');$('#pfmsg').textContent='🎤 Je t\'écoute : joue la note sur ton piano, j\'avance toute seule. Pas de chrono.'}).catch(()=>{$('#pfmsg').textContent='Le micro n\'est pas disponible. Pas grave : appuie sur « Suivante » (ou la barre espace) après chaque note.'})};
  try{navigator.wakeLock&&navigator.wakeLock.request('screen').then(w=>wake=w).catch(()=>{})}catch(e){}
  draw()};

/* Micro : reconnaît la note jouée (autocorrélation), une note = une attaque */
function listen(cb){return navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}}).then(stream=>{
  ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume();
  const src=ac.createMediaStreamSource(stream),an=ac.createAnalyser();an.fftSize=4096;src.connect(an);const buf=new Float32Array(an.fftSize);
  let run=true,armed=true,floor=1,last=0,cand=-1,cnt=0;
  function tick(){if(!run)return;an.getFloatTimeDomainData(buf);let r=0;for(const v of buf)r+=v*v;r=Math.sqrt(r/buf.length);const now=performance.now();
    floor=Math.min(floor,r);if(r<.012||r<floor*1.6){armed=true;cand=-1;cnt=0;floor=Math.max(r,.0005)}
    else if(armed&&now-last>180&&now>quietUntil){const f=pitch(buf,ac.sampleRate);if(f){const m=Math.round(69+12*Math.log2(f/440));if(m===cand)cnt++;else{cand=m;cnt=1}
      if(cnt>=2&&cb(m)){armed=false;last=now;floor=r}}}
    requestAnimationFrame(tick)}
  tick();return{stop(){run=false;stream.getTracks().forEach(t=>t.stop());try{src.disconnect()}catch(e){}}}})}
function pitch(b,sr){const n=b.length;let mn=Math.floor(sr/1100),mx=Math.floor(sr/70);const c=new Float32Array(mx+2);
  for(let l=mn;l<=mx+1;l++){let s=0;for(let k=0;k<n-l;k++)s+=b[k]*b[k+l];c[l]=s}
  let e=0;for(let k=0;k<n;k++)e+=b[k]*b[k];let best=-1,bv=0;for(let l=mn+1;l<=mx;l++){if(c[l]>c[l-1]&&c[l]>=c[l+1]&&c[l]>bv){bv=c[l];best=l}}
  if(best<0||bv<e*.3)return 0;// premier pic assez fort (évite l'octave du dessous)
  for(let l=mn+1;l<best;l++){if(c[l]>c[l-1]&&c[l]>=c[l+1]&&c[l]>bv*.86){best=l;break}}
  const a=c[best-1],m=c[best],z=c[best+1],d=(a-z)/(2*(a-2*m+z))||0;return sr/(best+d)}
const rc=R.course;R.course=function(c){const r=rc.apply(this,arguments);if(c==='pi'){const h=document.querySelector('#view h2');if(h)h.insertAdjacentHTML('afterend',`<button class="btn gold" onclick="go('piano')">🎹 Mon petit piano : jouer et suivre des chansons</button>`)}return r};
})();
