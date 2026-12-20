# Résumé de continuité — cryptic-horror-pwa (« La Dernière Levée »)

> Document unique de continuité. **Sans révélations narratives.**
> Tout ce qui dévoile le récit est dans `docs/SPOILERS/` (à ne pas ouvrir avant d'avoir joué).
> Dernière mise à jour : 20 décembre 2026.

## Cadre

| | |
|---|---|
| Mission | Jeu indépendant PWA d'horreur psychologique, cryptique et narrative, « one shot », iPhone et iPad d'abord |
| Complément du 20/12/2026 | Rendre le jeu compatible Android pour une tablette Samsung Galaxy Tab A9+ (SM-X210) ; améliorer fortement les graphismes et la direction artistique |
| Statut | **Version candidate 1.1.0 livrée sur la branche de travail et mise en ligne** (compatibilité Android, refonte de l'image). En attente d'un essai sur appareil réel |
| Adresse du jeu | <https://sando33650-sudo.github.io/cryptic-horror-pwa/> — GitHub Pages, branche `gh-pages` (contenu de `app/` seul). Publication autorisée par le créateur le 20/12/2026 |
| Priorité | P3 (GOV-2026-12-13.1). Ordre direct du créateur en session ; aucun ordre signé ni réservation officielle n'a été fourni |
| Dépôt | `sando33650-sudo/cryptic-horror-pwa` (accès en écriture confirmé par le créateur) |
| Branche | `dev/cryptic-horror` (demandée par le créateur). `main` n'a pas été touchée. `gh-pages` : branche de publication, créée le 20/12/2026 |
| Configuration vérifiée | modèle `claude-fable-5-2`, effort `xhigh` (14/12/2026, revérifiée le 20/12/2026) |
| Compte cloud | Google Drive `claude.cockpit.agent@gmail.com` |
| Dossier Drive officiel | **Aucun.** Recherché les 14, 15 et 20 décembre : aucun dossier de projet (les seuls résultats appartiennent à d'autres projets et n'ont pas été touchés). Aucune écriture n'a été faite sur Drive ; ce résumé est tenu dans le dépôt |
| Interdits sans accord explicite | Fusion dans `main`, pull request, publication, mise en production, dépense, extension de périmètre, suppression définitive — **seule la publication sur GitHub Pages a été faite, sur accord explicite du 20/12/2026** ; rien d'autre |

## Travaux réalisés

1. **Recherche** (vidéoludique, scientifique, narrative, technique iOS/PWA), avec bibliographies vérifiées
   référence par référence (ce qui n'a pas pu être vérifié est marqué comme tel, rien n'est inventé).
2. **Laboratoire de concepts** : plusieurs concepts réellement différents, confrontés, simulés ; un seul retenu.
3. **Prototypes et simulations** de la mécanique centrale avant développement.
4. **Écriture** : bible narrative, document de conception, bible artistique et sonore.
5. **Développement complet** : PWA sans dépendance (JavaScript natif, Canvas, Web Audio), image dessinée et son
   synthétisé par le programme, sauvegarde automatique par journal d'événements, export/import, hors connexion,
   réglages d'accessibilité, français avec architecture multilingue.
6. **Tests** : 27 tests unitaires, simulations de centaines de parties, 13 essais de bout en bout dans Chromium
   (formats iPhone et iPad émulés), 37 mesures de niveaux sonores. Tout passe.
7. **Deux revues critiques indépendantes** (récit et conception ; code), puis une passe de corrections :
   7 constats bloquants ou importants, tous corrigés ; les constats mineurs corrigés ou documentés.
8. **Documentation** complète, révélations isolées dans un dossier à part.
9. **Compatibilité Android — Galaxy Tab A9+** (20/12) : même application, adaptée. Mise en page pour tablette
   de 11 pouces en paysage, en portrait et dans le navigateur ; plein écran une fois installée ; geste Retour
   (ouvre la pause, ne fait pas perdre la partie) ; vibrations brèves et désactivables ; consignes
   d'installation pour Chrome et Samsung Internet ; captures pour la fenêtre d'installation.
10. **Refonte de l'image** (20/12) : la scène est entièrement repeinte par le programme — matières, lumière
    des chandelles calculée à part, ombres portées, visages modelés, extérieur et porte redessinés —, les
    cartes, l'interface, l'écran-titre et l'icône sont refaits dans la même direction. Toujours aucune image
    enregistrée, aucune ressource externe, aucun outil payant. Qualité automatique si l'appareil peine.
11. **Nouveaux essais** (20/12) : 27 tests unitaires, 17 essais de bout en bout (dont trois formats de la
    Galaxy Tab A9+ émulée et un essai Android), 37 mesures sonores. Tout passe. Captures examinées à l'œil
    dans six formats.
12. **Mise en ligne** (20/12, sur accord explicite) : branche `gh-pages` contenant le seul dossier `app/`
    (sans les pages d'essai), publiée par GitHub Pages. Contenu vérifié en local sous le même chemin avant
    la poussée ; construction et déploiement réussis côté GitHub ; puis site publié vérifié dans Chromium
    (chargement, service worker, hors connexion, une veillée complète automatisée).

## Décisions prises (autonomie créative et technique)

- Expérience « one shot », conformément au souhait du créateur ; recommencer reste possible par un geste
  volontaire dans les réglages.
- Aucune ressource externe : ni image, ni son, ni police téléchargée à l'exécution, ni bibliothèque. Licence
  des polices embarquées : voir `docs/LICENCES.md`.
- Aucun serveur, aucune collecte, aucune publicité, aucun achat, aucune API payante.
- Le jeu n'a **pas** été allongé pour atteindre « quelques heures » : il dure environ une heure (voir risques).
- Trois propositions de la critique narrative n'ont pas été retenues ; raisons dans le dossier SPOILERS.
- **Android : la PWA plutôt qu'un APK.** Chrome et Samsung Internet installent le jeu avec icône, plein écran
  et hors-connexion. Un APK demanderait un hébergement (une publication) et des outils inaccessibles ici.
- **Direction artistique 1.1.0 : « la nuit à la chandelle »** — clair-obscur peint plutôt que gravure ; ni le
  récit, ni les règles, ni le son n'ont été modifiés. Détail dans le dossier SPOILERS (bible artistique).
- **Un second Retour quitte toujours** : le geste Retour protège d'une sortie involontaire, il ne retient pas.
- **Publication par une branche à part** (`gh-pages`) plutôt que depuis la branche de travail : pousser du
  code ne met rien en ligne ; chaque mise en ligne est un geste distinct, soumis à accord. Seul `app/` est
  publié, pas la documentation.
- L'interface de réglage de Pages étant refusée par l'environnement, aucun contournement n'a été tenté :
  GitHub a activé Pages de lui-même à la poussée de la branche `gh-pages`.

## Livrables et emplacements (branche `dev/cryptic-horror`)

| Livrable | Emplacement |
|---|---|
| Jeu (PWA complète, à servir tel quel) | `app/` |
| Code source, outils, tests | `app/js/`, `tools/`, `tests/`, `experiments/` |
| Présentation et prise en main | `README.md` |
| Instructions d'installation (iPhone, iPad, **Android / Galaxy Tab A9+**, hébergement, essai par câble) | `docs/INSTALLATION.md` |
| Documentation technique | `docs/technique/documentation-technique.md`, `docs/technique/etude-pwa-ios.md` |
| Dossier de recherche et bibliographies vérifiées | `docs/recherche/` |
| Rapport d'expérimentation (sans révélations) | `docs/EXPERIMENTATIONS.md` |
| Rapport de tests, listes de contrôle pour appareils réels (iPhone/iPad § 6, Galaxy Tab § 7) | `docs/RAPPORT-DE-TESTS.md` |
| Outil de captures par format (⚠️ montre le jeu) | `tools/captures.mjs` |
| Licences | `docs/LICENCES.md` |
| Limites connues | `docs/LIMITES-CONNUES.md` |
| Résumé de continuité (ce document) | `docs/CONTINUITE.md` |
| **Révélations** : concepts, bible narrative, document de conception, bible artistique et sonore, chiffres détaillés, revues critiques, sources folkloriques | `docs/SPOILERS/` |

Attention : les fichiers `app/js/locales/` et `app/js/core/night.js` contiennent le texte et le déroulé du jeu.

## Travaux en cours

Aucun. La version candidate 1.1.0 est complète, poussée sur `dev/cryptic-horror` et en ligne.

## Prochaines actions (toutes soumises à l'accord du créateur)

1. **Installer et jouer.** Ouvrir <https://sando33650-sudo.github.io/cryptic-horror-pwa/> dans Chrome ou Samsung
   Internet sur la Galaxy Tab (Safari sur iPhone et iPad), installer (`docs/INSTALLATION.md`, § 3 et § 4),
   jouer. C'est aussi la première séance humaine et le premier chargement réel du site.
2. **Signaler ce qui ne va pas** sur la tablette (fluidité, mise en page, son) : c'est ce que l'émulation ne
   pouvait pas montrer.
3. **Dérouler les listes de contrôle sur appareil réel** (`docs/RAPPORT-DE-TESTS.md`, § 6 et § 7), en priorité
   la fluidité de l'image sur la Galaxy Tab et le son.
4. Selon le retour : retouches du son à l'écoute, réglages de rythme, éventuel prolongement du récit.
5. Désigner ou créer le **dossier Drive officiel** du projet si ce résumé doit y être tenu.
6. Régulariser si nécessaire l'ordre de mission (signature, réservation) au regard du référentiel.

## Risques et blocages

| Risque ou blocage | État |
|---|---|
| Aucun essai sur iPhone, iPad ni Safari/WebKit (indisponibles dans l'environnement) | **Ouvert.** Tous les essais navigateur sont des émulations dans Chromium, déclarées comme telles |
| Aucun essai sur une Galaxy Tab A9+ réelle, sur Android ni sur Samsung Internet | **Ouvert.** Tablette émulée dans Chromium (même moteur que Chrome pour Android) |
| Fluidité de la nouvelle image sur la puce graphique de la tablette : non mesurée | **Ouvert.** Mesures en rendu logiciel seulement ; qualité automatique prévue en garde-fou |
| La nouvelle direction artistique n'a été regardée que par son auteur | **Ouvert.** À juger par le créateur |
| Le son n'a été que mesuré, jamais écouté | **Ouvert.** Partie la plus susceptible de demander une retouche |
| Aucune séance de jeu humaine ; aucun essai avec VoiceOver | **Ouvert** |
| Durée réelle d'environ une heure (estimation), inférieure à l'ambition « quelques heures » | **Assumé et signalé.** Allonger demanderait une écriture nouvelle |
| Installation sur tablette ou téléphone impossible sans hébergement HTTPS | **Clos.** Jeu en ligne sur GitHub Pages depuis le 20/12/2026 |
| Site publié jamais ouvert sur un appareil réel | **Ouvert.** Vérifié dans Chromium (tablette émulée) : chargement, hors connexion, veillée complète automatisée |
| Adresse publique : quiconque la connaît peut jouer (le dépôt est public lui aussi, documentation à révélations comprise) | **Signalé.** Retrait possible à tout moment (`docs/INSTALLATION.md`, § 7) |
| Pas d'APK Android (outils inaccessibles : restriction réseau respectée ; hébergement requis) | **Signalé.** La PWA installée couvre le besoin |
| Pas de dossier Drive officiel ; pas d'ordre signé | **Signalé** ; aucune écriture hors du dépôt autorisé |
| Certaines sources en ligne inaccessibles depuis l'environnement (restrictions réseau, refus des sites) | **Clos.** Signalé dans le dossier de recherche ; aucune protection contournée |

## Journal

- **14/12/2026** — Cadrage, vérification de la configuration, lecture du référentiel. Recherche. Laboratoire de
  concepts, prototypes, choix. Accès en écriture au dépôt confirmé ; premières poussées sur la branche.
- **14–15/12/2026** — Écriture, développement complet, tests, corrections d'équilibrage par simulation.
- **15/12/2026** — Documentation. Deux revues indépendantes. Passe de corrections (récit, interface,
  sauvegarde, son, accessibilité), nouveaux essais automatiques, nouvelle simulation. Version candidate poussée.
- **20/12/2026** — Demande du créateur : compatibilité Android (Galaxy Tab A9+) et refonte graphique.
  Configuration revérifiée. Captures « avant » dans six formats ; refonte complète de l'image, des cartes, de
  l'interface et de l'icône ; adaptation Android (plein écran, Retour, vibrations, installation) ; essais
  relancés et étendus (17 essais de bout en bout) ; documentation et présent résumé mis à jour. Version
  candidate 1.1.0 poussée. Drive revérifié : toujours aucun dossier officiel.
- **20/12/2026 (suite)** — Accord explicite du créateur pour GitHub Pages. Configuration revérifiée. Branche
  `gh-pages` préparée (contenu de `app/` seul), vérifiée en local sous le chemin du site, poussée ; Pages
  activé par GitHub, déploiement réussi. Jeu en ligne. L'hôte `sando33650-sudo.github.io` a été ajouté aux
  hôtes autorisés de l'environnement « GAMING - Cryptic Horror PWA » (carte d'approbation acceptée par le
  créateur) pour vérifier le site publié : vérification faite, tout passe.
