# Rapport de tests

> Sans révélations. Établi le 15 décembre 2026 pour la version candidate 1.0.0, **après** la passe de
> corrections issue des deux revues indépendantes (§ 5). Tous les chiffres ci-dessous ont été relevés sur cette
> version corrigée.

## 0. Ce que ce rapport affirme, et ce qu'il n'affirme pas

| Nature de l'essai | Fait ? | Où |
|---|---|---|
| Tests unitaires automatisés (Node) | **Oui** | § 1 |
| Simulations de veillées entières sans écran (joueur automatique) | **Oui** | § 2 |
| Essais de bout en bout dans un vrai navigateur (**Chromium**), écran tactile et formats d'iPhone / d'iPad **émulés** | **Oui** | § 3 |
| Mesure automatique des niveaux sonores (rendu hors ligne dans Chromium) | **Oui** | § 4 |
| Essais sur **Safari / WebKit** | **Non** — moteur indisponible dans l'environnement | § 6 |
| Essais sur **iPhone ou iPad réels** | **Non** — aucun appareil accessible | § 6 |
| Écoute du son par une personne | **Non** | § 6 |
| Lecteur d'écran réel (VoiceOver) | **Non** | § 6 |
| Séance de jeu avec un joueur humain | **Non** | § 6 |

L'émulation de Chromium reproduit la taille d'écran, la densité de pixels et les événements tactiles. Elle ne
reproduit **pas** le moteur de Safari : politique audio d'iOS, cycle de vie des applications installées,
stockage, zones sûres réelles, performances.

## 1. Tests unitaires — 27 tests, 27 réussis

Commande : `npm test` (environ 25 secondes).

| Domaine | Ce qui est vérifié |
|---|---|
| Hasard | Générateur à graine : mêmes graines, mêmes suites ; états sauvegardables |
| Règles du jeu de cartes | Distribution, obligation de fournir, coupe, gain de la levée, comportement du joueur fixe, dernière levée |
| Adversaires | Chacun joue conformément à son intention ; échange du donneur valide |
| Donnes à cartes découvertes | Le résolveur exact trouve les coups qui garantissent une issue ; les donnes tirées offrent bien les issues attendues |
| Donne d'apprentissage | Parcours exhaustif de toutes les façons de la jouer : elle aboutit toujours au résultat voulu par le récit |
| Textes | Tous les passages appelés par le récit existent ; chaque ligne est bien formée ; chaque indication (cadrage, son, musique…) est connue |
| Veillées entières | 40 veillées jouées au hasard vont toutes à leur terme ; chacune des fins est atteignable ; le joueur obtient à minuit l'issue qu'il vise |
| Règles cachées | Les conditions des événements conditionnels sont respectées (détail dans le dossier SPOILERS) |
| **Interruption et reprise** | Une veillée interrompue à 11 moments différents × 3 graines, puis reprise, aboutit **exactement** au même état final qu'une veillée ininterrompue ; double interruption comprise |
| Mise en cache | La liste du service worker correspond exactement aux fichiers du jeu ; les pages d'essai en sont exclues |

## 2. Simulations d'équilibrage

Commande : `node tools/sim-balance.mjs 120` (environ 100 ms par veillée simulée).

Des centaines de veillées complètes sont jouées par des joueurs automatiques de styles opposés (prudent,
offensif, opportuniste…), avec le moteur réel. Ces simulations ont servi à corriger l'équilibrage en cours de
développement (le joueur fixe concluait la plupart des donnes du début, un personnage n'arrivait presque
jamais à un moment clef) puis à vérifier le résultat. Constats généraux :

- une veillée compte environ **90 décisions** du joueur et un peu plus d'une centaine de passages de texte ;
- aucun style de jeu n'obtient toujours la même issue ; la situation finale dépend nettement des choix ;
- aucune veillée ne se bloque ;
- la passe de corrections des revues n'a pas dégradé l'équilibre (simulation relancée après coup).

Les chiffres détaillés nomment des éléments du récit : ils sont dans `docs/SPOILERS/05-rapport-experimentation-detaille.md`.

## 3. Essais de bout en bout dans Chromium — 13 essais, 13 réussis

Commande : `node tests/e2e/run.mjs` (environ 3 minutes ; lance son propre serveur local).

Un joueur automatique lit l'écran (le DOM) et touche ce qu'un joueur toucherait : boutons, cartes, choix.

| Essai | Résultat |
|---|---|
| Veillée complète — iPhone portrait (390 × 844) | Fin atteinte ; 300 à 325 répliques, environ 70 cartes jouées ; aucune erreur |
| Veillée complète — iPhone paysage (844 × 390) | Idem |
| Veillée complète — iPhone SE (375 × 667) | Idem |
| Veillée complète — iPad portrait (820 × 1180) | Idem |
| Veillée complète — iPad Pro paysage (1366 × 1024) | Idem |
| Interruption et reprise | 6 rechargements de page en cours de partie : le titre propose « Reprendre », la sauvegarde est inchangée, la même décision attend, avec la même main, les mêmes cartes jouables ou les mêmes choix |
| Hors connexion | Après un premier chargement, 37 fichiers en cache ; réseau coupé, la page se recharge, la partie se lance et se joue |
| Aucune requête externe | Toutes les requêtes restent sur l'origine du jeu |
| Export / import / effacement | Code exporté ; effacement avec double confirmation ; code invalide refusé sans rien modifier ; partie restaurée à l'identique |
| Accessibilité | Très grand texte + contraste + effets réduits + sous-titres + confirmation des cartes, sur le plus petit écran : la partie se joue, rien ne déborde. La taille du texte est **mesurée** à l'écran pour les trois réglages : 18,7 → 22,0 → 25,8 px |
| Après la veillée (date simulée) | L'écran d'après-jeu est correct ; ce qui dépend du calendrier s'ouvre et se ferme aux dates voulues (horloge du navigateur simulée) et se déroule sans erreur |
| Démarrage dégradé | Trois sauvegardes abîmées sont écartées et le titre s'affiche ; avec un stockage secondaire (IndexedDB) qui ne répond jamais, le titre s'affiche quand même (1,9 s) et la partie se joue ; l'écran « À propos » ne dit rien de trop avant la fin |
| Effacement et copie de secours | La copie de secours restaure une partie dont le stockage principal a été purgé ; après un effacement volontaire, aucune des deux copies ne subsiste, même si la page est rechargée aussitôt |

Pendant les cinq veillées complètes, la mise en page est contrôlée à intervalles réguliers (zone de choix,
main, indications, barre du haut compris) : aucun élément ne sort de l'écran, aucune cible tactile de moins de
40 px, aucune carte de moins de 40 × 56 px. Lors de la dernière séquence, les indications portées par les
cartes sont contrôlées une à une (présentes, dans l'écran, non rognées, non superposées). Les cinq parties
aboutissent à des fins différentes d'une exécution à l'autre.

Des captures d'écran ont en outre été examinées à l'œil pour chaque format (titre, récit, table de jeu, choix,
exploration, cartons, dernière séquence, écran d'après-jeu). Trois défauts ont été trouvés et corrigés ainsi :
en paysage, le cadrage de la table coupait les visages ; sur tablette, les cartes étaient trop petites ; et,
lors de la passe de corrections, une indication ajoutée sur les cartes était présente dans la page mais
**invisible à l'écran** — les essais automatiques la comptaient comme affichée. Un contrôle de visibilité
réelle a été ajouté depuis.

### Défauts trouvés par ces essais et corrigés

| Défaut | Gravité | Correction |
|---|---|---|
| Après l'échange du donneur, une carte restait marquée et pouvait paraître jouable alors qu'elle ne l'était pas | Importante | Marque retirée à la fin de l'animation |
| Cadrage de la table en paysage : visages coupés | Moyenne | Cadrage borné pour garder les visages sous la barre du haut |
| Sous-titres des sons superposés aux indications de la donne | Mineure | Sous-titres déplacés au-dessus de la zone de dialogue |
| Boîte de dialogue en haut de l'écran hors des donnes | Importante | Ancrage en bas |
| Limiteur sonore : le compresseur ajoutait environ 7 dB de gain non voulu | Importante | Remplacé par un écrêteur doux au comportement fixe |
| Fredon inaudible (filtres trop étroits) | Moyenne | Timbre corrigé, niveau mesuré |
| Indication ajoutée sur les cartes rognée par la carte elle-même (invisible) | Bloquante pour la fin du jeu | Débordement autorisé ; contrôle automatique de visibilité ajouté |
| Deux essais supposaient à tort un état d'écran juste après la reprise | Défaut d'essai, pas du jeu | Essais réécrits : ils comparent désormais la décision en attente, pas un instantané |

## 4. Mesure des niveaux sonores — 37 mesures, toutes dans les limites

Commande : `node tests/e2e/audio-levels.mjs` (serveur local lancé).

Chaque effet, chaque boucle, chaque ambiance et chaque musique est rendu hors ligne, **tous volumes au maximum**,
puis mesuré : crête, niveau moyen, seconde la plus forte.

| Critère | Limite | Résultat |
|---|---|---|
| Aucun son muet | seconde la plus forte > −75 dBFS | Respecté (le plus discret : −47 dBFS) |
| Crête d'un son isolé | < −3 dBFS | Respecté (le plus fort : −5,7 dBFS, un choc de bois) |
| Niveau soutenu | seconde la plus forte < −14 dBFS | Respecté (son seul le plus fort : −17,9 dBFS ; tout ensemble : −16,4 dBFS) |
| Pire cas, tout ensemble | plafond de l'écrêteur : −1,9 dBFS | Respecté (−2,0 à −2,3 dBFS selon les exécutions, le mélange comportant une part de hasard) |

Ordres de grandeur, volumes au maximum : musiques entre −22 et −18 dBFS, ambiances entre −31 et −22 dBFS,
cloches lointaines vers −26 dBFS. Aux réglages par défaut, tout est environ 3 dB plus bas.

**Ce que cette mesure ne dit pas** : si le son est beau, juste, bien équilibré à l'oreille. Personne ne l'a écouté.

## 5. Revues critiques indépendantes

Deux relectures contradictoires ont été confiées à des agents distincts, qui ne partageaient pas le contexte de
l'auteur et avaient pour consigne de chercher ce qui ne tient pas.

| Revue | Verdict | Constats | Suites |
|---|---|---|---|
| Critique narrative et de conception | Publiable après une passe de corrections | 3 bloquants, 12 autres, 3 ajouts proposés, une liste de retouches de langue | Les 3 bloquants sont corrigés ; 10 autres corrigés, 2 en partie ; les 3 ajouts retenus ; 3 propositions non retenues, avec leurs raisons |
| Audit technique du code | Aucun bloquant | 4 importants, 16 mineurs | Les 4 importants sont corrigés ; 11 mineurs corrigés, 5 en partie (le reste est porté aux limites connues) |

Le constat le plus lourd de la critique : la durée réelle est d'environ **une heure** (45 à 65 minutes estimées),
et non d'une heure et demie à trois heures comme l'annonçait la documentation. La documentation a été corrigée ;
le jeu n'a pas été allongé artificiellement.

Le détail, constat par constat, nomme des éléments du récit : il est dans
`docs/SPOILERS/06-revues-critiques.md`.

Ces revues sont des lectures de code et de texte, appuyées par des sondes automatiques. Ce ne sont pas des
séances de jeu.

Vérification documentaire des références citées : voir `docs/recherche/LISEZ-MOI.md`.

## 6. À vérifier à la main sur iPhone et iPad

Rien de ce qui suit n'a été vérifié. C'est la liste de contrôle recommandée avant toute diffusion.

**Installation et hors-connexion**
- [ ] Safari → Partager → « Sur l'écran d'accueil » : icône, nom, lancement en plein écran sans barre de Safari.
- [ ] Mode avion après un premier lancement : le jeu démarre et se joue.
- [ ] Mise en ligne d'une nouvelle version : elle attend, se propose dans les réglages de l'écran-titre, et la partie est intacte après mise à jour.

**Son** (le point le plus incertain)
- [ ] Le son démarre après « Jouer avec le son » ; « Écouter le feu » fonctionne dès l'écran d'avertissement.
- [ ] Bouton silencieux : comportement conforme au réglage « Respecter le mode silencieux ».
- [ ] Verrouillage de l'écran, changement d'application, appel entrant, puis retour : le son reprend, ou le bouton « Toucher pour reprendre » apparaît et fonctionne.
- [ ] Écouteurs sans fil : pas de décalage gênant, pas de craquements.
- [ ] Jugement d'oreille : rien d'agressif, équilibre musique / ambiance / effets, lisibilité des cloches et du fredon.

**Affichage et toucher**
- [ ] Encoche, îlot et barre d'accueil : rien n'est masqué, en portrait comme en paysage.
- [ ] Rotation en pleine donne : la table et la main se réorganisent sans perte.
- [ ] iPad en écran partagé (Split View) et avec Stage Manager.
- [ ] Aucun zoom au double toucher, aucune sélection de texte parasite, aucun rebond de page.
- [ ] L'écran ne se met pas en veille pendant la lecture (il le peut de nouveau en pause et à l'écran-titre).
- [ ] Dernière séquence : les indications au-dessus des cartes sont lisibles, en portrait comme en paysage.
- [ ] Taille de texte « très grande » sur le plus petit iPhone.

**Sauvegarde**
- [ ] Fermer l'application depuis le sélecteur d'applications au milieu d'une donne, rouvrir : « Reprendre » ramène au même point.
- [ ] Redémarrer l'appareil : la partie est toujours là.
- [ ] Exporter depuis Safari, importer dans l'application installée.
- [ ] « Rallumer les chandelles », fermer aussitôt l'application, rouvrir : la partie effacée ne revient pas.

**Confort**
- [ ] Une veillée entière : chauffe, batterie consommée, fluidité (notamment iPad Pro en haute définition).
- [ ] VoiceOver : lecture des répliques, des cartes (« Roi de cloches, atout »), des choix ; ordre de parcours.
- [ ] Réglage système « Réduire les animations » : pris en compte au premier lancement.
