# Hanami : les planches à générer (pour Fabienne)

Même méthode que pour Mes Monstres et l'App João : **tu génères les planches sur Gemini avec ces prompts**, tu me les envoies, et je fais le reste : découpe sur grille fixe, détourage, compression en webp de 150 Ko maximum, branchement dans l'appli, mode nuit, animations.

## Comment générer (à lire une fois)
1. **Un prompt = une image.** Copie le bloc « STYLE » puis le prompt de la planche, dans le même message.
2. **Format** : carré 1:1 pour les grilles, vertical 9:16 pour les décors et l'ouverture.
3. **Pas de texte dans les images.** Gemini déforme les kanji : je les ajoute moi-même avec la police de l'appli (Shippori Mincho). Il laisse donc une zone vide là où je dois les poser.
4. **Grille stricte** : un élément par case, centré, avec de la marge. C'est ce qui me permet de découper proprement.
5. Si une case est ratée, demande « regenerate only cell 7 » plutôt que toute la planche. Garde les autres.
6. Nomme les fichiers comme indiqué (`P01-ouverture.png`…), j'ai besoin des PNG d'origine, pas de captures d'écran.

### Bloc STYLE (à coller avant CHAQUE prompt)
```
STYLE: Original Japanese-inspired illustration for a calm, premium mobile learning game. Soft watercolor washes with fine sumi-e ink linework on warm cream washi paper. Palette: sakura pink #E992A6 and #D9738C, plum ink #3E3439, vermilion hanko red #C8463C, muted gold #C9A86A, matcha green #7AA572, soft sky #CFE3EC. Gentle, elegant, slightly kawaii but refined, rounded shapes, delicate paper grain, soft light. Fully original design. No text, no letters, no kanji, no numbers, no logos, no watermark, no signature, no frame around the whole image.
```

---

## A. Identité et ouverture (priorité 1)

### P01 · Écran d'ouverture « Sakura fubuki » (jour) → `P01-ouverture.png` (9:16)
```
Vertical 9:16 opening screen. A dreamy blizzard of cherry blossom petals ("sakura fubuki") swirling diagonally across the whole image, big soft petals in the foreground slightly blurred, tiny ones in the distance. At the bottom, a delicate cherry tree branch entering from the lower left, a faint silhouette of Mount Fuji and a small red torii far away in pale mist. Sky in soft gradient from cream to pale pink. The CENTER of the image is calm and empty (light cream glow) to leave room for a logo. Lots of breathing space, luminous, poetic.
```
J'y anime les pétales par-dessus (vraie neige de sakura en mouvement), puis le logo apparaît avec un coup de tampon.

### P02 · Écran d'ouverture « Yozakura » (nuit) → `P02-ouverture-nuit.png` (9:16)
```
Same composition as a night version: deep indigo night sky with a large soft full moon, glowing paper lanterns hanging from a blooming cherry branch, petals lit by warm lantern light drifting in the air, Mount Fuji silhouette and a small torii in dark blue mist. The CENTER stays calm and darker-empty for a logo. Magical, quiet, elegant.
```

### P03 · Logo et emblème → `P03-logo.png` (1:1, grille 2×2)
```
A 2x2 grid of 4 equal square cells on a plain white background, thin light grey separators. Each cell shows one variation of an original emblem for an app called Hanami: a five-petal cherry blossom drawn with a single elegant ink brushstroke, inside a round vermilion hanko seal with irregular inked edges.
Cell 1: full color, pink blossom inside a red round seal.
Cell 2: red seal only, blossom as negative space (single color).
Cell 3: blossom on a small branch with two buds, no seal, pink and plum ink.
Cell 4: app icon version: blossom seal centered on a soft cream-to-pink rounded square background.
Each emblem centered with generous margin. No text.
```
J'en tire l'icône de l'appli (téléphone, iOS, Android adaptive), le logo de l'en-tête et le sceau de l'enveloppe. Le nom « Hanami 花見 » est écrit par moi en police, pour qu'il soit net.

### P04 · L'enveloppe et le sceau du matin → `P04-enveloppe.png` (1:1, grille 2×2)
```
A 2x2 grid of 4 equal square cells on plain white, thin grey separators, one object centered per cell:
1. A closed cream washi envelope seen from the front, folded flap, a few pressed sakura petals tucked in, empty round area in the middle for a seal.
2. A round wax-like seal in sakura pink with a blossom embossed, glossy, no text.
3. The same seal cracked in two halves with tiny petal fragments flying out.
4. The envelope open with a folded letter peeking out, soft glow from inside.
```

---

## B. La compagne de jeu (comme le mochi et le Mosho)

L'appli manque d'un personnage. Je propose **Chun**, une petite mésange-moineau japonaise toute ronde (« chun chun » est le cri du moineau en japonais), avec un pétale de sakura posé sur la tête comme un chapeau. Elle accueille Fabienne, la félicite, lui rappelle sa série. Personnage 100 % original.

### P05 · Chun, 6 expressions → `P05-chun.png` (1:1, grille 3×2)
```
A 3x2 grid of 6 equal cells on plain white, thin grey separators. Character sheet of the SAME original mascot in every cell: a tiny, very round Japanese sparrow chick, cream and warm brown feathers, rosy cheeks, small dark shiny eyes, a single pink cherry blossom petal sitting on its head like a little hat, tiny orange beak, soft watercolor shading. Full body, centered, same size and same design in each cell.
1. Happy greeting, one wing raised waving.
2. Proud and cheering, both wings up, small sparkles.
3. Thinking, head tilted, wing under the beak.
4. Sleeping, eyes closed, tiny "z" shape made of petals (no letters).
5. Encouraging, holding a tiny paper scroll.
6. Celebrating, jumping with petals bursting around.
```

### P06 · Chun en saison et en voyage → `P06-chun-tenues.png` (1:1, grille 3×2)
```
Same mascot, same grid format (3x2, white, separators), same design and size:
1. Wearing a tiny straw travel hat and a small bundle on a stick (traveler).
2. Wearing a tiny summer yukata with hydrangea pattern.
3. Holding a red maple leaf like an umbrella (autumn).
4. Wrapped in a tiny knitted scarf with snowflakes on its head (winter).
5. Holding a little brush with ink (studying).
6. Sitting on a train ticket, excited (voyage).
```

---

## C. Les décors d'écran (comme les îles de Mes Monstres)

Fonds très doux, peu contrastés, **le tiers du haut vide** (le texte passe dessus).

### P07 · Accueil : le jardin → `P07-fond-accueil.png` (9:16)
```
Vertical 9:16 background, very soft and low contrast. A serene Japanese garden at dawn seen from a wooden engawa veranda: a cherry tree on the right, a small pond with a stone lantern, raked gravel, distant hills in mist. The top third is almost empty pale sky. Washed, airy watercolor, nothing in the center that competes with text.
```

### P08 · Apprendre : la bibliothèque du temple → `P08-fond-apprendre.png` (9:16)
```
Vertical 9:16 soft background. A quiet tatami study room in a temple: low wooden desk with brush, ink stone and open books, sliding shoji doors open on a blooming garden, scroll shelves, warm morning light. Top third pale and empty, low contrast, airy.
```

### P09 · Jeux : le salon de thé → `P09-fond-jeux.png` (9:16)
```
Vertical 9:16 soft background. A cozy tea house game room: low table with a go board, a few playing cards and a teapot, cushions, round window with a view on cherry blossoms, paper lanterns. Top third pale and empty, low contrast, playful but calm.
```

### P10 · Carnet : le bureau d'écriture → `P10-fond-carnet.png` (9:16)
```
Vertical 9:16 soft background. Close view of a wooden writing desk by a window: an open travel notebook with pressed flowers, a few red stamps, washi tape, a cup of matcha, sakura petals on the desk. Top third pale and empty, low contrast.
```

### P11 · Voyage : la carte illustrée du Japon → `P11-carte-japon.png` (9:16)
```
Vertical 9:16 illustrated map of Japan in antique watercolor style on cream washi: the main islands (Honshu, Hokkaido, Shikoku, Kyushu) with soft green land, pale blue sea with small stylised waves, tiny illustrated landmarks scattered (Mount Fuji, a torii, a pagoda, a castle, deer, a small shinkansen), compass rose made of a cherry blossom in a corner. NO place names, NO dots, NO route line, NO text. Geographically recognizable shape.
```
Je pose moi-même les 20 étapes, le trajet en pointillés et le petit train qui avance (pour que les positions soient justes).

---

## D. Les tampons (le cœur du jeu)

Règle commune : **tampon à l'encre**, bords irréguliers comme un vrai hanko, **une zone vide en bas ou au centre** pour le nom en kanji que j'ajoute. Une couleur d'encre par série.

### P12 et P13 · Les 20 étapes du voyage → `P12-tampons-voyage-1.png`, `P13-tampons-voyage-2.png` (1:1, grille 4×3)
```
A 4x3 grid of 12 equal square cells on plain white, thin grey separators. Each cell contains ONE original Japanese travel rubber stamp (eki stamp style): round or rounded-square frame printed in a single vermilion red ink with authentic imperfect ink texture, a simple line illustration of a landmark inside, and an EMPTY horizontal band at the bottom of the frame (for a name added later). Same frame size in every cell, centered.
Cells: 1 Nihonbashi bridge in Tokyo, 2 Asakusa temple giant red lantern, 3 Kamakura great Buddha, 4 Hakone lake with red torii in the water, 5 Mount Fuji, 6 green tea fields of Shizuoka with Fuji behind, 7 Nagoya castle with golden fish ornaments, 8 Ise shrine wooden gate, 9 Nara deer bowing, 10 Fushimi Inari tunnel of torii gates, 11 Gion street with a wooden machiya and lantern, 12 Arashiyama bamboo forest.
```
Planche 2, même prompt, cases 1 à 8 :
```
Cells: 1 Osaka castle, 2 Himeji white heron castle, 3 Miyajima floating torii, 4 Hiroshima peace dome with paper cranes, 5 Koya-san temple among cedars and lanterns, 6 Kanazawa garden with snow ropes on a pine tree, 7 Nikko red sacred bridge, 8 Sapporo snow festival and a clock tower. Cells 9 to 12: four EMPTY stamp frames (round, square, oval, gourd shape) with no illustration.
```
Les 4 cadres vides me servent pour les tampons spéciaux (journée accomplie, examen, record, série).

### P14 à P16 · Les 6 séries bonus (35 tampons) → `P14`, `P15`, `P16` (1:1, grille 4×3)
Même prompt de grille que P12, avec la couleur d'encre et le cadre de la série :
```
P14 cells 1-6, series "Japan fun", vermilion ink, round frame: 1 maneki-neko lucky cat, 2 bowl of ramen, 3 shinkansen bullet train, 4 Japanese vending machine, 5 origami crane, 6 red daruma doll.
P14 cells 7-12, series "Science & maths", indigo blue ink #3E6FA8, hexagon frame: 7 a circle with its diameter (pi), 8 golden spiral, 9 a nautilus shell (Fibonacci), 10 an ancient abacus, 11 an infinity ribbon, 12 a starry crystal lattice. No digits, no symbols.
```
```
P15 cells 1-6, series "Belgium", ochre gold ink #B8862B, shield frame: 1 Atomium, 2 Liège waffle, 3 praline chocolate box, 4 cone of fries, 5 an open comic book with speech balloons (empty), 6 a saxophone.
P15 cells 7-12, series "Sweet treats", raspberry ink #C95F86, cloud-shaped frame: 7 mochi, 8 matcha bowl with whisk, 9 dorayaki, 10 taiyaki fish cake, 11 speculoos biscuit, 12 sakura mochi in a leaf.
```
```
P16 cells 1-6, series "Zen nature", moss green ink #4F8A4F, leaf-shaped frame: 1 koi carp, 2 bamboo, 3 crane in flight, 4 autumn moon with rabbit silhouette, 5 red maple leaves, 6 lotus flower.
P16 cells 7-11, series "Romance & mystery", deep plum ink #6E1E3A, ornate oval frame: 7 a single rose, 8 an antique key, 9 a wax seal, 10 a candle, 11 a folded secret letter. Cell 12: a golden ornate frame with a cherry blossom (legendary stamp).
```

### P17 · Les tampons de réussite → `P17-tampons-reussite.png` (1:1, grille 3×3)
```
A 3x3 grid of 9 equal cells on plain white, thin grey separators. Each cell: one original celebratory hanko stamp in vermilion red ink with imperfect ink texture, empty center area, no text:
1 Day completed: cherry branch in full bloom in a round seal.
2 Lesson passed: open book with a blossom.
3 Exam passed: a red torii gate in a square seal.
4 New record: a small trophy shaped like a sake cup with petals.
5 Streak: a glowing paper lantern.
6 Perfect score: a five-petal blossom inside a double circle.
7 Voyage stage: a small steam train.
8 Omikuji great luck: a folded fortune paper tied on a branch.
9 Rank up: a blooming tree inside a gold-and-red seal.
```

---

## E. Les rangs (la progression qui pousse)

### P18 · 7 rangs, de la graine au jardin → `P18-rangs.png` (1:1, grille 4×2)
```
A 4x2 grid of 8 equal cells on plain white, thin grey separators. A growth sequence, each cell one round medallion badge with a soft gold rim and watercolor inside, same size:
1 a single seed in soft earth, 2 a tiny sprout with a bud, 3 one open cherry blossom, 4 a blooming branch, 5 a young cherry tree in full bloom, 6 a picnic under a great cherry tree with lanterns (hanami), 7 a majestic ancient cherry tree over a garden with a pond and torii, glowing gold rim. Cell 8: the same medallion empty and greyed out (locked).
```
Rangs de l'appli : Graine, Bourgeon, Fleur, Branche fleurie, Cerisier, Hanami, Maîtresse du jardin.

---

## F. Icônes (fini les emojis)

Le même trait partout : **pinceau sumi prune avec une touche de rose**, sur fond blanc. Je les convertis en icônes nettes.

### P19 · Barre du bas et en-tête → `P19-icones-nav.png` (1:1, grille 4×3)
```
A 4x3 grid of 12 equal cells on plain white, thin grey separators. Consistent icon set: simple bold sumi ink brush strokes in plum #3E3439 with ONE small sakura pink accent each, same stroke weight, centered, generous margin, no text:
1 home: a cherry blossom on a small roof, 2 learn: an open book, 3 games: a go stone and a card, 4 voyage: a torii gate, 5 notebook: a heart-shaped notebook, 6 petals currency: a single cherry petal, 7 streak: a paper lantern, 8 settings: a folding fan, 9 back arrow: a brush stroke arrow, 10 check: a brush check mark, 11 lock: a small padlock with a blossom, 12 star: a five-petal sparkle.
```

### P20 · Tuiles Apprendre et Jeux → `P20-icones-tuiles.png` (1:1, grille 4×4)
```
Same icon style, 4x4 grid of 16 cells: 1 my paths: a stone path to a torii, 2 my progress: a growing branch, 3 curiosities: a magnifying glass with a petal, 4 express challenges: an incense stick with a spark, 5 body & nutrition: a bowl with leaf and grain, 6 memory: an antique key with a blossom, 7 general culture: a scroll, 8 languages: two speech bubbles shaped like petals, 9 cybersecurity: a shield with a blossom, 10 French elegance: a calligraphy brush, 11 sudoku: a 3x3 tatami grid, 12 crosswords: a quill on grid paper, 13 memory game: two cards, 14 omikuji: a fortune box, 15 my passport: a stamp booklet, 16 my review: a folded letter.
```

---

## G. Les jeux

### P21 · Cartes du Memory, façon hanafuda originales → `P21-memory.png` (1:1, grille 4×3)
```
A 4x3 grid of 12 equal cells on plain white, thin grey separators. Each cell: one original playing card inspired by Japanese flower cards (hanafuda) but fully original, vertical rounded card, bold flat watercolor colors, black ink outlines, no text:
1 plum blossom with a nightingale, 2 cherry blossom with a lantern, 3 wisteria with a cuckoo, 4 iris with a bridge, 5 peony with butterflies, 6 bush clover with a boar, 7 full moon over grass, 8 chrysanthemum with a sake cup, 9 red maple with a deer, 10 willow in the rain, 11 paulownia with a phoenix silhouette, 12 the CARD BACK: plum-colored back with a repeated small blossom pattern and a central hanko circle.
```

### P22 · Omikuji, lanternes et branche du jour → `P22-objets.png` (1:1, grille 4×3)
```
A 4x3 grid of 12 equal cells on plain white, thin grey separators, one object centered per cell:
1 a hexagonal wooden omikuji box, 2 a rolled fortune paper, 3 an unrolled blank fortune paper with a red border, 4 a small tree with white fortune papers tied on its branches,
5 a paper lantern unlit, 6 the same lantern glowing warm, 7 a cherry branch with closed buds only, 8 the branch with 1 open blossom, 9 the branch with half its blossoms open, 10 the branch in full bloom with petals falling,
11 a cute round shinkansen train seen from the side, 12 a vintage train ticket with an empty area.
```
Cases 7 à 10 : la branche de l'accueil, qui fleurit à chaque mission faite.

---

## H. Les saisons (le thème change avec la date)

### P23 · 4 bandeaux de saison → `P23-saisons.png` (1:1, grille 1×4, bandes horizontales)
```
A grid of 4 horizontal wide bands stacked vertically, equal height, on plain white, thin grey separators. Each band is a panoramic decorative border to sit at the top of a mobile screen, flowers hanging from the top edge, empty bottom:
1 spring: cherry blossom branches and falling petals, 2 summer: blue and purple hydrangeas with a few fireflies, 3 autumn: red and orange maple leaves, 4 winter: red camellias with snow on the leaves.
```

---

## Ce que je fais de mon côté (sans image)
- **Thème** : un seul fichier de styles à base de variables, mode clair et mode nuit Yozakura, accent qui change selon la saison.
- **Typo** : Shippori Mincho pour les titres et le nom Hanami, Zen Maru Gothic pour le texte, chiffres alignés pour les scores.
- **Animations** : neige de sakura de l'ouverture, logo posé d'un coup de tampon, pétales qui volent vers le compteur, tampons qui s'impriment (rebond + éclaboussure d'encre), branche qui fleurit, lanterne qui s'allume.
- **Composants** : cartes papier, boutons qui s'enfoncent, barres de progression en branche, feuilles qui montent du bas, notifications en papier plié.
- **Chun** sur l'accueil, dans les quiz (bravo ou réfléchit) et le soir (dort si la journée est finie).

## Ordre conseillé (tu es rapide, compte ~5 min par planche)
1. **P01, P02, P03, P04** : ouverture et logo, l'effet « pro » immédiat (~20 min)
2. **P05** Chun (~5 min)
3. **P12, P13, P17** : tampons voyage et réussite (~15 min)
4. **P18, P19, P20** : rangs et icônes (~15 min)
5. Le reste quand tu veux : décors, séries bonus, memory, objets, saisons (~45 min)

Je peux brancher chaque lot dès qu'il arrive, pas besoin d'attendre d'avoir tout.

## À trancher
1. **Chun** comme compagne : oui ? Ou un autre animal (renardeau, chaton, lapin de lune) ?
2. La série « Dark romance » des tampons : je la renomme « Romance & mystère » (déjà dans P16) ou on garde le nom ?
3. Saisons automatiques selon la date, ou sakura toute l'année ?
