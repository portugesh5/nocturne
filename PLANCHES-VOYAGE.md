# Hanami · Voyage : planches pour Gemini (thèmes Japon et Corée, Chine classique, pluies par pays)

> **Pour João** : envoie ce fichier tel quel à Gemini avec la phrase « Génère toutes ces planches, une par une, dans l'ordre ». Pour la planche 16 (Chun en Chine), joins aussi les 2 images de référence de Chun. Renvoie-moi ensuite les images, nommées comme indiqué (ou dans l'ordre, je les reconnais).

---

## Brief for Gemini (read first)

You are illustrating **Hanami**, a calm, premium mobile learning game for an adult woman. In the game she travels country by country, one step at a time. Each step shows a **watercolor postcard** of a place or a tradition, and gives her a stamp for her travel diary. Japan is done; she is now in Korea; China comes next. Each country has 3 levels: **Classic** (what everyone should know), **Themes** (food, crafts, nature and well-being), **Expert** (what only locals know).

Please generate the **16 sheets below, one image per sheet, in order**. They will be cut automatically by code, so the layout rules matter more than anything.

### Layout rules (all sheets)
1. **Strict grid**: exactly the number of rows and columns requested, equal cells, thin light grey separators, plain white background between cells.
2. **One subject per cell**, centered, with a clear margin. Nothing crosses into a neighbouring cell.
3. **No text anywhere**: no letters, no Chinese characters, no hangul, no kanji, no numbers, no labels, no logos, no watermark, no signature. Leave calm empty space instead; the app adds text itself.
4. Postcard cells are full square scenes (edge to edge inside the cell). Object and icon cells are a single object on plain white, so they can be cut out.
5. **Fully original designs**: no existing characters, brands or famous artworks copied.
6. Same art style across all sheets of the same country.

### Style blocks (paste the matching one in front of each prompt)

**STYLE JAPAN**
```
STYLE: Original Japanese-inspired illustration for a calm, premium mobile learning game. Soft watercolor washes with fine sumi-e ink linework on warm cream washi paper. Palette: sakura pink #E992A6 and #D9738C, plum ink #3E3439, vermilion hanko red #C8463C, muted gold #C9A86A, matcha green #7AA572, soft sky #CFE3EC. Gentle, elegant, slightly kawaii but refined, rounded shapes, delicate paper grain, soft light. Fully original design. No text, no letters, no kanji, no numbers, no logos, no watermark, no signature, no frame around the whole image.
```

**STYLE KOREA**
```
STYLE: Original Korean-inspired illustration for a calm, premium mobile learning game. Soft watercolor washes with fine ink linework on warm hanji paper. Palette: celadon green #4F8A78 and #9CC5B5, mugunghwa pink-violet #C77BA8, dancheong red #B8443A, ginkgo gold #D9A83A, ink navy #2F3A4A, soft sky #D6E6EE. Gentle, elegant, slightly kawaii but refined, rounded shapes, delicate paper grain, soft light. Fully original design. No text, no letters, no hangul, no numbers, no logos, no watermark, no signature, no frame around the whole image.
```

**STYLE CHINA**
```
STYLE: Original Chinese-inspired illustration for a calm, premium mobile learning game. Soft watercolor washes with fine gongbi-like ink linework on warm rice paper (xuan paper texture). Palette: cinnabar red #B8322A, jade green #5E9C82, imperial gold #CFA54A, plum blossom pink #E7A1B0, ink black #2B2A2E, misty blue #C9DCE4. Gentle, elegant, slightly kawaii but refined, rounded shapes, delicate paper grain, soft light, misty mountains feeling. Fully original design. No text, no letters, no Chinese characters, no numbers, no logos, no watermark, no signature, no frame around the whole image.
```

---

## 1 · Pluies de chaque pays → `V01-pluies.png` · STYLE KOREA · 1:1
In Japan, cherry petals fall across the screen. Each country gets its own falling particles.
```
A 3x3 grid of 9 equal square cells on plain white, thin light grey separators, one small floating particle per cell, centered, drawn large to fill about 60% of the cell, soft watercolor with a light ink outline, plain white around it (to be cut out):
Row 1 (Korea): 1. a single mugunghwa (rose of Sharon) petal, pink-violet with a deeper center vein; 2. a whole small mugunghwa flower seen from above, five petals, red-violet heart; 3. a golden yellow ginkgo leaf, fan shaped.
Row 2 (China): 4. a single pink plum blossom petal, round; 5. a whole five-petal plum blossom flower with tiny yellow stamens; 6. a tiny red paper lantern with a gold tassel.
Row 3 (China and Korea): 7. a small red paper-cut style flower confetti (no characters); 8. a soft white snowflake-like willow catkin fluff; 9. a small autumn maple-like red Korean leaf.
```

## 2 · Japon, thème « À table » → `V02-jp-table.png` · STYLE JAPAN · 3:4
```
A 3x4 grid (3 columns, 4 rows) of 12 equal square watercolor postcards on plain white, thin light grey separators, one scene per cell, full scene inside each square, no text:
1. a traditional washoku meal tray with rice, miso soup and small side dishes;
2. a cook straining golden dashi broth with kombu seaweed;
3. terraced tea fields and a bowl of whisked bright green matcha;
4. a small bowl of sticky natto beans with green onions;
5. red pickled ume plums drying on bamboo trays in the sun;
6. hand-cut buckwheat soba noodles on a bamboo tray;
7. marbled beef cooking on a small grill;
8. a colorful train station bento box on a seat by a train window;
9. wooden sake barrels and a small wooden cup in an old brewery;
10. a sunny Okinawan table with colorful healthy dishes and an elderly smiling couple;
11. a pair of chopsticks resting on a small ceramic rest (theme icon, plain background);
12. a steaming bowl of white rice (cover image).
```

## 3 · Japon, thèmes « Les mains » et « Nature et bien-être » → `V03-jp-mains-nature.png` · STYLE JAPAN · 3:4
```
A 3x4 grid (3 columns, 4 rows) of 12 equal square watercolor postcards on plain white, thin light grey separators, one scene per cell, no text:
1. hands lifting a sheet of handmade washi paper from a wooden vat;
2. a white porcelain vase painted in cobalt blue in a kiln workshop;
3. indigo dyed fabrics drying in the wind;
4. a cracked tea bowl repaired with shining gold seams;
5. a blacksmith forging a kitchen knife with sparks;
6. a glossy red and black lacquered bowl with a fine gold pattern;
7. a mossy forest with an enormous ancient cedar tree;
8. a snowy village of steep thatched roof houses at dusk with warm windows;
9. steaming hot spring pools in a town with white vapor rising;
10. an old stone pilgrimage path through a deep cedar forest;
11. a person breathing calmly among tall trees in soft forest light (forest bathing);
12. a small furoshiki-wrapped parcel with a pressed flower (cover image).
```

## 4 · Corée, thèmes (1/2) → `V04-kr-themes-a.png` · STYLE KOREA · 1:1
```
A 3x3 grid of 9 equal square watercolor postcards on plain white, thin light grey separators, one scene per cell, no text:
1. a red-gated Chinatown street in Incheon and a bowl of black bean sauce noodles;
2. a covered Seoul food market with sizzling mung bean pancakes;
3. a volcanic island harbor with squids drying on lines in the wind;
4. an elegant royal court meal served on many small brass dishes;
5. a family making kimchi together in a courtyard with big bowls of red-seasoned cabbage, autumn mood;
6. a statue of a seated king in front of a palace gate on a wide plaza, soft morning light;
7. a woman in a flowing pastel hanbok in a palace garden (seen from behind, no face details);
8. sheets of handmade hanji paper drying on a wall, a craftsman's hands;
9. a mountain temple hall storing rows of ancient carved wooden printing blocks.
```

## 5 · Corée, thèmes (2/2) → `V05-kr-themes-b.png` · STYLE KOREA · 3:2
```
A 3x2 grid (3 columns, 2 rows) of 6 equal square watercolor postcards on plain white, thin light grey separators, one scene per cell, no text:
1. ancient royal tombs as grassy mounds and a golden incense burner treasure, river and pine forest;
2. a cozy Korean bathhouse rest room with people resting on warm mats, towels rolled like sheep ears, baked eggs;
3. a quiet mountain temple at dawn with a simple bowl meal and a meditation cushion;
4. a tall green bamboo forest path with filtered light;
5. golden reed fields in a wide bay with cranes flying;
6. a giant bronze hand rising from the sea at sunrise.
```

## 6 · Icônes des routes et des thèmes → `V06-icones.png` · STYLE JAPAN · 1:1
```
A 3x3 grid of 9 equal square cells on plain white, thin light grey separators, one small object icon per cell, centered, plain white around it:
1. a winding road with a small red flag pin (classic route);
2. a bowl with chopsticks and a little steam (food theme);
3. two hands shaping a clay bowl (crafts theme);
4. a green leaf with a water drop and a small onsen steam swirl (nature and well-being theme);
5. an old magnifying glass over an open notebook (expert route);
6. a small golden key with a ribbon (new theme unlocked);
7. a closed padlock made of jade (locked);
8. a travel diary with a ribbon bookmark;
9. a folded world map with a red dotted path.
```

## 7 · Chine classique, cartes postales 1 à 12 → `V07-cn-pc-a.png` · STYLE CHINA · 3:4
```
A 3x4 grid (3 columns, 4 rows) of 12 equal square watercolor postcards on plain white, thin light grey separators, one scene per cell, no text:
1. golden roofs of a vast imperial palace courtyard in Beijing;
2. a round blue tiered temple on a white marble terrace;
3. a great stone wall winding over green autumn mountains;
4. a lakeside summer palace with a long painted corridor and a marble boat;
5. a narrow old alley with grey courtyard houses and a rickshaw;
6. rows of life-size ancient terracotta warrior statues in a vast pit;
7. a wide ancient city wall with people cycling on top at sunset;
8. a tall square brick pagoda in a temple garden;
9. a riverside promenade of old colonial buildings facing modern towers at night;
10. a classical garden with a moon gate, a pond and a curved bridge;
11. a calm lake with willows, a causeway and a pagoda in the mist;
12. granite peaks emerging from a sea of clouds with twisted pine trees.
```

## 8 · Chine classique, cartes postales 13 à 20 → `V08-cn-pc-b.png` · STYLE CHINA · 1:1
```
A 3x3 grid of 9 equal square watercolor postcards on plain white, thin light grey separators, one scene per cell, no text:
1. a giant panda eating bamboo in a green reserve;
2. an enormous Buddha carved into a red cliff by a river;
3. turquoise lakes and waterfalls in an autumn valley;
4. a bamboo raft on a calm river between karst limestone peaks;
5. tall sandstone pillars rising from the mist in a forest;
6. an old town with canals, wooden houses and a snowy mountain behind;
7. a harbor with a skyline and a red-sailed junk boat;
8. huge round earthen clan houses in green hills;
9. a red lantern and a round jade disc (cover image).
```

## 9 · Chine, tampons 1 à 12 → `V09-cn-tampons-a.png` · STYLE CHINA · 3:4
Each stamp is a small travel stamp illustration (a round or square vignette with a soft cinnabar border, motif inside). Same order as the postcards.
```
A 3x4 grid (3 columns, 4 rows) of 12 equal square cells on plain white, thin light grey separators, one small round travel stamp vignette per cell, centered, soft cinnabar red border, simple motif inside, no text, plain white around it:
1. a golden palace roof; 2. a round blue temple; 3. a section of the great wall; 4. a marble boat; 5. a rickshaw; 6. a terracotta warrior head; 7. a city wall gate; 8. a square pagoda; 9. a riverside tower; 10. a moon gate; 11. a willow and pagoda; 12. a twisted pine on a peak.
```

## 10 · Chine, tampons 13 à 20 → `V10-cn-tampons-b.png` · STYLE CHINA · 1:1
```
A 3x3 grid of 9 equal square cells on plain white, thin light grey separators, one small round travel stamp vignette per cell, centered, soft cinnabar red border, simple motif inside, no text, plain white around it:
1. a panda face; 2. a giant seated Buddha; 3. a waterfall; 4. a bamboo raft between peaks; 5. a stone pillar in mist; 6. a waterwheel and snowy peak; 7. a red-sailed junk; 8. a round clan house; 9. an empty stamp border frame only (blank).
```

## 11 · Chine, la carte → `V11-cn-carte.png` · STYLE CHINA · 9:16
```
Vertical 9:16 illustrated watercolor map of China, rice paper, very simplified and poetic: mountains in the west, the great wall along the north, a big river crossing from west to east, the sea on the east coast with small islands, karst peaks in the south, misty mountains in the center, a panda bamboo area in the southwest. Gentle shapes, no borders between regions, no text, no labels, no symbols for cities, plenty of calm space for route pins to be added later.
```

## 12 · Chine, écrans d'ouverture jour et nuit → `V12-cn-ouverture.png` · STYLE CHINA · 1:1
```
A square image divided into 2 equal vertical panels side by side, separated by a thin white gutter. Each panel is a full vertical opening screen.
Left panel (day): a soft spring sky, plum blossom petals and a few tiny red paper lanterns drifting diagonally across the whole panel, a blooming plum branch entering from the lower left, misty karst mountains and a small pagoda far away at the bottom.
Right panel (night): the same composition at night, deep indigo sky, a large soft full moon, glowing red lanterns hanging from the plum branch, petals lit by warm light, misty mountains in dark blue.
The center of both panels stays calm and empty (the logo goes there). No text.
```

## 13 · Chine, fonds des 4 écrans → `V13-cn-fonds.png` · STYLE CHINA · 16:9
```
A wide 16:9 image divided into 4 equal vertical panels side by side, separated by thin white gutters. Each panel is a calm vertical background, light and airy (text will be placed on top), details only at the top and bottom edges:
1. home: misty mountains at the bottom, plum branch at the top corner, soft morning sky;
2. learning: a scholar's desk edge with brush, ink stone and a teacup at the bottom, bamboo leaves at the top;
3. travel diary: a soft paper texture with a red lantern string across the top and a moon gate silhouette at the bottom;
4. games: a garden pond with koi and lotus leaves at the bottom, willow branches at the top.
No text.
```

## 14 · Chine, objets de l'appli → `V14-cn-objets.png` · STYLE CHINA · 1:1
```
A 4x4 grid of 16 equal square cells on plain white, thin light grey separators, one object per cell, centered, plain white around it:
1. a sleek white high-speed train seen from the side, facing right;
2. a red and gold train ticket (blank, no text);
3. a round cinnabar seal stamp with a cloud motif (no characters);
4. a closed red silk purse with a gold tassel;
5. the same purse open with soft golden light;
6. a bare plum branch (growth stage 1);
7. the same branch with small buds (stage 2);
8. the same branch with a few open pink flowers (stage 3);
9. the same branch fully blooming (stage 4);
10. a red paper lantern unlit;
11. the same lantern glowing warmly;
12. a rolled paper scroll with wooden ends;
13. a spring vignette: peach blossoms and a swallow;
14. a summer vignette: lotus flowers on a pond;
15. an autumn vignette: a full moon and a mooncake;
16. a winter vignette: snow on plum blossoms.
```

## 15 · Chine, cartes du jeu de memory → `V15-cn-memory.png` · STYLE CHINA · 3:4
```
A 3x4 grid (3 columns, 4 rows) of 12 equal cells on plain white, thin light grey separators, each cell is one playing card illustration, portrait card shape with rounded corners and a thin gold border, one simple motif per card, no text:
1. a panda; 2. a red lantern; 3. a teapot; 4. dumplings in a bamboo steamer; 5. a koi fish; 6. a pagoda; 7. a kite; 8. a jade bracelet; 9. a plum blossom; 10. a dragon boat; 11. a fan; 12. the card back: a symmetric cinnabar and gold cloud pattern.
```

## 16 · Chun en Chine → `V16-cn-chun.png` · STYLE CHINA · 1:1 · **joindre les 2 images de Chun**
Chun is the game's mascot: a tiny round sparrow with a cherry petal on her head (see the attached reference images: keep her exactly the same, only change the outfit and accessories).
```
A 2x2 grid of 4 equal square cells on plain white, thin light grey separators, the attached little round bird mascot in each cell, exactly the same character and proportions as the reference, centered, plain white around her:
1. wearing a tiny cute panda hood, waving;
2. wearing a small red silk jacket with frog buttons, holding a tiny red lantern;
3. holding a tiny brush and painting on rice paper;
4. sipping from a tiny teacup next to a small teapot, eyes closed, peaceful.
```
