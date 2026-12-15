# Résumé de continuité — cryptic-horror-pwa (« La Dernière Levée »)

> Document unique de continuité. **Sans révélations narratives.**
> Tout ce qui dévoile le récit est dans `docs/SPOILERS/` (à ne pas ouvrir avant d'avoir joué).
> Dernière mise à jour : 15 décembre 2026.

## Cadre

| | |
|---|---|
| Mission | Jeu indépendant PWA d'horreur psychologique, cryptique et narrative, « one shot », iPhone et iPad d'abord |
| Statut | **Version candidate 1.0.0 livrée sur la branche de travail.** En attente d'un essai sur appareil réel et d'une décision d'hébergement |
| Priorité | P3 (GOV-2026-12-13.1). Ordre direct du créateur en session ; aucun ordre signé ni réservation officielle n'a été fourni |
| Dépôt | `sando33650-sudo/cryptic-horror-pwa` (accès en écriture confirmé par le créateur) |
| Branche | `dev/cryptic-horror` (demandée par le créateur). `main` n'a pas été touchée |
| Configuration vérifiée | modèle `claude-fable-5-2`, effort `xhigh` (14/12/2026) |
| Compte cloud | Google Drive `claude.cockpit.agent@gmail.com` |
| Dossier Drive officiel | **Aucun.** Recherché le 14 puis le 15 décembre : aucun dossier de projet. Aucune écriture n'a été faite sur Drive ; ce résumé est tenu dans le dépôt |
| Interdits sans accord explicite | Fusion dans `main`, pull request, publication, mise en production, dépense, extension de périmètre, suppression définitive — **rien de tout cela n'a été fait** |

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

## Décisions prises (autonomie créative et technique)

- Expérience « one shot », conformément au souhait du créateur ; recommencer reste possible par un geste
  volontaire dans les réglages.
- Aucune ressource externe : ni image, ni son, ni police téléchargée à l'exécution, ni bibliothèque. Licence
  des polices embarquées : voir `docs/LICENCES.md`.
- Aucun serveur, aucune collecte, aucune publicité, aucun achat, aucune API payante.
- Le jeu n'a **pas** été allongé pour atteindre « quelques heures » : il dure environ une heure (voir risques).
- Trois propositions de la critique narrative n'ont pas été retenues ; raisons dans le dossier SPOILERS.

## Livrables et emplacements (branche `dev/cryptic-horror`)

| Livrable | Emplacement |
|---|---|
| Jeu (PWA complète, à servir tel quel) | `app/` |
| Code source, outils, tests | `app/js/`, `tools/`, `tests/`, `experiments/` |
| Présentation et prise en main | `README.md` |
| Instructions d'installation (iPhone, iPad, hébergement) | `docs/INSTALLATION.md` |
| Documentation technique | `docs/technique/documentation-technique.md`, `docs/technique/etude-pwa-ios.md` |
| Dossier de recherche et bibliographies vérifiées | `docs/recherche/` |
| Rapport d'expérimentation (sans révélations) | `docs/EXPERIMENTATIONS.md` |
| Rapport de tests, liste de contrôle pour appareil réel | `docs/RAPPORT-DE-TESTS.md` |
| Licences | `docs/LICENCES.md` |
| Limites connues | `docs/LIMITES-CONNUES.md` |
| Résumé de continuité (ce document) | `docs/CONTINUITE.md` |
| **Révélations** : concepts, bible narrative, document de conception, bible artistique et sonore, chiffres détaillés, revues critiques, sources folkloriques | `docs/SPOILERS/` |

Attention : les fichiers `app/js/locales/` et `app/js/core/night.js` contiennent le texte et le déroulé du jeu.

## Travaux en cours

Aucun. La version candidate est complète et poussée.

## Prochaines actions (toutes soumises à l'accord du créateur)

1. **Jouer.** Le créateur découvre le jeu ; c'est aussi la première séance humaine.
2. **Décider d'un hébergement HTTPS** pour l'installer sur iPhone et iPad (un site statique suffit ; options
   décrites dans `docs/INSTALLATION.md`). C'est une publication : elle demande un accord explicite.
3. **Dérouler la liste de contrôle sur appareil réel** (`docs/RAPPORT-DE-TESTS.md`, § 6), en priorité le son.
4. Selon le retour : retouches du son à l'écoute, réglages de rythme, éventuel prolongement du récit.
5. Désigner ou créer le **dossier Drive officiel** du projet si ce résumé doit y être tenu.
6. Régulariser si nécessaire l'ordre de mission (signature, réservation) au regard du référentiel.

## Risques et blocages

| Risque ou blocage | État |
|---|---|
| Aucun essai sur iPhone, iPad ni Safari/WebKit (indisponibles dans l'environnement) | **Ouvert.** Tous les essais navigateur sont des émulations dans Chromium, déclarées comme telles |
| Le son n'a été que mesuré, jamais écouté | **Ouvert.** Partie la plus susceptible de demander une retouche |
| Aucune séance de jeu humaine ; aucun essai avec VoiceOver | **Ouvert** |
| Durée réelle d'environ une heure (estimation), inférieure à l'ambition « quelques heures » | **Assumé et signalé.** Allonger demanderait une écriture nouvelle |
| Installation sur iPhone impossible sans hébergement HTTPS | **En attente de décision** |
| Pas de dossier Drive officiel ; pas d'ordre signé | **Signalé** ; aucune écriture hors du dépôt autorisé |
| Certaines sources en ligne inaccessibles depuis l'environnement (restrictions réseau, refus des sites) | **Clos.** Signalé dans le dossier de recherche ; aucune protection contournée |

## Journal

- **14/12/2026** — Cadrage, vérification de la configuration, lecture du référentiel. Recherche. Laboratoire de
  concepts, prototypes, choix. Accès en écriture au dépôt confirmé ; premières poussées sur la branche.
- **14–15/12/2026** — Écriture, développement complet, tests, corrections d'équilibrage par simulation.
- **15/12/2026** — Documentation. Deux revues indépendantes. Passe de corrections (récit, interface,
  sauvegarde, son, accessibilité), nouveaux essais automatiques, nouvelle simulation. Version candidate poussée.
