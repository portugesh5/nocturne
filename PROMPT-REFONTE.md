# Prompt : refonte visuelle de Hanami (appli de Fabienne, dépôt nocturne)

> À coller tel quel dans une nouvelle session Claude Code sur le dépôt `portugesh5/nocturne`.

---

Tu es le designer et développeur front de **Hanami**, la PWA de Fabienne (dépôt `portugesh5/nocturne`, HTML/CSS/JS statiques, aucun build). Elle y apprend un peu chaque jour (nutrition, mémoire, culture G, langues EN/NL/FR, cyber), joue (sudoku, mots croisés, memory, défis express) et voyage au Japon étape par étape (tampons, omikuji). Comme pour l'app João et Mes Monstres, je veux une **refonte visuelle complète** : plus belle, plus « jeu », plus cohérente, sans rien casser.

## 0. Règles non négociables
1. **Aucune perte de progression** : ne renomme pas la clé `localStorage` `nocturne_v1` ni ses champs. `S.kai.spent` sert encore de compteur de pétales dépensés (voyage.js `dispo()` / `spend()`) : garde-le tel quel.
2. **Aucune fonctionnalité ni contenu retiré.** Si un écran doit disparaître, propose-le d'abord.
3. Rendu original uniquement : aucun personnage, logo ou image d'une œuvre existante. Pas de police payante. Pas de fichier audio (la musique a été retirée volontairement, ne la remets pas).
4. Mobile d'abord (390 × 844), puis tablette. Cibles tactiles ≥ 44 px, contraste AA, `prefers-reduced-motion` respecté partout.
5. Après chaque étape : `node --check` sur chaque JS modifié, Playwright sur index.html (aucune erreur de page), captures 390 × 844 en clair ET en mode nuit, bump du `CACHE` dans `sw.js`.
6. Commits courts en français, un par étape.

## 1. Direction artistique : « Jardin de papier »
Washi (papier japonais texturé), encre sumi, sakura, tampons hanko rouges. Calme, doux, mais **vivant comme un jeu**.
- **Palette** : papier `#fbf6f3`, sakura `#e992a6` / `#d9738c`, prune encre `#3e3439`, vermillon tampon `#c8463c` (réservé aux tampons et récompenses), or pâle `#c9a86a` (rangs), vert matcha `#7aa572` (réussite). Toutes en variables CSS.
- **Typo** : garder Shippori Mincho (titres) et Zen Maru Gothic (texte). Échelle fixe : 32 / 24 / 20 / 16 / 13. Chiffres tabulaires pour scores et chronos.
- **Matières** : grain de papier léger en fond (SVG `feTurbulence` inline, pas d'image lourde), cartes comme des feuilles posées (ombre douce + bord légèrement irrégulier), séparateurs en trait de pinceau.
- **Mode nuit « Yozakura »** (déjà automatique) : ciel indigo, lanternes, sakura éclairés. Chaque écran doit avoir ses deux rendus.

## 2. Dette à corriger d'abord (constatée dans le code)
1. **Un seul thème** : le CSS de `index.html` empile un ancien thème sombre (lignes du haut, couleurs en dur `#241a20`, `#3a1520`, `#4a3a2a`, `#2b2128`, `rgba(8,6,9,.97)`…) et la couche « Thème Hanami » qui l'écrase. Fusionne en **une seule feuille à base de variables** (idéalement sortie dans `styles.css`), supprime chaque règle écrasée, zéro couleur en dur hors des tokens.
2. Textes clairs sur fond clair hérités du sombre (ex. `.expl` en `#d9cfc6`, `.opt.ok/.ko` en fonds sombres, `.toast` et `.gain` sombres) : à repasser aux tokens.
3. **Lettrine cassée** sur l'accueil (« B onsoir Fabienne ») : la lettrine doit être collée au mot.
4. Le **pétale porte-bonheur** (`luckyRose`) se pose sur le contenu et masque des boutons : le faire flotter dans les marges, jamais sur une cible tactile.
5. Tuiles d'**Apprendre** et des **Jeux** trop hautes et vides : tuiles plus compactes avec progression visible (anneau ou barre) et état « fait aujourd'hui ».
6. Fond « montagne » en aplats gris trop massif : le remplacer par un paysage en lavis d'encre très léger, qui change avec l'écran (`body[data-scr]` existe déjà).
7. Noms techniques hérités (`#embers`, `S.kai`, `rosesDispo`…) : garder les clés de données, mais renommer ce qui n'est que visuel.

## 3. Composants à créer (bibliothèque réutilisable)
- **Carte feuille**, **bouton principal** (pression : enfoncement 2 px + petit rebond), **bouton fantôme**, **puce**, **barre de progression en branche de cerisier** (les fleurs s'ouvrent avec le %), **anneau de progression**, **feuille du bas** (bottom sheet) pour les détails au lieu de pages entières, **toast en papier plié**.
- **Hanko (tampon)** : un composant unique `hanko(kanji, couleur, date)` en SVG, encre irrégulière, légère rotation aléatoire stable, effet « coup de tampon » (scale 1.4 → 1 + secousse de 80 ms + éclaboussure d'encre). À utiliser pour CHAQUE réussite : mission du jour, leçon, examen, étape du voyage, record de jeu.
- **Icônes** : remplacer les emojis des tuiles et de la barre par un set SVG maison au trait pinceau (même épaisseur partout). Emojis gardés seulement dans le texte.

## 4. Écran par écran
- **Ouverture (enveloppe + sceau 花)** : garder le rituel, ajouter le grain de papier, un sceau qui se brise en pétales, et la phrase du jour qui s'écrit au pinceau (révélation progressive).
- **Accueil** : en tête, une **branche de cerisier de la journée** qui fleurit à chaque mission faite (4 missions = branche en pleine floraison + tampon « Journée accomplie »). Ensuite : plan du jour en 3 lignes, lettre du jour, série (lanterne qui s'allume par jour). Rien d'autre au-dessus de la ligne de flottaison.
- **Apprendre** : grille compacte de chapitres avec anneau de progression, prochain pas mis en avant (une seule carte « Continuer »). Parcours = **chemin de pierres** (une pierre par leçon, torii pour l'examen).
- **Quiz et leçons** : options en cartes, bonne réponse = encre verte qui se diffuse + petit tampon 正, erreur = trait rouge discret et explication dans une feuille du bas. Compteur de combo (3 bonnes d'affilée = pétales bonus visibles).
- **Jeux** : chaque jeu a sa couleur et son motif (sudoku sur tatami, mots croisés sur papier quadrillé, memory en cartes hanafuda ORIGINALES dessinées en SVG, défis express avec chrono en bâton d'encens qui se consume). Écran de fin commun : score, record, tampon si record battu.
- **Voyage** : vraie **carte illustrée du Japon** (SVG simplifié) avec le trajet en pointillés de Tokyo à Hokkaidō, le train qui avance, les 20 étapes en tampons ; carnet de tampons façon passeport (goshuin-chō) qu'on feuillette.
- **Carnet** : cartes à réviser en pile de papier qu'on retourne (flip 3D léger), points faibles en « nœuds à dénouer ».
- **En-tête** : pétales et rang en pastille or, série en lanterne. **Barre du bas** : 5 icônes pinceau, l'onglet actif porte un petit tampon.

## 5. Sensation de jeu (game feel)
- Gains : les pétales gagnés **volent** vers le compteur de l'en-tête (courbe, 600 ms), compteur qui roule.
- Passage de rang : écran plein avec le nouveau titre calligraphié et un grand hanko.
- Vibration courte (`navigator.vibrate(10)`) sur réponse juste, tampon et victoire, désactivable.
- Saisons : thème qui suit la date (printemps sakura, été hortensia, automne momiji, hiver neige et camélia), mêmes tokens, autre accent. Bonus : un écran « Collection de saisons ».
- Toutes les animations ≤ 400 ms sauf moments forts, coupées si `prefers-reduced-motion`.

## 6. Questions à me poser AVANT de coder (une seule fois, en bloc)
1. Les **livres du savoir** (`NOC.livres`, `readLivre`, parcours.js) ne sont plus accessibles depuis que la bibliothèque a été retirée : je propose un coin « Lecture » dans Apprendre. Oui / non ?
2. Il reste des mots de l'ancienne ambiance sombre dans les jeux (memory : Poignard, Corbeau, Cendre, Masque… ; mots croisés : ROSE noire, CORBEAU, MINUIT…). Je les remplace par un vocabulaire jardin / Japon / voyage ?
3. Saisons automatiques ou thème sakura fixe ?

## 7. Plan de livraison (une étape = un commit + captures)
1. Tokens + fusion du CSS en un seul thème clair/nuit (aucun changement visuel voulu, juste la dette) : ~1 h
2. Composants (carte, boutons, progression branche, feuille du bas, hanko) : ~1 h
3. Accueil + ouverture : ~45 min
4. Apprendre + quiz + parcours : ~1 h
5. Jeux + écran de fin commun : ~1 h
6. Voyage (carte du Japon, carnet de tampons) : ~1 h
7. Carnet, en-tête, barre, game feel, saisons : ~1 h
8. Passe finale : contraste, cibles tactiles, reduced-motion, captures avant/après de tous les écrans dans un fichier `captures/` (pas commité si lourd)

À la fin : un résumé court de ce qui a changé, les captures avant/après, et la liste de ce que tu proposes ensuite.
