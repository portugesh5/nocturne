// Hanami : le jardin vivant. Contenu qui grandit chaque jour (Claude en ajoute au passage quotidien).
// Mots croisés à thème : chaque grille a un thème, tiré à tour de rôle, avec quelques mots du stock général en renfort.
// Format : {id, n (nom affiché), k (petit kanji), mots:[["MOT SANS ACCENT", "définition"], ...]} ; mots de 3 à 10 lettres.
"use strict";
NOC.cwThemes=[
{id:"appris",n:"Ce que tu as appris",k:"学",mots:[
 ["VIREMENT","Instantané ou classique, il fait voyager l'argent"],
 ["MYMINFIN","Où trouver tes vrais avis d'impôts"],
 ["FIDELITE","Carte dont les données ont fuité chez Carrefour"],
 ["MULE","Qui prête son compte aux escrocs"],
 ["FACTEUR","Tête, poche ou corps, pour prouver qui tu es"],
 ["GLUCIDES","4 kcal par gramme, énergie rapide"],["LIPIDES","9 kcal par gramme, le plus gros chiffre"],["PROTEINES","4 kcal par gramme, elles construisent"],
 ["GLYCEMIE","Le sucre dans le sang"],["INSULINE","Elle ramène le sucre du sang"],["ASSIETTE","Moitié légumes, quart protéines, quart féculents"],
 ["ENZYME","Protéine qui accélère les réactions du corps"],["CALORIE","Unité d'énergie des aliments"],["PHISHING","Faux message qui veut tes codes"],
 ["PORTEE","Les cinq lignes où l'on écrit les notes"],["CLEF","Celle de sol se dessine en début de portée"],["KERSTMIS","Noël en néerlandais"],
 ["HELLO","Bonjour en anglais"]
]},
{id:"hiver",n:"Noël d'hiver",k:"雪",mots:[
 ["CLOCHE","Au Japon, on la sonne 108 fois le 31"],
 ["PETARD","Interdit aux particuliers à Bruxelles"],
 ["SOLDES","Elles commencent le 2 janvier"],
 ["ETIENNE","Saint fêté le 26 décembre"],
 ["AMOUREUX","Avec eux, on fête Noël en Corée"],
 ["COFFRET","Cadeau-expérience à activer vite"],
 ["TREVE","Pause des combats à Noël 1914"],
 ["RADAR","Le NORAD s'en sert pour « suivre » le Père Noël"],
 ["CHAPELLE","Elle remplace l'église de « Douce nuit »"],
 ["AGRUME","Le yuzu en est un"],
 ["SAPIN","Il se pare de boules en décembre"],["FLOCON","Il n'y en a pas deux pareils"],["LUTIN","Petit aide du Père Noël"],
 ["MARRON","Il grille sur le marché de Noël"],["GUIRLANDE","Elle clignote sur le sapin"],["RENNE","Il tire le traîneau"],
 ["PATINOIRE","On y glisse à Plaisirs d'Hiver"],["BONNET","Il garde les oreilles au chaud"],["MOUFLE","Gant sans doigts séparés"],
 ["CHEMINEE","Le Père Noël y passe, dit-on"],["CRECHE","Petite scène de Noël avec santons"],["BOULE","Décoration ronde du sapin"],
 ["CADEAU","On le déballe le 25"],["NEIGE","Blanche, elle tombe du ciel"],["CHOCOLAT","Chaud, avec de la crème, il réchauffe"],
 ["ECHARPE","Chun en porte une en hiver"],["BOUGIE","Petite flamme de l'Avent"]
]},
{id:"japon",n:"Japon",k:"日",mots:[
 ["OMISOKA","Le réveillon du 31 au Japon"],
 ["HOKKAIDO","Île du nord où dansent les grues"],
 ["POULET","Plat de Noël au Japon depuis 1974"],
 ["TOJI","Solstice d'hiver japonais"],
 ["YUZU","Agrume qu'on fait flotter dans le bain du solstice"],
 ["KABOCHA","Potiron japonais qu'on mange au solstice"],
 ["NARA","Ancienne capitale aux daims en liberté"],
 ["ARASHI","Tempête, kanji de l'année 2026"], ["WASHI","Papier japonais où l'on peint le kanji de l'année"],
 ["HAGOITA","Raquette porte-bonheur du Nouvel An"], ["MOCHI","Gâteau de riz gluant du Nouvel An"],
 ["KOTO","Long instrument japonais à 13 cordes"],
 ["SAKURA","Fleur de cerisier qu'on admire au printemps"],["KIMONO","Vêtement traditionnel à larges manches"],["SUSHI","Riz vinaigré et poisson cru"],["TORII","Portail rouge d'un sanctuaire"],["FUJI","Plus haut sommet du pays"],["KYOTO","Ancienne capitale aux mille temples"],["HAIKU","Poème court en trois vers"],["ORIGAMI","L'art de plier le papier"],["SAMOURAI","Guerrier au sabre"],["GEISHA","Artiste en kimono de Gion"],["BENTO","Boîte repas compartimentée"],["TSUNAMI","Vague géante venue de la mer"],["MANGA","Bande dessinée qui se lit de droite à gauche"],["ONSEN","Bain d'eau chaude naturelle"],["TATAMI","Natte en paille de riz"],["SHOGUN","Chef militaire du Japon d'autrefois"]]},
{id:"cuisine",n:"En cuisine",k:"食",mots:[
 ["PAPILLOTE","Chocolat de Noël emballé dans du papier frisé"],
 ["CLEMENTINE","Petit agrume qui sent bon décembre"],
 ["BUCHE","Gâteau roulé qui imite un rondin de Noël"],
 ["CREPE","Fine galette de la Chandeleur"],["FOUET","Pour monter les blancs en neige"],["CANNELLE","Épice en bâton, parfum de Noël"],["SOUFFLE","Il retombe si on ouvre le four trop tôt"],["RISOTTO","Riz crémeux à l'italienne"],["VANILLE","Gousse d'une orchidée"],["BASILIC","Herbe du pesto"],["GAUFRE","Belge, de Liège ou de Bruxelles"],["MOUTARDE","Elle monte au nez"],["RAMEN","Bol de nouilles en bouillon"],["CARAMEL","Sucre fondu qui dore"],["SPECULOOS","Biscuit à la cassonade de la Saint-Nicolas"],["OMELETTE","On ne la fait pas sans casser des œufs"],["CITRON","Agrume jaune et acide"],["TAJINE","Plat mijoté au couvercle conique"]]},
{id:"belgique",n:"Belgique",k:"白",mots:[
 ["TRANCHEE","Fossé des soldats de 1914 à Ploegsteert"],
 ["ROBOT","Il a opéré un œil à Bruxelles, une première"],
 ["BRUXELLES","Capitale de l'Europe"],["ATOMIUM","Neuf boules d'acier géantes"],["TINTIN","Reporter à la houppe"],["GAND","Ville des comtes et des Floralies"],["BRUGES","Venise du Nord"],["LIEGE","Cité ardente sur la Meuse"],["PRALINE","Chocolat fourré inventé à Bruxelles"],["FRITES","Cuites deux fois, servies en cornet"],["MANNEKEN","Petit bonhomme qui fait pipi"],["ARDENNES","Forêts et collines du sud"],["MEUSE","Fleuve de Namur et Liège"],["SAXOPHONE","Instrument inventé par Adolphe Sax"],["SCHTROUMPF","Petit être bleu de Peyo"],["ANVERS","Port et capitale du diamant"],["CHICON","Endive, en Belgique"]]},
{id:"nature",n:"Au jardin",k:"花",mots:[
 ["MUSARAIGNE","Petite, elle pèse le poids d'une cacahuète"],
 ["COLOBE","Singe du Congo aux lèvres orange"],
 ["IGUANE","Plus de 1 000 relâchés en Jamaïque"],
 ["CRABE","Rouge, il migre par millions sur l'île Christmas"],
 ["GRUE","Oiseau du Japon qui n'est plus menacé"],
 ["RAINETTE","Grenouille aux cuisses qui brillent comme une opale"],
 ["OPALE","Pierre aux reflets changeants"],
 ["TORTUE","Elle pond sur la plage où elle est née"],
 ["MEUTE","Famille de loups"],
 ["CALMAR","Céphalopode aux grandes nageoires, filmé à 3 000 m"],
 ["TIGRE","Grand félin rayé qui revient en Asie"],
 ["RHINO","Gros herbivore à corne, en abrégé"], ["MAMMOUTH","Géant laineux de l'âge glaciaire"],
 ["LOUTRE","Elle revient quand la rivière redevient propre"], ["GORILLE","Grand singe capable de faire la courte échelle"],
 ["HOUX","Feuilles piquantes et boules rouges de l'hiver"], ["GUI","On s'embrasse dessous au Nouvel An"],
 ["ABEILLE","Elle butine et fait le miel"],["LAVANDE","Fleur violette de Provence"],["PIVOINE","Grosse fleur ronde de mai"],["HERISSON","Petit mammifère piquant qui mange les limaces"],["ROSEE","Gouttes du petit matin"],["TULIPE","Fleur emblème des Pays-Bas"],["ERABLE","Arbre aux feuilles rouges en automne"],["PAPILLON","Il sort de sa chrysalide"],["LUCIOLE","Insecte qui brille la nuit"],["MOUSSE","Tapis vert à l'ombre"],["BAMBOU","Il pousse de plus d'un mètre par jour"],["GLYCINE","Grappes mauves sur la pergola"],["COCCINELLE","Rouge à points noirs"],["JASMIN","Fleur blanche très parfumée"],["ARROSOIR","Pour donner à boire aux plantes"]]},
{id:"voyage",n:"En voyage",k:"旅",mots:[
 ["BOSINGAK","Pavillon de la cloche à Séoul"],
 ["COREE","Pays où Noël se fête en couple"],
 ["TROIE","Cité antique où dormirait Ajax"],
 ["COLISEE","Arène de Rome, 50 000 spectateurs"], ["HANOK","Maison coréenne aux toits de tuiles courbes"],
 ["GARE","Là où tu attends le train"],
 ["CADENAS","Il garde la valise fermée, parfois avec un code"],
 ["TRAINEAU","Il glisse sur la neige, tiré par des chiens"],
 ["VALISE","On la boucle avant de partir"],["PASSEPORT","Carnet pour passer les frontières"],["BOUSSOLE","Son aiguille montre le nord"],["ESCALE","Arrêt en cours de route"],["TRAIN","Il roule sur des rails"],["CARTE","Pour ne pas se perdre"],["SOUVENIR","On le ramène dans ses bagages"],["HOTEL","On y dort loin de chez soi"],["PLAGE","Sable et vagues"],["TAMPON","Il marque une étape dans le carnet"],["CROISIERE","Voyage en bateau d'escale en escale"],["DECALAGE","Horaire, il fatigue après un long vol"],["AVENTURE","Ce qu'on vit hors des sentiers battus"],["ROUTE","On la prend pour partir"]]},
{id:"corps",n:"Corps & bien-être",k:"体",mots:[
 ["TRACHOME","Infection des yeux vaincue en Namibie"],
 ["RETINE","Fond de l'œil, opéré par un robot à Bruxelles"],
 ["PATINAGE","Sport de glisse sur lames, en couple ou seul"],
 ["LENTILLE","Petite légumineuse qui épaissit la soupe"],
 ["TISANE","Boisson chaude et douce du soir"],
 ["FIBRES","On en trouve dans les légumes et le pain complet"],["PROTEINE","Bâtit les muscles"],["SOMMEIL","Sept à neuf heures par nuit pour un adulte"],["CALCIUM","Minéral des os"],["RESPIRER","Lentement, pour se calmer"],["YOGA","Postures et souffle"],["MARCHE","Activité simple, idéale chaque jour"],["HYDRATER","Boire assez d'eau"],["FER","Minéral des lentilles et des épinards"],["VITAMINE","La C est dans les agrumes"],["MUSCLE","Il travaille quand on bouge"],["ETIREMENT","Pour assouplir après l'effort"],["SOURIRE","Il fait du bien à qui le donne"],["ENERGIE","Elle vient de ce qu'on mange"]]},
{id:"mots",n:"Les mots",k:"言",mots:[
 ["CANAL","Conduit d'eau de 2 800 ans à Jérusalem"],
 ["USURE","Vieillissement normal, pas un défaut"],
 ["GARANTIE","Elle passera à 10 ans en 2027, avec des limites"],
 ["POCHOIR","Main contournée de peinture, il y a 67 800 ans"],
 ["AMULETTE","Petit objet censé protéger du mauvais œil"],
 ["ELDORADO","Pays de l'or rêvé par les explorateurs"], ["LEURRE","Faux poisson qui trompe le vrai"],
 ["TEMPETE","Gros coup de vent, arashi en japonais"], ["ARNAQUE","Escroquerie, comme un faux SMS de banque"],
 ["PIANO","En italien, il veut dire « doucement »"],
 ["SYNONYME","Mot de même sens"],["VERBE","Il se conjugue"],["ACCENT","Aigu, grave ou circonflexe"],["RIME","Sons qui se répondent en fin de vers"],["DICTEE","Exercice où l'on écrit ce qu'on entend"],["VIRGULE","Petite pause dans la phrase"],["ADJECTIF","Il qualifie le nom"],["PROVERBE","Petite phrase de sagesse populaire"],["ROMAN","Long récit de fiction"],["POEME","Texte en vers"],["ALPHABET","De A à Z"],["ANAGRAMME","CHIEN en est une de NICHE"],["LETTRE","On la cachette avec un sceau"],["CONTE","Il était une fois"]]},
{id:"sciences",n:"Ciel & sciences",k:"星",mots:[
 ["CANYON","Sous la mer, il cachait 57 espèces nouvelles"],
 ["PYRAMIDE","Celle de Sahourê cachait sa vraie chambre"],
 ["PICTES","Peuple écossais qui gravait des poissons"],
 ["BENNU","Astéroïde au « thé » plein de phosphore"],
 ["PHOSPHORE","Élément de l'ADN trouvé sur Bennu"],
 ["GAIA","Télescope qui a compté 2,8 milliards d'étoiles"],
 ["GENOME","Mode d'emploi complet d'un être vivant"],
 ["OZONE","Bouclier contre les UV"],
 ["NEBULEUSE","Nuage où naissent les étoiles"],
 ["NAINE","Planète comme Pluton"],
 ["GLACIER","Il en dort 29 sous le grand volcan de Mars"],
 ["MARS","Planète rouge aux glaciers cachés"],
 ["BATTERIE","Elle garde le soleil de midi pour le soir"],
 ["LASER","Lumière qui relit les trous du Colisée"],
 ["URSIDES","Étoiles filantes du solstice d'hiver"],
 ["GEMINIDES","Pluie d'étoiles filantes de décembre"],
 ["SOLSTICE","Le jour le plus court, autour du 21 décembre"],
 ["LUNE","Satellite de la Terre"],["ETOILE","Le Soleil en est une"],["COMETE","Astre à longue queue"],["SATURNE","Planète aux anneaux"],["ARCENCIEL","Sept couleurs après la pluie"],["ATOME","Brique de la matière"],["AIMANT","Il attire le fer"],["ECLIPSE","La Lune cache le Soleil"],["VOLCAN","Il crache de la lave"],["ORBITE","Trajet d'une planète autour du Soleil"],["GALAXIE","Notre Voie lactée en est une"],["GRAVITE","Elle fait tomber la pomme"],["PRISME","Il décompose la lumière"],["AURORE","Boréale, elle danse dans le ciel du Nord"]]}
];

// Curiosités en plus (7 par jour, ces nouvelles s'ajoutent à la rotation)
NOC.curiosites.push(
{c:"Japon",t:"La nuit du 31 décembre, les temples japonais sonnent leur cloche 108 fois : chaque coup chasse un souci de l'année passée."},
{c:"Corée",t:"À Séoul, la cloche de Bosingak sonne 33 fois au Nouvel An : jadis, ces 33 coups annonçaient la fin du couvre-feu de la nuit."},
{c:"Espace",t:"À seulement 28 années-lumière, le trio d'étoiles Welopōʻai réunit une naine rouge et deux étoiles mortes : un mystère pour les astronomes."},
{c:"Traditions",t:"« Boxing Day », le nom anglais du 26 décembre, ne vient pas de la boxe mais des boîtes de dons et de cadeaux."},
{c:"Nature",t:"La nouvelle musaraigne Sorex miipuvuchi pèse à peu près le poids d'une seule cacahuète enrobée de chocolat."},
{c:"Japon",t:"« Tombe sept fois, relève-toi huit » : un proverbe japonais qui dit qu'il faut toujours se relever une fois de plus."},
{c:"Corée",t:"En Corée du Sud, le 25 décembre est férié, mais c'est surtout une fête d'amoureux : on l'appelle parfois « la Saint-Valentin avec le Père Noël »."},
{c:"Nature",t:"Sur l'île Christmas, en Australie, on ferme des routes et on a construit des ponts rien que pour laisser passer des millions de crabes rouges."},
{c:"Espace",t:"Saturne a 274 lunes connues : plus que toutes les autres planètes du système solaire réunies."},
{c:"Noël",t:"« Douce nuit » a été chanté pour la première fois le 24 décembre 1818, à Oberndorf, en Autriche, avec une simple guitare pour accompagnement."},
{c:"Cyber",t:"Pour retenir les 3 facteurs d'authentification : la tête (ce que je sais), la poche (ce que je possède), le corps (ce que je suis)."},
{c:"Espace",t:"Pour sortir les molécules des grains de l'astéroïde Bennu, des chercheurs les ont fait infuser dans l'eau : ils appellent ça le « thé de Bennu »."},
{c:"Japon",t:"Au Japon, le gâteau de Noël est souvent une génoise à la crème et aux fraises, et beaucoup de familles mangent du poulet frit le 24 au soir."},
{c:"Animaux",t:"Les couleurs iridescentes, comme celles des paons ou de certaines grenouilles, ne viennent pas d'un pigment mais de structures minuscules qui renvoient la lumière."},
{c:"Nutrition",t:"Le code 4-4-9 suffit à retenir l'énergie des aliments : protéines 4 kcal par gramme, glucides 4, lipides 9."},
{c:"Japon",t:"Au Japon, le jour du solstice, on fait flotter des yuzu entiers dans son bain chaud : c'est le yuzu-yu, une coutume de l'époque d'Edo."},
{c:"Espace",t:"Le télescope Roman a réalisé en neuf heures une image d'un milliard de pixels qui aurait demandé plus d'un mois aux télescopes précédents."},
{c:"Néerlandais",t:"« Vrolijk kerstfeest » veut dire Joyeux Noël en néerlandais : « vrolijk » signifie joyeux, et « kerst » vient de Christus."},
{c:"Ciel",t:"Après le solstice d'hiver, les jours rallongent d'abord de quelques secondes seulement, puis de plus en plus vite jusqu'en mars."},
{c:"Animaux",t:"Le calmar à grandes nageoires a des bras si fins et repliés qu'on dirait des coudes : on n'en a vu qu'environ 70 dans le monde."},
{c:"Espace",t:"Sur Mars, une simple couche de poussière suffit à protéger de la glace pendant des millions d'années, comme une couverture."},
{c:"Histoire",t:"Le Colisée avait un immense toit de toile, le velarium, qu'on déployait pour protéger les spectateurs du soleil, manœuvré par des marins."},
{c:"Animaux",t:"Les rayures d'un tigre sont uniques, comme nos empreintes digitales, et sa peau elle-même est rayée sous le pelage."},
{c:"Corée",t:"En coréen, il existe deux « au revoir » : annyeonghi gaseyo pour celui qui part, annyeonghi gyeseyo pour celui qui reste."},
{c:"Animaux",t:"Le rhinocéros blanc n'est pas blanc du tout : il est gris, comme son cousin le rhinocéros noir."},
{c:"Japon",t:"Depuis 1995, le kanji de l'année est peint en direct au pinceau géant, en décembre, au temple Kiyomizu-dera de Kyoto."},
{c:"Ciel",t:"La plupart des étoiles filantes sont des grains de poussière pas plus gros qu'un grain de sable."},
{c:"Animaux",t:"Les gorilles fredonnent et « chantonnent » en mangeant, surtout quand le repas leur plaît."},
{c:"Nature",t:"Un flocon de neige a presque toujours six branches : c'est la forme que prennent les molécules d'eau en gelant ensemble."},
{c:"Animaux",t:"La loutre d'Europe peut fermer ses oreilles et ses narines quand elle plonge."},
{c:"Musique",t:"« Douce nuit » a été chantée pour la première fois le 24 décembre 1818 à Oberndorf, en Autriche, accompagnée à la guitare. On raconte que l'orgue de l'église était en panne."},
{c:"Nature",t:"Sur un houx, seules les plantes femelles portent des boules rouges : il faut un mâle pas trop loin pour qu'elles apparaissent."},
{c:"Animaux",t:"Chez le renne, les femelles ont aussi des bois, un cas unique chez les cervidés. Elles les gardent souvent tout l'hiver."},
{c:"Nature",t:"Un escargot peut dormir jusqu'à trois ans quand il fait trop sec : il s'enferme dans sa coquille et attend la pluie."},
{c:"Japon",t:"Au Japon, on vend des pastèques carrées : elles poussent dans une boîte en verre et sont surtout décoratives."},
{c:"Corps",t:"Ton cœur bat environ 100 000 fois par jour, sans que tu y penses une seule fois."},
{c:"Animaux",t:"Les vaches ont des meilleures amies : séparées d'elles, elles montrent des signes de stress."},
{c:"Espace",t:"Sur Mars, les couchers de soleil sont bleutés, à cause de la fine poussière de son atmosphère."},
{c:"Belgique",t:"Le saxophone a été inventé par un Belge, Adolphe Sax, né à Dinant en 1814."},
{c:"Nature",t:"Le bambou est l'une des plantes qui poussent le plus vite au monde : certaines espèces gagnent près d'un mètre en une journée."},
{c:"Corps",t:"Ton nez peut distinguer un nombre énorme d'odeurs différentes, bien plus que ce que tu pourrais nommer."},
{c:"Animaux",t:"Les pieuvres ont trois cœurs et un sang bleu."},
{c:"Japon",t:"Le Japon compte plus de 6 800 îles, mais quatre grandes îles rassemblent presque toute la population."},
{c:"Histoire",t:"Les Romains utilisaient de l'urine pour blanchir le linge : l'ammoniaque qu'elle contient nettoie."},
{c:"Langues",t:"Le mot « kiosque » vient du turc, et « bizarre » de l'italien, où il voulait dire « coléreux »."},
{c:"Animaux",t:"Un colibri bat des ailes si vite qu'il peut voler sur place, et même en marche arrière."},
{c:"Nature",t:"Un seul arbre adulte peut perdre des centaines de litres d'eau par jour par ses feuilles, en été."}
);

// Culture générale en plus (10 par jour, avec le quiz du lendemain)
NOC.culture.push(
{c:"Santé",t:"En décembre 2026, la Namibie est devenue le 35e pays à éliminer le trachome, une infection des yeux, comme problème de santé publique.",q:"Quelle partie du corps touche le trachome ?",a:"Les yeux",w:["Les dents","Les genoux"]},
{c:"Océans",t:"Le traité sur la haute mer, entré en vigueur en janvier 2026, protège les eaux qui n'appartiennent à aucun pays.",q:"À qui appartient la haute mer ?",a:"À aucun pays",w:["Aux États-Unis","À l'Europe"]},
{c:"Espace",t:"Une lentille gravitationnelle, c'est une galaxie qui courbe et grossit la lumière d'objets situés derrière elle, comme une loupe.",q:"À quoi ressemble l'effet d'une lentille gravitationnelle ?",a:"À une loupe",w:["À un miroir cassé","À un aimant"]},
{c:"Animaux",t:"Le colobe Likweli, découvert au Congo, n'est que la cinquième nouvelle espèce de singe africain en 75 ans.",q:"Dans quel pays vit le colobe Likweli ?",a:"La République démocratique du Congo",w:["Le Brésil","L'Inde"]},
{c:"Animaux",t:"Il resterait environ 6 118 panthères des neiges adultes à l'état sauvage, surtout dans les montagnes d'Asie.",q:"Où vit la panthère des neiges ?",a:"Dans les hautes montagnes d'Asie",w:["Dans le désert du Sahara","Sur la banquise"]},
{c:"Corée",t:"Le proverbe coréen « 시작이 반이다 » veut dire : commencer, c'est déjà la moitié du travail.",q:"Selon le proverbe coréen, commencer, c'est déjà…",a:"La moitié du travail",w:["Une erreur","La fin du travail"]},
{c:"Histoire",t:"Les Pictes, ancien peuple d'Écosse, sculptaient beaucoup de poissons sur leurs pierres, mais mangeaient surtout du porc.",q:"Qu'est-ce que les Pictes sculptaient beaucoup sans en manger souvent ?",a:"Des poissons",w:["Des pommes","Des fromages"]},
{c:"Égypte",t:"Dans la pyramide de Sahourê, la salle qu'on croyait être la chambre funéraire n'était qu'une antichambre.",q:"Dans quel pays se trouve la pyramide de Sahourê ?",a:"L'Égypte",w:["Le Mexique","La Grèce"]},
{c:"Japon",t:"La grue du Japon, symbole de chance et de longue vie, est passée de « menacée » à « quasi menacée » en 2026.",q:"Quel oiseau japonais n'est plus classé « menacé » depuis 2026 ?",a:"La grue du Japon",w:["Le flamant rose","Le pingouin"]},
{c:"Histoire",t:"La trêve de Noël de 1914 a vu des soldats britanniques et allemands fraterniser près de Ploegsteert, en Belgique.",q:"En quelle année a eu lieu la trêve de Noël dans les tranchées ?",a:"1914",w:["1870","1944"]},
{c:"Espace",t:"Gaia, le télescope de l'Agence spatiale européenne, mesure la position et le mouvement de milliards d'étoiles de la Voie lactée.",q:"Que cartographie le télescope Gaia ?",a:"Les étoiles de la Voie lactée",w:["Les fonds marins","Les nuages de la Terre"]},
{c:"Traditions",t:"Le NORAD « suit » le Père Noël chaque 24 décembre depuis un faux numéro dans une pub de 1955.",q:"Quelle organisation militaire « suit » le Père Noël chaque année ?",a:"Le NORAD",w:["L'OTAN","La NASA"]},
{c:"Histoire",t:"Le Protocole de Montréal, signé en 1987, a interdit les gaz qui détruisaient la couche d'ozone.",q:"En quelle année a été signé le Protocole de Montréal sur l'ozone ?",a:"1987",w:["1957","2015"]},
{c:"Belgique",t:"En Belgique, la garantie légale de base sur la plupart des biens achetés est de deux ans.",q:"Quelle est la durée de la garantie légale de base en Belgique ?",a:"Deux ans",w:["Six mois","Cinq ans"]},
{c:"Sciences",t:"L'indice de développement humain mélange trois choses : la santé, l'éducation et le niveau de vie.",q:"Lequel de ces éléments fait partie de l'indice de développement humain ?",a:"L'éducation",w:["La météo","Le nombre de voitures"]},
{c:"Histoire",t:"Le plus ancien art rupestre connu est un pochoir de main d'au moins 67 800 ans, trouvé sur l'île de Muna, en Indonésie.",q:"Quel âge a, au minimum, le plus vieux pochoir de main connu ?",a:"67 800 ans",w:["2 000 ans","1 million d'années"]},
{c:"Espace",t:"Pluton a été reclassée comme planète naine en 2006 par l'Union astronomique internationale.",q:"En quelle année Pluton est-elle devenue une planète naine ?",a:"2006",w:["1930","2020"]},
{c:"Animaux",t:"Les bébés tortues marines rejoignent la mer en se guidant vers l'horizon le plus clair : les lumières des plages peuvent les égarer.",q:"Qu'est-ce qui guide les bébés tortues vers la mer ?",a:"La clarté de l'horizon",w:["L'odeur du sable","Le chant des mouettes"]},
{c:"Ciel",t:"En 2026, le solstice d'hiver tombe le lundi 21 décembre à 21 h 50, heure belge.",q:"Quel jour tombe le solstice d'hiver en 2026 ?",a:"Le lundi 21 décembre",w:["Le 25 décembre","Le 1er janvier"]},
{c:"Mythes",t:"Dans l'Iliade d'Homère, Ajax est un héros grec géant, célèbre pour son énorme bouclier.",q:"Dans quel poème d'Homère apparaît le héros Ajax ?",a:"L'Iliade",w:["L'Énéide","Les Fables"]},
{c:"Belgique",t:"Plaisirs d'Hiver, le marché de Noël de Bruxelles, fête sa 25e édition en 2026.",q:"Quelle édition fête Plaisirs d'Hiver en 2026 ?",a:"La 25e",w:["La 5e","La 100e"]},
{c:"Histoire",t:"La légende d'El Dorado vient d'un rite muisca : un nouveau chef, couvert de poudre d'or, partait sur un radeau jeter des offrandes dans le lac Guatavita, en Colombie.",q:"Dans quel pays se trouve le lac Guatavita, lié à la légende d'El Dorado ?",a:"La Colombie",w:["Le Pérou","Le Mexique"]},
{c:"Japon",t:"Avant Kyoto, Nara a été la capitale du Japon, de 710 à 784.",q:"Quelle ville a été la capitale du Japon de 710 à 784 ?",a:"Nara",w:["Osaka","Tokyo"]},
{c:"Sport",t:"Les Jeux olympiques d'hiver de 2026 se sont tenus en Italie, à Milan et Cortina d'Ampezzo.",q:"Dans quel pays ont eu lieu les Jeux olympiques d'hiver de 2026 ?",a:"L'Italie",w:["La Suisse","La Norvège"]},
{c:"Histoire",t:"En 1922, l'Anglais Howard Carter découvre en Égypte la tombe presque intacte du jeune pharaon Toutânkhamon.",q:"Qui a découvert la tombe de Toutânkhamon en 1922 ?",a:"Howard Carter",w:["Champollion","Napoléon"]},
{c:"Sciences",t:"La Terre s'est formée il y a environ 4,5 milliards d'années, en même temps que le reste du système solaire.",q:"Quel âge a la Terre, environ ?",a:"4,5 milliards d'années",w:["6 000 ans","45 millions d'années"]},
{c:"Mots",t:"Le mot « spam » vient d'un sketch des Monty Python (1970) où le nom d'une viande en boîte, Spam, est répété sans fin, jusqu'à noyer la conversation.",q:"D'où vient le mot « spam » ?",a:"D'un sketch des Monty Python",w:["D'un virus russe","D'une loi américaine"]},
{c:"Japon",t:"Le 31 décembre, beaucoup de Japonais mangent des soba, de longues nouilles de sarrasin, pour passer d'une année à l'autre : les toshikoshi soba.",q:"Quelles nouilles mange-t-on au Japon le soir du 31 décembre ?",a:"Des soba",w:["Des ramen","Des udon"]},
{c:"Cuisine",t:"La clémentine porte le nom du frère Clément, un religieux qui l'a obtenue en Algérie vers 1900 en croisant une mandarine et une orange.",q:"D'où vient le nom de la clémentine ?",a:"D'un religieux, le frère Clément",w:["D'une reine de France","D'une ville d'Espagne"]},
{c:"Belgique",t:"Philippe est roi des Belges depuis le 21 juillet 2013, jour de la fête nationale, après l'abdication de son père Albert II.",q:"Depuis quelle année Philippe est-il roi des Belges ?",a:"2013",w:["1993","2020"]},
{c:"Musique",t:"Beethoven était presque sourd quand sa 9e symphonie, celle de l'Ode à la joie, a été jouée pour la première fois en 1824.",q:"Quel compositeur était presque sourd lors de la création de sa 9e symphonie ?",a:"Beethoven",w:["Mozart","Chopin"]},
{c:"Sciences",t:"Le solstice d'hiver, autour du 21 décembre, est le jour le plus court de l'année dans l'hémisphère nord. Ensuite, les jours rallongent.",q:"Comment s'appelle le jour le plus court de l'année ?",a:"Le solstice d'hiver",w:["L'équinoxe de printemps","Le zénith"]},
{c:"Traditions",t:"Le sapin de Noël décoré vient d'Alsace et d'Allemagne : une trace écrite de 1521 est conservée à Sélestat, en Alsace.",q:"Dans quelle région trouve-t-on l'une des plus anciennes traces écrites du sapin de Noël ?",a:"L'Alsace",w:["La Bretagne","La Provence"]},
{c:"Japon",t:"Le Japon s'appelle Nihon ou Nippon en japonais, ce qui signifie « l'origine du soleil ».",q:"Que signifie Nihon, le nom japonais du Japon ?",a:"L'origine du soleil",w:["La terre des îles","Le pays des fleurs"]},
{c:"Belgique",t:"L'Atomium a été construit pour l'Exposition universelle de Bruxelles de 1958. Il représente un cristal de fer agrandi 165 milliards de fois.",q:"Pour quel événement l'Atomium a-t-il été construit ?",a:"L'Expo universelle de 1958",w:["Les JO de 1920","Le centenaire de la Belgique"]},
{c:"Sciences",t:"La lumière du Soleil met environ 8 minutes pour arriver jusqu'à la Terre.",q:"Combien de temps met la lumière du Soleil pour atteindre la Terre ?",a:"Environ 8 minutes",w:["Environ 8 secondes","Environ 8 heures"]},
{c:"Art",t:"La Joconde, peinte par Léonard de Vinci, est exposée au Louvre, à Paris.",q:"Dans quel musée se trouve la Joconde ?",a:"Le Louvre",w:["Le musée d'Orsay","Les Offices"]},
{c:"Géographie",t:"Le Nil et l'Amazone se disputent le titre de plus long fleuve du monde, selon la façon de mesurer leur source.",q:"Quels fleuves se disputent le titre de plus long du monde ?",a:"Le Nil et l'Amazone",w:["Le Danube et le Rhin","Le Mississippi et la Volga"]},
{c:"Animaux",t:"La baleine bleue est le plus grand animal ayant jamais existé, plus grande que les plus grands dinosaures.",q:"Quel est le plus grand animal ayant jamais existé ?",a:"La baleine bleue",w:["Le diplodocus","Le requin-baleine"]},
{c:"Histoire",t:"L'imprimerie à caractères mobiles a été développée en Europe par Gutenberg vers 1450.",q:"Qui a développé l'imprimerie en Europe vers 1450 ?",a:"Gutenberg",w:["Léonard de Vinci","Galilée"]},
{c:"Japon",t:"Le shinkansen, train à grande vitesse japonais, a été inauguré en 1964, juste avant les Jeux olympiques de Tokyo.",q:"En quelle année le shinkansen a-t-il été inauguré ?",a:"1964",w:["1984","1945"]},
{c:"Corps",t:"Le corps humain adulte compte 206 os ; un bébé en a davantage, qui se soudent en grandissant.",q:"Combien d'os compte un adulte ?",a:"206",w:["156","306"]},
{c:"Belgique",t:"Les Schtroumpfs ont été créés en 1958 par le dessinateur belge Peyo.",q:"Qui a créé les Schtroumpfs ?",a:"Peyo",w:["Hergé","Franquin"]}
);

// Mots croisés à thème : remplace le tirage, en gardant la même grille et le même jeu
(function(){
const base=window.cwBuild;if(!base)return;
const SOMBRE=/(noir|sang|mort|tomb|poignard|corbeau|cercueil|vampire|crime)/i;
window.cwBuild=function(){
  const T=NOC.cwThemes;S.games.cwT=((S.games.cwT==null?-1:S.games.cwT)+1)%T.length;const th=T[S.games.cwT];
  const filler=NOC.mots.filter(m=>!SOMBRE.test(m[1]));
  // Les mots du thème d'abord, quelques mots du stock général en renfort
  const g=base(()=>shuffle(th.mots).concat(shuffle(filler).slice(0,30)));
  if(g){g.theme=th.n;g.k=th.k}return g};
const rc=R.cw;R.cw=function(){const r=rc.apply(this,arguments);try{const g=S.games.cw;const h=V().querySelector('h2');if(g&&g.theme&&h&&!V().querySelector('.cwtheme'))(h.closest('.row')||h).insertAdjacentHTML('afterend',`<div class="chip cwtheme" style="margin:4px 0 8px">${esc(g.k)} Thème : ${esc(g.theme)}</div>`)}catch(e){}return r};
})();

// Nutrition : nouvelles questions et fiches (ajoutées à la fin pour garder les numéros de sa progression)
NOC.nutrition.push(
{n:1,q:"Quel aliment de l'hiver est une bonne source de vitamine D ?",o:["Le maquereau ou le saumon","La pomme","Le riz blanc","La laitue"],a:0,e:"Les poissons gras (saumon, maquereau, sardine, hareng) font partie des rares aliments riches en vitamine D, précieuse quand le soleil se fait rare."},
{n:1,q:"La clémentine et l'orange sont surtout riches en…",o:["Vitamine C","Vitamine D","Calcium","Protéines"],a:0,e:"Deux clémentines couvrent une bonne partie des besoins du jour en vitamine C."},
{n:2,q:"Plus un chocolat est noir, plus il contient…",o:["De cacao, et moins de sucre","De lait","De beurre","De gluten"],a:0,e:"Un chocolat à 70 % contient 70 % de produits du cacao : il reste donc moins de place pour le sucre."},
{n:2,q:"En hiver, on a moins soif, mais le corps perd quand même de l'eau, notamment par…",o:["La respiration","Les cheveux","Les ongles","Le sommeil seul"],a:0,e:"La buée qui sort de ta bouche dans le froid, c'est de l'eau. L'air chauffé et sec des maisons en fait perdre aussi : pense à boire."},
{n:3,q:"La choucroute crue (non pasteurisée) apporte…",o:["Des bactéries vivantes utiles","Beaucoup de protéines","De la vitamine D","Du fer en grande quantité"],a:0,e:"Comme les autres aliments fermentés crus, elle contient des bactéries lactiques vivantes. La cuisson les détruit, mais les fibres restent."},
{n:3,q:"La curcumine du curcuma est mieux absorbée quand on ajoute…",o:["Du poivre noir","Du sucre","De l'eau froide","Du sel"],a:0,e:"La pipérine du poivre noir augmente fortement l'absorption de la curcumine. Une pincée de poivre et un peu de gras suffisent."});
NOC.fiches.push(
{t:"La soupe maison, championne de l'hiver",x:"Un bol de soupe de légumes, c'est de l'eau, des fibres et des vitamines d'un coup. Ajoute une poignée de lentilles corail : elles cuisent en 15 minutes et apportent des protéines.",d:"Prépare une soupe avec au moins 3 légumes différents cette semaine."},
{t:"Les agrumes, soleil de décembre",x:"Clémentines, oranges, pamplemousses : c'est leur pleine saison. Croquer le fruit entier plutôt que boire le jus garde les fibres et rassasie mieux.",d:"Remplace un dessert sucré par deux clémentines aujourd'hui."});
