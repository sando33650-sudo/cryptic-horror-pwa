# ⚠️ SPOILERS — Document de conception du jeu (GDD)

> Ne pas lire avant d'avoir terminé le jeu. Ce document décrit les règles cachées, les intentions des
> personnages, toutes les branches et toutes les fins. État : version candidate 1.0.0 (code faisant foi :
> `app/js/core/night.js`, `rules.js`, `ai.js`, `final.js`).

## 1. Intention

Une seule soirée, jouée une fois. Le joueur croit apprendre un jeu de cartes de veillée ; il apprend en réalité
qui il est, ce qu'on lui a fait, et il doit décider — par son jeu, pas par un menu — qui mourra à minuit.

Trois piliers :

1. **Les cartes disent ce que les personnages taisent.** Chaque adversaire joue selon ce qu'il veut vraiment.
   Lire le jeu des autres, c'est lire leur secret avant qu'on le dise.
2. **Chaque règle a un second sens.** Rien n'est modifié en cours de route : les règles étaient vraies depuis le
   début, mais on ne savait pas de quoi elles parlaient.
3. **La fin est jouée, pas choisie dans une liste.** À minuit, le joueur a toujours le moyen d'imposer chaque
   issue ; il doit seulement vouloir la jouer.

## 2. Boucle de jeu

```
donne (6 levées) → der → cran(s) perdu(s) + dit(s) → « une chose, une seule » (intermède) → donne suivante
```

- **Donne** : environ 3 minutes. Six cartes ; seule la dernière levée compte.
- **Der** : qui la lève perd un ou plusieurs crans de sa chandelle et **doit un dit** (une vérité).
  - Un vivant lève : le joueur lui pose une question parmi trois au plus.
  - Le Mort lève : « la maison dit pour lui » — le joueur choisit *qui* parlera du père.
  - Le joueur lève : on lui pose une question ; il choisit sa réponse (voir « le Veilleur ne ment pas »).
- **Intermède** : le joueur regarde ou fait *une seule chose* dans la salle. Huit intermèdes pour une
  quinzaine de lieux : on ne voit pas tout, c'est voulu (irréversibilité, « one shot »).

Durée : environ une heure (estimation d'un relecteur indépendant : 45 à 65 minutes pour environ 300 répliques
et 3 100 mots ; aucune séance humaine ne l'a encore mesurée). L'ambition initiale était plus longue ; le jeu
n'a pas été allongé artificiellement. Environ 90 décisions, un peu plus d'une centaine de passages.

## 3. Règles de la Veille (apparentes)

Trente-deux cartes (7 à l'as), quatre couleurs : **épis, clefs, cloches, chandelles**. Sièges : le joueur,
Fañch, Marjan, Naïg, et **le Mort** (main découverte, sur le banc).

1. Six cartes à chacun, six au Mort, à découvert. Une carte « dort ». La retourne fait l'atout.
2. On fournit ; qui ne peut pas coupe ou se défausse (rien n'oblige à couper).
3. Le Mort parle en dernier. Il lève s'il le peut, au plus juste ; sinon il donne sa plus petite. S'il entame,
   c'est de sa plus forte. Sa conduite est donc entièrement prévisible.
4. Qui lève entame.
5. Seule la der compte : qui la lève perd un cran et doit un dit.
6. **La part du Mort** : avant de jouer, le donneur donne une carte au Mort et lui en reprend une, devant tous.
7. À minuit, la plus courte chandelle a son compte.

Ces sept points sont gravés dans le couvercle de la boîte, consultable à tout moment.

### La donne pour rire (apprentissage)

Trois cartes, mains préparées. Quelle que soit la façon de la jouer, le joueur lève la der (vérifié par parcours
exhaustif dans les tests). Il découvre ainsi la règle centrale en la subissant — et son premier dit.

## 4. Règles cachées et leur dévoilement

| Règle | Quand elle se montre | Comment |
|---|---|---|
| **Le Veilleur ne ment pas** | Dès le premier dit | Parmi les réponses proposées, l'une est un mensonge plausible. Si le joueur la touche, elle se raye : « ça ne vient pas ». Ligne 10 du couvercle visible après un premier mensonge tenté, ou à l'acte III |
| **La cire du Veilleur ne compte pas** | Donne qui suit sa première der | Sa chandelle s'est refaite. Un nouveau lieu (« la chandelle ») devient regardable. Ligne 12 visible ensuite |
| **Avoir son compte = mourir** | Acte II | Par les dits ; ligne 9, relue |
| **À onze heures, le Veilleur dit son nom** | Ligne 11 visible dès l'acte II | Le joueur attentif peut donc se préparer |
| **La der coûte double, puis triple** | Acte III (donnes 7 et 8) | Dit par Marjan ; lignes 13 visibles. Autant de dits que de crans : une der à trois crans ouvre trois questions |
| **La der du Veilleur rallume** | Acte III | Chaque der du joueur lui permet de rendre des crans à un vivant de son choix (ou à personne). Ligne 14 |
| **La finale** | Acte III | Ligne 15 |
| **« La chandelle est où elle est »** | Toujours visible, tout en bas, d'une autre main | Incompréhensible avant le souvenir ; c'est la justification gravée par le père — et l'outil offert au joueur au dernier intermède |

Le fait d'avoir ouvert le couvercle est mémorisé (hors récit) : cela débloque une question à Marjan et compte
comme indice pour se nommer.

## 5. Les intentions des personnages (IA)

Chaque personnage possède une **table de préférences sur « qui lève la der »** et une façon de réfléchir. Il ne
voit que ce qu'un joueur honnête verrait (sa main, celle du Mort, la retourne, les cartes tombées, les couleurs
qu'un autre n'a pas fournies). Il imagine des répartitions compatibles des cartes cachées, déroule la fin de la
donne avec une politique simple et retient la carte dont l'issue moyenne le sert le mieux (Monte-Carlo à
information parfaite). Aucun ne triche.

| | Acte I (donnes 1–3) | Acte II (4–6) | Acte III (7–8) |
|---|---|---|---|
| **Marjan** — joue sûr (40 mondes, aucun bruit) | *Évite* : surtout pas elle, pas les jeunes ; le Mort ou l'étranger, à la rigueur | *Bloque* : tout plutôt que Naïg ; se dévoue s'il le faut | *Cherche* : la der pour elle ; surtout pas Naïg ni Fañch |
| **Naïg** — joue juste (24 mondes, bruit faible) | *Évite* ; préfère que l'étranger la lève (elle veut l'entendre) | *Cherche* la der | *Cherche*, plus fort |
| **Fañch** — joue trop vite (10 mondes, beaucoup d'à-peu-près) | *Pousse* la der vers l'étranger ; surtout pas lui | idem | idem — **sauf s'il a avoué** : alors il la *cherche* pour lui, et joue juste |

**Première donne.** Exception voulue : à la donne 1, les trois poussent la der vers l'étranger (ils veulent
l'entendre). Un joueur qui fuit la der la lève ainsi au moins une fois avant le nom dans 59 % des veillées
simulées (85 % s'il joue au hasard, 99 % s'il la cherche) : assez pour que la plupart voient le mensonge rayé
et la chandelle refaite, sans rien garantir. Les textes ont une variante pour qui ne les a pas vus.

À minuit (cartes sur table, information parfaite) le vivant désigné joue au mieux de ce qu'il veut : Naïg et
Marjan veulent la der ; Fañch la veut s'il a avoué, la fuit sinon (et préfère alors que le Veilleur la garde).

### Les tics (lecture des adversaires)

À la quatrième levée d'une donne, parfois (70 %), un tic trahit une intention : Naïg **cesse de fredonner**
quand elle cherche la der ; les lèvres de Marjan **remuent** quand elle n'évite plus ; Fañch **tambourine**
quand il pousse. Chaque tic est un texte *et* un son (jamais le son seul).

### La part du Mort jouée par les personnages

Le donneur choisit l'échange qui sert son intention. Première fois que quelqu'un « nourrit » le Mort ou le
« dépouille » : une réplique le souligne. C'est le premier endroit où l'on peut lire qui veut quoi.

## 6. Structure complète

| Moment | Contenu | Bascule |
|---|---|---|
| **Prologue** | Le chemin, la porte : trois coups à frapper soi-même. Une première réponse à donner | — |
| **Donne pour rire** | Trois cartes, la der au joueur, premier dit (« D'où venez-vous ? ») | Le mensonge se raye |
| **Acte I** — donnes 1 à 3 | Donneurs : Fañch, Marjan, Naïg. Intermèdes 1 et 2 | Fausse piste : l'étranger sera sacrifié |
| **Dix heures** | L'enfant, qui « ne va jamais vers les étrangers », lui tend la main | Intermède 3 : le berceau devient regardable |
| **Acte II** — donnes 4 à 6 | Donneurs : le joueur (il fait la part du Mort), Fañch, Marjan. Intermèdes 4 et 5 : seconds regards (horloge, corps, fenêtre, miroir) | Naïg cherche la der ; Marjan l'en empêche |
| **Onze heures : le nom** | Le joueur peut demander pourquoi ; puis dire son nom lui-même (s'il a les indices) ou « je ne sais pas » — et Naïg le nomme, contre la règle | Retournement |
| **Le regard** | Un seul regard : sa chandelle, le mort, ou elle | — |
| **Le souvenir** | 31 décembre 1912 : quatre cartes, sur table, face à l'homme en feutre. Quoi qu'il joue, le joueur lève la der | Il sait pour l'échange des chandelles |
| **Acte III** — donnes 7 et 8 | On se tutoie. Donneurs : Naïg, le joueur. Der à 2 puis 3 crans. Intermèdes 6 à 8 : parler à chacun, prendre l'enfant, le chien ; au dernier, **déplacer deux chandelles** | Le joueur agit en connaissance de cause |
| **Minuit** | On mesure. La plus courte chandelle des vivants s'assoit. Quatre cartes, sur table ; douze coups pendant douze cartes | Le choix |
| **Fin + épilogue 1914** | Selon qui lève | — |
| **Après** | Écran-titre changé pour toujours ; relire les dits ; coda calendaire | — |

### Conditions pour se nommer soi-même

Avoir compris que l'enfant porte le nom de son père (berceau, ou question à Naïg) **et** connaître le nom de la
maison (lit-clos, ou couvercle de la boîte). Dans les simulations, 15 à 18 % des joueurs automatiques y
parviennent ; un joueur humain attentif devrait y arriver plus souvent. Celui qui sait ne peut plus répondre
« Je ne sais pas » : la réponse se raye.

### Lieux (intermèdes)

- **Avant le nom** : horloge, âtre, le mort, fenêtre, chien, écuelle, lit-clos, miroir, porte ; boîte (dès le
  2ᵉ) ; berceau (dès le 3ᵉ) ; la chandelle (après l'avoir vue se refaire) ; seconds regards dès le 4ᵉ pour
  horloge, mort (soulever le drap ?), fenêtre, miroir (soulever le voile ?).
- **Après le nom** : parler à Marjan, à Naïg, à Fañch (qui peut alors **avouer de lui-même** si on l'y invite) ;
  le père ; prendre son fils ; le chien ; la boîte (double fond : les deux bouts de chandelle de 1912) ; au 8ᵉ
  seulement : **changer deux chandelles de place**, ou non.
- Toujours : « rester assis ».

## 7. Les dits

- **Questions aux vivants** : 26 au total (9 pour Fañch, 8 pour Marjan, 9 pour Naïg), réparties par acte. Aux
  actes I et II, on propose celles de l'acte en cours et celles qui restent des précédents ; à l'acte III,
  seulement celles de l'acte III (les autres supposaient qu'on ne se connaissait pas). Certaines ont des conditions (savoir pour l'aîné ; avoir ouvert le
  couvercle ; avoir entendu la chanson).
- **Dits du père** (quand le Mort lève) : trois par personnage, débloqués avec les actes ; après le nom, on
  passe directement au troisième. On ne propose que ceux qui ont encore quelque chose à dire. L'un d'eux (Marjan)
  lâche que l'an dernier, à onze heures, c'était la chandelle du père la plus courte — et rien de plus.
- **Dits du Veilleur** (quand le joueur lève, avant le nom) : cinq questions, chacune avec un mensonge
  impossible, dont la place dans la liste change d'un dit à l'autre. Après la quatrième : « tu as tout dit ».
- **Questions à effet** : l'aveu de Fañch (il change d'intention : il cherchera la der) ; l'aveu de Marjan
  (variante de fin) ; « l'enfant » (indice du nom) ; « le deuil », « le frère » (savoir pour l'aîné).
- Le joueur n'entend jamais tout : une dizaine de dits par soirée (les siens compris), alors que la maison
  peut en dire 35 (26 réponses et 9 dits du père). L'écran « Relire les dits », après la fin, montre les
  entendus et laisse **en blanc** ceux qu'on n'a pas demandés.

## 8. Minuit

- **Finaliste** : la plus courte chandelle parmi les vivants qui ont perdu au moins un cran ; à égalité, celui
  qui a levé la der le plus récemment ; si aucun vivant n'a perdu de cran, personne (le Veilleur seul face au
  Mort — branche écrite).
- **Donne** : quatre cartes chacun, visibles. Le jeu tire des donnes jusqu'à en trouver une où le Veilleur peut
  **forcer chacune des issues possibles**, quoi que fasse le vivant (recherche exhaustive). L'interface ne
  conseille rien, mais elle **montre** : au-dessus de chaque carte jouable, les noms de ceux à qui elle peut
  encore mener la der, recalculés à chaque coup ; une carte qui ne garantit plus rien porte « rien de sûr ».
  Un second toucher est exigé pour jouer. (Ajout issu de la critique indépendante : sans ces marques, la fin
  était un tirage, pas un choix.)
- **Douze coups** : ils sonnent au fil des cartes ; le dernier accompagne la dernière levée. Quand personne
  ne s'assoit (huit cartes seulement), les coups manquants tombent sur les répliques.

## 9. Les cinq fins et leurs variantes

| Issue | Condition | Variantes |
|---|---|---|
| Le Mort lève | Toujours possible | Selon : enfant pris dans les bras, chien |
| Le Veilleur lève | Toujours possible | Nommé par lui-même ou par Naïg ; enfant pris |
| Naïg lève | Si elle est la finaliste | — |
| Fañch lève | S'il est le finaliste | **Il a avoué** (il s'offre) ou **non** (il est pris) — deux textes, deux épilogues |
| Marjan lève | Si elle est la finaliste | Elle a avoué avoir vu, ou non |

L'épilogue (août 1914 et après) varie selon l'issue, l'enfant pris ou non, et l'échange des chandelles.
Aucune fin n'est désignée comme la bonne ; chacune a un prix nommé.

## 10. Leviers du joueur sur la désignation

1. **Son jeu** : prendre la der lui-même la retire aux autres.
2. **La part du Mort** (donnes 4 et 8) : renforcer ou affaiblir la main du Mort.
3. **Rallumer** (acte III) : rendre 2 ou 3 crans à qui il veut sauver.
4. **Déplacer deux chandelles** (dernier intermède) : refaire ce qu'on lui a fait — ou s'y refuser.
5. **Faire parler** : l'aveu de Fañch change son jeu et sa fin.

Les simulations montrent que ces leviers pèsent réellement (voir `05-rapport-experimentation-detaille.md`) :
selon le style, la finaliste est Naïg dans 28 à 63 % des soirées, Marjan dans 24 à 53 %, Fañch dans 3 à 12 %.

## 11. Irréversibilité et persistance

- **Sauvegarde par journal** : chaque décision est enregistrée ; on reprend exactement où l'on était. Il n'y a
  ni retour en arrière ni emplacements multiples : on ne peut pas « essayer une autre réponse ».
- **Après la fin** : l'écran-titre devient l'aube du 1ᵉʳ janvier 1914, avec l'épitaphe de la fin obtenue.
  Restent : relire les dits, revoir l'épilogue, les mots bretons.
- **Coda « Un an après »** : proposée seulement si l'appareil est au 31 décembre ou au 1ᵉʳ janvier, et jamais
  le jour où la veillée s'est achevée. Un texte par fin.
- **Recommencer** reste possible, par un geste volontaire dans les réglages (« Rallumer les chandelles »,
  double confirmation). Rien n'empêche techniquement une seconde partie ; rien n'y invite.

## 12. Garde-fous

- Aucune fausse alerte système, aucun accès à des fichiers, à des autorisations ou à des données : l'étrangeté
  reste dans la fiction. Le seul « secret d'appareil » est la date, lue localement.
- Aucun sursaut sonore : le cri de l'enfant et les coups sont doux à l'attaque, plafonnés (voir rapport de tests).
- Avertissement de contenu avant de commencer (deuil, mort d'un proche, emprise familiale, guerre ; aucune
  violence montrée, aucun sursaut sonore).
- Tout son porteur de sens a un équivalent écrit ; toute couleur porteuse de sens a une forme ou un texte.
