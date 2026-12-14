# 01 — Étude vidéoludique : horreur psychologique, cryptique et narrative

*Document de recherche — rédigé le 14 décembre 2026.*
*Objet : nourrir la conception d'une PWA mobile d'horreur psychologique « one shot » (1 à 3 h), en face-à-face avec des personnages mystérieux autour d'un jeu de table fictif. Ce document analyse des jeux existants pour en tirer des principes ; il ne propose la copie d'aucun d'eux.*

---

## 0. Méthode, légende et limites (à lire avant le reste)

### Légende de provenance

- **[S]** = information tirée d'une **source effectivement consultée pendant cette session** (14/12/2026). La source est nommée par une clé courte (ex. « Steam 1092790 », « WP "Inscryption" », « GDC 1027609 ») ; les URL complètes sont en fin de document.
- **[C]** = **connaissance générale de l'analyste, non re-vérifiée en ligne** pendant la session. À traiter comme un témoignage d'expert faillible, surtout pour les détails de règles, les dates et les noms.

Aucune citation, note, déclaration de développeur ou chiffre de vente n'est inventé. Les citations en anglais sont reproduites telles quelles (fautes comprises) depuis les données collectées.

### Ce que recouvrent les clés

| Clé | URL réellement interrogée | Ce que j'en tire |
|---|---|---|
| **Steam `<appid>` (chiffres)** | `https://store.steampowered.com/ajaxappreviews/<appid>?json=1&language=all&num_per_page=0&filter=all&review_type=all&purchase_type=all` | Champ `query_summary` : totaux d'avis positifs/négatifs. **Le pourcentage est calculé par moi** (positifs ÷ total), toutes langues et tous types d'achat confondus : il peut différer de quelques dixièmes du score affiché sur la fiche boutique. |
| **Steam `<appid>` (frustrations)** | `…/ajaxappreviews/<appid>?json=1&language=english&num_per_page=40&filter=all&review_type=negative&purchase_type=all&day_range=365` | Les 40 avis négatifs anglophones jugés les plus « utiles » **sur les 365 derniers jours** (le paramètre `day_range` plafonne à 365). |
| **Steam `<appid>` (fiche)** | `https://store.steampowered.com/api/appdetails?appids=<appid>&l=english&cc=US` | Développeur, date, prix, description courte (10 jeux seulement). |
| **WP "Titre"** | `https://en.wikipedia.org/w/api.php?action=query&prop=extracts&explaintext=1&redirects=1&format=json&titles=<Titre>` | Sections Gameplay / Development / Reception. Les propos de critiques et de développeurs sont donc **relayés par Wikipédia**, pas lus à la source. |
| **GDC `<id>`** | `https://gdcvault.com/play/<id>/` | **Résumé de session uniquement.** Aucune vidéo ni diaporama n'a été visionné. |

### Limites à garder en tête

1. **Biais de l'échantillon Steam.** Avis négatifs, anglophones, récents : ils sur-représentent les griefs du moment (voix générées par IA, optimisation d'un remake, conflit autour d'un éditeur) et sous-représentent les griefs « historiques ». Je les lis comme un relevé de *frustrations récurrentes*, pas comme un sondage.
2. **Point technique utile à l'équipe :** l'URL documentée `/appreviews/<appid>?json=1` répondait par une redirection 302 vers l'accueil de la boutique ; c'est `/ajaxappreviews/<appid>` qui a fonctionné.
3. **Wikipédia a limité le débit (HTTP 429)** : plusieurs pages n'ont jamais pu être obtenues, dont trois jeux obligatoires (*Darkwood*, *Stories Untold*, *The Shrouded Isle*). Pour ceux-là, seules les données Steam sont [S].
4. **itch.io a répondu 429 à toutes les tentatives** : aucune page itch.io n'a été lue (ni *Anatomy*, ni *Buckshot Roulette*, ni *No Players Online*).
5. **GDC Vault** : résumés seulement. Aucune conférence trouvée pour Mike Klubnika, Lucas Pope, ni sur *Slay the Princess* (la conférence de Black Tabby Games porte sur *Scarlet Hollow*).
6. **Non consultés** : presse spécialisée, YouTube, Reddit, Metacritic, gamedeveloper.com.
7. **Silent Hill 2** : l'original de 2001 n'est pas sur Steam ; les données Steam concernent le remake de 2024.

---

## Partie A — Les 19 jeux obligatoires

Chaque fiche suit la même grille, resserrée : accroche et motivations · mécaniques et progression · tension et incertitude · direction artistique et son · structure narrative · réussites · frustrations rapportées · éléments transposables.

### A1. Inscryption (Daniel Mullins Games, 2021)

*Sources — [S] : Steam 1092790 (chiffres, 40 avis négatifs, 30 positifs) · WP "Inscryption" · GDC 1027609. [C] : détail des règles et des scènes.*

- **Accroche, motivations.** Une cabane noire, deux yeux en face, un jeu de cartes dont on ignore l'enjeu. On joue autant pour comprendre où l'on est que pour gagner. Les avis positifs lus répètent qu'il faut y jouer « à l'aveugle » [S].
- **Mécaniques, progression.** Deck-building roguelike fondé sur le sacrifice : tuer ses créatures pour en poser de plus fortes, idée née d'un prototype de game jam (*Sacrifices Must Be Made*, Ludum Dare 43) [S]. Balance de dégâts en tir à la corde, bougies en guise de vies, objets qui mutilent le joueur [C]. On peut se lever de la table et fouiller la pièce : les énigmes d'escape room débloquent des cartes [S pour le mélange des genres, C pour le détail]. Chaque défaite fabrique une « carte de mort » réinjectée dans les parties suivantes [C].
- **Tension, incertitude.** Règles simples, enjeu fictif total. Le récit ne donne aucun contexte au départ et doit être reconstitué à partir d'indices optionnels [S]. L'adversaire change de masque pour jouer les boss [C] : on ne sait jamais si une règle est stable.
- **DA, son.** Mélange de 3D, pixel art, dessin et prise de vue réelle [S]. Le style a été pensé pour faire cohabiter de la 3D du domaine public avec des pièces commandées [S, GDC].
- **Structure.** Trois actes à ruptures de genre, found footage, puis un ARG extérieur au jeu, dont la fin a été postée à des fans sur disquette [S].
- **Réussites.** L'acte I, à l'unanimité. 96,8 % d'avis positifs (146 397 / 4 833) [S].
- **Frustrations [S].** Un seul grief domine les 40 avis négatifs : la rupture après l'acte I. « The game changes so majorly after Act 1 that I completely lost interest. » ; « a brilliant 3-hour demo for a game that doesn't actually exist ». La fiche boutique est jugée trompeuse (« The store page's screenshots are quite misleading »). Autres griefs : ARG obscur, fin qui laisse croire à des issues alternatives inexistantes. La presse relayée par Wikipédia dit la même chose (PC Gamer : « That feeling fades long before it ends »).
- **Transposable.** L'adversaire-maître du jeu qui enseigne, triche et commente ; la table comme interface unique ; « se lever de la table » comme respiration ; l'échec transformé en objet de jeu persistant. **À ne pas reprendre :** le changement de genre qui retire au joueur ce qu'il aimait.

### A2. Buckshot Roulette (Mike Klubnika, 2023 sur itch.io, 2024 sur Steam)

*Sources — [S] : Steam 2835570 (chiffres, avis négatifs et positifs, fiche) · WP "Buckshot Roulette". [C] : règles détaillées.*

- **Accroche, motivations.** « Play Russian roulette with a 12-gauge shotgun » [S, fiche Steam]. Promesse lisible en une phrase, prix de 2,99 $ [S], partie bouclée en un quart d'heure [C].
- **Mécaniques, progression.** Le fusil est chargé d'un nombre **annoncé** de cartouches réelles et à blanc, dans un ordre inconnu ; on tire sur soi (à blanc : on rejoue) ou sur le Dealer [C]. Des objets posés sur la table (loupe, menottes, scie, bière, cigarettes…) manipulent l'information ou le risque [C ; la presse relayée par Wikipédia salue « the strategic element introduced by the game's item system » [S]]. Trois manches, puis un mode « quitte ou double » [C].
- **Tension, incertitude.** C'est un jeu de **probabilités affichées**, pas de hasard aveugle : on connaît la composition du chargeur, pas son ordre. Chaque décision est un calcul sous pression. Un avis positif résume : « Simple idea, insane tension » [S].
- **DA, son.** Arrière-salle de club, 3D sale et granuleuse, Dealer réduit à un visage et deux mains [C]. Klubnika a aussi composé la bande-son et cite *Half-Life*, *Silent Hill* et *Postal 2* comme influences [S].
- **Structure.** Presque aucune narration explicite ; le cadre fait le récit (décharge à signer, pilules, mallette) [C].
- **Réussites.** 95,0 % d'avis positifs (124 427 / 6 528) [S]. Selon Wikipédia, la sortie Steam aurait dépassé le million d'exemplaires en deux semaines et 4 millions en décembre 2024 [S, chiffres relayés].
- **Frustrations [S].** Lenteur : « Way too slow. You can't skip animations or increase animation speed in the settings. » Contenu : « You basically see the whole game within an hour. » Usure du vernis : « less like horror and more like a repetitive statistics exercise ». Hasard perçu comme injuste, soupçon que le Dealer « sait ». Promesse cryptique non tenue : « The game does an excellent job of making you believe there's more to it than there actually is. » Un avis signale des flashs lumineux sans option pour les couper.
- **Transposable.** Le risque *informé* ; l'objet de table comme verbe de jeu ; la partie courte et rejouable ; la présence d'un adversaire obtenue avec presque rien. **À corriger :** animations accélérables, profondeur réelle derrière les indices.

### A3. Liar's Bar (Curve Animation, 2024)

*Sources — [S] : Steam 3097560 (chiffres, avis, fiche) · WP "Liar's Bar" (page très courte). [C] : règles.*

- **Accroche, motivations.** Une table de quatre dans un bar louche, des jeux de menteur où la sanction est une roulette russe [S, fiche ; C pour la sanction]. Plaisir social : lire les autres, être lu.
- **Mécaniques, progression.** *Liar's Deck* et *Liar's Dice* [S] : on annonce, on pose face cachée, le suivant peut crier au mensonge ; le perdant presse la détente [C]. Pas de progression narrative, seulement un classement.
- **Tension, incertitude.** Elle vient des humains. Un avis positif décrit l'escalade du bluff, du double bluff, puis du « je sais que tu sais » [S]. Le barillet ajoute une montée mécanique : chaque coup à vide rapproche du suivant [C].
- **DA, son.** Personnages animaliers, bar enfumé, vue à la première personne sur ses cartes et sur les visages [C].
- **Structure.** Aucune : c'est une scène, pas une histoire.
- **Réussites.** 89,4 % d'avis positifs (50 821 / 6 018) [S] ; Wikipédia rapporte plus de 110 000 joueurs peu après la sortie et un Steam Award 2024 de l'innovation [S].
- **Frustrations [S].** Le premier grief, de très loin, n'est pas ludique : les **voix générées par IA** (« The AI voices are lame as hell. », 197 votes « utile ») et l'absence d'avertissement à l'achat. Ensuite : triche et anti-triche intrusif, temps morts (« each step of the game requires an extremely long waiting time »), fin de partie à deux déséquilibrée, règles non expliquées aux novices.
- **Transposable.** La sanction physique immédiate après un mensonge ; le bluff comme lecture de personnage. En solo, cela impose de donner aux personnages des **« tells » apprenables**. **Leçon de production :** tout contenu généré par IA non déclaré devient le sujet des avis.

### A4. The Hex (Daniel Mullins Games, 2018)

*Sources — [S] : Steam 510420 · WP "The Hex (video game)". [C] : peu de chose.*

- **Accroche, motivations.** Six personnages de jeux vidéo dans une auberge ; un meurtre est annoncé pour la nuit. Qui, et pourquoi ?
- **Mécaniques, progression.** Chaque personnage incarne un genre ; son passé se joue en flashback dans ce genre (plateforme, tir vu de dessus…), avec des commandes communes et de courtes énigmes d'aventure entre deux [S].
- **Tension, incertitude.** Davantage de la curiosité que de la peur : les genres se contaminent, le récit hors des jeux et le récit dans les jeux se mêlent [S].
- **DA, son.** Volontairement hétérogène ; chaque segment pastiche son époque [C].
- **Structure.** Huis clos-cadre et flashbacks ; une fin secrète passe par un autre jeu gratuit sur Steam, présenté comme l'œuvre d'un personnage [S].
- **Réussites.** L'inventivité des ruptures, saluée par la presse relayée (Destructoid : « insanely creative twists ») ; 94,1 % (5 352 / 335) [S].
- **Frustrations [S].** Les mini-jeux sont le maillon faible : « The mini games inside are super boring and slow. » ; l'enquête, qui est la vraie accroche, se dilue. Rock Paper Shotgun (via Wikipédia) parle de segments qui « drag on for far too long ».
- **Transposable.** Le huis clos de personnages qui cachent chacun un passé ; l'idée qu'un personnage *est* une règle du jeu. **Mise en garde :** si la mécanique n'est pas plaisante en soi, le méta ne la sauve pas.

### A5. Pony Island (Daniel Mullins Games, 2016)

*Sources — [S] : Steam 405640 · WP "Pony Island".*

- **Accroche, motivations.** Une borne d'arcade programmée par Lucifer veut votre âme [S]. Envie de « casser » le jeu.
- **Mécaniques, progression.** Runner à tir et énigmes de pseudo-code où l'on réordonne des instructions pour contourner le programme [S]. Le « hack » est la vraie boucle.
- **Tension, incertitude.** L'interface elle-même ment : menus piégés, options hostiles. Mullins voulait un jeu qui donne l'impression de ne pas être fait pour être joué, en réduisant les instructions **mais en s'appuyant sur des interfaces familières** (icônes de cadenas et de clés) pour que le joueur devine quoi faire [S].
- **DA, son.** Écran cathodique, pixel art, sons 8 bits [S].
- **Structure.** Linéaire ; un allié (l'âme d'un joueur précédent) guide depuis l'intérieur [S].
- **Réussites.** 94,6 % (19 065 / 1 091) [S] ; un format court et dense.
- **Frustrations [S].** Accessibilité : l'avis négatif le plus soutenu (39 votes) vient d'un joueur photosensible qui ne peut pas désactiver l'aberration chromatique ni les flashs blancs. Rythme : « excrutiatingly slow speed that text appears ». Vieillissement : « ten years later its just a bunch of cliche 4th wall breaks and repetitive gameplay ».
- **Transposable.** L'interface comme adversaire, à condition de rester lisible. **Mise en garde :** le quatrième mur « faux bug » est daté ; vitesse du texte et effets visuels doivent être réglables.

### A6. The Shrouded Isle (Kitfox Games, 2017)

*Sources — [S] : Steam 501320 (chiffres, avis, fiche). Wikipédia inaccessible (429). [C] : détail du système.*

- **Accroche, motivations.** Grand prêtre d'un culte, on doit livrer un sacrifice humain par saison [S, fiche]. Fascination morale : qui condamner ?
- **Mécaniques, progression.** Gestion à somme étroite : cinq vertus du village et la faveur de cinq familles à équilibrer [S, d'après les avis]. On enquête sur les vices cachés des villageois avant de choisir la victime [C].
- **Tension, incertitude.** Information partielle : on sacrifie sans tout savoir, et chaque choix fâche une maison [C].
- **DA, son.** Bichromie malade, gravure expressionniste ; c'est l'argument de vente [C, confirmé en creux par les avis].
- **Structure.** Quelques années de jeu, événements textuels, fin selon la survie du culte [C].
- **Réussites.** L'identité visuelle et le postulat ; mais **70,3 %** seulement d'avis positifs (1 082 / 458), le score le plus bas des 19 [S].
- **Frustrations [S].** « Mostly style and not much substance » ; « Almost entirely RNG » ; aucun tutoriel ; « The aesthetic wears off and you realize the game is a uninteresting resource management game where every single resource is the same. » ; rejouabilité nulle.
- **Transposable.** Le dilemme du sacrifice sous information incomplète ; la bichromie comme signature bon marché. **Leçon centrale :** une esthétique forte posée sur un système pauvre s'épuise en une heure ; pour un one shot, c'est acceptable *si* l'œuvre se termine avant l'usure.

### A7. Stories Untold (No Code, 2017 ; crédité « Screen Burn » sur Steam)

*Sources — [S] : Steam 558420 (chiffres, avis, fiche). Wikipédia inaccessible (429). [C] : contenu des épisodes.*

- **Accroche, motivations.** « A compilation tape of four experimental adventures » [S]. Un bureau, un vieil ordinateur, une aventure textuelle… qui décrit la pièce où l'on se trouve [C].
- **Mécaniques, progression.** Chaque épisode a sa machine : analyseur syntaxique, appareils de laboratoire à régler d'après un manuel, radio et microfilms [C].
- **Tension, incertitude.** L'interface diégétique fait tout le travail : le texte à l'écran annonce ce que le son confirme derrière soi [C].
- **DA, son.** Années 80, écrans cathodiques, synthés [C].
- **Structure.** Quatre récits qui se révèlent n'en faire qu'un [C].
- **Réussites.** Le premier épisode est une leçon d'économie de moyens ; 86,4 % (4 856 / 762) [S].
- **Frustrations [S].** L'analyseur syntaxique : « you have to guess exactly what the developer wants you to type » ; plusieurs avis recopient des dialogues de sourds avec la machine. Lisibilité : « More of a vision test than a game » (texte minuscule sur des écrans dans l'écran). Guidage insuffisant.
- **Transposable.** Le poste de travail comme scène ; la mise en abyme entre ce qu'on lit et ce qu'on entend. **Pour mobile :** jamais de saisie libre à deviner, jamais de petit texte dans un décor.

### A8. No Players Online (Adam Pype et al., jam 2019 ; version complète 2025)

*Sources — [S] : Steam 2701800 (chiffres, avis, fiche) · WP "No Players Online".*

- **Accroche, motivations.** « you find an abandoned fps game on an old computer. you decide to play it. » [S]. Mélancolie des serveurs vides.
- **Mécaniques, progression.** Capture de drapeau seul sur une carte déserte ; la version de 2025 l'enchâsse dans un vieil ordinateur à fouiller [S pour le postulat, d'après la fiche et les avis ; C pour le détail].
- **Tension, incertitude.** Née d'une observation du développeur : se promener dans ses propres niveaux vides est déjà inquiétant [S]. Quelque chose est-il connecté ?
- **DA, son.** Esthétique PS1 et VHS (jeu issu de la Haunted PS1 Jam, réalisé en quatre jours) [S].
- **Structure.** Courte boucle, puis un ARG prolongé hors du jeu [S].
- **Réussites.** L'idée et l'atmosphère de la version courte ; 83,3 % (602 / 121) pour la version longue [S].
- **Frustrations [S].** L'extension dilue : « all the good parts were in the demo ». Fin en exposition forcée ; « Loses all subtlety veryyyyy quickly ». Le postulat lui-même est jugé usé : « an ancient trope at this point ». Des anachronismes cassent l'immersion. Côté presse relayée, le Washington Post estime que l'ARG a « dispelled by explanation » le mystère.
- **Transposable.** L'absence comme menace ; la solitude dans un espace fait pour plusieurs. **Leçons :** ne pas rallonger une idée de vingt minutes ; ne pas tout expliquer ; l'exactitude des détails d'époque compte pour ceux qui l'ont vécue.

### A9. The Mortuary Assistant (DarkStone Digital, 2022)

*Sources — [S] : Steam 1295920 · WP "The Mortuary Assistant".*

- **Accroche, motivations.** Embaumer des corps la nuit ; l'un d'eux est possédé. Les joueurs du prototype réclamaient une vraie simulation d'embaumement, ce qui a surpris le développeur [S].
- **Mécaniques, progression.** Une procédure réaliste, étape par étape, pendant laquelle on doit identifier le corps possédé et le nom du démon à partir de signes, puis le brûler [S + C]. Hantises tirées au hasard à chaque service [C].
- **Tension, incertitude.** La routine occupe les mains et l'attention ; l'horreur surgit en périphérie. Mais la déduction repose sur des signes parfois infimes.
- **DA, son.** Réalisme clinique, influence du found footage et de *Paranormal Activity* [S].
- **Structure.** Services rejouables, fins multiples, récit distillé par fragments [C].
- **Réussites.** Un cadre inédit et un vrai travail manuel ; 91,8 % (8 190 / 733) [S].
- **Frustrations [S].** Bugs bloquants ; tutoriel vague ; identification qui oblige à « rely on the tiniest movements or moments » ; échec malgré une exécution correcte ; « more tedious than interesting ». La presse relayée parle d'un jeu « a little clunky » et répétitif.
- **Transposable.** **Le rituel procédural comme support de l'effroi** : donner au joueur un geste précis à accomplir pendant que l'étrange s'installe. **Mise en garde :** une déduction doit être juste et vérifiable, sinon l'échec paraît arbitraire.

### A10. Darkwood (Acid Wizard Studio, 2017)

*Sources — [S] : Steam 274520 (chiffres, avis, fiche). Wikipédia inaccessible (429). [C] : systèmes.*

- **Accroche, motivations.** Explorer le jour, se barricader la nuit et « pray for the morning light » [S, fiche].
- **Mécaniques, progression.** Vue de dessus avec cône de vision : ce qui est derrière soi n'est pas affiché [C]. Fouille, artisanat, pièges, marchands.
- **Tension, incertitude.** La nuit, on attend, enfermé, en écoutant. L'information visuelle est rationnée, le son fait le reste [C].
- **DA, son.** Forêt polonaise malade, palette terreuse, bande-son de craquements [C]. Les développeurs revendiquaient une horreur sans sursauts [C].
- **Structure.** Deux chapitres, personnages grotesques et ambigus, choix sans indicateur moral [C].
- **Réussites.** Une des ambiances les plus citées du genre ; 94,8 % (24 339 / 1 335) [S].
- **Frustrations [S].** Le cœur du concept divise : « the night portion of the game is just so boring ». Corvées : « It is not difficult, it is clunky. It is not punishing, it is tedious. » Pas de sauvegarde à la sortie (23 votes) ; inventaire minuscule ; un joueur reproche un « constant negative reinforcement ».
- **Transposable.** Le champ de vision rationné ; l'attente comme scène ; des personnages dont on ne sait pas s'ils aident. **Pour mobile :** sauvegarde à chaque instant, jamais de corvée entre deux moments forts.

### A11. Silent Hill 2 (Konami / Team Silent, 2001)

*Sources — [S] : WP "Silent Hill 2" · Steam 2124490 (**remake de 2024**, non l'original). [C] : lecture du jeu original.*

- **Accroche, motivations.** Une lettre d'une épouse morte donne rendez-vous dans une ville embrumée [C]. On avance pour savoir ce que le héros a fait.
- **Mécaniques, progression.** Exploration, énigmes, combat maladroit à dessein ; la radio grésille quand quelque chose approche [C].
- **Tension, incertitude.** Le brouillard cache et suggère ; les créatures figurent la psyché du protagoniste [C]. Les fins dépendent de comportements jamais signalés au joueur [C].
- **DA, son.** Akira Yamaoka a conçu une cinquantaine d'effets et revendique le silence comme matériau : « selecting moments of silence is another way of producing sound » [S].
- **Structure.** Scénario inspiré de *Crime et Châtiment* [S] ; personnages secondaires qui sont chacun une autre forme de culpabilité [C].
- **Réussites.** La référence de l'horreur psychologique ; le remake recueille 94,5 % (65 390 / 3 800) [S].
- **Frustrations [S, remake].** Essentiellement techniques (saccades sur PC). Un avis de fond oppose le remake à un original qui « never overstayed its welcome ».
- **Transposable.** **Des fins décidées par ce que le joueur fait sans y penser**, pas par un choix final ; le son comme détecteur ; le symbole avant l'explication. **Mise en garde :** « c'était en lui depuis le début » a été fait ici, en 2001, mieux que partout ailleurs ; le refaire est se condamner à la comparaison.

### A12. FAITH: The Unholy Trinity (Airdorf Games, 2022)

*Sources — [S] : Steam 1179080 · WP "Faith: The Unholy Trinity".*

- **Accroche, motivations.** Un prêtre, un crucifix, une maison où un exorcisme a mal tourné [C].
- **Mécaniques, progression.** On marche, on brandit la croix, on lit des notes ; trois chapitres, fins multiples [C].
- **Tension, incertitude.** L'image est si pauvre que l'imagination complète. Puis une cinématique rotoscopée surgit, fluide, obscène par contraste : un critique relayé parle d'un passage « from jerky two-frame animation » au mouvement plein, assez brutal pour valoir un sursaut [S].
- **DA, son.** Style Atari 2600 / Apple II ; voix de synthèse d'époque (SAM) ; musique classique du domaine public [S].
- **Structure.** Panique satanique des années 80, *L'Exorciste* ; récit par documents [S].
- **Réussites.** Peur réelle avec une poignée de pixels ; 94,7 % (8 822 / 495) [S].
- **Frustrations [S].** « 10/10 as an artistic piece, 3/10 as a videogame » ; boss qui apparaissent sur le joueur ; essais-erreurs combinés à une marche lente ; aucune explication des commandes ; récit qui passe surtout par des notes à lire.
- **Transposable.** **Le contraste de fidélité comme arme** : rester pauvre presque tout le temps, puis montrer une chose trop bien. La voix de synthèse comme voix non humaine. **Mise en garde :** pas d'habileté punitive dans un jeu qu'on joue pour l'ambiance.

### A13. Iron Lung (David Szymanski, 2022)

*Sources — [S] : Steam 1846170 (chiffres, avis négatifs et positifs, fiche) · WP "Iron Lung (video game)".*

- **Accroche, motivations.** « You pilot a tiny submarine through an ocean of blood on an alien moon » [S]. Une heure, 7,99 $ [S].
- **Mécaniques, progression.** Navigation aux instruments, par coordonnées ; aucune vitre : on ne voit l'extérieur qu'en prenant des photographies granuleuses [S].
- **Tension, incertitude.** Le dispositif a été conçu pour forcer le joueur à **interpréter des formes vagues**, sans savoir s'il s'agit d'un monstre ou d'un rocher [S].
- **DA, son.** Une seule pièce, basse définition ; presse relayée : « oppressive », « exceptional sound design » [S].
- **Structure.** Un texte d'introduction, des journaux de bord, une fin sèche [C].
- **Réussites.** 91,6 % (10 552 / 964) [S] ; un avis positif très soutenu loue « atmosphere, tension and uncertain fate ». Porté sur Android en décembre 2025 [S].
- **Frustrations [S].** « an hour of matching coordinates accompanied by loud audio cues » ; fin jugée abrupte ; prix discuté pour la durée ; des points d'intérêt dessinés noir sur noir.
- **Transposable.** **Voir par procuration** : une image différée, dégradée, à interpréter. L'enfermement dans un seul écran, qui convient exactement à un téléphone. **Mise en garde :** le geste répété doit lui-même évoluer.

### A14. World of Horror (panstasz, 2023)

*Sources — [S] : Steam 913740 · WP "World of Horror".*

- **Accroche, motivations.** Une ville côtière japonaise des années 80, des mystères à résoudre avant le réveil d'un dieu ancien [C].
- **Mécaniques, progression.** Roguelite à cartes d'événements, combats au tour par tour, compteur de fin du monde ; le projet a d'abord été conçu comme un jeu de plateau à cartes [S].
- **Tension, incertitude.** Chaque case est un tirage ; les ressources mentales et physiques s'érodent [C].
- **DA, son.** 1 bit, dessiné dans Microsoft Paint, dont le développeur dit que les limites sont « actually really inspiring and somehow relaxing » ; influences Junji Ito et Lovecraft, interfaces des PC japonais des années 80 [S].
- **Structure.** Cinq enquêtes courtes par partie, fins multiples par enquête [C].
- **Réussites.** Identité visuelle et sonore immédiate ; 89,9 % (9 014 / 1 012) [S].
- **Frustrations [S].** Profondeur : « lacking in actual depth and variety as a game » (82 votes). Suivi : mises à jour à l'arrêt alors que les produits dérivés sortent (102 votes). Interface et manette inabouties. La presse relayée critique le combat et un jeu « too stuffed ».
- **Transposable.** L'enquête courte comme unité de récit (dix à vingt minutes) ; l'interface encombrée assumée comme texture d'époque. **Mise en garde :** sur téléphone, l'encombrement se paie cher ; garder l'esprit, pas la densité.

### A15. Anatomy (Kitty Horrorshow, 2016)

*Sources — [S] : WP "Anatomy (video game)". Pas de données Steam (jeu vendu sur itch.io, inaccessible : 429). [C] : contenu des cassettes.*

- **Accroche, motivations.** Une maison de banlieue vide, la nuit. Des cassettes audio à trouver [S].
- **Mécaniques, progression.** Marcher, ramasser, écouter. Puis le programme se détraque et **se ferme tout seul** ; quand on le relance, la maison a changé, l'image et le son sont dégradés. Le cycle se répète [S].
- **Tension, incertitude.** Aucun monstre, aucun sursaut (salué comme tel par la presse relayée) [S]. Un critique reformule la peur de l'inconnu en « fear of the familiar » [S].
- **DA, son.** Basse définition, bruit vidéo ; une voix calme compare la maison à un corps [C].
- **Structure.** La relance du programme sert de chapitrage : chaque retour est un degré de plus.
- **Réussites.** Statut de classique culte [S] ; un critique relayé s'étonne qu'un « pretty janky Unity game set inside of a small home » soit si efficace.
- **Frustrations.** Non documentées pendant la session (pas d'avis accessibles). Risque évident [C] : un joueur peut croire à un vrai plantage et abandonner.
- **Transposable.** **Quitter et revenir fait partie de l'œuvre** : idée directement pertinente pour une PWA qu'on ferme et rouvre. La dégradation progressive d'un lieu familier. **Adaptation :** sur mobile, ne pas simuler un plantage ; faire du *retour* (réouverture, changement d'heure) le déclencheur.

### A16. The Stanley Parable (Galactic Cafe, 2013 ; Ultra Deluxe, 2022)

*Sources — [S] : Steam 221910 et 1703340 · WP "The Stanley Parable" · GDC 1020059.*

- **Accroche, motivations.** Un narrateur raconte ce que vous allez faire ; vous pouvez désobéir [S].
- **Mécaniques, progression.** Marcher et choisir une porte. Aucun défi. La conférence GDC des auteurs pose la question : « What if there was nothing to defeat? » et défend des choix « meaningful, expressive » qui installent une conversation entre joueur et concepteur [S].
- **Tension, incertitude.** Comique plus qu'horrifique, mais la mécanique est la même : le jeu a prévu votre désobéissance.
- **DA, son.** Bureaux neutres ; la voix de Kevan Brighting, dont Wreden dit qu'elle est « half the reason this game has been successful » [S].
- **Structure.** Arbre de fins courtes, retour au début après chacune [S]. La démo est un contenu original, conçu pour donner le ton sans rien divulguer [S].
- **Réussites.** 92,4 % (42 455 / 3 468) et 94,1 % (34 449 / 2 171) [S].
- **Frustrations [S].** « Interesting short interactive story - not a game » ; aucun suivi des fins (« NO way to track how many endings youve unlocked ») ; chercher du neuf devient « a slog of tedious repetition » ; ton jugé prétentieux par certains.
- **Transposable.** La voix qui réagit à l'écart ; le plaisir d'être *prévu*. Une démo qui est une œuvre à part. **Mise en garde :** une structure en arbre suppose la rejouabilité, à l'opposé du one shot.

### A17. Slay the Princess (Black Tabby Games, 2023 ; The Pristine Cut, 2024)

*Sources — [S] : Steam 1989270 (chiffres, avis négatifs et positifs) · WP "Slay the Princess" · GDC 1027639 (sur* Scarlet Hollow*).*

- **Accroche, motivations.** Une voix vous ordonne de tuer une princesse enfermée dans une cave, faute de quoi le monde finira [C]. Faut-il la croire ?
- **Mécaniques, progression.** Roman visuel à choix ; chaque boucle rejoue la rencontre, et la princesse devient ce que vos actes et vos attentes ont fait d'elle [S]. Des voix intérieures s'ajoutent, inspirées de *Disco Elysium*, pour orienter le ressenti du joueur d'une boucle à l'autre [S].
- **Tension, incertitude.** Deux autorités contradictoires, aucune fiable. **Un seul personnage à l'écran, quelques lieux** : c'était le cahier des charges, né du besoin d'un projet court et peu coûteux [S].
- **DA, son.** Crayon noir et blanc, choisi pour gagner du temps puis gardé pour son aspect « dreamy, ever-shifting » ; doublage intégral par deux comédiens [S].
- **Structure.** Boucles en chapitres, convergence vers une fin métaphysique.
- **Réussites.** 96,5 % (35 050 / 1 256) ; plus d'un million d'exemplaires annoncé en février 2026 selon Wikipédia [S].
- **Frustrations [S].** Verbosité : « the dialogues go on and on ». Promesse trahie : « I got a mandatory philosophy seminar instead. » Choix ressentis comme vides parce que les deux interlocuteurs esquivent tout. Même un avis positif à 100 % de succès note : « the endings are the weakest part of the game ».
- **Transposable.** **Le face-à-face à un seul personnage qui se transforme selon le joueur** ; la voix comme premier poste de production ; l'économie d'un décor unique. **Mise en garde :** l'abstraction finale et la longueur des répliques coûtent cher ; sur mobile, deux fois plus.

### A18. The Cosmic Wheel Sisterhood (Deconstructeam, 2023)

*Sources — [S] : Steam 1340480 (chiffres, avis négatifs et positifs, fiche) · WP (page courte).*

- **Accroche, motivations.** Fortuna, sorcière exilée sur un astéroïde, fabrique son propre tarot et lit l'avenir de ses visiteuses [S].
- **Mécaniques, progression.** Atelier de création de cartes (fond, figure, symboles), puis tirages où l'on choisit l'interprétation ; ce qu'on prédit advient [C]. Seconde moitié : une campagne électorale [S].
- **Tension, incertitude.** Mélancolique plutôt qu'horrifique. Le poids vient de l'engagement : une prophétie prononcée ne se retire pas [C].
- **DA, son.** Pixel art ample, palette cosmique, musique douce [C].
- **Structure.** Suite de visites en tête-à-tête, ellipses longues, fins multiples.
- **Réussites.** La fabrication des cartes, « the best part » selon un avis positif ; 93,1 % (6 120 / 453) [S].
- **Frustrations [S].** L'avis négatif le plus soutenu (194 votes) : le second acte, « Changing into a political management sim ruins the pacing » ; la création de cartes s'efface ; un revirement de l'héroïne annule les choix sombres ; un avis positif regrette de ne pas pouvoir passer les scènes en rejouant.
- **Transposable.** **Le joueur fabrique l'objet rituel dont il se servira** ; l'interprétation comme acte qui engage ; la visite en tête-à-tête comme unité de scène. **Mise en garde (deuxième occurrence après *Inscryption*) :** ne jamais retirer en cours de route la mécanique que le joueur aime.

### A19. Return of the Obra Dinn (Lucas Pope, 2018)

*Sources — [S] : Steam 653530 · WP "Return of the Obra Dinn".*

- **Accroche, motivations.** Soixante disparus sur un navire revenu vide ; une montre qui montre l'instant de chaque mort [C]. Plaisir pur de déduction.
- **Mécaniques, progression.** Scènes figées à parcourir, registre à remplir (identité, cause, coupable) ; les réponses sont validées par lots [C].
- **Tension, incertitude.** Le jeu n'affirme rien : il faut croiser accents, uniformes, places à table. L'incertitude est *productive*.
- **DA, son.** 1 bit inspiré des premiers Macintosh. Pope a dû garantir la lisibilité sous tous les angles et corriger un mal des transports en plein écran [S]. Voix d'époque, pas de musique continue [C].
- **Structure.** Antéchronologique. Une démo qui présentait les morts dans le désordre ayant dérouté les joueurs, Pope a découpé le récit en dix événements-chapitres ; **le registre est né de ce correctif** [S].
- **Réussites.** 96,6 % (34 940 / 1 215) [S].
- **Frustrations [S].** La friction : « great idea sabotaged into disappointment by too much friction » ; déplacements obligés entre souvenirs, scènes impossibles à passer ; fin de partie par élimination plus que par déduction. La presse relayée juge que « the ultimate payoff fails to complement the thoughtful gameplay ».
- **Transposable.** **Le carnet comme interface et comme preuve de progrès** ; la validation différée par lots, qui empêche de deviner au hasard ; le noir et blanc lisible. **Leçon de méthode :** la structure en chapitres est venue d'un test, pas d'une intention.

---

## Partie B — Jeux additionnels (29 entrées, format court)

Choisis parce qu'ils apportent une idée précise au projet : persistance, face-à-face, geste unique, interface diégétique, format court. Chaque entrée donne l'idée, les frustrations relevées et ce qu'on peut en transposer.

### Persistance, mémoire, quatrième mur

**B1. OneShot** (Future Cat, 2016 ; version gratuite 2014) — *[S] Steam 420530 et 2915460 · WP "OneShot". [C] : comportement de la version de 2014.*
« The world knows you exist » [S, fiche Steam]. Le joueur n'est pas le héros : il est une entité distincte, appelée par le nom de son compte, qui guide un enfant, Niko [S]. Faire dormir Niko ferme le programme ; à la réouverture, un rêve [S]. Les énigmes sortent de la fenêtre : fichiers à trouver sur le disque, fenêtre à déplacer, fond d'écran modifié ; une fois le jeu fini, une note apparaît dans le dossier Documents [S]. La version d'origine ne se laissait jouer qu'une fois [C]. Influence déclarée : Psycho Mantis (*Metal Gear Solid*) [S]. 98,2 % (65 377 / 1 176), le meilleur score de l'étude parmi les jeux très diffusés [S]. Frustrations [S] : énigmes d'objets obscures, tours « système » qui cassent sous Linux. **Transposable :** la relation de *soin* envers un personnage qui sait que vous existez ; la fermeture de l'application comme événement du récit.

**B2. Undertale** (Toby Fox, 2015) — *[S] Steam 391540 · WP "Undertale" (lecture partielle). [C] : détail des réactions aux rechargements.*
Le jeu se souvient par-delà les sauvegardes [C]. Wikipédia confirme le point le plus célèbre : après la route sans pitié, relancer le monde exige de céder son âme, ce qui cause « a permanent alteration to the true pacifist ending » [S]. Une analyse relayée par Wikipédia note son caractère « punitive » envers qui ignore ses avertissements [S]. 96,5 % (338 427 / 12 222) [S]. Frustrations [S] : les deux avis négatifs les plus soutenus réclament des traductions officielles. **Transposable :** une conséquence qui survit à la remise à zéro ; un jugement fondé sur ce que le joueur *a fait*, pas sur un choix final. La localisation est une attente réelle.

**B3. Doki Doki Literature Club!** (Team Salvato, 2017) — *[S] Steam 698780 et 1388880 (chiffres, avis, fiche). Wikipédia inaccessible. [C] : déroulé.*
Simulation de drague gratuite [S] qui déraille ; un personnage manipule les fichiers du jeu, et le joueur doit en supprimer un lui-même [C]. 96,5 % (227 085 / 8 219) [S]. Frustrations [S] : un premier acte qui « drag along at the start for a long time » ; des joueurs fragiles disent avoir sous-estimé l'avertissement de contenu ; la réédition *Plus* remplace le vrai dossier par un bureau simulé, et un avis note que cela « removes the unique feeling it had from making you mess around with its own files ». **Transposable :** un geste réel a plus de poids qu'un geste simulé. Une PWA ne touche pas aux fichiers ; elle dispose en revanche de choses vraies : l'heure, la date du retour, la durée d'absence.

**B4. Before Your Eyes** (GoodbyeWorld Games, 2021) — *[S] Steam 1082430 · WP "Before Your Eyes" · GDC 1029123.*
La webcam détecte les clignements ; cligner fait avancer le temps d'une vie qu'on voudrait retenir [S]. On peut jouer à la souris à la place [S]. Projet étudiant devenu jeu après sept ans d'un développement en pointillés [S]. 97,9 % (24 367 / 527) [S]. Frustrations [S] : détection défaillante avec des lunettes, calibrage, fatigue oculaire. **Transposable :** une entrée *corporelle et involontaire* qui incarne le thème. Sur téléphone, l'équivalent fiable est le doigt maintenu : relâcher, c'est laisser passer. Toujours prévoir un mode de repli.

### Face-à-face et jeux de table

**B5. Hand of Fate** (Defiant Development, 2015) — *[S] Steam 266510 et 456670 · WP "Hand of Fate (video game)".*
Un Dealer doublé, dans une « cabin at the end of the world », distribue les cartes, raconte l'aventure, commente, et reste l'antagoniste ; il possède son propre paquet, d'où viennent les mauvaises surprises [S]. Les combats se jouent en action [S]. 89,1 % (9 543 / 1 164) [S]. Frustrations [S] : « there arent enough distinct events and the combat is too repetitive » ; dans la suite, animations impossibles à passer. **Transposable :** le récit négocié entre le paquet du joueur et celui du meneur. **Mise en garde :** une réplique entendue deux fois cesse d'être un personnage ; mieux vaut peu de texte jamais répété.

**B6. Card Shark** (Nerial, 2022) — *[S] Steam 1371720 · WP "Card Shark".*
Tricher aux cartes dans la France du XVIIIe siècle : environ 28 techniques, chacune bâtie sur la précédente [S], sous une jauge de soupçon [C]. 89,8 % (2 994 / 339) [S]. Frustrations [S] : « following a rigid instruction manual », mémoire et réflexes plus que décision, chronomètres durs, blocages. **Transposable :** *le vrai jeu n'est pas la partie de cartes mais ce qu'on fait autour.* La triche, le regard détourné, le soupçon de l'autre comme horloge. Laisser de la décision dans le geste.

**B7. Who's Lila?** (Garage Heathen, 2022) — *[S] Steam 1697700 · WP "Who's Lila?".*
On ne choisit pas une réplique : on modèle le visage du héros en tirant sur ses traits, sous un chronomètre, et un détecteur d'émotion (sept états) décide de la réponse [S]. 94,0 % (3 777 / 239) [S]. Frustrations [S] : une partie des fins exige une application annexe ; des portraits générés par IA ne sont révélés qu'au générique. **Transposable :** répondre par une *expression* plutôt que par un texte, entrée tactile idéale, avec l'ambiguïté de ce que l'autre « a lu ».

### Le geste unique et la pièce unique

**B8. Clickolding** (Strange Scaffold, 2024) — *[S] Steam 3011440 · WP "Clickolding".*
Une chambre de motel, un homme masqué assis dans un coin, un compteur à cliquer. Il donne des ordres (se tenir à tel endroit) et le compteur se bloque tant qu'on n'obéit pas [S]. Deux mois de développement ; son directeur parle d'« uncomfortable vulnerability with people you don't wish to fully know » [S]. 81,8 % (1 508 / 335) [S]. Frustrations [S] : « after 10 to 15 minutes, the novelty wears off » ; aucune sauvegarde ; répliques non doublées. **Transposable :** c'est le parent le plus proche du projet : *un geste, un témoin, une pièce*. Leçons : le geste doit muter, l'interruption doit être permise.

**B9. Arctic Eggs** (The Water Museum, 2024) — *[S] Steam 2763670 · WP "Arctic Eggs".*
Cuire des œufs à la poêle, contrôlée à la souris, pour des inconnus qui parlent pendant ce temps [S + C]. 95,4 % (6 221 / 300) [S]. Frustrations [S] : rencontres de moins en moins intéressantes, absence d'aboutissement. **Transposable :** la conversation comme effet secondaire d'un geste d'adresse ; un geste tactile agréable en soi.

**B10. Milk inside a bag of milk inside a bag of milk** (Nikita Kryukov, 2020) — *[S] Steam 1392820. [C] : contenu.*
Une vingtaine de minutes [S, d'après les avis] ; on est la voix dans la tête d'une jeune fille qui va acheter du lait [C]. 96,4 % (33 650 / 1 273) [S] : un micro-format peut être massivement aimé. Frustrations [S] : durée jugée courte même à moins d'un dollar ; voix de synthèse qui distrait. **Transposable :** la position du joueur, ni héros ni spectateur, mais *voix intérieure* d'un autre.

**B11. Yames —** ***Discover My Body***, ***Growing My Grandpa!*** — *[S] Steam 1986880 (chiffres : 536 / 7, soit 98,7 %). itch.io inaccessible. [C] : contenu.*
Pièces très courtes d'horreur corporelle fondées sur l'observation et le soin, d'un ton presque tendre [C]. **Transposable :** l'effroi par la tendresse ; prendre soin d'une chose qui change.

### Interface diégétique et poste de travail

**B12. Hypnospace Outlaw** (Tendershoot, 2019) et **Home Safety Hotline** (Night Signal Entertainment, 2024) — *[S] Steam 844590 et 2357910 · WP "Home Safety Hotline".*
Faux système d'exploitation. Dans *Home Safety Hotline*, on répond à des appels en diagnostiquant le problème à l'aide d'un bestiaire ; une mauvaise réponse provoque un **rappel** qui fait entendre la conséquence [S]. Inspirations déclarées : les bestiaires de *Donjons et Dragons*, l'« analog horror », Windows 95 [S]. 96,5 % et 90,9 % [S]. Frustrations [S] : répétitif, « didn't feel like the game ended up really going anywhere », difficulté qui plafonne après une heure. **Transposable :** la conséquence qui vous rappelle ; le manuel de référence comme matière de jeu.

**B13. Papers, Please** (Lucas Pope, 2013) et **Death and Taxes** (Placeholder Gameworks, 2020) — *[S] Steam 239030 et 1166290. [C] : règles.*
Un guichet, des documents, un tampon ; les règles s'empilent jour après jour [C]. 97,3 % et 85,7 % [S]. Frustrations [S] : pour le premier, le stress du chronomètre ; pour le second, des choix sans poids, aucune montée en complexité, aucun attachement aux dossiers. **Transposable :** l'**accumulation de règles** comme rythme ; le poids moral vient de la rareté et de la pression, pas de l'énoncé du dilemme.

**B14. Her Story** (2015) et **Immortality** (2022), Sam Barlow — *[S] Steam 368370 et 1350200 · WP "Immortality (video game)" · GDC 1023430 et 1028936.*
Fragments vidéo à retrouver par mots-clés, puis par raccord : on clique sur un visage ou un objet pour sauter à un autre plan [S]. Thèse de Barlow, dans le résumé de sa conférence : « a player's brain is still the world's most powerful game engine » [S]. 89,3 % et 83,6 % [S]. Frustrations [S] : sentiment de n'avoir rien « fait », pas de résolution ; « the last 30% where you basically already know the story and are just trying to reach the end credits is painful ». **Transposable :** la compréhension comme seule progression, et la nécessité d'une sortie nette dès qu'elle est atteinte.

**B15. Killer Frequency** (Team17, 2023) — *[S] Steam 1903620. [C] : postulat.*
Un animateur radio guide par téléphone des auditeurs traqués [C]. 92,9 % [S]. Frustrations [S] : ton enjoué pendant les meurtres, dialogues trop longs, assistante qui tient la main. **Transposable :** aider quelqu'un à distance avec une information incomplète. La cohérence de ton n'est pas négociable.

### Écriture, choix, incertitude

**B16. Disco Elysium** (ZA/UM, 2019) — *[S] Steam 632470 (chiffres) · GDC 1027048. [C] : systèmes.*
Les compétences sont des voix intérieures qui interrompent, conseillent et se trompent ; l'échec produit du contenu au lieu d'un rechargement [C]. 92,5 % [S] ; les avis négatifs récents portent sur le conflit entre l'éditeur et les auteurs, pas sur le jeu [S]. **Transposable :** des voix non fiables ; l'échec intéressant.

**B17. Kentucky Route Zero** (Cardboard Computer, 2013–2020) — *[S] Steam 231200 · GDC 1018063.*
Le résumé de la conférence décrit un jeu passé « from an objective-driven game full of puzzles with locks and keys to something more slow-paced, character-driven, and mysterious » [S]. Les choix règlent le ton et la mémoire, non l'issue [C]. 80,0 % [S]. Frustrations [S] : lenteur extrême, excès de dialogue. **Transposable :** on obtient le mystère en *retirant* serrures et clés.

**B18. Pentiment** (Obsidian, 2022) — *[S] Steam 1205520. [C] : principes.*
Enquête à temps compté dont la vérité n'est jamais confirmée ; la typographie caractérise chaque locuteur [C]. 95,0 % [S]. Frustrations [S] : « The lack of hints on when the time will pass » (48 votes). **Transposable :** ne pas confirmer la vérité ; la police de caractères comme voix, quasi gratuite sur le web. La règle d'une ressource irréversible doit être explicite.

**B19. Cultist Simulator** (Weather Factory, 2018) — *[S] Steam 718670 · GDC 1025794.*
Cartes et minuteurs sur une table, aucun tutoriel. Le résumé GDC assume des « consciously unusual design decisions » et un jeu « divisive », produit en moins d'un an pour moins de 200 000 $ [S]. 80,0 % (11 552 / 2 892) [S]. Frustrations [S] : « I put more effort into liking this game than the game put into making me like it. » **Transposable :** découvrir les règles *est* le récit. L'opacité sans récompense précoce coûte un joueur sur cinq.

**B20. Sunless Sea** (Failbetter Games, 2015) — *[S] Steam 304650 · GDC 1023346.*
La conférence d'Alexis Kennedy pose les bonnes questions : « how much consequence is enough? What makes a 'real' choice? » [S]. 83,0 % [S]. Frustrations [S] : navire trop lent, vingt heures perdues sur un jet de dés. **Transposable :** la prose courte et dense ; proportionner l'effort d'écriture à la conséquence.

### Horreur située, texture, format

**B21. Signalis** (rose-engine, 2022) — *[S] Steam 1262350. [C] : procédés.*
96,6 % [S]. Frustrations [S] : six emplacements d'inventaire ; un joueur a fini le jeu puis regardé toutes les fins car « I genuinely had no idea what happened ». **Transposable :** le cryptique par l'image et par les langues. Le cryptique n'est pas l'inintelligible : il faut une prise.

**B22. Horreur folklorique : Mundaun** (2021), **Saturnalia** (2022), **The Excavation of Hob's Barrow** (2022), **Black Book** (2021) — *[S] Steam 720350, 916350, 1182310, 1138660. [C] : contenus.*
Alpes suisses dessinées au crayon ; village sarde ; lande anglaise racontée au passé par l'héroïne ; sorcellerie du nord de la Russie jouée aux cartes [C]. 93,2 %, 88,3 %, 91,8 %, 92,1 % [S]. Frustrations [S] : bugs et lenteur (*Mundaun*) ; « The random level generation hurts this game far more than it adds » (*Saturnalia*) ; dernière partie jugée ratée (*Hob's Barrow*, 30 votes ; [C] pour le motif : une issue évidente pour le joueur s'impose à l'héroïne) ; lenteur des combats (*Black Book*). **Transposable :** un folklore précis et local vaut mieux qu'un occultisme générique ; la narration rétrospective fabrique l'appréhension.

**B23. Detention** (2017) et **Devotion** (2019), Red Candle Games — *[S] Steam 555220 (*Detention* seul ;* Devotion *n'est pas sur Steam). [C] : contenus.*
Horreur ancrée dans l'histoire et la vie domestique taïwanaises [C]. 95,7 % [S]. Frustrations [S] : marche lente, « vraie fin » moins réussie, révélation devinée tôt. **Transposable :** l'horreur comme allégorie d'une honte précise, portée par des objets du quotidien.

**B24. Mouthwashing** (Wrong Organ, 2024) et **How Fish Is Made** (2022) — *[S] Steam 2475490 et 1854430 · WP "Mouthwashing (video game)".*
Scènes désordonnées avant et après un naufrage spatial ; des transitions imitent un plantage de la machine [S]. Style PS1 assumé : « we don't need state-of-the-art graphics to make something impactful » [S]. 95,1 % (38 104 / 1 966) et 95,0 % [S]. Frustrations [S] : séquences de fin jugées ni effrayantes ni signifiantes, sentiment d'un jeu qui force sa profondeur. **Transposable :** le montage non chronologique sur une durée de deux à trois heures.

**B25. Paratopic** (Arbitrary Metric, 2018) — *[S] Steam 897030 · WP "Paratopic".*
Trois personnes, des outils gratuits, un script écrit dans Twine ; conçu en réaction aux « walking simulators », avec plus d'actions et de vie [S]. Coupes franches entre les scènes [C]. 73,1 % [S]. Frustrations [S] : longues séquences de conduite, ennui. **Transposable :** la coupe cinématographique, qui supprime le tissu conjonctif.

**B26. Critters for Sale** (Sonoshee, 2021) — *[S] Steam 1078420 · WP "Critters for Sale".*
Épisodes en 1 bit, dix-huit fins, avance rapide du texte déjà lu [S]. 94,2 % [S]. Frustrations [S] : « pseudo-profound symbolism », bugs, pas de sauvegarde. **Transposable :** l'avance rapide ; un symbolisme doit avoir une logique interne perceptible.

**B27. The Last Door** (The Game Kitchen, 2013–2016) — *[S] Steam 284390 (chiffres : 94,6 %). [C] : procédé.*
Pixels énormes, musique orchestrale et son soigné [C]. **Transposable :** *image pauvre, son riche*, la formule la plus rentable pour le web.

**B28. Lorelei and the Laser Eyes** (Simogo, 2024) et **Blue Prince** (Dogubomb, 2025) — *[S] Steam 2008920 et 1569580.*
93,7 % et 86,2 % [S]. Frustrations [S] : flashs rouges stroboscopiques arrivant après plusieurs heures (53 votes) ; hasard qui bloque la déduction (avis à 475, 298 et 199 votes) ; « Needs a Save Button, Full Stop! » (153 votes). **Transposable :** la prise de notes comme plaisir. Le hasard ne doit jamais conditionner la compréhension.

**B29. Dread X Collection** (2020) — *[S] Steam 1296510 (78,2 %). [C] : format.*
Anthologie de courts jeux d'horreur réalisés en quelques jours [C] ; les avis parlent d'une qualité très inégale [S]. **Transposable :** comme *méthode* de studio (prototyper une scène de face-à-face en une semaine), pas comme produit.

*Écarté faute de toute source accessible :* Voices of the Void *(itch.io et Wikipédia en erreur 429).*

---

## Partie C — Synthèses

> Les synthèses sont des **analyses de l'auteur** de cette étude, appuyées sur les fiches. Quand un constat repose sur une donnée collectée, il est marqué [S] ; le reste est du raisonnement de conception.

### C1. Patterns transversaux qui fonctionnent

**1. Règles simples, enjeu fictif démesuré.** *Buckshot Roulette* tient en une phrase et *Inscryption* part d'un prototype de dix minutes [S]. La simplicité libère l'attention pour la peur ; l'enjeu (son corps, son âme, sa place à table) donne du poids à des opérations arithmétiques banales. Critère pratique : la règle doit pouvoir s'expliquer à voix haute en moins de deux minutes, par l'adversaire lui-même.

**2. Un adversaire incarné avec presque rien.** Des yeux dans le noir, deux mains, une voix, un homme assis dans un coin. Ce qui fait le personnage n'est pas le modèle 3D mais le fait qu'il **commente, se souvienne et réagisse à l'écart**. Wreden attribue à la voix du narrateur « half the reason » du succès de *The Stanley Parable* [S] ; *Slay the Princess* a fait du doublage son premier poste de production [S].

**3. L'interface est un objet du monde.** La table, le registre, le guichet, le poste de radio. Le registre d'*Obra Dinn* est né d'un problème de compréhension constaté en démo [S] : une bonne interface diégétique est d'abord une réponse à une confusion, ensuite seulement un décor.

**4. Le risque informé plutôt que le hasard aveugle.** Annoncer la composition du chargeur et cacher l'ordre : le joueur décide, donc il s'en veut. À l'inverse, les jeux où le hasard conditionne la compréhension ou la survie récoltent leurs avis les plus durs (*Blue Prince*, *The Shrouded Isle*, *Sunless Sea*) [S].

**5. Un rituel manuel pendant que l'étrange s'installe.** Embaumer, relever des coordonnées, tamponner, cuire. Le geste occupe les mains et le regard, et l'horreur arrive par la périphérie. Les joueurs du prototype de *The Mortuary Assistant* ont eux-mêmes réclamé plus de procédure [S].

**6. Rationner ce qu'on voit.** Photographie différée (*Iron Lung*), cône de vision (*Darkwood*), pixels énormes (*FAITH*, *The Last Door*), brouillard et silence (*Silent Hill 2*). Corollaire : **image pauvre, son riche**, et un seul instant « trop net » qui fait rupture.

**7. La persistance comme mémoire morale.** Ce qui a été fait ne se défait pas, et le jeu le sait (*Undertale*, *OneShot*). Variante douce : l'échec devient un objet qui revient (*Inscryption*).

**8. Le méta au service d'une relation, pas d'un tour.** *OneShot* obtient l'un des meilleurs scores de l'étude (98,2 % sur plus de 66 000 avis) [S] avec un quatrième mur tourné vers le *soin* d'un personnage. *Pony Island*, bâti sur la surprise du faux bug, se voit reprocher dix ans plus tard des « cliche 4th wall breaks » [S]. Le tour vieillit, la relation non.

**9. Des fins décidées par le comportement, pas par un menu.** *Silent Hill 2* observe sans prévenir [C] ; *Undertale* juge les actes [S]. Le joueur découvre qu'il a été regardé.

**10. Unité de lieu, un personnage à la fois.** Contrainte de production chez Black Tabby (peu de décors, un seul personnage à l'écran) devenue force dramatique [S]. Même logique dans les visites de *The Cosmic Wheel Sisterhood* et la chambre de *Clickolding*.

**11. Le joueur fabrique l'objet du rite.** Créer ses cartes de tarot est « the best part » pour les joueurs [S]. Un objet qu'on a fait soi-même, puis qui revient chargé de sens, vaut plus que dix objets trouvés.

**12. Le format court assumé.** Vingt minutes, une heure, trois heures : *Milk…* (96,4 %), *Iron Lung* (91,6 %), *Mouthwashing* (95,1 %) [S]. Le reproche qui revient est le rapport durée/prix, jamais la brièveté en elle-même.

#### Relevé des frustrations transversales (toutes [S], tirées des avis négatifs)

| Famille de frustration | Jeux où elle domine | Conséquence pour le projet |
|---|---|---|
| **On m'a retiré ce que j'aimais** (rupture de genre, mécanique abandonnée) | *Inscryption*, *The Cosmic Wheel Sisterhood*, *No Players Online* | Tenir la promesse du premier quart d'heure jusqu'au bout. |
| **Lenteur imposée** (animations, texte, déplacements non passables) | *Buckshot Roulette*, *Pony Island*, *Obra Dinn*, *Hand of Fate 2*, *Liar's Bar*, *Darkwood* | Tout ce qui a été vu une fois doit pouvoir s'accélérer. |
| **Le style sans le système** (l'esthétique s'use) | *The Shrouded Isle*, *World of Horror*, *Home Safety Hotline*, *Clickolding*, *Iron Lung* | Finir avant l'usure, ou faire muter la mécanique. |
| **Perte de progression, pas de sauvegarde** | *Blue Prince*, *Darkwood*, *Clickolding*, *Critters for Sale* | Sauvegarde continue, sans exception. |
| **Échec arbitraire** (hasard, signes trop fins, soupçon de triche de l'IA) | *The Mortuary Assistant*, *Blue Prince*, *Buckshot Roulette*, *The Shrouded Isle* | Toute défaite doit être explicable après coup. |
| **Cryptique sans prise ni paiement** | *Buckshot Roulette* (indices sans suite), *Signalis*, *Critters for Sale*, ARG d'*Inscryption* | Un mystère doit rendre quelque chose à qui le creuse. |
| **Verbosité, leçon de philosophie** | *Slay the Princess*, *Kentucky Route Zero*, *Killer Frequency*, *Stanley Parable UD* | Répliques courtes ; montrer avant de commenter. |
| **Accessibilité** (flashs, texte minuscule) | *Pony Island*, *Lorelei*, *Buckshot Roulette*, *Stories Untold* | Avertissement, réglages, corps de texte généreux. |
| **Contenu généré par IA non déclaré** | *Liar's Bar*, *Who's Lila?* | Déclarer, ou s'abstenir : sinon c'est le sujet des avis. |
| **Saisie à deviner** | *Stories Untold*, *OneShot* (énigmes d'objets) | Pas d'analyseur syntaxique libre ; indices gradués. |

### C2. Mécaniques et tropes devenus trop conventionnels

| Trope | Pourquoi c'est usé | Que faire à la place |
|---|---|---|
| **Sursaut sonore (jumpscare)** | Réflexe physiologique, pas de la peur ; s'émousse en trois occurrences. *Anatomy* et *Darkwood* sont loués précisément pour s'en passer [S pour *Anatomy*]. | L'attente, le silence choisi (Yamaoka [S]), la chose aperçue qu'on doit interpréter. |
| **Cache-cache avec un poursuivant** | Standard du genre depuis une quinzaine d'années [C] ; transforme la peur en gestion d'itinéraire. | Un adversaire assis en face, qui ne poursuit pas : il attend. |
| **Notes et journaux audio comme vecteur principal** | Un avis sur *FAITH* : la seule façon d'avancer dans l'histoire est de lire « a bunch of notes » [S]. | Le récit passe par les règles, les objets de la table et ce que l'adversaire laisse échapper. |
| **Esthétique VHS / PS1** | Devenue un sous-genre avec ses jams ; un avis parle de « Haunted PS1-style » comme d'une catégorie [S]. Elle signale désormais « jeu d'horreur indépendant » avant de signifier quoi que ce soit. | Une texture propre au sujet (papier, craie, encre, tissu, cire), pas à une console. |
| **« Tu trouves un vieux jeu maudit »** | « an ancient trope at this point » [S, avis sur *No Players Online*]. | Un jeu de *table*, sans âge, dont l'origine reste un vrai mystère. |
| **« C'était dans ta tête » / culpabilité refoulée / purgatoire** | Fait en 2001 par *Silent Hill 2* [C] ; les joueurs le devinent tôt (avis sur *Detention* [S]). | Garder l'ambiguïté jusqu'au bout ; préférer une vérité inconfortable à une révélation psychologique. |
| **Quatrième mur façon faux virus, faux plantage, « je vois tes fichiers »** | « cliche 4th wall breaks » [S]. Sur mobile, s'y ajoute un problème de confiance : simuler un accès aux données personnelles est une faute. | Utiliser ce qui est *vrai* : l'heure, l'absence, le retour, le nom que le joueur a donné. |
| **ARG externe qui explique tout** | Le mystère de *No Players Online* « dispelled by explanation » [S] ; celui d'*Inscryption* jugé impossible à prendre au sérieux par un avis [S]. | Un mystère clos sur lui-même, complet sans communauté. |
| **Rupture de genre « surprise »** | Premier motif d'avis négatifs d'*Inscryption* et de *Cosmic Wheel* [S]. | Faire muter les règles *à l'intérieur* du même jeu. |
| **Simulateur de petit boulot nocturne hanté** | Formule très exploitée depuis 2022 [C] ; les avis sur *Home Safety Hotline* pointent sa répétitivité [S]. | Si rituel il y a, qu'il soit celui du jeu de table lui-même. |
| **Roulette russe et clones de table macabre** | Vague née du succès de *Buckshot Roulette* ; un avis emploie déjà le mot « friendslop » [S]. | Inventer un jeu dont la sanction n'est ni une arme ni une mutilation. |
| **Le méta qui sermonne le joueur** | « a mandatory philosophy seminar » [S]. | Laisser le joueur conclure seul. |
| **Enfants inquiétants, poupées, mannequins, asile, couloirs « liminaux », mascotte dévoyée** | Iconographie saturée [C]. | Partir d'un objet banal propre à l'univers du jeu et le charger de sens par l'usage. |
| **Jauge de santé mentale affichée** | Chiffre un état qui devrait rester incertain [C]. | Altérer discrètement les règles ou le texte ; ne rien afficher. |
| **Fausses pistes sans suite** | « all the clues lead nowhere » [S, *Buckshot Roulette*]. | Chaque détail cryptique renvoie à quelque chose, même si tout n'est pas résolu. |

### C3. Leçons « one shot » : n'être vécu qu'une fois

1. **Distinguer irréversibilité narrative et fragilité de session.** La première est désirable : un choix ne se reprend pas. La seconde est une faute : perdre sa progression parce que le téléphone a sonné. *Blue Prince* (« Needs a Save Button, Full Stop! ») et *Clickolding* le paient dans leurs avis [S]. Règle : **l'état est enregistré à chaque geste, et il n'existe aucun moyen de revenir en arrière.** Les deux à la fois.
2. **Fermer et rouvrir fait partie de l'œuvre.** *Anatomy* se ferme seul et revient changé ; *OneShot* fait de la fermeture un sommeil suivi d'un rêve [S]. Une PWA sera fermée des dizaines de fois : chaque retour peut être accueilli (durée d'absence, heure, état laissé).
3. **Le jeu se souvient et le dit.** L'altération permanente d'*Undertale* [S] marque parce qu'elle est *constatée par les personnages*. Une persistance que personne ne commente est invisible.
4. **Après la fin, pas de « Nouvelle partie ».** *OneShot* laisse une note dans les documents du joueur [S]. Équivalent pour une application : après le dénouement, elle devient une **relique**, un état final habitable (un objet, une phrase, une table vide), et non un menu.
5. **La remise à zéro, si elle existe, a un prix dans la fiction.** *Undertale* la fait payer [S]. Ne pas l'offrir du tout est défendable ; l'offrir gratuitement annule tout le reste.
6. **Lucidité technique.** Sur le web, un joueur peut effacer les données du site. L'irréversibilité est donc un *contrat*, pas un verrou. Concevoir pour celui qui joue le jeu, sans chercher à punir celui qui triche.
7. **Annoncer le contrat sans divulguer.** *Inscryption* se joue « à l'aveugle » de l'avis même de ses admirateurs, mais sa fiche jugée trompeuse nourrit ses avis négatifs [S]. Dire d'emblée : la durée, le fait qu'on ne joue qu'une fois, le besoin d'un casque, la nature des contenus. Les avertissements de *Doki Doki Literature Club!* ont été sous-estimés par des joueurs vulnérables [S] : les formuler sérieusement.
8. **Le premier acte ne peut pas être lent.** *Doki Doki* se permet une longue mise en place parce qu'il est gratuit et précédé de sa réputation [S pour le reproche]. Un one shot mobile doit installer son étrangeté dans les deux premières minutes.
9. **Ni arbre de fins, ni chasse aux secrets.** L'absence de suivi des fins et la répétition sont reprochées à *The Stanley Parable* [S]. Dans un one shot, la variabilité sert à ce que **chaque joueur ait la sienne**, pas à ce qu'un joueur les voie toutes. Il faut que la partie vécue se suffise.
10. **Une fin à la hauteur.** Fins faibles ou abruptes : *Slay the Princess*, *Iron Lung*, *Obra Dinn*, *Hob's Barrow*, *No Players Online* [S]. Quand on ne joue qu'une fois, la fin *est* le souvenir. Lui réserver une part disproportionnée de l'effort.
11. **La brièveté se justifie par la densité.** Le grief « trop court pour le prix » accompagne presque tous les formats courts [S]. Réponse : prix modeste ou gratuité, et aucune minute de remplissage.

### C4. Leçons « jeu de table face à un adversaire incarné »

**Ce qui rend le face-à-face prenant**

- **La table est le monde.** Tout ce qui compte est posé dessus et visible d'un coup d'œil. Pas de HUD : les vies sont des objets, les règles sont un objet.
- **On apprend en jouant, de la bouche de l'adversaire.** Le reproche fait à *Liar's Bar* de ne pas expliquer ses jeux [S] et à *The Shrouded Isle* de n'avoir aucun tutoriel [S] montre le coût de l'omission. Faire de l'explication une scène : la façon dont un personnage enseigne en dit long sur lui.
- **Probabilités visibles, ordre caché.** Le joueur doit pouvoir calculer, puis hésiter (pattern 4).
- **Les objets sont des verbes.** Chaque objet de la table est une action singulière, peu nombreuse, à l'effet lisible ; la presse loue ce système chez *Buckshot Roulette* [S].
- **Le tour de l'autre est du spectacle.** Le regarder réfléchir, hésiter, tricher. Mais ce spectacle doit s'abréger : la lenteur est le premier reproche fait à *Buckshot Roulette* [S].
- **Une respiration hors de la partie.** Se lever de la table (*Inscryption*), recevoir une visite (*Cosmic Wheel*) : la tension ne tient pas trois heures sans relâche.

**Comment l'adversaire devient un personnage**

1. Il **réagit à votre façon de jouer**, pas seulement au résultat : prudence, audace, lenteur. Sur un écran tactile, le temps d'hésitation et les gestes annulés sont mesurables.
2. Il a des **« tells »** : des signes discrets, constants, que le joueur apprend à lire. C'est le moyen de retrouver en solo le plaisir de *Liar's Bar*. Lire le personnage devient la vraie progression, et la connaissance qu'on en a remplace les points d'expérience.
3. Il a un **rituel** et des **manies** : une façon de battre, de poser, de se taire.
4. Il **ne se répète pas.** Le défaut de *Hand of Fate* est la répétition des événements [S]. Mieux vaut cent répliques dites une fois que vingt dites cinq fois.
5. Il **peut perdre**, et sa défaite révèle quelque chose. Un adversaire invincible est un décor.
6. Il **change les règles** à des moments choisis. C'est la version saine de la « rupture » : l'accumulation de règles (*Papers, Please*) dans un jeu qui reste le même.
7. Sa **tricherie est décelable**. Le soupçon que le Dealer « sait » nourrit des avis négatifs [S]. Si un personnage triche, cela doit pouvoir se découvrir et se retourner contre lui (*Card Shark* fait de la triche le cœur du jeu [S]).

**Durée et lisibilité**

- Une manche : deux à cinq minutes. Une séance : dix à vingt minutes. Une partie de *Buckshot Roulette* se boucle en un quart d'heure [C] ; au-delà d'une heure sur la même boucle, les avis parlent d'« exercice de statistiques » [S].
- Sur 1 à 3 heures, il faut donc **plusieurs adversaires ou plusieurs états du même**, chacun déplaçant la règle. *Slay the Princess* obtient cette variété avec un seul personnage métamorphosé par le joueur [S].
- État de la table lisible en une seconde ; un seul point d'attention à la fois ; jamais d'information décisive dans un coin sombre (grief relevé sur *Iron Lung* : des repères « black on black » [S]).
- Ne pas abandonner le jeu de table en cours de route : c'est la leçon conjointe d'*Inscryption* et de *Cosmic Wheel* [S].

### C5. Leçons de post-mortems et de conférences

**Avertissement :** aucune conférence n'a été visionnée. Ce qui suit vient des **résumés** de GDC Vault et des sections « Development » de Wikipédia. Ce sont des indices, pas des comptes rendus.

| Auteur, source | Ce que dit la source [S] | Leçon retenue |
|---|---|---|
| **Daniel Mullins**, *Inscryption* — GDC 1027609, WP | Un prototype de jam de dix minutes devenu une expérience de quatorze heures « after several twists and turns » ; style visuel conçu pour mêler 3D du domaine public et pièces commandées ; les autres « Scrybes » pensés comme des champions d'arène à thème. Pour *Pony Island* : peu d'instructions, mais des interfaces familières. | Prototyper le face-à-face en quelques jours. Choisir une direction artistique qui *absorbe* des ressources hétérogènes. L'étrangeté s'appuie sur du familier. |
| **Mike Klubnika**, *Buckshot Roulette* — WP seulement | Développeur seul, moteur Godot, bande-son composée par lui ; influences *Half-Life*, *Silent Hill*, *Postal 2* ; sortie d'abord sur itch.io. | Une seule idée, exécutée entièrement par une main : cohérence. Aucune conférence trouvée. |
| **Lucas Pope**, *Obra Dinn* — WP | Le style d'abord, le jeu ensuite ; lisibilité et mal des transports corrigés ; une démo aux morts désordonnées a dérouté, d'où les chapitres et le registre ; tableurs pour garantir les chaînes de déduction ; le récit a pris le plus de temps. | Tester tôt avec des inconnus ; la structure vient des tests. Tenir un tableau des dépendances logiques. |
| **Black Tabby Games**, *Slay the Princess* — WP ; GDC 1027639 (*Scarlet Hollow*) | Projet voulu court et peu coûteux ; illustrations de la démo faites en une semaine ; crayon choisi pour gagner du temps ; voix intérieures pour orienter le ressenti. Conférence : fins distinctes dont le sens reflète la manière de jouer, et « minor changes in dialogue and art » qui personnalisent une partie. | La contrainte de production est un outil de mise en scène. La personnalisation se joue dans les détails. |
| **Jon Ingold (inkle)** — GDC 1019346, 1021665 | *Sorcery!* sur iOS : deux personnes, six mois, « several thousand meaningful story-choices and no canned sequences », en misant sur les forces du texte (modularité, itération rapide). *80 Days* : devenu « a board-game, which narrates itself », le récit s'adaptant à l'état du jeu. | Le texte est le matériau le plus rentable sur mobile. Viser un jeu de table *qui se raconte* : le récit naît de l'état de la partie. |
| **Davey Wreden, William Pugh** — GDC 1020059, WP | Des choix sans défi peuvent rester expressifs ; la démo est une œuvre originale ; les testeurs étaient perdus devant un extrait sorti de son contexte. | Si l'on fait une démo, écrire une scène autonome qui ne divulgue rien. |
| **Sam Barlow** — GDC 1023430 | Écrire pour l'imagination du joueur. | Laisser des trous, volontairement. |
| **Alexis Kennedy** — GDC 1023346, 1025794 | Heuristiques pour proportionner l'effort à la conséquence ; *Cultist Simulator* assumé comme clivant, fait en moins d'un an pour moins de 200 000 $. | Peu de conséquences, mais visibles. Le clivage est un coût connu de l'opacité. |
| **Thomas Grip (Frictional)** — GDC 1014889 | Pour *Amnesia* : « We ended up removing fail-states and much of the challenge ». | La peur n'exige pas l'échec. Pertinent pour un one shot : perdre une manche peut faire avancer le récit. |
| **Jake Elliott, Tamas Kemenczy** — GDC 1018063 | *Kentucky Route Zero* a abandonné serrures et clés pour le mystère. | Soustraire des mécaniques. |
| **Graham Parkes** — GDC 1029123 | *Before Your Eyes* : sept ans de développement interrompu. | Une mécanique-thème forte ne garantit pas un calendrier. |
| **David Szymanski**, *Iron Lung* — WP | Idée venue d'un musée du Loch Ness ; l'image indirecte force l'interprétation. | L'incertitude perceptive se conçoit, elle ne s'improvise pas. |
| **Paweł Koźmiński**, *World of Horror* — WP | Jeu de plateau à cartes devenu jeu vidéo ; limites de Paint jugées inspirantes. | Un outil pauvre comme signature. |
| **Brian Clarke**, *The Mortuary Assistant* — WP | Les joueurs du prototype demandaient plus de simulation. | Publier un prototype pour apprendre ce que le public désire vraiment. |

### C6. Contraintes mobile et tactile (iPhone, iPad)

**Sessions**

- Séances réelles de 5 à 20 minutes, coupées sans préavis. Découper les 1 à 3 heures en scènes de 10 à 15 minutes, chacune close par une accroche.
- Reprise exacte, au geste près. Les griefs sur l'absence de sauvegarde [S] pèsent double sur mobile.
- Tout ce qui a été vu une fois s'accélère ou se passe (animations, texte lettre à lettre) [S, *Buckshot Roulette*, *Pony Island*].
- Le retour après une absence est une occasion d'écriture (C3, point 2).

**Lisibilité**

- Orientation portrait : la table en bas, sous le pouce ; l'adversaire en haut, face au regard. C'est la disposition d'une vraie table.
- Corps de texte généreux, jamais de texte dans un décor [S, *Stories Untold* : « More of a vision test than a game »]. Répliques de deux à trois lignes : la verbosité est reprochée même sur grand écran [S].
- Noir et blanc ou bichromie à fort contraste : lisible en plein jour, économe, et l'obscurité reste un choix (*Obra Dinn*, *World of Horror*, *Critters for Sale*). Tester la lisibilité à luminosité réduite.
- La typographie comme voix de personnage (*Pentiment*), presque gratuite en web.
- Réglages : désactivation des flashs et des effets, taille du texte, avertissement de photosensibilité [S, *Pony Island*, *Lorelei*].

**Une main, un doigt**

- Cibles larges, dans la moitié basse de l'écran. Pas de saisie clavier libre [S, *Stories Untold*].
- Verbes tactiles expressifs : poser, retourner, glisser vers l'autre, **maintenir** (et relâcher comme décision), hésiter. Le maintien du doigt est l'équivalent fiable du clignement de *Before Your Eyes*, sans caméra ni autorisation.
- Capteurs (caméra, micro, mouvement) : frictions d'autorisation et problèmes de fiabilité [S, lunettes et calibrage sur *Before Your Eyes*]. Jamais sans repli, et de préférence jamais.
- Les jeux à dextérité chronométrée frustrent déjà à la souris [S, *Card Shark*] : sur tactile, privilégier la décision au réflexe.

**Audio**

- Le son porte la moitié de la peur (*Silent Hill 2*, *Iron Lung*, *Darkwood*), mais un téléphone est souvent muet. Concevoir une expérience **complète sans le son** (sous-titres, signes visuels pour toute information sonore), et **meilleure avec un casque**, recommandé dès l'ouverture.
- Le silence est un matériau (Yamaoka [S]) : peu de sons, choisis.
- Voix : le doublage intégral a servi *Slay the Princess* [S], son absence est reprochée à *Clickolding* [S], et les voix générées par IA sont le premier grief fait à *Liar's Bar* [S]. Soit de vraies voix, soit un parti pris assumé de texte et de sons non verbaux. Pas d'entre-deux.
- Points techniques à faire vérifier par l'équipe [C] : sur iOS, le son ne démarre qu'après un geste de l'utilisateur ; le commutateur silencieux peut couper l'audio web ; l'API de vibration n'est pas disponible dans Safari ; le stockage d'un site non installé sur l'écran d'accueil peut être purgé après quelques jours sans visite, ce qui touche directement la persistance.

**Ce que le format permet et que les jeux étudiés n'ont pas**

- L'objet est tenu dans la main, près du visage, souvent seul et le soir : c'est déjà un face-à-face.
- L'heure et la date réelles, la durée entre deux visites, sont des données vraies et non intrusives.
- Références utiles : *Iron Lung* a été porté sur Android fin 2025 [S] ; *Sorcery!* a montré qu'un jeu de texte pouvait réussir sur iPad [S, résumé GDC].

### C7. Tableau final : idées transposables, classées par valeur

Chaque idée est formulée pour une œuvre originale. « Inspirée par » désigne une source de réflexion, non un modèle à reproduire.

| Rang | Idée | Inspirée par | Valeur | Coût, risque | Note PWA |
|---|---|---|---|---|---|
| **A1** | Un adversaire-meneur qui enseigne les règles, commente le jeu du joueur, se souvient et ne répète jamais une réplique | *Inscryption*, *Hand of Fate*, *Stanley Parable* | ★★★★★ | Volume d'écriture ; la répétition tue le personnage | Texte et sons brefs suffisent |
| **A2** | Un jeu de table inventé, explicable en deux minutes, à **risque informé** (probabilités visibles, ordre caché) | *Buckshot Roulette* | ★★★★★ | Équilibrage ; éviter la roulette russe elle-même | Manches de 2 à 5 minutes |
| **A3** | Des personnages à **« tells » apprenables** : lire l'autre est la progression | *Liar's Bar*, *Who's Lila?*, *Obra Dinn* | ★★★★★ | Réglage fin, tests avec des inconnus | Micro-animations, délais, typographie |
| **A4** | La table comme interface unique : vies, règles et carnet sont des objets posés ; aucun HUD | *Inscryption*, *Papers, Please*, *Obra Dinn* | ★★★★★ | Lisibilité en portrait | Table en bas, visage en haut |
| **A5** | **Irréversibilité narrative et sauvegarde à chaque geste** : rien ne se perd, rien ne se reprend | *Undertale*, *OneShot* ; contre-exemples *Blue Prince*, *Clickolding* | ★★★★★ | Faible ; dépend de la durabilité du stockage | Vérifier la purge du stockage iOS |
| **A6** | Après la fin, l'application devient une **relique**, pas un menu | *OneShot*, *Undertale* | ★★★★☆ | Faible | L'icône reste sur l'écran d'accueil : s'en servir |
| **A7** | Attitudes et dénouement décidés par les **comportements implicites** (hésitations, ordre des gestes, ce qu'on regarde) | *Silent Hill 2*, *Undertale* | ★★★★☆ | Risque d'invisibilité : le faire constater par un personnage | Le tactile mesure bien l'hésitation |
| **A8** | **Le retour comme événement** : fermer, rouvrir, durée d'absence, heure réelle | *Anatomy*, *OneShot* | ★★★★☆ | Rester sobre ; aucun faux plantage | Propre au format |
| **A9** | Image pauvre, son riche, et un seul instant « trop net » | *FAITH*, *The Last Door*, *Iron Lung*, *Silent Hill 2* | ★★★★☆ | Doit fonctionner sans le son | Casque recommandé, sous-titres |
| **A10** | Les règles s'accumulent et l'adversaire les modifie à des moments choisis, **sans changer de jeu** | *Papers, Please*, *Inscryption* (acte I), *Card Shark* | ★★★★☆ | Charge cognitive | Une règle nouvelle par séance |
| **B1** | Le joueur **fabrique un objet du rite** qui lui revient plus tard, chargé de sens | *Cosmic Wheel Sisterhood*, *Inscryption* | ★★★★☆ | Interface de création | Gestes simples d'assemblage |
| **B2** | Un rituel manuel répété pendant que l'étrange s'installe ; le geste mute | *Mortuary Assistant*, *Arctic Eggs* | ★★★★☆ | Usure si le geste ne change pas | Gestes tactiles plaisants |
| **B3** | Une respiration hors de la partie : quitter la table des yeux, examiner la pièce | *Inscryption* | ★★★☆☆ | Contenu supplémentaire | Un écran, quelques objets |
| **B4** | Répondre par un geste ou une tenue (maintenir, relâcher, retourner) plutôt que par un texte | *Who's Lila?*, *Before Your Eyes* | ★★★☆☆ | Ambiguïté à doser | Sans capteur |
| **B5** | Un carnet tenu par le joueur, validé **par lots** | *Obra Dinn* | ★★★☆☆ | Seulement s'il y a déduction | Saisie par choix, pas au clavier |
| **B6** | Une défaite qui fait avancer le récit au lieu de renvoyer en arrière | *Disco Elysium*, *Amnesia* (résumé GDC) | ★★★★☆ | Écriture des branches d'échec | Indispensable au one shot |
| **B7** | Une conséquence qui « rappelle » plus tard | *Home Safety Hotline* | ★★★☆☆ | Faible | Au retour d'absence |
| **B8** | Voir par procuration : une image différée, dégradée, à interpréter | *Iron Lung* | ★★★☆☆ | Lisibilité | Image fixe, peu coûteuse |
| **B9** | Voix intérieures non fiables qui s'ajoutent au fil de la partie | *Disco Elysium*, *Slay the Princess*, *Milk…* | ★★★☆☆ | Verbosité | Répliques d'une ligne |
| **B10** | Un folklore précis et local plutôt qu'un occultisme générique | *Mundaun*, *Black Book*, *Detention* | ★★★☆☆ | Recherche documentaire | — |
| **C1** | La typographie comme voix de personnage | *Pentiment* | ★★★☆☆ | Très faible | Poids des polices à surveiller |
| **C2** | Montage par coupes franches, ordre non chronologique | *Paratopic*, *Mouthwashing* | ★★☆☆☆ | Confusion | Convient aux séances courtes |
| **C3** | Voix de synthèse ancienne pour ce qui n'est pas humain | *FAITH* | ★★☆☆☆ | Peut agacer (reproche fait à *Milk…* [S]) | À doser |
| **C4** | Une démo qui est une scène autonome | *The Stanley Parable* | ★★☆☆☆ | Coût de production | Une URL suffit à la diffuser |
| **C5** | ARG ou énigmes hors de l'application | *Inscryption*, *No Players Online* | ★☆☆☆☆ | Élevé ; risque de tout expliquer | Déconseillé |
| **✗** | Rupture de genre en cours de route ; faux virus ; roulette russe ; contenu IA non déclaré | — | — | Premiers motifs d'avis négatifs [S] | À proscrire |

---

## Annexe — Relevé brut des avis Steam (14 décembre 2026)

Toutes langues, tous types d'achat (`language=all`, `purchase_type=all`). Pourcentage calculé : positifs ÷ (positifs + négatifs). Les deux dernières lignes n'ont pas été analysées dans l'étude.

| Jeu | appid | Positifs | Négatifs | % positifs |
|---|---|---|---|---|
| Inscryption | 1092790 | 146 397 | 4 833 | 96,8 % |
| Buckshot Roulette | 2835570 | 124 427 | 6 528 | 95,0 % |
| Liar's Bar | 3097560 | 50 821 | 6 018 | 89,4 % |
| The Hex | 510420 | 5 352 | 335 | 94,1 % |
| Pony Island | 405640 | 19 065 | 1 091 | 94,6 % |
| The Shrouded Isle | 501320 | 1 082 | 458 | 70,3 % |
| Stories Untold | 558420 | 4 856 | 762 | 86,4 % |
| No Players Online | 2701800 | 602 | 121 | 83,3 % |
| The Mortuary Assistant | 1295920 | 8 190 | 733 | 91,8 % |
| Darkwood | 274520 | 24 339 | 1 335 | 94,8 % |
| SILENT HILL 2 (remake 2024) | 2124490 | 65 390 | 3 800 | 94,5 % |
| FAITH: The Unholy Trinity | 1179080 | 8 822 | 495 | 94,7 % |
| Iron Lung | 1846170 | 10 552 | 964 | 91,6 % |
| WORLD OF HORROR | 913740 | 9 014 | 1 012 | 89,9 % |
| The Stanley Parable | 221910 | 42 455 | 3 468 | 92,4 % |
| The Stanley Parable: Ultra Deluxe | 1703340 | 34 449 | 2 171 | 94,1 % |
| Slay the Princess - The Pristine Cut | 1989270 | 35 050 | 1 256 | 96,5 % |
| The Cosmic Wheel Sisterhood | 1340480 | 6 120 | 453 | 93,1 % |
| Return of the Obra Dinn | 653530 | 34 940 | 1 215 | 96,6 % |
| OneShot | 420530 | 65 377 | 1 176 | 98,2 % |
| OneShot: World Machine Edition | 2915460 | 6 051 | 91 | 98,5 % |
| Undertale | 391540 | 338 427 | 12 222 | 96,5 % |
| Doki Doki Literature Club! | 698780 | 227 085 | 8 219 | 96,5 % |
| Doki Doki Literature Club Plus! | 1388880 | 32 821 | 1 001 | 97,0 % |
| Before Your Eyes | 1082430 | 24 367 | 527 | 97,9 % |
| Hand of Fate | 266510 | 9 543 | 1 164 | 89,1 % |
| Hand of Fate 2 | 456670 | 4 928 | 922 | 84,2 % |
| Card Shark | 1371720 | 2 994 | 339 | 89,8 % |
| Who's Lila? | 1697700 | 3 777 | 239 | 94,0 % |
| Milk inside a bag of milk inside a bag of milk | 1392820 | 33 650 | 1 273 | 96,4 % |
| Critters for Sale | 1078420 | 1 860 | 115 | 94,2 % |
| Paratopic | 897030 | 1 632 | 601 | 73,1 % |
| Hypnospace Outlaw | 844590 | 5 477 | 197 | 96,5 % |
| Her Story | 368370 | 9 365 | 1 123 | 89,3 % |
| IMMORTALITY | 1350200 | 1 715 | 336 | 83,6 % |
| Kentucky Route Zero | 231200 | 3 604 | 902 | 80,0 % |
| Pentiment | 1205520 | 9 676 | 506 | 95,0 % |
| Cultist Simulator | 718670 | 11 552 | 2 892 | 80,0 % |
| Papers, Please | 239030 | 78 981 | 2 190 | 97,3 % |
| Death and Taxes | 1166290 | 7 471 | 1 251 | 85,7 % |
| Disco Elysium | 632470 | 123 674 | 9 967 | 92,5 % |
| SIGNALIS | 1262350 | 34 798 | 1 240 | 96,6 % |
| Mundaun | 720350 | 1 443 | 105 | 93,2 % |
| Saturnalia | 916350 | 128 | 17 | 88,3 % |
| The Excavation of Hob's Barrow | 1182310 | 3 224 | 287 | 91,8 % |
| Black Book | 1138660 | 6 313 | 541 | 92,1 % |
| Home Safety Hotline | 2357910 | 2 766 | 276 | 90,9 % |
| Killer Frequency | 1903620 | 5 990 | 461 | 92,9 % |
| Mouthwashing | 2475490 | 38 104 | 1 966 | 95,1 % |
| CLICKOLDING | 3011440 | 1 508 | 335 | 81,8 % |
| Arctic Eggs | 2763670 | 6 221 | 300 | 95,4 % |
| Lorelei and the Laser Eyes | 2008920 | 3 226 | 217 | 93,7 % |
| Blue Prince | 1569580 | 18 243 | 2 923 | 86,2 % |
| Detention | 555220 | 11 429 | 515 | 95,7 % |
| The Last Door CE | 284390 | 2 357 | 135 | 94,6 % |
| Growing My Grandpa! | 1986880 | 536 | 7 | 98,7 % |
| Sunless Sea | 304650 | 7 976 | 1 634 | 83,0 % |
| Dread X Collection | 1296510 | 514 | 143 | 78,2 % |
| How Fish Is Made | 1854430 | 5 535 | 291 | 95,0 % |
| Tiny Bunny | 1421250 | 28 011 | 5 322 | 84,0 % |
| Yomawari: Night Alone | 477870 | 1 784 | 592 | 75,1 % |

---

## Sources consultées (14 décembre 2026)

### Steam (store.steampowered.com)

- Recherche des identifiants : `https://store.steampowered.com/api/storesearch/?term=<nom>&l=english&cc=US` (62 requêtes, une par titre).
- Totaux d'avis, pour les 61 identifiants de l'annexe : `https://store.steampowered.com/ajaxappreviews/<appid>?json=1&language=all&num_per_page=0&filter=all&review_type=all&purchase_type=all`
- Avis négatifs, pour les mêmes 61 identifiants : `https://store.steampowered.com/ajaxappreviews/<appid>?json=1&language=english&num_per_page=40&filter=all&review_type=negative&purchase_type=all&day_range=365`. Lus pour 56 identifiants, en ne retenant que les avis les plus soutenus (non lus : *The Last Door*, *Growing My Grandpa!*, *Tiny Bunny*, *Yomawari*, *OneShot: World Machine Edition*).
- Avis positifs (30 par jeu, mêmes paramètres avec `review_type=positive`) pour 6 identifiants : 1092790, 2835570, 3097560, 1340480, 1989270, 1846170.
- Fiches boutique : `https://store.steampowered.com/api/appdetails?appids=<appid>&l=english&cc=US` pour 2835570, 3097560, 558420, 274520, 501320, 1340480, 698780, 2701800, 1846170, 420530.

### Wikipédia en anglais (en.wikipedia.org, via l'API `action=query&prop=extracts`)

**Pages obtenues et lues** (sections Gameplay, Development ou Reception) : Inscryption · Buckshot Roulette · Liar's Bar · The Hex (video game) · Pony Island · No Players Online · The Mortuary Assistant · Silent Hill 2 · Faith: The Unholy Trinity · Iron Lung (video game) · World of Horror · Anatomy (video game) · The Stanley Parable · Slay the Princess · The Cosmic Wheel Sisterhood · Return of the Obra Dinn · OneShot · Undertale (lecture partielle) · Before Your Eyes · Hand of Fate (video game) · Card Shark · Who's Lila? · Mouthwashing (video game) · Clickolding · Home Safety Hotline · Critters for Sale · Paratopic · Immortality (video game) · Arctic Eggs.

**Pages obtenues mais non exploitées** (téléchargées, non lues faute de temps ; les fiches correspondantes sont donc marquées [C] pour leur contenu) : Black Book (video game) · Cultist Simulator · Daniel Mullins · Death and Taxes (video game) · Detention (video game) · Devotion (video game) · Killer Frequency · Kitty Horrorshow · Lorelei and the Laser Eyes · Milk Inside a Bag of Milk Inside a Bag of Milk · Mundaun · Papers, Please · Pentiment (video game) · Saturnalia (video game) · Signalis · Sunless Sea · The Excavation of Hob's Barrow.

### GDC Vault (gdcvault.com) — résumés de session uniquement

Recherche : `https://gdcvault.com/browse?keyword=<mot-clé>`. Pages lues :

- `https://gdcvault.com/play/1027609/` et `/1027845/` — *Sacrifices Were Made: The 'Inscryption' Post-Mortem* (Daniel Mullins)
- `https://gdcvault.com/play/1027639/` — *Making Player Choices Feel like They Matter in Your Narrative* (Tony Howard-Arias, Black Tabby Games ; porte sur *Scarlet Hollow*)
- `https://gdcvault.com/play/1020059/` — *The Stanley Parable: A Negotiation* (William Pugh, Davey Wreden)
- `https://gdcvault.com/play/1027048/` — *'Disco Elysium': Meaningless Choices and Impractical Advice* (Justin Keenan)
- `https://gdcvault.com/play/1023430/` — *Making 'Her Story'* (Sam Barlow)
- `https://gdcvault.com/play/1028936/` — *An 'IMMORTALITY' Project* (Sam Barlow)
- `https://gdcvault.com/play/1021665/` — *80 DAYS Post-mortem: Letting the Game Tell the Story* (Jon Ingold)
- `https://gdcvault.com/play/1019346/` — *A World from Words: Highly Interactive Stories with Text* (Jon Ingold)
- `https://gdcvault.com/play/1018063/` — *Designing for Mystery in Kentucky Route Zero* (Jake Elliott, Tamas Kemenczy)
- `https://gdcvault.com/play/1025794/` — *'Cultist Simulator': Designing an Experimental Game for Commercial Success* (Alexis Kennedy)
- `https://gdcvault.com/play/1023346/` — *Choice, Consequence and Complicity* (Alexis Kennedy)
- `https://gdcvault.com/play/1029123/` — *Learning From Loss: Designing the Experimental Narrative of 'Before Your Eyes'* (Graham Parkes)
- `https://gdcvault.com/play/1014889/` — *Evoking Emotions and Achieving Success by Breaking All the Rules* (Thomas Grip, *Amnesia*)
- Lues mais non utilisées dans l'analyse : `/1015104/` (conférence de Telltale intitulée *The Hand of Fate*, sans rapport avec le jeu du même nom), `/1025187/`, `/1027045/`, `/1029048/`, `/1019694/`.

## Sources inaccessibles ou non consultées

- **itch.io : HTTP 429 à chaque tentative** (deux séries espacées). Adresses essayées : `mikeklubnika.itch.io/buckshot-roulette`, `kittyhorrorshow.itch.io/anatomy`, `papercookies.itch.io/no-players-online`, `mrdrnose.itch.io/votv`, `yames.itch.io/discover-my-body`. L'adresse `danielmullins.itch.io/sacrifices-must-be-made`, supposée et non vérifiée, a répondu 404. Conséquence : aucune donnée de joueurs pour *Anatomy*, les jeux de Yames et *Voices of the Void*.
- **Wikipédia, pages en échec (HTTP 429 malgré plusieurs essais espacés)** : Darkwood · Stories Untold · The Shrouded Isle · Doki Doki Literature Club! · Her Story · Hypnospace Outlaw · Kentucky Route Zero · Disco Elysium · Blue Prince (video game) · Voices of the Void.
- **Steam** : l'adresse `/appreviews/<appid>?json=1` redirige (302) vers l'accueil ; une fenêtre `day_range` supérieure à 365 jours a provoqué une erreur 500. Les avis négatifs « de tous les temps » n'ont donc pas été obtenus.
- **GDC Vault** : aucune vidéo ni diaporama visionné. Recherches sans résultat pertinent pour : « Slay the Princess », « Buckshot Roulette », « Klubnika », « Lucas Pope », « Doki Doki », « Hypnospace », « Pentiment », « Darkwood », « Signalis », « Mouthwashing », « Blue Prince », « Pony Island », « Deconstructeam », « World of Horror », « Szymanski », « Abby Howard ». Le seul résultat pour « Obra Dinn » est une conférence d'un tiers qui cite le jeu.
- **Non consultés** : gamedeveloper.com (refusé par le proxy, non testé conformément à la consigne), YouTube, Reddit, Metacritic, OpenCritic, presse spécialisée. Les notes Metacritic ou OpenCritic mentionnées dans ce document sont celles que rapporte Wikipédia.
- **archive.org** : non sollicité par mes scripts. Le journal du proxy a signalé pendant la session des refus (403) vers des nœuds de données `*.us.archive.org` et `*.ca.archive.org`, pour des requêtes qui ne venaient pas de mes scripts ; je n'ai pas cherché à le vérifier.
- **Jeux non vérifiables sur Steam** : *Silent Hill 2* original (2001), *Anatomy*, *Devotion*, *Voices of the Void*, *Discover My Body*.

### Ce qui reste à vérifier avant de s'appuyer dessus

1. Tout ce qui est marqué **[C]** : détail des règles (*Inscryption*, *Buckshot Roulette*, *Liar's Bar*), contenu des épisodes (*Stories Untold*), déroulé de *Doki Doki Literature Club!*, comportement de la version 2014 de *OneShot*, noms de studios et dates non confirmés par une source lue.
2. Les propos de développeurs et de critiques cités **via Wikipédia** : à relire dans les entretiens d'origine.
3. Les chiffres de vente (*Buckshot Roulette*, *Slay the Princess*) : rapportés par Wikipédia, non recoupés.
4. Les points techniques iOS de la section C6 : mémoire de l'analyste, à confronter à la documentation technique du projet.
5. Les conférences GDC : seuls les résumés ont été lus ; leur contenu réel peut nuancer les leçons de la section C5.
