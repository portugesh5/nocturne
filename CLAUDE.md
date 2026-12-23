# Hanami : règles pour Claude (développeur et mainteneur)

Hanami (花見) est l'appli de Fabienne : un jardin zen où elle apprend un peu chaque jour (nutrition, culture générale, langues EN/NL, mémoire, cyber) et joue (sudoku, memory, mots croisés), avec un voyage au Japon et des tampons à collectionner. João l'a commandée ; Claude la construit et la fait VIVRE.

## Cap
- Vivante : Fabienne ne doit jamais « avoir fait le tour ». Chaque jour apporte du nouveau, et le contenu évolue avec ce qu'elle a appris.
- Fun d'abord : surprenant, doux, jamais scolaire ni moralisateur. Ton : tutoiement, chaleureux, français, pas de tirets longs.
- Thème Hanami (sakura, zen, Japon). Plus rien de « dark romance » ni de Lakestone (retiré le 2026-12-10).

## Architecture
- PWA statique, aucun build, servie par GitHub Pages depuis `main` (dépôt portugesh5/nocturne). Lien : https://portugesh5.github.io/nocturne/
- Ordre des scripts : content.js, courses.js, cursus2.js, cursus3.js, hanami.js, ouverture.js, script inline (S, R, go, quiz, mission, addXP, hdr, showSeal, cwBuild…), parcours.js, fx.js, nsync.js, voyage.js, coach.js, chun.js, art.js, jardin.js.
- État : localStorage `nocturne_v1` (objet `S`). Ne jamais changer la clé ni la forme de `S` sans migration : c'est la progression de Fabienne.
- Synchro : nsync.js écrit `journal.json` dans le dépôt PRIVÉ portugesh5/nocturne-data (jeton GitHub sur son téléphone). Sur un nouveau téléphone, coller le même jeton dans Carnet › Mon bilan rapatrie la progression (la plus riche gagne).
- Illustrations dans `img/` (webp), branchées par art.js ; mascotte Chun (chun.js). Thème jour par défaut, nuit au choix (`html.night`, `localStorage.hn_theme`).
- Après toute modification JS/CSS : incrémenter `CACHE` dans sw.js (hanami-vN).

## Contenu (où ajouter)
- `jardin.js` : le jardin vivant, c'est ICI qu'on ajoute au quotidien.
  - `NOC.cwThemes` : mots croisés à thème (rotation à chaque grille). Mots en MAJUSCULES sans accent, 3 à 10 lettres, définitions courtes et amusantes. Ajouter des mots aux thèmes et de nouveaux thèmes (ex. « Ce que tu as appris » avec le vocabulaire des leçons qu'elle a réussies).
  - `NOC.curiosites.push(...)` {c, t} : 7 par jour en rotation.
  - `NOC.culture.push(...)` {c, t, q, a, w:[2 leurres]} : 10 par jour, quiz le lendemain.
- `content.js` / `hanami.js` : contenus de base (nutrition, phrases, mots, sagesse, voyage, séries de tampons).
- Faits VÉRIFIÉS (recherche web en cas de doute), rien de médical personnalisé, pas de doublon (chercher avant d'ajouter).

## Piano
- `piano.js` : parcours `pi` (NOC.cursus.pi, niveaux p1 Découvrir le clavier, p2 Lire et compter, p3 Premiers morceaux ; leçons {t,m,x,qz,demo}), questions avec `kb` (clavier surligné) ou `play` (écoute), son Web Audio sans fichier. « Mon petit piano » (`go('piano')`) : clavier libre + chansons à suivre (SONGS, notes `C4 D4…`). Ajouter des chansons (mélodies du domaine public, vérifiées note à note) pour la garder motivée.
- Suivre une chanson (`pianoSong(id)`) : écran « focus » plein écran (`#pfocus`), tout tient sans scroll, aucun chrono. On avance en touchant la bonne touche, avec « Suivante » / barre espace / flèche (← pour revenir), ou avec 🎤 : le micro reconnaît la note jouée sur un vrai piano (autocorrélation, `listen`), et ignore le son de l'appli (`quietUntil`). Doigté affiché si la chanson tient dans une position de 5 doigts (`songBase`). Écran gardé allumé (wake lock).

## Noël
- Du 1er décembre au 6 janvier, `fx.js` met `body.xmas` : flocons (❄ ❅ ❆ ✻) à la place des pétales (fond et récompenses `petals()`), guirlande lumineuse sous l'en-tête. Désactivable sur l'accueil (bouton à côté du thème, `localStorage.hn_xmas`='off'). Le bandeau `saison-hiver` et Chun en écharpe viennent d'art.js.

## Destinations du voyage
- Japon : `NOC.voyage` (hanami.js), 20 étapes, `S.hn.v`.
- Corée : `coree.js` (`NOC.coree`, 20 étapes avec spécialité, fait vérifié et mot coréen `w`). Débloquée automatiquement à la fin du Japon (cérémonie, billet offert). État `S.hn.kr` {v, d, fin}, choix `S.hn.dest` ('jp'|'kr'). En mode Corée : décors `kr-bg-*`, bandeau `kr-saison-*`, ouverture `kr-splash-*`, memory `kr-carte-*`, tampons `kr-st-N`, cartes postales `kr-pc-N`. Carte du monde (`monde.webp`) en bas du voyage.
- Chine : `chine.js` (`NOC.chine`, 20 étapes de Pékin à Hong Kong, champ `p` = n° d'image cn-pc-p / cn-st-p, mot de mandarin `w` [hanzi, pinyin, sens]). Débloquée à la fin de la Corée (`cnUnlock`). État `S.hn.cn` {v, d, fin}, `S.hn.dest`='cn', `body.cn`. Images cn-* (fonds, ouverture, carte, objets, memory cn-carte-N), Chun : chun-panda, chun-lanterne, chun-calligraphie, chun-the.
- Routes par pays : `routes.js`. Classique (20 étapes) → 3 thèmes (`NOC.themes[jp|kr|cn]` : À table, Les mains, Nature et bien-être ; étapes {im, n, k, d, f, q, a, w}) → Expert. Finir le classique d'un pays ouvre le pays suivant ET un thème de plus dans chaque pays déjà fini (`opened(c)`). État `S.hn.th` {'jp-table': n}, annonces `S.hn.thSeen`. Expert et thèmes de la Chine : contenu À FAIRE avant que les 3 thèmes du Japon soient finis (images : prompts dans PLANCHES-VOYAGE.md). Icônes rt-*, images jt-/jm-/jn- (Japon), kt-/km-/kn- (Corée).
- Pluies par pays (routes.js) : pl-kr-* (mugunghwa, ginkgo) et pl-cn-* (prunier, lanternes) remplacent les pétales en mode Corée/Chine, sauf en mode Noël.
- Destination suivante : un nouveau pack d'images (prompts K20 « emblèmes ») + un fichier comme coree.js, et un point de plus dans `WORLD`.

## Gestes (motion.js)
- `motion.js` (chargé en dernier, window.MOTION) : 10 micro-interactions génériques (squash des bascules, pastille qui glisse dans la barre du bas et `.tabs`, bouton aimanté `.btn.gold`, squelette des images, barre de progression sur le bouton qui lance un fetch, pop-ups `.txtpop` et `.hn-pop` qui s'ouvrent depuis le doigt, défilement horizontal qui penche, cœur liquide sur « Je l'ignorais », maintenir pour confirmer prêt pour une future action destructive). Réglages dans `CFG` en tête du fichier. Pas sur la lettre au sceau.
- `vivid.js` (chargé après motion.js, window.VIVID, réglages `CFG`) : onglets qui glissent (View Transitions), cartes en cascade, compteur de pétales `#xp` qui défile avec une gerbe, bonne réponse = gerbe de pétales (flocons en mode Noël), mauvaise = petit tremblement, boutons gélatine, toucher = 3 pétales (sauf dans les jeux), Chun s'écrase quand on le touche, en-tête en verre au défilement.
- vivid.js v2 (2026-12-18) : ciel qui suit l'heure (`.vv-sky` au-dessus de #bgart, aube, jour, crépuscule, nuit), carte « 🌱 Ton jardin » sur l'accueil (une fleur par leçon réussie, compté depuis `S.parc.les` + `S.cyber.done`, les nouvelles poussent ; mémoire de visite dans `localStorage.hn_vv_garden`, jamais dans `S`), tampons et passages de rang qui claquent (éclaboussure d'encre, secousse).

## Style « Zen verre » (zen.css)
- `zen.css` (2026-12-18, demandé par João : plus moderne, fondu avec le fond), chargé en dernier dans le `<head>` : cartes, tuiles, réponses et boutons en verre dépoli, illustration de fond plus visible (`#bgart` à .6 le jour, .38 la nuit), barre du bas en pilule flottante, coins à 24 px, ombres rosées. Toujours prévoir le rendu nuit (`html.night body …`). Tout nouvel écran suit ce style.

## Hanami épuré (epure.css)
- `epure.css` (2026-12-22, demandé par João : plus moderne), chargé après zen.css : cartes pleines sans flou ni bordure, tuiles alignées (icône, titre, texte), grands titres, UNE couleur forte (rose profond `--ep-rose`). Il l'emporte sur « Zen verre ». Les couleurs passent par `--ep-*`, la nuit ne change que ces variables (`html.night body`).

## Bouton « précédent »
- Bouton « précédent » du téléphone (2026-12-23, demandé par João) : `retour.js` (window.RETOUR, le MÊME fichier dans Joao, nocturne et mes-monstres : corriger les 3 ensemble). Fenêtre ouverte = elle se ferme, sinon écran d'avant, à l'accueil = « Encore une fois pour quitter ». Partie ou combat en cours = 2 appuis. L'adaptateur (id, go, layers, up, busy) est dans accueil.js. Ne jamais appeler history.pushState ni location.hash ailleurs. Test : `tests/retour.e2e.js`. Un « ‹ » (`.back`) dessiné hors de `go()` = sous-écran : le retour appuie dessus.

## Règles
- Ne rien supprimer de ce qu'elle a gagné. Ne jamais modifier journal.json (écrit par l'appli).
- Avant de pousser : `node --check` sur chaque JS modifié ; si Playwright est là, ouvrir l'appli (vrai toucher sur le sceau de la lettre, pas de `force`) et vérifier zéro erreur de page.
- Commits courts en français sur `main`.

## Le monde du jour (actu)
- `actu.json` (public) : `{updated, editions:[{d, brief, items, be, bank, good}]}`, la plus récente en premier, garder 14 éditions. Chaque actu : `{cat, ic, t, s, why, x, mots:[{m,d}], src:{n,u}, q, a, w:[2 leurres]}`. `x` + `mots` = le bouton « Je ne comprends pas, explique-moi » (explication simple, sans jargon, et petit lexique).
- 4 onglets (`actu.js`) : 🌍 `items` Le monde (5 actus générales étonnantes : science, espace, nature, culture, histoire, inventions), 🇧🇪 `be` Autour de toi (3 à 4 : vie en Belgique, IA, robots, nouvelles règles qui la concernent), 🏦 `bank` Banque & plaintes (3 à 4 : banques belges, fraude, Ombudsfin, FSMA, BNB, Febelfin, Test-Achats, nouvelles règles européennes et belges pour les clients ; utile pour son travail), ☀️ `good` Ça va mieux (2 ou 3 nouvelles positives qui rassurent sur l'avenir). Carte sur l'accueil avec raccourcis, « Je l'ignorais » +3 / « Je savais » +2, quiz de l'édition d'avant (6 questions piochées dans tous les onglets, +5 par bonne réponse, une fois). État `S.actu` {seen, r, qz}.
- Règles : des 7 derniers jours de préférence (pour `be` et `bank`, une règle qui vient d'entrer en vigueur ou arrive bientôt compte aussi), vérifiées par recherche web, sources précises, résumées avec tes mots. Neutre, pas d'avis politique, pas de faits divers tristes, rien de médical personnalisé, jamais de conseil financier personnalisé. Rien d'incertain : si une info n'est pas confirmée, on la laisse.

## Accueil épuré (accueil.js)
- `accueil.js` (2026-12-18, demandé par João : « trop de choses sur l'accueil »), chargé en dernier, réorganise `R.home` sans rien supprimer : carte d'accueil + rang/série/pétales en pastilles, mot de Claude, révisions dues, Ta lettre du jour, rangée de 4 raccourcis (Parcours, Défi express, Curiosités, Voyage), Le monde du jour, puis « Plus pour toi » repliable (plan du jour, jardin, parcours, défis, tuiles, Corée/Chine, rang, boutons de thème ; état dans `localStorage.hn_home_more`). Tout nouveau bloc d'accueil : décider s'il va en haut (action du jour) ou dans « Plus ».
- Plus aucun bouton muet dans le voyage : étapes à venir, routes verrouillées et bouton « Encore N pétales » expliquent ce qu'il faut faire (toast). Chun sur la carte laisse passer le toucher (`.jchun` pointer-events:none).

## Lois de l'UX (elan.js)
- `elan.js` (2026-12-19, chargé après accueil.js, styles en fin de zen.css avec rendu nuit). Rien n'est stocké dans `S`.
- Peak-end : chaque fin de séance montre la carte `.pe-card` en tête de l'écran de résultat : Chun (fête si sans faute, bravo, ou pense si moins de 50 %), une phrase qui rappelle ce qu'elle vient d'apprendre (titre de la leçon + une bonne réponse ou son explication, modèles variés `T_WIN`, `T_TOP`, `T_SOFT`, `T_E`, `T_SAY`, `T_QA`), les pétales gagnés pendant la séance, et une floraison (flocons en mode Noël, rien si « réduire les animations »). Branché par `peakWrap()` en tête de `drill()` (parcours.js) et de `quiz()` (index.html) ; option `peak:'titre'` pour nommer la séance, `peak:false` pour l'éteindre (cartes du Carnet une par une) ; `peakShow(el,{title,s,n,xp,got})` pour les autres fins (révision du Carnet). Les récompenses ne changent pas.
- Goal gradient : `voyageGoal()` (« Plus que N étapes avant <étape phare> », étapes phares par pays dans `PHARES`, destination en cours selon `S.hn.dest`) et `rankGoal()` (« Encore N pétales avant « rang » »). Barres dans la carte d'accueil (`.pe-goals` dans `.has-chun`, touche = voyage) et dans la carte « Prochaine étape » du voyage ; lueur qui pulse (`.near`, `.pe-glow`) à moins de 20 % du but. Le raccourci Voyage compte les étapes de la destination en cours. Test : `tests/ux.e2e.js` (serveur sur 8140).

## Reprendre (resume.js)
- `resume.js` (2026-12-19, chargé après elan.js, styles `.rs-*` en fin de zen.css avec rendu nuit) : effet Zeigarnik. Sur l'accueil, juste sous « Ta lettre du jour », UNE carte compacte « 🌸 Reprendre là où tu t'es arrêtée » : la chose entamée la plus récente (leçon de parcours ouverte mais pas réussie, sudoku ou mots croisés entamés, niveau où il reste 1 à 3 leçons), à défaut une étape de voyage payée à 70 % ou plus. Barre N/M, un seul bouton qui y mène (`resumeNext()`). Rien d'entamé = pas de carte.
- Mémoire hors de `S` : `localStorage.hn_resume` {les:{c,l,j,ts}, sdk, cw} (en enveloppant openLesson, cyLesson, R.sudoku, R.cw, sdkStart, sdkInput). Aucune récompense ne change. Test : `tests/resume.e2e.js` (serveur sur 8152).

## Progrès offert (endowed.js)
- `endowed.js` (2026-12-19, chargé après resume.js, styles `.eo-*` en fin de zen.css avec rendu nuit) : une barre neuve commence par un VRAI pas déjà fait (pastille `✓ …`), jamais un faux pourcentage ; les comptes restent exacts (0/5 leçons reste 0/5). `eoBar(gift, full, n, m, unité)` dessine la barre.
- Parcours : le niveau ouvert par un examen réussi commence par « ✓ <niveau précédent> » (tuile de Mes parcours, écran du parcours avec une 1re ligne cochée « Examen « … » réussi », carte Reprendre). La carte Reprendre propose aussi le niveau tout neuf (`kind:'new'`, « Commencer ») dans les 21 jours qui suivent l'examen (resumeNext enveloppé ; les candidats de resume.js portent `c`, `l`).
- Voyage : la Corée commence par « ✓ Japon », la Chine par « ✓ Corée » (carte « Prochaine étape », v/20 étapes) ; le billet offert est seulement cité. Thèmes : la bande des cartes postales commence par la route classique du pays (`.rtpc.eo-pre`).
- Rien dans `S`, aucune récompense ne change. Test : `tests/endowed.e2e.js` (serveur sur 8154).

## Reconnaître (recognize.js)
- `recognize.js` (2026-12-20, chargé après endowed.js, styles `.rc-*` en fin de zen.css avec rendu nuit) : « reconnaître plutôt que se souvenir ». Seulement là où elle révise (option `rc:1` de `quiz()`/`drill()` : Carnet, quiz de culture d'hier, quiz de l'actu d'hier, révision express, points faibles).
- Au-dessus de la question, un rappel discret `.rc-ctx` : icône, source et quand (« Culture générale · Belgique · lu hier », « Anglais A1 · leçon 3 « La famille » · réussie mardi », « Le monde du jour · paru vendredi »), jamais la réponse. Origine retrouvée par `RECO.origin(q)` (index des faits, nutrition, phrases et questions des leçons ; `rcTag(q,ctx)` pour l'actu).
- Après une erreur, « 🌸 Relire » déplie l'extrait d'origine : le fait, l'actu (titre, résumé, source), le passage de la leçon le plus proche ; en langue, le point clé et les phrases de la leçon, celle de la question surlignée, avec 🔊.
- Dates dans `localStorage.hn_reco` {s:{id:date}} (addCard enveloppé, faits notés à l'ouverture de Culture générale), jamais dans `S`. Aucune récompense ne change. Test : `tests/recognize.e2e.js` (serveur sur 8156).
- Écran du parcours : quand endowed.js pose sa barre, le compte n/m n'est plus répété dans l'en-tête de la carte.

## Légèreté (2026-12-22)
- Images dans un cache à part (`hanami-img-1`) gardé d'une version à l'autre : changer `CACHE` ne les efface plus. Une fois par version, sw.js compare la taille en ligne (HEAD) et ne retélécharge que l'image changée (visible à l'ouverture suivante). Les 3 applis partagent l'adresse github.io : ne jamais supprimer un cache sans son préfixe.
- Animations sans fin : seulement `transform` et `opacity` (jamais background-position, box-shadow, filter, left), sinon le téléphone travaille en continu.
- Cartes du voyage : `HN_SPREAD` (art.js) écarte les étapes trop proches, ronds de 26 px. Texte posé sur le décor (`.epi`, `#view>p`) : encre foncée et halo clair, rendu nuit prévu.
