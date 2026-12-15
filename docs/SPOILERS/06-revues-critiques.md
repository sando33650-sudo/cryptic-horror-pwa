# ⚠️ SPOILERS — Revues critiques indépendantes et réponses

> Ce document révèle l'intrigue, les mécaniques cachées et les fins. À ne lire qu'après avoir joué.
> Version sans révélations : `docs/RAPPORT-DE-TESTS.md` (section « Revues critiques »).

Deux relectures ont été confiées à des agents indépendants, sans accès à mes raisonnements, avec pour consigne
de chercher ce qui ne tient pas. Chacune a rendu une liste de constats classés. Ce document donne, pour chaque
constat, la réponse apportée : **corrigé**, **corrigé en partie**, **non retenu** (avec la raison), ou
**documenté** (limite connue).

Ces revues sont des lectures de code et de texte, complétées par des sondes automatiques. Ce ne sont **pas** des
séances de jeu humaines : personne n'a encore joué la veillée de bout en bout sur un appareil réel.

---

## 1. Critique narrative et de conception

**Verdict du critique :** publiable après une passe de corrections. Trois constats bloquants (N1, N3, N4).
Durée réelle estimée à 45–65 minutes (environ 300 répliques, 3 100 mots), loin des « 1 h 30 à 3 h » annoncées.

| N° | Constat | Réponse |
|---|---|---|
| **N1** (bloquant) | La dernière donne est illisible : le jeu garantit que chaque issue peut être forcée, mais rien ne permet au joueur de savoir quelle carte mène où. La fin, censée être un choix, devient un tirage. | **Corrigé.** À minuit, chaque carte jouable porte, au-dessus d'elle, les noms de ceux à qui elle peut encore mener la der (calcul exhaustif, `finalPaths`). La confirmation en deux touchers est imposée pour cette donne. Vérifié par capture d'écran sur quatre formats et par un contrôle automatique (marques visibles, non rognées, non superposées). La première version de la correction était invisible à l'écran (rognée par la carte) : c'est la capture qui l'a montré, pas les tests. |
| **N2** | L'issue « le Mort prend la der » paraît gratuite : rien ne dit ce qu'elle coûte ni pourquoi le père la voudrait. | **Corrigé.** Deux répliques ajoutées à l'énoncé des règles de l'acte III (Fañch : la menace du père ; Marjan : « c'est encore marcher »). |
| **N3** (bloquant) | Une réplique d'ambiance tutoie le joueur et dit « Ils t'ont attendu un an » avant la scène du nom : la révélation fuit. | **Corrigé.** Répliques d'attente séparées en deux jeux (`idle` avant le nom, `idle.tu` après), chacune autonome. Le directeur choisit la variante selon que le nom a été dit. |
| **N4** (bloquant) | Après le nom, des questions des actes I et II restent proposées, avec leurs réponses au vouvoiement : incohérent. | **Corrigé.** À l'acte III, seules les questions de l'acte III sont proposées. Les dits du père passent directement à leur troisième version dès que le nom est dit. On ne propose plus un personnage qui n'a rien de neuf à dire (N12). |
| **N5** | Contradictions : « né dans ce lit », « mort sur cette chaise », âge de la grossesse. | **Corrigé.** « Né sous ce toit », « mort à cette table », « grosse de ton fils ». |
| **N6** | Durée annoncée fausse ; les trois regards de la scène du nom obligent à choisir alors que tout y est important. | **Corrigé en partie.** Les trois regards s'enchaînent désormais (celui que le joueur choisit vient en premier). La durée annoncée est corrigée partout (« une bonne heure »). Le jeu n'a **pas** été allongé : voir « Non retenu ». |
| **N7** | Un joueur prudent, qui ne lève jamais la der, ne voit ni le mensonge rayé ni la chandelle qui se refait : deux des meilleures idées lui échappent. | **Corrigé en partie.** À la première donne, la famille pousse la der vers l'étranger. Mesure sur 150 veillées simulées : un joueur qui évite la der la lève quand même au moins une fois avant le nom dans 59 % des cas (85 % au hasard, 99 % s'il la cherche). Les textes qui supposaient ces moments ont reçu une variante pour le cas où ils n'ont pas eu lieu. Le mensonge rayé reste garanti pour tous dans la donne pour rire. Un joueur très prudent peut donc encore manquer la chandelle refaite : c'est le prix d'un vrai jeu de cartes. |
| **N8** | Deux personnages parlent comme s'ils connaissaient 1914. | **Corrigé.** Répliques réécrites sans prescience. |
| **N9** | La queue des fins contient des éléments qui ne conviennent pas à toutes (rire de Naïg, berceau vide, enfant qui pleure sans fin). | **Corrigé.** Le rire est réservé à l'issue « Mort » ; la variante sans enfant tenu est neutre ; le son de l'enfant s'arrête. |
| **N10** | Indices trop appuyés (miroir, berceau, écuelle, « je connais ce jeu »). | **Corrigé.** Quatre textes réécrits, plus allusifs. |
| **N11** | La chute est trop devinable : première phrase du prologue, mensonge toujours en première position, source nommée dans « À propos », acte I sans menace. | **Corrigé.** Phrase coupée ; le mensonge change de place d'un dit à l'autre ; la source (Le Braz) n'apparaît dans « À propos » qu'une fois la veillée achevée (vérifié par un essai automatique) ; deux répliques de menace à l'ouverture des donnes 2 et 3. |
| **N12** | Le jeu propose parfois un personnage qui répète ce qu'il a déjà dit. | **Corrigé** (avec N4). |
| **N13** | Les règles ne sont pas claires pour qui n'a jamais joué aux cartes : force des cartes, qui lève, « au plus juste », but de la partie. | **Corrigé.** Didacticiel réécrit ; rappel dans le couvercle de la boîte. |
| **N14** | L'avertissement de contenu oublie des éléments (adolescente, mort choisie, veillée d'un mort). | **Corrigé.** Avertissement complété, sans rien révéler. |
| **N15** | Répétitions : geste du couteau, invite des intermèdes, « la vieille / le garçon » après le nom. | **Corrigé.** Versions courtes dès la deuxième occurrence ; variantes au tutoiement. |
| Ajouts proposés | « Le vingt-troisième est sur le banc » ; le feutre du père comme fil ; « Je ne sais pas » impossible quand on sait. | **Retenus tous les trois.** Si le joueur a trouvé les indices, « Je ne sais pas » se raye comme un mensonge. |
| Langue | Une vingtaine de retouches de style. Nom de jeune fille de Naïg confondable avec le nom du hameau. | **Corrigé.** Le nom devient Kervella (script, décor, bible). |

### Non retenu

- **La bru qui dit « Marjan » au lieu de « ma mère ».** C'est par cette réplique que le joueur apprend le prénom ;
  la remplacer casserait la scène du nom.
- **Le fils vouvoyant sa mère.** Historiquement défendable, mais le passage du « vous » au « tu » est le signal
  de la révélation : il doit rester net.
- **Allonger le jeu.** Le critique lui-même le déconseille : ajouter des donnes diluerait la montée vers
  minuit. La veillée dure environ une heure, pas « quelques heures ». C'est un écart assumé par rapport à
  l'ambition initiale ; il est signalé dans le rapport final et dans les limites connues. Un acte
  supplémentaire resterait possible, mais ce serait une nouvelle écriture, pas un réglage.

---

## 2. Audit technique

**Verdict de l'auditeur :** aucun constat bloquant ; quatre constats importants (T1 à T4), seize mineurs.
Points jugés solides : journal d'événements déterministe, aucune requête externe, HTML échappé, service worker
limité à son origine.

| N° | Constat | Réponse |
|---|---|---|
| **T1** (important) | Le réglage « taille du texte » ne change rien à l'écran (variable CSS résolue trop tôt). | **Corrigé.** Mesuré dans l'essai automatique : 18,7 → 22,0 → 25,8 px. Mise en page durcie pour le très grand texte sur petit écran. |
| **T2** (important) | Toucher fantôme : un second toucher, parti avant l'apparition des cartes, joue une carte à la place du joueur. | **Corrigé.** Toute commande ignore les touchers pendant 350 ms après son apparition. |
| **T3** (important) | L'écran se met en veille pendant la lecture. | **Corrigé.** Verrou d'écran (Wake Lock) pendant la veillée, relâché en pause et à l'écran-titre, redemandé au retour. Sans effet là où l'API manque. Non vérifiable ici sur iOS. |
| **T4** (important) | Si IndexedDB ne répond jamais, l'écran reste noir. | **Corrigé.** Délai de garde de 1,5 s ; essai automatique avec une IndexedDB muette (titre affiché en 1,9 s). |
| T5 | Zoom d'iOS sur la zone d'import (texte sous 16 px). | **Corrigé.** |
| T6 | Écriture refusée passée sous silence ; copie de secours qui peut ressusciter une partie effacée. | **Corrigé.** Message unique si l'écriture échoue ; copies horodatées (la plus récente gagne) ; effacement immédiat des deux copies avec marque d'effacement ; essai automatique dédié. |
| T7 | Une sauvegarde incohérente peut geler le démarrage. | **Corrigé.** Validation en profondeur ; toute erreur du démarrage ramène à l'écran-titre avec un message. Essai automatique avec trois sauvegardes abîmées. |
| T8 | Menu inaccessible pendant les cartons. | **Corrigé.** |
| T9 | Le récit continue de s'écouler quand la page est cachée. | **Corrigé.** Le récit est suspendu tant que la page est cachée ou en pause. |
| T10 | Sons continus et regards non rétablis à la reprise. | **Corrigé en partie.** Les sons continus sont rétablis. Les regards des personnages ne le sont pas (ils se replacent à la réplique suivante). |
| T11 | Chevauchements sur petits écrans. | **Corrigé.** Unités dynamiques ; le contrôle de mise en page couvre maintenant les choix, la main, l'indice et la barre du haut. |
| T12 | Messages tronqués ; copie du code sur anciens Safari ; erreurs de partage. | **Corrigé.** |
| T13 | Accessibilité : fond actif sous les écrans, focus non rendu, annonces en double, rôles. | **Corrigé en partie.** Le fond est rendu inerte et le focus est rendu à la fermeture. Les annonces en double et les rôles n'ont pas été repris : sans lecteur d'écran pour vérifier, une correction à l'aveugle risquait de dégrader. **Documenté.** |
| T14 | Contraste : couleurs codées en dur ; préférences du système. | **Corrigé en partie.** Mode contraste étendu, prise en compte de `prefers-contrast`. La préférence « réduire les animations » n'est lue qu'au premier lancement. |
| T15 | Cibles tactiles trop petites, noms trop petits. | **Corrigé.** |
| T16 | Redessin continu sous les écrans ; redimensionnements inutiles. | **Corrigé.** Dessin ralenti à 4 images par seconde sous un écran plein ; redimensionnement ignoré si rien n'a changé. |
| T17 | Service worker : cache HTTP du script, pas de vérification au retour, réponses redirigées. | **Corrigé en partie.** Les deux premiers points sont corrigés. Les réponses redirigées ne sont pas réemballées : **documenté** (ne concerne que certains hébergeurs). |
| T18 | Session audio posée trop tôt (peut couper la musique du joueur avant qu'il ait choisi) ; son bloqué non détecté. | **Corrigé.** La session n'est touchée qu'au premier geste ; l'état est revérifié hors de la promesse ; les sons sont écrits à l'écran si le son est bloqué. |
| T19 | Coups de minuit superposés quand personne ne s'assoit. | **Corrigé.** |
| T20 | Divers : fonction récente utilisée sans repli ; crochets d'essai et pages de développement livrés ; pas d'import par fichier ; pas d'avertissement sur l'effacement par Safari. | **Corrigé en partie.** Repli ajouté ; avertissement ajouté à l'écran d'installation. Les crochets d'essai sont sans effet en jeu et restent ; le dossier `app/dev/` est exclu du cache et peut être retiré au déploiement (voir `INSTALLATION.md`). L'import par fichier n'a pas été ajouté (le collage du code suffit). |

---

## 3. Ce que les revues ont changé dans les chiffres

Simulation sur le moteur réel, 120 veillées par style de joueur, après corrections :

| | Avant les revues | Après |
|---|---|---|
| Finaliste : Fañch | 6 à 15 % | 3 à 12 % |
| Finaliste : Marjan | 27 à 50 % | 24 à 53 % |
| Finaliste : Naïg | 28 à 59 % | 28 à 63 % |
| Personne | 0 à 8 % | 0 à 9 % |
| Passages de texte par veillée | 99 à 104 | 104 à 108 |
| Dits entendus | 8,6 à 10,0 | 8,7 à 9,9 |
| Se nomme soi-même (joueurs automatiques) | 9 à 23 % | 15 à 18 % |

La fin de Fañch reste rare. C'est cohérent avec le personnage (il fuit la der tant qu'il n'a pas avoué), mais
cela veut dire que peu de joueurs la verront. Ce n'est pas un défaut pour une expérience jouée une fois ; c'en
serait un si l'on voulait que les joueurs comparent leurs fins.

## 4. Ce que ces revues ne remplacent pas

- Une séance de jeu humaine, du début à la fin, par quelqu'un qui ne connaît pas l'histoire.
- Un essai sur un iPhone et un iPad réels, dans Safari, installé sur l'écran d'accueil.
- Une écoute : aucun son du jeu n'a été entendu par une oreille, seulement mesuré.
- Un essai avec VoiceOver.
