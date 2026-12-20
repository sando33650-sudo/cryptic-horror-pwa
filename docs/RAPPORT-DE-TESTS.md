# Rapport de tests

> Sans révélations. Établi le 15 décembre 2026 pour la version candidate 1.0.0, **après** la passe de
> corrections issue des deux revues indépendantes (§ 5), puis **mis à jour le 20 décembre 2026 pour la version
> candidate 1.1.0** (compatibilité Android — Galaxy Tab A9+ — et refonte de l'image). Les tests unitaires, les
> essais de bout en bout et la mesure des niveaux sonores ont tous été relancés sur la version 1.1.0 ; les
> simulations d'équilibrage (§ 2) et les revues (§ 5) datent de la version 1.0.0, dont les règles et le récit
> sont inchangés.

## 0. Ce que ce rapport affirme, et ce qu'il n'affirme pas

| Nature de l'essai | Fait ? | Où |
|---|---|---|
| Tests unitaires automatisés (Node) | **Oui** | § 1 |
| Simulations de veillées entières sans écran (joueur automatique) | **Oui** | § 2 |
| Essais de bout en bout dans un vrai navigateur (**Chromium**), écran tactile et formats d'iPhone, d'iPad et de **Galaxy Tab A9+** **émulés** | **Oui** | § 3 |
| Geste Retour d'Android, écran d'installation Android, manifeste (dans Chromium, tablette émulée) | **Oui** | § 3 |
| Examen à l'œil de captures d'écran de la nouvelle image, format par format | **Oui** | § 3 bis |
| Mesure automatique des niveaux sonores (rendu hors ligne dans Chromium) | **Oui** | § 4 |
| Essais sur **Safari / WebKit** | **Non** — moteur indisponible dans l'environnement | § 6 |
| Essais sur **iPhone ou iPad réels** | **Non** — aucun appareil accessible | § 6 |
| Essais sur une **Galaxy Tab A9+ réelle**, sur Android, sur **Samsung Internet** | **Non** — aucun appareil accessible | § 7 |
| Mesure de fluidité sur un vrai processeur graphique | **Non** — Chromium sans carte graphique (rendu logiciel) | § 3 bis |
| Écoute du son par une personne | **Non** | § 6 |
| Lecteur d'écran réel (VoiceOver) | **Non** | § 6 |
| Séance de jeu avec un joueur humain | **Non** | § 6 |

L'émulation de Chromium reproduit la taille d'écran, la densité de pixels et les événements tactiles. Elle ne
reproduit **pas** le moteur de Safari : politique audio d'iOS, cycle de vie des applications installées,
stockage, zones sûres réelles, performances.

Pour la **Galaxy Tab A9+**, la situation est plus favorable sans être équivalente à un essai réel : Chrome pour
Android et Samsung Internet reposent sur le même moteur que Chromium. L'émulation ne reproduit toutefois ni le
processeur ni la puce graphique de la tablette, ni le système (barres, gestes, mise en veille, vibreur), ni
les particularités de Samsung Internet. Les dimensions retenues — 1280 × 800 points à une densité de 1,5, soit
les 1920 × 1200 pixels de la dalle — sont une **hypothèse** tirée de la fiche technique, non une mesure.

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

## 3. Essais de bout en bout dans Chromium — 17 essais, 17 réussis

Commande : `node tests/e2e/run.mjs` (environ 6 minutes ; lance son propre serveur local).
`node tests/e2e/run.mjs Galaxy` ou `… Android` ne lance que les essais correspondants.

Un joueur automatique lit l'écran (le DOM) et touche ce qu'un joueur toucherait : boutons, cartes, choix.

| Essai | Résultat |
|---|---|
| Veillée complète — iPhone portrait (390 × 844) | Fin atteinte ; 300 à 325 répliques, environ 70 cartes jouées ; aucune erreur |
| Veillée complète — iPhone paysage (844 × 390) | Idem |
| Veillée complète — iPhone SE (375 × 667) | Idem |
| Veillée complète — iPad portrait (820 × 1180) | Idem |
| Veillée complète — iPad Pro paysage (1366 × 1024) | Idem |
| Veillée complète — **Galaxy Tab A9+ paysage** (1280 × 800, densité 1,5) | Idem |
| Veillée complète — **Galaxy Tab A9+ portrait** (800 × 1280) | Idem |
| Veillée complète — **Galaxy Tab A9+ dans le navigateur**, barres visibles (1280 × 690) | Idem |
| **Android (tablette émulée)** : geste Retour, installation, manifeste | L'écran d'installation donne les consignes de Chrome pour Android (et ne parle pas de Safari) ; Retour referme un écran ; en pleine donne, Retour ouvre la pause au lieu de quitter, un nouveau Retour la referme ; la touche Échap fait de même ; deux Retours de suite sans toucher l'écran quittent bien le jeu ; au retour, la partie est intacte ; le manifeste déclare le plein écran, une icône masquable, et tous ses fichiers existent |
| Interruption et reprise | 6 rechargements de page en cours de partie : le titre propose « Reprendre », la sauvegarde est inchangée, la même décision attend, avec la même main, les mêmes cartes jouables ou les mêmes choix |
| Hors connexion | Après un premier chargement, 44 fichiers en cache ; réseau coupé, la page se recharge, la partie se lance et se joue |
| Aucune requête externe | Toutes les requêtes restent sur l'origine du jeu |
| Export / import / effacement | Code exporté ; effacement avec double confirmation ; code invalide refusé sans rien modifier ; partie restaurée à l'identique |
| Accessibilité | Très grand texte + contraste + effets réduits + sous-titres + confirmation des cartes, sur le plus petit écran : la partie se joue, rien ne déborde. La taille du texte est **mesurée** à l'écran pour les trois réglages : 18,7 → 22,0 → 25,8 px |
| Après la veillée (date simulée) | L'écran d'après-jeu est correct ; ce qui dépend du calendrier s'ouvre et se ferme aux dates voulues (horloge du navigateur simulée) et se déroule sans erreur |
| Démarrage dégradé | Trois sauvegardes abîmées sont écartées et le titre s'affiche ; avec un stockage secondaire (IndexedDB) qui ne répond jamais, le titre s'affiche quand même (1,9 s) et la partie se joue ; l'écran « À propos » ne dit rien de trop avant la fin |
| Effacement et copie de secours | La copie de secours restaure une partie dont le stockage principal a été purgé ; après un effacement volontaire, aucune des deux copies ne subsiste, même si la page est rechargée aussitôt |

Pendant les huit veillées complètes, la mise en page est contrôlée à intervalles réguliers (zone de choix,
main, indications, barre du haut compris) : aucun élément ne sort de l'écran, aucune cible tactile de moins de
40 px, aucune carte de moins de 40 × 56 px. Lors de la dernière séquence, les indications portées par les
cartes sont contrôlées une à une (présentes, dans l'écran, non rognées, non superposées). Les parties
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

## 3 bis. Refonte de l'image (version 1.1.0) : ce qui a été contrôlé

La scène est entièrement redessinée (voir `docs/technique/documentation-technique.md`, § 5). Les règles, le
récit et le son n'ont pas été touchés ; les essais des § 1, 3 et 4 ont été relancés pour le confirmer.

**Contrôle à l'œil.** L'outil `node tools/captures.mjs <dossier> [format] [moments]` joue une partie
enregistrée jusqu'à treize moments choisis et en prend une capture dans six formats (Galaxy Tab A9+ paysage,
portrait et navigateur ; iPhone portrait et paysage ; iPad portrait). Les captures ont été examinées une à une,
avant et après refonte, ainsi que les états particuliers de la scène (effets réduits, qualité basse, variantes
du décor) par la page d'essai `app/dev/stage.html`. ⚠️ Ces captures montrent le jeu : ne pas les produire
avant d'avoir joué.

| Défaut trouvé à l'œil pendant la refonte | Correction |
|---|---|
| Voile laiteux sur toute l'image (halos trop forts) | Halos réduits, grain allégé, flamme plus saturée |
| Yeux baissés rendus comme des yeux blancs | Paupière dessinée ; regard baissé distinct du clignement |
| Tablette en paysage : les cartes de la levée recouvraient les visages | Cadrage « partagé » : la salle en haut, le jeu en bas |
| Une chandelle dépassait du bord de la table ; une main de cartes masquait une flamme | Positions corrigées |
| Indice de rang retourné au bas des cartes : un 9 se lisait 6 | Indice retourné supprimé, enseigne seule |
| Écran-titre : sur tablette, un titre long se repliait sur la maison ; sur téléphone couché, titre et menu recouvraient la scène | En-tête élargi ; mise en page en deux colonnes pour les téléphones couchés |
| Plusieurs éléments du décor peu lisibles ou maladroits | Redessinés |

**Fluidité.** Elle n'a pu être mesurée qu'en **rendu logiciel** (Chromium sans carte graphique), ce qui n'est
pas représentatif d'une tablette : au format de la Galaxy Tab A9+ en paysage, le dessin d'une image coûte
environ 7 ms sur la machine d'essai, et environ 40 ms avec un processeur bridé au quart (46 ms sans le cache
des calques fixes). Sur un appareil réel, le canvas est dessiné par la puce graphique : ces chiffres ne disent
donc **rien de sûr** sur la Galaxy Tab. Par précaution, le jeu surveille à la fois le temps de dessin et
l'écart réel entre deux images, et baisse de lui-même la finesse (puis la définition et la cadence) s'il ne
suit pas.

## 3 ter. Mise en ligne (20 décembre 2026)

Le contenu publié (`app/` sans les pages d'essai) a été exporté tel quel et servi en local **sous le même
chemin que le site** (`/cryptic-horror-pwa/`), tablette émulée :

| Contrôle | Résultat |
|---|---|
| Chargement de l'écran-titre | Oui ; aucune réponse en erreur, aucune requête hors du chemin du jeu |
| Service worker | Enregistré avec la bonne portée (`…/cryptic-horror-pwa/`) ; 44 fichiers en cache |
| Manifeste | Adresse de départ et portée résolues dans le sous-dossier ; icônes et captures présentes (5 sur 5) |
| Pages d'essai (`dev/`) | Absentes du contenu publié (404) |
| Hors connexion | Rechargement, lancement de la veillée, premières décisions, sauvegarde écrite |

Côté GitHub : construction et déploiement **réussis** (état lu par l'interface de programmation).

Puis, une fois l'adresse autorisée par le commanditaire dans le réseau de la session, **le site publié
lui-même**, <https://sando33650-sudo.github.io/cryptic-horror-pwa/>, a été vérifié dans Chromium (tablette émulée) :

| Contrôle sur le site publié | Résultat |
|---|---|
| Réponses du serveur | Page, script, manifeste, icônes, captures : 200, avec les bons types (`text/html`, `application/javascript`, `application/manifest+json`, `image/png`, `image/jpeg`) ; HTTPS avec en-tête HSTS ; cache de 10 minutes ; pages d'essai absentes (404) |
| Version servie | `1.1.0-f69c241162`, identique à la branche de travail |
| Chargement | Écran-titre affiché en moins de 2 secondes ; contexte sécurisé ; service worker enregistré avec la bonne portée ; 44 fichiers en cache |
| Manifeste | Départ et portée dans le sous-dossier ; affichage `standalone` avec plein écran en priorité ; 5 fichiers sur 5 présents |
| Hors connexion | Réseau coupé, page rechargée, veillée lancée, sauvegarde écrite |
| Veillée complète | Une veillée entière jouée par le joueur automatique sur le site publié : 315 répliques, 71 cartes, 19 choix, fin atteinte, sauvegarde close |
| Requêtes | Aucune hors de l'adresse du jeu ; aucune réponse en erreur |

Ce que cela ne remplace pas : l'ouverture sur la tablette elle-même (fenêtre d'installation, plein écran réel,
fluidité), qui reste à faire par le commanditaire (§ 7). La redirection de `http://` vers `https://` n'a pas
pu être contrôlée d'ici ; utiliser l'adresse en `https://`.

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

## 7. À vérifier à la main sur la Galaxy Tab A9+ (Android)

Rien de ce qui suit n'a été vérifié sur une tablette réelle.

**Installation**
- [ ] Chrome → ⋮ → « Ajouter à l'écran d'accueil » / « Installer l'application » : fenêtre d'installation (nom,
      icône, deux captures de l'écran-titre), icône ronde ou carrée correcte sur l'écran d'accueil.
- [ ] Même chose avec Samsung Internet.
- [ ] Lancement depuis l'icône : plein écran, sans barre d'état ni barre de navigation ; pas d'écran blanc au
      démarrage (fond sombre, icône).
- [ ] Mode avion après un premier lancement : le jeu démarre et se joue.

**Image et fluidité** (le point le plus incertain de cette version)
- [ ] La salle, la table, les visages : fluides, sans saccade, en paysage et en portrait.
- [ ] Si l'image paraît moins fine après quelques secondes, c'est la qualité automatique : le noter.
- [ ] Rotation en pleine donne ; écran partagé (deux applications) ; fenêtre flottante.
- [ ] En paysage, les visages restent visibles au-dessus des cartes pendant les donnes.
- [ ] Chauffe et batterie sur une veillée entière.

**Gestes et système**
- [ ] Geste Retour (ou bouton) en pleine donne : la pause s'ouvre ; Retour encore : elle se referme.
- [ ] Deux Retours de suite : le jeu se ferme ; à la réouverture, « Reprendre la veillée » ramène au même point.
- [ ] Vibrations (si la tablette en est capable) : brèves, rares ; coupées par le réglage.
- [ ] Verrouillage, changement d'application, notification, puis retour : le son reprend, le récit aussi.
- [ ] L'écran ne se met pas en veille pendant la lecture.

**Son, sauvegarde, confort** : mêmes points que pour iPhone et iPad (§ 6), TalkBack remplaçant VoiceOver.
