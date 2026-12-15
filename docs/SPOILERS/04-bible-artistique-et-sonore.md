# ⚠️ SPOILERS — Bible artistique et sonore

> Ne pas lire avant d'avoir terminé le jeu. Ce document dit ce que les images et les sons signifient.
> Code faisant foi : `app/js/ui/stage.js`, `app/css/main.css`, `app/js/audio/engine.js`.

## 1. Parti pris

**Une gravure qu'on éclaire à la chandelle.** Le décor est une linogravure : des masses noires, et la lumière
« taillée » dedans à coups de gouge. Tout est dessiné par le programme, image par image ; il n'existe aucun
fichier d'image hors des icônes. Ce choix sert trois choses :

1. **Le récit** : une salle où l'on ne voit que ce que cinq chandelles éclairent ; le reste est laissé au joueur.
2. **Le sujet** : l'imagerie populaire bretonne (bois gravés, faïences, images de colportage), sans pastiche.
3. **La technique** : poids nul, netteté à toutes les tailles d'écran, pas de droits à acquitter.

**Ce qu'on ne montre jamais** : le visage du joueur ; l'Ankou ; le corps sous le drap (sauf, au choix du joueur,
une main et un profil) ; la moindre violence. L'horreur vient de ce qu'on comprend.

## 2. Point de vue

Le joueur est assis au bout de la table, **dos à la porte**. Il ne se voit pas. Devant lui : la mère au centre,
le frère à gauche, la veuve à droite ; à l'extrême droite, le banc et le drap. Ce cadrage est celui d'un portrait
de famille dont il occupe la place du photographe — ou de l'absent.

Quand il regarde quelque chose, le cadre s'y resserre lentement (jamais de coupe sèche, sauf au souvenir).

| Cadrage | Usage |
|---|---|
| `far` — le chemin creux | Prologue ; écran-titre. Une seule fenêtre éclairée. **La charrette est à la barrière** : c'est la sienne |
| `door` — la porte vue du dedans | Les trois coups ; la barre, le buis, le bénitier, trois marques claires dans le bois |
| `room` / `all` — la salle | Récit |
| `table` — plongée vers le tapis | Les donnes |
| `m`, `f`, `n` — un visage | Les dits |
| `mort`, `hearth`, `clock`, `litclos`, `mirror`, `window`, `cradle`, `dog` | Les regards des intermèdes |
| `memory` — la même salle, froide | Le souvenir : les trois vivants ont disparu ; en face, l'homme en feutre |
| `black` | Silences, cartons |

## 3. Palette

Huit teintes, pas une de plus.

| Nom | RVB | Emploi | Sens |
|---|---|---|---|
| INK | 11, 9, 7 | Le noir de la planche | Ce qu'on ne sait pas |
| UMBER | 38, 25, 15 | Ombres chaudes | La maison |
| WOOD | 58, 37, 20 | Bois, table | — |
| AMBER | 242, 165, 58 | Flammes, hachures de lumière | Les vivants |
| GLOW | 255, 213, 138 | Cœur des flammes, reflets | — |
| BONE | 233, 220, 192 | Drap, cartes, texte | Les morts, les règles |
| SANG | 168, 54, 31 | Rare : atout, option rayée, cran perdu | Ce qui coûte |
| COLD | 70, 100, 135 | Le dehors, la fenêtre, le miroir voilé, le drap du mort, le souvenir | L'autre côté |

Dans la salle, le froid ne touche que ce qui regarde vers la mort (la vitre, le miroir sous son voile, le
drap) ; il n'envahit l'image qu'une fois : au souvenir, où les flammes elles-mêmes bleuissent. À l'aube de
l'écran d'après-jeu, le ciel est pâle, la fenêtre est éteinte et **la charrette n'est plus à la barrière**.

## 4. Lumière

- **Cinq chandelles**, une par joueur, le Mort compris. Leur hauteur est l'état du jeu : il n'y a pas d'autre
  compteur à l'écran. Les crans sont comptables à l'œil ; ils sont aussi dits en toutes lettres (accessibilité).
- Chaque vivant est **éclairé d'en bas** par sa propre chandelle : clair au menton, sombre au front, les
  orbites dans l'ombre. Les yeux sont un éclat ; la prunelle suit le regard.
- **La chandelle du joueur se refait** entre deux donnes tant qu'il ignore son nom : indice visuel de la règle
  « on ne compte pas la cire du Veilleur ».
- **Le joueur ne projette pas d'ombre** sur la table : ce n'est pas dessiné (on ne voit jamais ses mains),
  c'est dit, une seule fois, à qui regarde sa chandelle de près.
- Les flammes vacillent doucement ; `light:gutter` (elles se couchent) et `light:flare` marquent les moments de
  bascule. Avec « réduire les effets », le vacillement est figé et les baisses de lumière sont atténuées.
- **Minuit** : les deux vivants non désignés quittent l'image. Restent trois flammes.

## 5. Figures

- **Marjan** : coiffe blanche de travail (un bonnet serré, deux brides), châle croisé, des rides taillées à
  la gouge de chaque côté de la bouche et au front. Ses lèvres remuent quand elle prie.
- **Naïg** : coiffe de deuil (une cape noire, à peine un liseré), corsage noir ; elle regarde le joueur plus
  souvent que la règle ne le voudrait.
- **Fañch** : cheveux en désordre, un duvet plutôt qu'une moustache, gilet à deux rangs de boutons ; il
  regarde la porte, la boîte, ses mains.
- **Le Mort** : un drap sur un banc, une chandelle à la tête. Sa « main » de cartes est posée devant lui.
- **L'homme en feutre** (souvenir) : une silhouette noire à large bord, dont on ne voit que **deux petites
  flammes blanches**. C'est exactement ce que la famille voit depuis le début de la soirée quand elle regarde
  le joueur : le souvenir est le seul moment où il se voit du dehors.
- **Les regards** sont dirigés (qui regarde qui, quand) : c'est par eux que passe le non-dit avant onze heures.

## 6. Les cartes

- Quatre couleurs inventées, liées au monde : **épis** (la moisson), **clefs** (la maison, la porte barrée),
  **cloches** (les heures, le glas), **chandelles** (le compte). Chaque couleur a une **forme** propre et un nom
  écrit : l'information ne passe jamais par la teinte seule.
- Aucune figure dessinée : un rang (7, 8, 9, 10, V, D, R, A) et l'enseigne en grand. Des cartes de ferme,
  lisibles à bout de bras sur un petit écran.
- L'atout est signalé par un liseré, par une pastille « Atout : … » et dans le nom lu par les aides techniques
  (« roi de cloches, atout ») ; les cartes jouables sont relevées, les autres assombries et annoncées comme
  telles.
- Main rangée par couleur, l'atout à droite.

## 7. Typographie et interface

- **IM Fell English** (titres, cartons, règles gravées) : une fonte de plomb usée, irrégulière — la voix de la
  règle. **Spectral** (récit, dialogues, interface) : lisible à petite taille. Toutes deux sous licence OFL,
  embarquées.
- Les **règles** dites à voix haute sont centrées, dans la fonte des titres, d'un rouge éteint : ce n'est
  pas quelqu'un qui parle, c'est la règle. Les **voix** portent une étiquette d'abord générique, puis un nom
  propre à mesure qu'on l'apprend. Le joueur est « Vous », puis « Toi ».
- **Le tutoiement** est un événement d'interface : après onze heures, toute l'interface passe du « vous » au
  « tu » (boutons, indications, réglages de jeu).
- **L'option rayée** : le mensonge reste affiché, barré de rouge. On ne cache pas ce qu'on ne peut pas dire.
- Aucun élément ne mime le système (ni alerte, ni fenêtre, ni notification).

## 8. Principes sonores

Tout est synthétisé à l'exécution ; il n'existe aucun fichier sonore. Trois bus réglables séparément
(**musique**, **ambiance**, **effets**), un écrêteur doux en sortie, plafond à −1,9 dBFS.

1. **Le silence est l'état normal.** La musique est rare et basse (−22 à −18 dBFS volumes au maximum).
2. **Aucun sursaut.** Toutes les attaques sont adoucies, y compris le cri, les pleurs de l'enfant et les coups
   à la porte.
3. **Le hors-champ fait le travail** : ce qui inquiète s'entend dehors, ou derrière.
4. **Tout son qui porte un sens est aussi écrit** : dans le récit lui-même, et par des sous-titres de sons
   entre crochets (« [dehors, un essieu grince] »), affichés d'office quand on joue sans le son, au choix sinon.
5. **Les lieux ont une acoustique** : dehors (vent, presque pas de feu), dedans (le feu, le vent très loin), le
   souvenir (feu presque éteint, vent revenu), le vide.

## 9. Motifs sonores et leur sens

| Motif | Ce qu'on entend | Première lecture | Seconde lecture |
|---|---|---|---|
| **L'essieu** | Un grincement lent, dehors | Une charrette passe | C'est la sienne ; elle attend. À la fin, elle s'éloigne (`axleAway`) — ou non |
| **Le berceau** | Un grincement lent, dedans | L'enfant qu'on berce | **Même timbre que l'essieu**, volontairement : la naissance et la charrette sont un seul bruit |
| **La gwerz** | Naïg fredonne une complainte en ré, deux phrases ; **certaines notes sont trop basses** | Elle chante un peu faux | C'est l'air que Yann chantait faux : elle le chante *comme lui*, exprès. Dernière ligne de sa fin : « …chantait faux, exprès. » |
| **Le fredon qui s'arrête** | Le silence de Naïg en fin de donne | — | Elle vise la der |
| **Les lèvres** | Aucun son : les lèvres de Marjan remuent (image et texte) | Elle prie | Elle n'évite plus la der |
| **Les doigts** | Tambourinement | Fañch s'impatiente | Il pousse la der vers le joueur |
| **La vrillette** | Un tic-tac alors que l'horloge est arrêtée | Une horloge | « L'horloge de la mort » : un insecte dans le bois, présage |
| **Les cloches** | Dix coups, onze coups, puis douze coups un à un | L'heure | Les coups de minuit tombent sur les cartes jouées ; le dernier accompagne la dernière levée |
| **Le murmure** | Derrière la porte, quelqu'un récite à mi-voix ; la voix se tait au premier coup | Les prières d'une veillée | On s'est tu dès le premier coup : on l'attendait |
| **Le cri** | Un seul cri, bref, étouffé, jamais soudain | — | Celui de la mère, dans les deux fins où Fañch lève la der : « tu n'étais plus là pour l'entendre, l'an dernier » |
| **Le chien** | Un gémissement doux, pas un hurlement | Un chien affectueux | Il a reconnu son maître ; l'intersigne attendu (hurler à la mort) n'a pas lieu |
| **Le silence** (`sfx:silence`) | Tout baisse pendant trois secondes, puis revient | — | Réservé aux bascules : le nom, la fin du souvenir, la dernière carte |

## 10. Musiques

Sept pièces, toutes en ré, construites sur des bourdons qui « respirent » et quelques notes espacées.

| Pièce | Moment | Matière |
|---|---|---|
| `road` | Le chemin, le titre | Bourdon grave rugueux, notes isolées très espacées |
| `room` | La salle, acte I | Deux notes tenues, des gonflements lents ; presque rien |
| `hum` | Quand Naïg fredonne | Le même fond, et la gwerz, voix seule |
| `memory` | Le souvenir | Grave pur, harmoniques aiguës légèrement désaccordées (un battement froid) |
| `midnight` | La finale | Bourdon et seconde mineure, **un battement de cœur lent** (48 par minute) |
| `release` | Les fins où Yann rend la charrette | Accord majeur ouvert, figures montantes |
| `epilogue` | 1914 ; la coda | La gwerz, plus lente, plus lointaine |

La fin où le Veilleur garde la charrette n'a pas de `release` : la musique de minuit ne se résout pas.

## 11. Voix

Il n'y a aucune voix parlée (ni comédiens, ni synthèse vocale) : le texte porte tout, à la vitesse du lecteur.
Les seules « voix » sont des timbres : le fredon, le murmure, l'enfant, le chien.

## 12. Icônes et identité

L'icône de l'application : une chandelle à crans, seule, allumée, dans son halo, sur fond presque noir. Rien,
dans l'icône ni dans le nom affiché sous elle (« La Dernière Levée »), ne dit de quel jeu il s'agit.
