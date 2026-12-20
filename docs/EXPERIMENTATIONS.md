# Rapport d'expérimentation — résumé sans révélations

> Les concepts eux-mêmes, leurs intrigues et les chiffres qui nomment des éléments du récit sont dans
> `docs/SPOILERS/01-laboratoire-de-concepts.md` et `docs/SPOILERS/05-rapport-experimentation-detaille.md`.

## 1. Laboratoire de concepts

Six concepts ont été écrits, réellement différents par leur mécanique centrale, leur point de vue et la nature
de ce qui inquiète :

| | Famille de mécanique | Ce qui porte l'inquiétude |
|---|---|---|
| A | Jeu de cartes à levées, autour d'une table | Les autres joueurs, ce qu'ils savent et taisent |
| B | Jeu dont les règles se réécrivent en cours de partie | Le règlement lui-même |
| C | Jeu de semailles (famille des mancalas) | Un adversaire qui ne peut parler que par ses coups |
| D | Jeu d'écoute et de décision, presque sans image | Des voix |
| E | Jeu de bluff et de témoignages | Des récits contradictoires d'une même nuit |
| F | Jeu de parcours | Le hasard et le chemin déjà tracé |

Chacun a été noté sur onze critères (originalité, potentiel narratif, profondeur stratégique, potentiel
horrifique, intensité émotionnelle, rejouabilité — non prioritaire —, faisabilité, compatibilité iPhone / iPad,
qualité tactile, risque de répétitivité, capacité à surprendre), puis **attaqué** : pour chaque concept, la
liste des meilleures objections qu'on puisse lui faire, y compris la ressemblance avec des œuvres existantes.

| Concept | A | B | C | D | E | F |
|---|:-:|:-:|:-:|:-:|:-:|:-:|
| Total sur 55 | **48** | 38 | 40 | 33 | 37 | 35 |

Raisons principales des écarts, sans dévoiler les intrigues :

- **B** était l'idée la plus neuve, mais froide (pas de visages auxquels s'attacher) et la plus risquée : des
  règles qui se combinent librement peuvent casser, ce qu'un jeu « à jouer une fois » ne peut pas se permettre.
- **C** affaiblissait le face-à-face ; son déchiffrement risquait d'être soit trop obscur, soit trop simple.
- **D** reposait sur des voix : sans comédiens, l'effet aurait été ruiné, et l'information essentielle aurait
  été uniquement sonore, ce qui contredit l'exigence d'accessibilité.
- **E** tirait vers le roman visuel, avec une chute convenue.
- **F** laissait trop peu de décisions au joueur.

Le concept **A** a été retenu, puis enrichi d'une idée prise à chacun des cinq autres (les règles comme matière
du récit, les coups comme langage, une menace qu'on entend sans la voir, la vérité comme monnaie, le compte à
rebours emboîté). Les objections faites à A ont chacune reçu une réponse de conception ; la principale —
« les jeux de cartes rebutent ceux qui n'y jouent pas » — a conduit à une règle qui tient en trois phrases, à
une donne d'essai sans enjeu et au surlignage des cartes jouables.

## 2. Prototypes et simulations de la mécanique (avant développement)

Dossier `experiments/sim/` — programmes reproductibles (graines fixes), sans interface.

| Question posée | Méthode | Réponse |
|---|---|---|
| L'intention du joueur pèse-t-elle vraiment sur le résultat d'une donne ? | Milliers de donnes jouées par des joueurs automatiques aux intentions différentes | Oui : un joueur qui vise l'issue décisive l'obtient 50 à 60 % du temps, contre 20 % au hasard ; un joueur qui l'évite tombe à environ 10 %. L'intention pèse sans jamais garantir |
| Peut-on facilement imposer cette issue à un adversaire donné ? | Idem, joueur automatique « ciblant » un siège | Non : environ 17 %. C'est voulu : cela doit rester difficile |
| Le joueur fixe (la main découverte) déséquilibre-t-il le jeu ? | Mesure de la part des donnes qu'il conclut | Il conclut 35 à 50 % des donnes quand tout le monde esquive : il sert d'amortisseur naturel |
| La dernière manche peut-elle être un vrai choix du joueur, et non un coup de chance ? | Recherche exhaustive de tous les déroulements possibles d'une manche à cartes découvertes | Environ 7 % des donnes tirées au hasard laissent au joueur le moyen d'imposer chacune des issues : le jeu tire jusqu'à en trouver une. La fin est donc toujours décidée par le jeu du joueur |
| Combien de donnes pour une soirée ? | Simulation de soirées entières (première version du déroulé) | Huit donnes plus une donne d'essai et une manche finale : assez pour que chaque personnage soit entendu, pas assez pour lasser |

Ces résultats ont fixé la règle centrale, le nombre de cartes en main, le rôle de la main découverte et la
forme de la manche finale.

## 3. Simulations pendant le développement

Outil `tools/sim-balance.mjs` : le **moteur réel du jeu**, sans écran, joué par des joueurs automatiques de
styles opposés. Corrections apportées grâce à lui :

| Constat | Correction |
|---|---|
| La donne d'essai devait aboutir au même résultat quelle que soit la façon de la jouer | Conduite des adversaires fixée pour cette donne, puis vérification par parcours exhaustif (test unitaire) |
| Dans le premier tiers, le joueur fixe concluait la plupart des donnes (63 à 77 %) : les personnages parlaient trop peu | Tempéraments de jeu réajustés : 40 à 53 % |
| Un des personnages n'arrivait presque jamais à un moment clef (3 à 8 % des soirées) | Sa conduite a été revue : 6 à 15 % — rare, pas inaccessible |
| Trop peu de moments de parole (7,4 par soirée en moyenne) | Règle ajustée dans le dernier tiers : 8,6 à 10 selon le style de jeu |
| Une situation rare (jusqu'à 8 % des soirées) sort du cas général | Elle a sa propre branche écrite, au lieu d'un hasard forcé |

Mesures finales : environ 90 décisions et un peu plus d'une centaine de passages par soirée ; aucune soirée
bloquée ; aucune issue obtenue systématiquement, quel que soit le style.

Après la passe de corrections issue des revues indépendantes (qui a modifié la conduite des personnages au tout
début de la partie), la simulation a été relancée à l'identique et complétée par une sonde ciblée (150 soirées
par style) : l'équilibre n'est pas dégradé ; les leviers du joueur sur l'issue restent nets ; un personnage
reste nettement plus rare que les autres à un moment clef (3 à 12 % des soirées selon le style), ce qui est
cohérent avec son caractère mais signifie que peu de joueurs verront ce qui en découle.

## 4. Prototypes d'interface et de son

| Essai | Résultat |
|---|---|
| Scène dessinée par le programme (aucune image), cadrages successifs, captures sur cinq formats d'écran | Lisible partout après deux corrections (cadrage en paysage, taille des cartes sur tablette) |
| Page d'essai de la scène (`app/dev/stage.html`, hors du jeu installé) | A servi à régler lumières, regards et cadrages sans rejouer la soirée |
| Moteur sonore entièrement synthétisé ; mesure de chaque son rendu hors ligne | Première version : limiteur inadapté (gain ajouté d'environ 7 dB) et un timbre inaudible ; deuxième version conforme aux limites fixées (voir le rapport de tests) |
| Sauvegarde par journal : interrompre n'importe où, reprendre exactement | Validée par 33 scénarios d'interruption automatisés, puis par 6 rechargements en navigateur |
| Indications portées par les cartes lors de la dernière séquence (ajout demandé par la critique) | Première version invisible à l'écran alors que les essais automatiques passaient ; trouvée par capture d'écran, corrigée, puis couverte par un contrôle de visibilité réelle |

## 4 bis. Refonte de l'image et adaptation Android (version 1.1.0)

| Essai | Résultat |
|---|---|
| Rendu « en une passe » de la version 1.0.0 (masses noires, lumière en hachures) confronté à des captures sur tablette de 11 pouces | Lisible mais pauvre à cette taille : aplats vides, visages sommaires. Décision : repeindre |
| Rendu en quatre passes (matière, lumière, émission, tirage), la lumière calculée à part puis multipliée | Retenu. Première version trop laiteuse (halos), corrigée par captures comparées |
| Cache des calques fixes en toiles hors écran | Gain de 15 à 20 % seulement en rendu logiciel ; conservé (le gain attendu est plus net avec une puce graphique, sans avoir pu le mesurer) |
| Qualité automatique à trois crans, fondée sur le temps de dessin puis aussi sur l'écart entre images | Vérifiée en bridant le processeur de Chromium ; jamais déclenchée sur une vraie tablette, faute d'appareil |
| Cadrage « partagé » pour tablette en paysage | Retenu après captures : les visages restent au-dessus des cartes |
| Indice de rang retourné au bas des cartes (comme sur des cartes réelles) | Abandonné : un 9 retourné se lit 6 |
| Geste Retour d'Android retenu par une entrée d'historique | Retenu, avec une règle : un second Retour quitte toujours. Vérifié dans Chromium (tablette émulée) |
| Application Android empaquetée (APK) | Non tentée : demande un hébergement HTTPS et des outils inaccessibles depuis l'environnement |

## 5. Ce qui n'a pas été expérimenté

- Aucun essai avec des joueurs humains : la clarté des règles, le rythme, la peur et l'émotion ne sont étayés
  que par la recherche, les simulations et deux relectures critiques indépendantes. Un protocole de test avec
  joueurs est proposé dans `docs/recherche/02-recherche-scientifique.md` (dernière partie).
- Aucune écoute du son, aucun essai sur iPhone, iPad, Safari, ni sur une tablette Android réelle : voir
  `docs/RAPPORT-DE-TESTS.md`.
