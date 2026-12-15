# Rapport de tests

> Sans révélations. Établi le 15 décembre 2026 pour la version candidate 1.0.0.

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

- une veillée compte environ **90 décisions** du joueur et une centaine de passages de texte ;
- aucun style de jeu n'obtient toujours la même issue ; la situation finale dépend nettement des choix ;
- aucune veillée ne se bloque.

Les chiffres détaillés nomment des éléments du récit : ils sont dans `docs/SPOILERS/05-rapport-experimentation-detaille.md`.

## 3. Essais de bout en bout dans Chromium — 10 essais, 10 réussis

Commande : `node tests/e2e/run.mjs` (environ 2 minutes ; lance son propre serveur local).

Un joueur automatique lit l'écran (le DOM) et touche ce qu'un joueur toucherait : boutons, cartes, choix.

| Essai | Résultat |
|---|---|
| Veillée complète — iPhone portrait (390 × 844) | Fin atteinte ; ~300 répliques, 63 cartes jouées ; aucune erreur |
| Veillée complète — iPhone paysage (844 × 390) | Idem |
| Veillée complète — iPhone SE (375 × 667) | Idem |
| Veillée complète — iPad portrait (820 × 1180) | Idem |
| Veillée complète — iPad Pro paysage (1366 × 1024) | Idem |
| Interruption et reprise | 6 rechargements de page en cours de partie : le titre propose « Reprendre », la sauvegarde est inchangée, la table et la main reviennent à l'identique |
| Hors connexion | Après un premier chargement, 37 fichiers en cache ; réseau coupé, la page se recharge, la partie se lance et se joue |
| Aucune requête externe | Toutes les requêtes restent sur l'origine du jeu |
| Export / import / effacement | Code exporté ; effacement avec double confirmation ; code invalide refusé sans rien modifier ; partie restaurée à l'identique |
| Accessibilité | Très grand texte + contraste + effets réduits + sous-titres + confirmation des cartes, sur le plus petit écran : la partie se joue, rien ne déborde |

Pendant les cinq veillées complètes, la mise en page est contrôlée à intervalles réguliers : aucun élément ne
sort de l'écran, aucune cible tactile de moins de 40 px, aucune carte de moins de 40 × 56 px. Les cinq parties
ont abouti à des fins différentes d'une exécution à l'autre.

Des captures d'écran ont en outre été examinées à l'œil pour chaque format (titre, récit, table de jeu, choix,
exploration, cartons, écran d'après-jeu). Deux défauts ont été trouvés et corrigés ainsi : en paysage, le
cadrage de la table coupait les visages ; sur tablette, les cartes étaient trop petites.

### Défauts trouvés par ces essais et corrigés

| Défaut | Gravité | Correction |
|---|---|---|
| Après l'échange du donneur, une carte restait marquée et pouvait paraître jouable alors qu'elle ne l'était pas | Importante | Marque retirée à la fin de l'animation |
| Cadrage de la table en paysage : visages coupés | Moyenne | Cadrage borné pour garder les visages sous la barre du haut |
| Sous-titres des sons superposés aux indications de la donne | Mineure | Sous-titres déplacés au-dessus de la zone de dialogue |
| Boîte de dialogue en haut de l'écran hors des donnes | Importante | Ancrage en bas |
| Limiteur sonore : le compresseur ajoutait environ 7 dB de gain non voulu | Importante | Remplacé par un écrêteur doux au comportement fixe |
| Fredon inaudible (filtres trop étroits) | Moyenne | Timbre corrigé, niveau mesuré |

## 4. Mesure des niveaux sonores — 37 mesures, toutes dans les limites

Commande : `node tests/e2e/audio-levels.mjs` (serveur local lancé).

Chaque effet, chaque boucle, chaque ambiance et chaque musique est rendu hors ligne, **tous volumes au maximum**,
puis mesuré : crête, niveau moyen, seconde la plus forte.

| Critère | Limite | Résultat |
|---|---|---|
| Aucun son muet | seconde la plus forte > −75 dBFS | Respecté (le plus discret : −45 dBFS) |
| Crête d'un son isolé | < −3 dBFS | Respecté (le plus fort : −5,8 dBFS, un choc de bois) |
| Niveau soutenu | seconde la plus forte < −14 dBFS | Respecté (le plus fort : −17,8 dBFS) |
| Pire cas, tout ensemble | plafond de l'écrêteur : −1,9 dBFS | Respecté (−2,0 dBFS) |

Ordres de grandeur, volumes au maximum : musiques entre −22 et −18 dBFS, ambiances entre −31 et −22 dBFS,
cloches lointaines vers −26 dBFS. Aux réglages par défaut, tout est environ 3 dB plus bas.

**Ce que cette mesure ne dit pas** : si le son est beau, juste, bien équilibré à l'oreille. Personne ne l'a écouté.

## 5. Vérifications par relecture

- Deux relectures indépendantes contradictoires (un audit technique du code, une critique narrative et de
  conception) ont été menées par des agents distincts ne partageant pas le contexte de l'auteur. Leurs constats
  et les réponses apportées sont dans `docs/SPOILERS/06-revues-critiques.md`.
- Vérification documentaire des références citées : voir `docs/recherche/LISEZ-MOI.md`.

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
- [ ] Taille de texte « très grande » sur le plus petit iPhone.

**Sauvegarde**
- [ ] Fermer l'application depuis le sélecteur d'applications au milieu d'une donne, rouvrir : « Reprendre » ramène au même point.
- [ ] Redémarrer l'appareil : la partie est toujours là.
- [ ] Exporter depuis Safari, importer dans l'application installée.

**Confort**
- [ ] Une veillée entière : chauffe, batterie consommée, fluidité (notamment iPad Pro en haute définition).
- [ ] VoiceOver : lecture des répliques, des cartes (« Roi de cloches, atout »), des choix ; ordre de parcours.
- [ ] Réglage système « Réduire les animations » : pris en compte au premier lancement.
