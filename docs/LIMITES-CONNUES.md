# Limites connues

> Sans révélations. État : version candidate 1.1.0 (compatibilité Android, refonte de l'image), 20 décembre 2026.

## Ce qui n'a pas pu être vérifié

1. **Aucun essai sur un iPhone ou un iPad réel, ni sur Safari / WebKit.** L'environnement de développement ne
   dispose que de Chromium. Tout ce qui est propre à Safari repose sur l'étude documentaire
   (`docs/technique/etude-pwa-ios.md`) et sur des choix prudents, pas sur une observation. À vérifier en
   priorité sur appareil : démarrage et reprise du son, retour d'arrière-plan, installation sur l'écran
   d'accueil, hors-connexion, zones sûres (encoche, barre d'accueil), rotation, fluidité, consommation.
   La liste de contrôle est dans `docs/RAPPORT-DE-TESTS.md`.
2. **Aucun essai sur une Galaxy Tab A9+ réelle, ni sur Android, ni sur Samsung Internet.** La tablette est
   émulée dans Chromium, qui partage son moteur avec Chrome pour Android : mise en page, toucher, geste Retour,
   installation et hors-connexion y sont vérifiés. Ne le sont pas : la **fluidité de la nouvelle image sur la
   puce graphique de la tablette** (c'est le point le plus incertain de la version 1.1.0), le plein écran réel,
   le vibreur, la mise en veille, Samsung Internet. Les dimensions d'écran retenues (1280 × 800 points) sont
   déduites de la fiche technique. Liste de contrôle : `docs/RAPPORT-DE-TESTS.md`, § 7.
3. **Le son n'a pas été écouté.** Il a été *mesuré* (niveaux, crêtes, absence de silence) mais aucune oreille
   humaine n'a jugé son timbre ni son mixage. C'est la partie du jeu la plus susceptible de demander une
   retouche après une première écoute. Le jeu reste entièrement compréhensible sans le son.
4. **Aucun essai avec un lecteur d'écran réel** (VoiceOver, TalkBack). Les rôles, noms et annonces sont en place, mais le
   confort réel de lecture d'un récit long n'a pas été éprouvé.
5. **Aucun joueur humain n'a fait une veillée entière.** Rythme, difficulté ressentie et durée viennent de
   simulations et de relectures, pas d'observations de joueurs.
6. **Le maintien de l'écran allumé** (pendant la lecture) et **la reprise après un appel ou un verrouillage**
   reposent sur des fonctions du navigateur qui n'ont pu être essayées que dans Chromium.

## Limites de conception assumées

- **Une heure environ, pas « quelques heures ».** Un relecteur indépendant estime la veillée à 45–65 minutes
  (environ 300 répliques). C'est plus court que l'ambition de départ. Le jeu n'a pas été allongé pour atteindre
  une durée : chaque scène ajoutée sans nécessité aurait affaibli la montée vers la fin. Un prolongement
  resterait possible, mais ce serait une écriture nouvelle, à décider après une première partie.
- **Certains moments dépendent du jeu de cartes.** Deux ou trois scènes ne se produisent que si la partie y
  mène ; un joueur très prudent peut en manquer une. Les textes s'y adaptent, mais tous les joueurs ne
  verront pas exactement la même veillée. De même, l'une des fins est nettement plus rare que les autres.
- **Une seule veillée.** Le jeu est fait pour être découvert une fois. Recommencer est possible (geste
  volontaire dans les réglages), mais il n'y a ni chapitres, ni retour en arrière, ni sauvegardes multiples.
- **Une seule langue** (français). L'architecture est prête pour d'autres langues ; aucune n'est traduite.
- **Pas de synchronisation entre appareils** : la partie vit sur l'appareil. Le transport se fait par le code
  d'export. Sur iOS, Safari et l'application installée ont des stockages séparés.
- **Image peinte par le programme** : décor et personnages sont dessinés et éclairés par le code (aucune image
  enregistrée, aucun modèle en trois dimensions). L'image est plus riche qu'en version 1.0.0 — matières,
  lumière des chandelles, ombres portées, visages modelés — mais reste une image fixe qu'on éclaire : pas
  d'animation de personnages au-delà des regards, des paupières, de la lumière et de quelques gestes. Le
  jugement sur sa beauté appartient au joueur ; seul l'auteur l'a regardée.
- **Pas d'application Android empaquetée (APK)** : le jeu s'installe depuis Chrome ou Samsung Internet. Un APK
  demanderait des outils Android inaccessibles depuis l'environnement.
- **Musique générative minimale** : bourdons, notes rares, une mélodie. Pas de composition enregistrée.

## Limites techniques

- **HTTPS requis** pour le hors-connexion et l'installation complète (exigence des navigateurs).
- **Stockage non garanti hors installation** : Safari peut purger un site non installé après quelques semaines
  sans visite. Le jeu l'indique et propose l'export.
- **Navigation privée** : la partie n'est pas conservée (le jeu l'annonce).
- **Navigateurs anciens** : modules ES, `env()`, unités `dvh` et Web Audio sont nécessaires (visé : Safari 15.4
  et suivants ; aucun essai sur d'anciennes versions). Le maintien de l'écran allumé demande Safari 16.4 ou
  plus récent (18.4 pour une application installée, d'après la documentation publique) ; ailleurs il est
  simplement absent.
- **Regards non restaurés à la reprise** : après une fermeture, les personnages regardent devant eux jusqu'à la
  réplique suivante. (Les sons continus, eux, reprennent.)
- **Accessibilité au lecteur d'écran partielle** : le fond est neutralisé sous les écrans de réglages et le
  focus est rendu, mais certaines annonces peuvent être lues deux fois et quelques rôles restent génériques.
  Faute de pouvoir vérifier avec VoiceOver, ces points n'ont pas été retouchés à l'aveugle.
- **Préférence système « réduire les animations »** : lue au premier lancement seulement ; ensuite, c'est le
  réglage du jeu qui fait foi.
- **Hébergeurs qui redirigent les fichiers** : le service worker ne réemballe pas les réponses redirigées ; un
  hébergement statique ordinaire (fichiers servis tels quels) n'est pas concerné.
- **Crochets d'essai** : deux variables globales servent aux essais automatiques ; elles n'ont aucun effet en
  jeu. Le dossier `app/dev/` (pages d'essai) n'est pas mis en cache et peut être retiré au déploiement.
- **Mesures de performance non faites sur appareil** : le rendu est plafonné (30 images par seconde, 2,8 millions
  de pixels) et s'allège de lui-même s'il prend du retard, par précaution, sans mesure réelle de fluidité ni
  d'autonomie. Les seules mesures viennent d'un rendu logiciel, non représentatif (voir le rapport de tests).
- **Geste Retour** : il est retenu par une entrée d'historique que le navigateur n'accepte qu'après un premier
  toucher. Un Retour fait avant d'avoir touché l'écran quitte donc le jeu normalement.
- **Vibrations** : absentes sur iPhone et iPad (Safari ne les propose pas) et sur les tablettes sans vibreur.
- **Icônes** en PNG non optimisés (environ 760 Ko au total, soit la moitié du poids du jeu, 1,5 Mo).

## Organisation

- Aucun dossier Google Drive officiel n'a été identifié pour ce projet : le résumé de continuité est tenu dans
  le dépôt (`docs/CONTINUITE.md`) et aucune écriture n'a été faite sur Drive.
- Rien n'est fusionné dans `main`.
- Le jeu est en ligne depuis le 20 décembre 2026 (accord explicite du commanditaire) : <https://sando33650-sudo.github.io/cryptic-horror-pwa/>.
  L'adresse est publique ; elle n'est référencée nulle part. Le site publié n'a pas pu être ouvert depuis
  l'environnement de développement (hôte non autorisé par le réseau de la session) : ce qui est vérifié, c'est
  le succès de la construction et du déploiement côté GitHub, et le même contenu servi en local sous le même
  chemin (chargement, service worker, 44 fichiers en cache, manifeste, rechargement et jeu hors connexion).
