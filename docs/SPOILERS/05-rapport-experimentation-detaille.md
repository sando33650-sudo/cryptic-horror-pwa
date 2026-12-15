# ⚠️ SPOILERS — Rapport d'expérimentation détaillé

> Ne pas lire avant d'avoir terminé le jeu. Les chiffres nomment les personnages et les mécaniques cachées.
> Le résumé sans révélations est dans `docs/EXPERIMENTATIONS.md`.

Toutes les expériences sont reproductibles (graines fixes). Les chiffres ci-dessous ont été relevés en
relançant les programmes le 15 décembre 2026.

## A. Prototypes de la phase de conception (`experiments/sim/`)

Ces programmes précèdent le jeu : ils ont leur propre petit moteur (`proto.mjs`), plus simple que le moteur
final. Sièges : S0 le joueur, S1 à S3 les vivants, le Mort.

### Expérience 1 — Quelle conduite pour le Mort, quelle taille de main ? (`run1.mjs`)

Tous les vivants évitent la der. Part des ders levées par chacun, en % :

| Main | Conduite du Mort | S0 | S1 | S2 | S3 | Mort |
|---|---|:-:|:-:|:-:|:-:|:-:|
| 5 cartes | avare, entame forte | 15,8 | 16,4 | 14,9 | 16,3 | 36,5 |
| 5 cartes | avare, entame faible | 13,7 | 14,6 | 13,4 | 14,8 | 43,5 |
| 6 cartes | avare, entame forte | 14,3 | 14,6 | 14,1 | 13,8 | **43,2** |
| 6 cartes | avare, entame faible | 11,9 | 12,0 | 11,8 | 11,7 | 52,6 |
| 6 cartes | glouton, entame forte | 14,9 | 15,3 | 14,5 | 14,2 | 41,1 |

**Décision.** Six cartes ; le Mort « lève au plus juste, sinon donne sa plus petite ; s'il entame, c'est de sa
plus forte » (« avare, entame forte »). Il absorbe un peu moins de la moitié des ders quand tout le monde
fuit : assez pour qu'il soit le puits naturel du jeu (et que « la maison dise pour lui » assez souvent), pas
assez pour que les vivants soient à l'abri. Sa conduite se dit en une phrase et se prévoit à la main : elle est
aussi son portrait (il prend tout ce qu'il peut, au plus juste prix).

### Expérience 2 — L'intention pèse-t-elle ? (`run2.mjs`, main de 6)

| Situation | S0 | S1 | S2 | S3 | Mort |
|---|:-:|:-:|:-:|:-:|:-:|
| Tous jouent au hasard | 20,8 | 21,3 | 22,1 | 22,6 | 13,2 |
| S0 évite (réfléchi) ; les autres évitent (simplement) | **8,7** | 14,7 | 12,5 | 15,0 | 49,2 |
| S0 cherche ; les autres évitent | **59,8** | 9,8 | 7,0 | 6,7 | 16,7 |
| S0 veut la donner au Mort | 14,5 | 9,3 | 9,2 | 9,8 | **57,2** |
| S0 veut la donner à S2 | 21,3 | 17,0 | **16,8** | 15,5 | 29,3 |
| S0 cherche contre trois joueurs réfléchis qui évitent | 60,5 | 7,0 | 6,2 | 5,3 | 21,0 |
| S0 et S2 la cherchent tous deux | 41,3 | 4,5 | 41,3 | 3,5 | 9,3 |
| S2 la cherche ; S0 veut l'en empêcher | 31,8 | 6,3 | **42,7** | 5,5 | 13,7 |

**Lecture.**
- Chercher la der : 60 %. L'éviter : 9 %. L'intention pèse lourd, sans garantir : c'est ce qu'il faut pour que
  les cartes « disent » ce que veulent les personnages, et que le joueur puisse le lire.
- **Imposer la der à un vivant précis est difficile** (17 %, à peine mieux que le hasard). C'est une propriété
  voulue : on ne tue pas quelqu'un par les cartes. Cela a une conséquence de conception directe : pour que le
  joueur ait prise sur *qui s'assoit à minuit*, il fallait d'autres leviers que le seul jeu de la carte —
  d'où « la der du Veilleur rallume » et, en dernier recours, le déplacement des chandelles.
- **Empêcher quelqu'un qui la cherche** se fait surtout en la prenant soi-même (32 % pour S0, et S2 tombe de
  60 à 43 %). C'est exactement le duel Marjan / Naïg de l'acte II, et ce que le joueur peut faire à l'acte III.

### Expérience 3 — La finale peut-elle être un choix ? (`final.mjs`)

Trois mains (le Veilleur, le vivant désigné, le Mort), cartes visibles. Recherche exhaustive : le Veilleur
peut-il **forcer** chaque issue contre toute défense ?

| Cartes | Qui entame | Force « lui-même » | Force « le vivant » | Force « le Mort » | **Les trois** | Trois issues atteignables si tous y concourent |
|---|---|:-:|:-:|:-:|:-:|:-:|
| 3 | Veilleur | 47,0 % | 40,6 % | 37,9 % | 2,2 % | 32,8 % |
| 4 | **Veilleur** | 51,7 % | 42,6 % | 37,4 % | **6,9 %** | 60,1 % |
| 4 | Vivant | 33,3 % | 12,5 % | 12,3 % | 0,1 % | 60,1 % |
| 5 | Veilleur | 52,3 % | 39,9 % | 36,9 % | 6,5 % | 76,5 % |

**Décision.** Quatre cartes, le Veilleur entame, et le jeu tire des donnes jusqu'à en obtenir une où les trois
issues sont forçables (une sur quinze environ : quelques millisecondes). Conséquences :
- la fin n'est jamais subie : quelle que soit l'issue, le joueur l'a jouée « carte après carte, à découvert » ;
- le vivant désigné joue vraiment (au mieux de ce qu'il veut) : s'il veut la der et que le joueur la lui
  refuse, il le voit ;
- « le Veilleur entame » n'est pas un détail de règle : si le vivant entamait, le choix disparaîtrait (0,1 %).

La même recherche sert au **souvenir** : la donne de 1912 est tirée jusqu'à ce que l'homme en feutre puisse
forcer la der sur le joueur, quoi qu'il fasse — avec une main assez honnête pour qu'il croie avoir une chance.

### Expériences 4 et 5 — Une nuit entière (`night.mjs`, `night2.mjs`)

Premier modèle de la soirée : trois vivants aux intentions fixes (W cherche la der dès l'acte II, N veut
l'empêcher, E la fuit), huit donnes.

- **Constat 4.** Avec des ders à un cran toute la nuit, le joueur ne pèse presque pas sur la désignation : W
  est finaliste dans 64 à 73 % des nuits quoi qu'il fasse. La part du Mort (échange du donneur) n'y change rien
  à elle seule.
- **Constat 5.** Trois variantes de rythme et de coût, avec « rallumer » à l'acte III :

| Variante | Le joueur ne fait rien | Il prend les ders et rallume W | Il vise N | Il vise E |
|---|---|---|---|---|
| A : 3+3+2 donnes, coûts 1·1·1 / 1·1·1 / 2·2 | W 57 · N 29 · E 14 | W 42 · N 31 · E 27 | W 40 · **N 37** · E 23 | W 46 · N 25 · **E 29** |
| B : 3+3+3 donnes, coûts … / 2·2·2 | W 53 · N 30 · E 17 | W 37 · N 35 · E 27 | W 35 · **N 40** · E 25 | W 37 · N 30 · **E 33** |
| C : 2+3+3 donnes, coûts 1·1 / 1·1·1 / 2·2·3 | W 53 · N 20 · E 27 | **W 24** · N 44 · E 31 | W 29 · **N 41** · E 30 | W 34 · N 32 · **E 30** |

**Décision.** Coûts croissants (1, puis 2, puis 3 à la dernière donne) et « la der du Veilleur rallume » :
c'est ce qui rend l'acte III décisif. Le découpage retenu au final est 3 + 3 + 2 donnes avec les coûts
1·1·1 / 1·1·1 / 2·3 : l'acte I garde trois donnes (il faut le temps d'apprendre et d'installer la fausse piste),
l'acte III est court et cher.

## B. Simulations sur le moteur réel (`tools/sim-balance.mjs`)

Le vrai jeu, sans écran, joué par des joueurs automatiques. 120 soirées par style.

### B.1 Qui lève la der, par acte (en %)

| Style du joueur | Acte | Joueur | Fañch | Marjan | Naïg | Mort |
|---|---|:-:|:-:|:-:|:-:|:-:|
| Au hasard | I | 34 | 9 | 9 | 8 | 40 |
| | II | 18 | 3 | 17 | 43 | 18 |
| | III | 12 | 5 | 31 | 44 | 8 |
| Évite la der | I | 20 | 13 | 10 | 4 | 53 |
| | II | 2 | 2 | 20 | 44 | 32 |
| | III | 3 | 6 | 29 | 50 | 12 |
| Cherche la der | I | 52 | 8 | 7 | 4 | 29 |
| | II | 41 | 2 | 14 | 33 | 11 |
| | III | 33 | 5 | 29 | 30 | 3 |

**Lecture.**
- **Acte I** : la famille fuit la der ; elle tombe sur le Mort ou sur l'étranger (Fañch la lui pousse). Le
  joueur qui joue au hasard la lève une fois sur trois : il parle beaucoup de lui-même au début — c'est voulu,
  c'est là que le mensonge se raye et que sa chandelle se refait.
- **Acte II** : Naïg lève la der 33 à 44 % du temps, Marjan 14 à 20 % (elle se dévoue pour l'en empêcher).
  Le renversement est lisible sans un mot.
- **Acte III** : les deux femmes se la disputent ; le joueur qui la cherche en prend un tiers et rallume.

### B.2 Qui s'assoit à minuit (en %)

| Style du joueur | Fañch | Marjan | Naïg | Personne |
|---|:-:|:-:|:-:|:-:|
| Au hasard | 10 | 31 | 59 | 0 |
| Évite la der toute la nuit | 6 | 36 | 58 | 0 |
| Cherche la der, ne rallume personne | 11 | 36 | 48 | 5 |
| Cherche la der, **rallume Naïg** | 15 | **50** | **28** | 8 |
| Cherche la der, **rallume Marjan** | 13 | **27** | **54** | 6 |
| Évite, puis cherche à l'acte III et rallume Naïg | 10 | 48 | 37 | 6 |

**Lecture.**
- Sans intervention, Naïg s'assoit le plus souvent (elle le veut le plus). Sauver Naïg est possible mais
  coûte : il faut prendre des ders (donc en priver les autres) et lui rendre sa cire — et c'est alors Marjan qui
  s'assoit une fois sur deux. **Il n'existe pas de conduite qui sauve tout le monde par les cartes seules** ;
  la seule issue où personne ne meurt se joue à minuit, et elle a son prix (le père charrie, ou Yann reste).
- **Fañch** ne s'assoit que dans 6 à 15 % des soirées simulées — presque toujours parce qu'il a avoué et qu'il
  la cherche. Les joueurs automatiques ne vont pas lui parler entre deux donnes ; un joueur humain qui lui dit
  « Dis-le » dès le sixième intermède lui donne deux donnes entières pour jouer sa place. La branche est
  rare, pas inaccessible : c'est la fin qui se mérite par l'attention portée au personnage le moins aimable.
- **Personne** (0 à 8 %) : quand le joueur a tant pris et tant rallumé qu'aucun vivant n'a perdu de cran. La
  branche est écrite (« mid.finalist.none ») : le Veilleur seul face à son père.
- Le dernier levier — changer deux chandelles de place — n'est pas simulé : il permet d'asseoir qui l'on veut
  parmi les deux plus courtes, au prix de refaire le geste du père.

### B.3 Volume d'une soirée

| Mesure | Valeur |
|---|---|
| Décisions du joueur | 90 à 91 |
| Passages de texte | 99 à 104 |
| Dits entendus (les siens compris) | 8,6 à 10,0 |
| Chandelle la plus basse observée chez un vivant | 3 crans sur 12 |
| Se nomme soi-même (joueurs automatiques, regards au hasard) | 9 à 23 % |

### B.4 Corrections issues de ces simulations

Première simulation sur le moteur réel (avant réglage), puis état final :

| Mesure | Avant | Après |
|---|---|---|
| Acte I : part des ders levées par le Mort (joueur au hasard / qui évite) | 63 % / 77 % | 40 % / 53 % |
| Acte I : part des ders levées par un vivant (joueur au hasard) | 15 % | 26 % |
| Dits entendus par soirée | 7,3 à 7,4 | 8,6 à 10,0 |
| Fañch finaliste | 3 à 8 % | 6 à 15 % |

Ce qui a été changé :

- **Le Mort absorbait presque tout l'acte I** : la famille fuyait si bien la der que personne ne devait jamais
  de dit, et le premier tiers restait muet. Les préférences de l'acte I ont été retouchées (Naïg préfère que
  l'étranger lève, Fañch pousse vers lui et joue trop vite, ni l'un ni l'autre ne tient à ce que le Mort lève :
  il faudrait alors dire une chose vraie sur lui).
- **Fañch ne s'asseyait presque jamais** : repenti, il joue désormais juste (bruit réduit) et cherche
  franchement ; l'aveu peut aussi être spontané, à l'intermède.
- **Autant de dits que de crans** à l'acte III (« Trois crans, trois dits ») : la soirée parle le plus au
  moment où l'on veut le plus savoir.
- **Donne pour rire** : l'entame des adversaires est fixée, et un test parcourt toutes les façons de la jouer
  pour prouver que la der revient toujours au joueur.

### B.5 Après la passe de corrections des revues (15 décembre)

Les tableaux B.1 à B.3 décrivent le jeu **avant** les corrections issues des revues critiques
(`06-revues-critiques.md`). Ces corrections ont touché la conduite des personnages à la première donne et le
choix des dits. La simulation a été relancée (120 veillées par style) :

| Style du joueur | Fañch | Marjan | Naïg | Personne | Passages | Dits |
|---|---|---|---|---|---|---|
| Au hasard | 8 % | 33 % | 56 % | 3 % | 108 | 9,6 |
| Évite la der | 3 % | 40 % | 58 % | 0 % | 107 | 9,9 |
| Cherche la der | 8 % | 35 % | 52 % | 6 % | 108 | 8,7 |
| Cherche, rallume Naïg | 9 % | 53 % | 28 % | 9 % | 108 | 8,7 |
| Cherche, rallume Marjan | 8 % | 24 % | 63 % | 6 % | 108 | 8,7 |
| Évite, puis cherche à l'acte III et rallume Naïg | 12 % | 41 % | 44 % | 3 % | 104 | 8,7 |

Qui lève la der, par acte, pour les trois styles de base (Joueur / Fañch / Marjan / Naïg / Mort, en %) :

| | Acte I | Acte II | Acte III |
|---|---|---|---|
| Au hasard | 38 / 9 / 12 / 8 / 34 | 18 / 3 / 18 / 42 / 20 | 11 / 6 / 29 / 44 / 10 |
| Évite | 21 / 10 / 14 / 8 / 46 | 5 / 3 / 17 / 44 / 31 | 4 / 4 / 32 / 47 / 14 |
| Cherche | 57 / 5 / 9 / 5 / 24 | 39 / 2 / 15 / 30 / 14 | 35 / 2 / 28 / 32 / 3 |

Sonde de la première donne (150 veillées par style) — qui lève la der à la donne 1 :

| | Joueur | Fañch | Marjan | Naïg | Mort |
|---|---|---|---|---|---|
| Évite | 24 % | 9 % | 13 % | 14 % | 41 % |
| Au hasard | 37 % | 9 % | 16 % | 12 % | 25 % |
| Cherche | 59 % | 7 % | 7 % | 11 % | 17 % |

Et sur toute la partie avant le nom : le joueur lève au moins une der dans 59 % (évite), 85 % (hasard), 99 %
(cherche) des veillées ; il voit la chandelle se refaire dans 55 %, 80 %, 98 % des cas. Se nomme soi-même :
15 à 18 % des joueurs automatiques.

Lecture : la passe de corrections n'a pas dégradé l'équilibre. Les leviers du joueur sur la désignation restent
nets (rallumer Naïg la fait passer de 52 à 28 %). Fañch reste le finaliste le plus rare (3 à 12 %).

## C. Essais d'interface et de son

Voir `docs/RAPPORT-DE-TESTS.md` (rien n'y révèle le récit). Points propres au récit :

- Le joueur automatique des essais de bout en bout a atteint, d'une exécution à l'autre, les fins « mort »,
  « veilleur », « 2 » et « 3 ». La fin « 1 » et la donne de minuit sans finaliste sont couvertes par les tests
  unitaires sans écran (« les cinq fins sont atteignables et ont chacune leur épilogue »).
- L'après-jeu (écran-titre de l'aube, relecture des dits, coda « Un an après » à date simulée) : voir le
  rapport de tests.

## D. Ce que ces expériences ne disent pas

Les joueurs automatiques ne lisent pas, ne s'attachent pas, ne se trompent pas comme une personne. Ces chiffres
établissent que le jeu est **jouable, équilibré et sans impasse** ; ils n'établissent pas qu'il est **compris,
ni qu'il émeut**. Seule une séance avec des joueurs le dirait (protocole proposé dans
`docs/recherche/02-recherche-scientifique.md`).
