# Limites connues

> Sans révélations. État : version candidate 1.0.0.

## Ce qui n'a pas pu être vérifié

1. **Aucun essai sur un iPhone ou un iPad réel, ni sur Safari / WebKit.** L'environnement de développement ne
   dispose que de Chromium. Tout ce qui est propre à Safari repose sur l'étude documentaire
   (`docs/technique/etude-pwa-ios.md`) et sur des choix prudents, pas sur une observation. À vérifier en
   priorité sur appareil : démarrage et reprise du son, retour d'arrière-plan, installation sur l'écran
   d'accueil, hors-connexion, zones sûres (encoche, barre d'accueil), rotation, fluidité, consommation.
   La liste de contrôle est dans `docs/RAPPORT-DE-TESTS.md`.
2. **Le son n'a pas été écouté.** Il a été *mesuré* (niveaux, crêtes, absence de silence) mais aucune oreille
   humaine n'a jugé son timbre ni son mixage. C'est la partie du jeu la plus susceptible de demander une
   retouche après une première écoute. Le jeu reste entièrement compréhensible sans le son.
3. **Aucun essai avec un lecteur d'écran réel** (VoiceOver). Les rôles, noms et annonces sont en place, mais le
   confort réel de lecture d'un récit long n'a pas été éprouvé.
4. **Aucun joueur humain n'a fait une veillée entière.** Rythme, difficulté ressentie et durée (estimée entre
   une heure et demie et trois heures) viennent de simulations et de relectures, pas d'observations de joueurs.

## Limites de conception assumées

- **Une seule veillée.** Le jeu est fait pour être découvert une fois. Recommencer est possible (geste
  volontaire dans les réglages), mais il n'y a ni chapitres, ni retour en arrière, ni sauvegardes multiples.
- **Une seule langue** (français). L'architecture est prête pour d'autres langues ; aucune n'est traduite.
- **Pas de synchronisation entre appareils** : la partie vit sur l'appareil. Le transport se fait par le code
  d'export. Sur iOS, Safari et l'application installée ont des stockages séparés.
- **Image volontairement sobre** : décor et personnages sont dessinés par le programme, dans un style de gravure.
  Pas d'animation de personnages au-delà des regards, de la lumière et de quelques gestes.
- **Musique générative minimale** : bourdons, notes rares, une mélodie. Pas de composition enregistrée.

## Limites techniques

- **HTTPS requis** pour le hors-connexion et l'installation complète (exigence des navigateurs).
- **Stockage non garanti hors installation** : Safari peut purger un site non installé après quelques semaines
  sans visite. Le jeu l'indique et propose l'export.
- **Navigation privée** : la partie n'est pas conservée (le jeu l'annonce).
- **Navigateurs anciens** : modules ES, `structuredClone`, `env()` et Web Audio sont nécessaires (Safari 15.4 et
  suivants ; aucun essai sur d'anciennes versions).
- **Sons en boucle non restaurés à la reprise** : si l'on quitte pendant un son continu du récit, il ne reprend
  pas au retour (le sous-titre et le texte, eux, restent justes).
- **Mesures de performance non faites sur appareil** : le rendu est plafonné (30 images par seconde, 2,8 millions
  de pixels) par précaution, sans mesure réelle d'autonomie.
- **Icônes** en PNG non optimisés (environ 590 Ko au total, soit la moitié du poids du jeu).

## Organisation

- Aucun dossier Google Drive officiel n'a été identifié pour ce projet : le résumé de continuité est tenu dans
  le dépôt (`docs/CONTINUITE.md`) et aucune écriture n'a été faite sur Drive.
- Rien n'est fusionné dans `main`, publié ni mis en production.
