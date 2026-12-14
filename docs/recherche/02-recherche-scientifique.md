# 02 — Dossier de recherche scientifique

> Projet : cryptic-horror-pwa (horreur psychologique narrative, PWA mobile, expérience unique de 1 à 3 h, face-à-face autour d'un jeu de cartes fictif à information incomplète, bluff/déduction, sons procéduraux).
> Rédigé le 14/12/2026. **Sans révélation narrative.** Bibliographie détaillée : `bibliographie-scientifique.md` (même dossier).

## 0. Mode d'emploi

Le dossier contient 54 fiches (A : 23, B : 10, C : 8 et une note, D : 7, E : 6), une synthèse en 15 principes, une liste d'idées reçues et un protocole de playtest.

### 0.1 Trois catégories de sources (à ne pas confondre)

| Étiquette | Signification | Ce qu'on peut en tirer |
|---|---|---|
| **[ÉTUDE EMPIRIQUE]** | Expérience, étude de terrain, enquête, méta-analyse, réplication | Un résultat observé, dans les limites de son échantillon et de son protocole |
| **[MODÈLE/THÉORIE]** | Cadre théorique, modèle formel, revue de synthèse | Un vocabulaire et des hypothèses testables, **pas** une preuve |
| **[OUVRAGE/ESSAI]** | Livre, chapitre, essai de design ou de game studies | Des concepts et des observations de praticiens, sans valeur de démonstration |

Étiquettes complémentaires : **[CONTESTÉ]** (résultats contradictoires ou débat ouvert), **[NON RÉPLIQUÉ]** (échec de réplication documenté), **[MÉTA-ANALYSE]**, **[REVUE]**.

### 0.2 Niveau de lecture réel pendant cette session

Chaque fiche indique ce qui a réellement été lu :
- **Texte intégral (extraits)** : texte en libre accès récupéré via PubMed Central, sections consultées par recherche ciblée (pas de lecture linéaire complète).
- **Résumé** : résumé de l'éditeur lu via OpenAlex, PubMed, Crossref ou la page Springer.
- **Métadonnées seulement** : existence, auteurs, titre, revue et DOI vérifiés, contenu **non lu** en session. Dans ce cas, la description du contenu repose sur la connaissance générale de la littérature et est signalée comme telle ; elle doit être relue sur le texte avant toute citation publique.

### 0.3 Méthode et limites d'accès

- Vérification d'existence par Crossref (requêtes bibliographiques) et OpenAlex (notices et résumés) : 240 DOI contrôlés, tous retrouvés dans OpenAlex, dont 234 avec une notice Crossref (les 6 autres sont signalés « OpenAlex » seul dans la bibliographie) ; PubMed/PMC (résumés ; 14 textes intégraux récupérés, dont 13 exploités), page Springer (4 résumés), Wikipedia (complément pour quelques chapitres non indexés).
- Hôtes **inaccessibles** depuis l'environnement : `linkinghub.elsevier.com` (refus du proxy), `www.sciencedirect.com` (HTTP 403 sur les pages de résumé), `dl.acm.org` (403), `web.mit.edu`, `mitpress.mit.edu`, `users.cs.northwestern.edu` (non résolus). L'API Wikipedia a limité le débit après quelques requêtes.
- Conséquence : plusieurs classiques Elsevier (Zillmann 1975, Brewer & Lichtenstein 1982, Gilovich et al. 1985, Jennett et al. 2008, Northover et al. 2017, Alaybek et al. 2022, Rapoport et al. 1997) ne sont vérifiés qu'au niveau des métadonnées. Les tailles d'échantillon ne sont données que lorsqu'elles figurent dans un résumé ou un texte lu.
- Aucun résultat n'a été inventé ou complété de mémoire sans signalement. Quand un chiffre vient de la mémoire générale de la littérature, il n'est pas donné.

### 0.4 Statut des références fournies par le commanditaire

| Référence demandée | Statut | Remarque |
|---|---|---|
| Lehne & Koelsch, « Toward a general psychological model of tension and suspense », Frontiers in Psychology, 2015 | **Conforme** | 6:79, DOI 10.3389/fpsyg.2015.00079. Texte intégral consulté. |
| Green & Brock, transport narratif, JPSP 2000 | **Conforme** | « The role of transportation in the persuasiveness of public narratives », 79(5), 701–721. |
| Busselle & Bilandzic 2008 (Communication Theory) et 2009 (Media Psychology) | **Conforme** | 2008 : modèle théorique ; 2009 : échelle « Measuring Narrative Engagement ». |
| Jenkins, « Game Design as Narrative Architecture », 2004, dans *First Person* (MIT Press) | **Partiellement vérifiable** | Le chapitre n'est indexé ni dans Crossref ni dans OpenAlex. Le livre est attesté (recension Choice, DOI 10.5860/choice.42-0713) et la référence du chapitre apparaît dans Wikipedia. Texte non accessible (hôtes MIT bloqués). |
| Deci & Ryan, autodétermination (2000) | **Conforme, deux articles distincts** | Ryan & Deci 2000, *American Psychologist* 55(1) ; Deci & Ryan 2000, *Psychological Inquiry* 11(4). Préciser lequel on cite. |
| Ryan, Rigby & Przybylski 2006 | **Conforme** | *Motivation and Emotion* 30, DOI 10.1007/s11031-006-9051-8. |
| Csikszentmihalyi, *Flow* | **Attesté, sans DOI** | Notice OpenAlex (1990, Harper) et recensions indexées. Ouvrage grand public, non lu en session. |
| « The Underwood Project: A Virtual Environment for Eliciting Ambiguous Threat » | **Conforme, précisions** | McCall, Schofield, Halgarth, Blyth, Laycock & Palombo ; *Behavior Research Methods* 55(8), 4002–4017 ; mis en ligne en 2022, volume daté 2023. |

Écarts relevés sur les pistes suggérées (champs A à E) :
- Zillmann, Hay & Bryant 1975 : le titre exact est « The effect of suspense and its resolution on the appreciation of **dramatic presentations** » (et non « children's stories »).
- Kuhn, « A simplified two-person poker » : cité partout « 1950 », mais la notice Crossref du volume (*Contributions to the Theory of Games*, vol. I, Princeton) est datée 1951.
- Mori : l'essai de 1970 n'est vérifié que par sa traduction autorisée de 2012 (IEEE Robotics & Automation Magazine).
- Zeigarnik 1927 : notice OpenAlex seulement (pas de DOI vérifié). La méta-analyse de 2025 conclut à l'absence d'avantage mnésique général (voir B5).
- Hunicke, LeBlanc & Zubek 2004 (MDA), Perron 2004 (« Sign of a Threat »), Tandy & Lawrence 1998, Hunicke & Chapman 2004 : attestés **uniquement** par des citations Wikipedia. Voir la liste « non vérifiées » de la bibliographie.
- Elias, Garfield & Gutschera, *Characteristics of Games* : titre et contenu attestés par une recension indexée ; les noms d'auteurs n'ont pas pu être confirmés par une notice (page MIT Press inaccessible).
- Whitson & Galinsky 2008 : Crossref signale un *erratum* publié par *Science* en 2026 (DOI 10.1126/science.aeo7900), contenu non lu.

---

## A. Horreur, suspense, incertitude, perception

### A1 · [MODÈLE/THÉORIE] Lehne & Koelsch (2015) — modèle général de la tension et du suspense
*Frontiers in Psychology* 6:79. Lecture : texte intégral (extraits).
1. **Résultats établis** — Aucun résultat nouveau : c'est un article théorique. Il définit tension et suspense comme des états affectifs (a) liés à un conflit, une dissonance, une instabilité ou une incertitude, (b) créant un désir de résolution, (c) portant sur des événements émotionnellement significatifs, (d) reposant sur l'anticipation et la prédiction. Six composantes sont discutées : conflit/dissonance/instabilité ; incertitude ; attente/prédiction/anticipation ; signification émotionnelle de l'événement attendu ; absence de contrôle ; aspects temporels.
2. **Hypothèses proposées** — Les mêmes mécanismes sous-tendraient la tension en musique, au cinéma, en littérature et dans la vie courante. Une surprise qui retarde la résolution au lieu de la conclure augmenterait la tension (les auteurs écrivent que cela reste à vérifier).
3. **Limites** — Modèle non testé dans l'article. Les auteurs soulignent le manque d'études sur le lien entre durée du report de la résolution et tension, et le rôle non élucidé de l'incertitude (paradoxe du suspense). Rien sur le jeu interactif.
4. **Applications au jeu** — Grille de conception par manche : quel est l'enjeu significatif ? quelle instabilité est ouverte ? que peut prédire le joueur ? qu'est-ce qu'il ne contrôle pas ? combien de temps avant la résolution ? Une manche sans enjeu ou sans prédiction possible ne produira pas de tension selon ce cadre.
5. **Expérimentation** — Faire noter la tension en continu (curseur ou note à chaque pli) sur deux variantes d'une même manche : résolution immédiate contre résolution différée de 10 à 30 s. Comparer les courbes.

### A2 · [ÉTUDE EMPIRIQUE] Comisky & Bryant (1982) — incertitude de l'issue et attachement au héros ; Zillmann, Hay & Bryant (1975)
*Human Communication Research* 9(1), 49–58. Lecture : résumé (1982) ; métadonnées seulement (1975).
1. **Résultats établis** — Plan factoriel sur une séquence de poursuite audiovisuelle : 5 niveaux de chances perçues de survie du héros (0, 1, 25, 50, 100 sur 100) × 3 niveaux de disposition envers lui. Le suspense déclaré est maximal quand les chances perçues sont d'environ 1 sur 100, minimal quand l'issue paraît certaine dans un sens ou l'autre ; il augmente avec la disposition positive envers le protagoniste. Pas de différence selon le sexe.
2. **Hypothèses proposées** — Le suspense dépendrait davantage de la crainte d'une issue redoutée probable que de l'incertitude maximale (50/50). Cette lecture « dispositionnelle » est celle de Zillmann.
3. **Limites** — Un seul stimulus filmé, spectateurs passifs, mesure auto-déclarée, taille d'échantillon non indiquée dans le résumé. Étude ancienne, réplication directe non trouvée. Zillmann et al. 1975 n'a pas été lu ; Lehne & Koelsch le citent pour une accélération cardiaque pendant un récit à suspense.
4. **Applications au jeu** — Ne pas viser l'équilibre parfait à chaque manche : les situations « presque perdues mais pas tout à fait » seraient les plus tendues. Construire d'abord l'attachement à ce qui est en jeu (le joueur lui-même, un personnage), sinon l'incertitude ne suffit pas.
5. **Expérimentation** — Test A/B sur une manche clé : probabilité de victoire affichée ou inférable d'environ 50 % contre environ 10–20 %. Mesurer suspense déclaré et envie de continuer.

### A3 · [MODÈLE/THÉORIE] Brewer & Lichtenstein (1982) — théorie structurale-affective des récits
*Journal of Pragmatics* 6, 473–486. Lecture : métadonnées seulement ; tests ultérieurs lus en résumé (Knobloch et al. 2004).
1. **Résultats établis** — La théorie elle-même n'a pas été relue en session. Un test indépendant lu en résumé (Knobloch, Patzig, Mende & Hastall 2004, trois études) montre qu'une structure linéaire produit plus de suspense, qu'une structure « inversée » (issue donnée d'abord) produit plus de curiosité, et que ces deux dimensions se mesurent séparément.
2. **Hypothèses proposées** — Selon la présentation habituelle de la théorie : l'ordre dans lequel le discours livre les événements détermine l'affect. Suspense = événement déclencheur connu, issue retardée. Curiosité = le lecteur sait qu'une information manque. Surprise = information cachée à l'insu du lecteur puis révélée.
3. **Limites** — Textes courts, lecteurs et non joueurs. La généralisation à un récit dont l'ordre dépend des actions du joueur n'est pas démontrée.
4. **Applications au jeu** — Trois outils distincts à doser : (a) suspense par manche (l'enjeu est posé, l'issue tarde) ; (b) curiosité de fond (le joueur sait qu'il lui manque une règle, une identité, un passé) ; (c) surprises rares (une règle cachée se révèle). Tenir un tableau des « informations dues » au joueur.
5. **Expérimentation** — Deux ordres de révélation d'un même élément narratif (annoncé puis expliqué, ou révélé sans annonce) ; mesurer curiosité et suspense par items séparés, comme dans Knobloch et al.

### A4 · [ÉTUDE EMPIRIQUE] [CONTESTÉ] Gerrig (1989) et Delatorre et al. (2018) — le paradoxe du suspense
*Journal of Memory and Language* 28(6), 633–648 ; *Frontiers in Psychology* 9:1392. Lecture : résumés (texte intégral partiel pour 2018).
1. **Résultats établis** — Gerrig, trois expériences : un court récit introduisant un obstacle à une issue historiquement connue ralentit ou dégrade la vérification de cette issue par les lecteurs ; l'effet disparaît quand le suspense est résolu. Delatorre et al. : des lecteurs connaissant la fin d'une histoire et des lecteurs ne la connaissant pas sont comparés (suspense déclaré et mesures physiologiques) ; les auteurs concluent que l'incertitude modifie la réponse émotionnelle, mais indépendamment et autrement que le suspense.
2. **Hypothèses proposées** — Le suspense pourrait subsister sans incertitude réelle (« suspense anomal »). Explications philosophiques concurrentes non tranchées : Yanal 1996, Smuts 2008 (frustration du désir d'agir).
3. **Limites** — Gerrig mesure des temps de vérification, pas un ressenti. Delatorre : un seul récit, taille d'échantillon non relevée. Le débat reste ouvert ; Lehne & Koelsch notent qu'une partie du suspense se perd bien à la répétition.
4. **Applications au jeu** — Une issue annoncée (« tu perdras la dernière manche ») ne tue pas forcément la tension si le chemin reste incertain et l'enjeu fort. Utile pour un jeu à expérience unique : on peut annoncer une menace sans la désamorcer.
5. **Expérimentation** — Version avec présage explicite d'une issue contre version sans présage ; mesurer tension pendant la manche concernée et satisfaction finale.

### A5 · [MODÈLE/THÉORIE] Ely, Frankel & Kamenica (2015) — « Suspense and Surprise »
*Journal of Political Economy* 123(1), 215–260. Lecture : résumé.
1. **Résultats établis** — Modèle mathématique, pas de données. Définitions formelles pour un public bayésien : une période a d'autant plus de **suspense** que la variance des croyances de la période suivante est grande ; d'autant plus de **surprise** que la croyance actuelle s'écarte de la précédente. Les auteurs dérivent la politique de révélation d'information qui maximise l'un ou l'autre, avec applications aux romans à énigme, casinos, jeux télévisés, sports.
2. **Hypothèses proposées** — Les gens tireraient une utilité de divertissement du suspense et de la surprise ainsi définis.
3. **Limites** — Public supposé rationnel et bayésien ; aucune validation psychologique dans l'article. Ne dit rien de la peur.
4. **Applications au jeu** — Outil de réglage directement calculable : simuler des parties, suivre la probabilité de victoire estimée après chaque carte, et vérifier que (a) chaque pli peut encore faire bouger fortement cette probabilité (suspense) et (b) les grands basculements restent rares (surprise). Éviter les manches décidées dès la donne.
5. **Expérimentation** — Calculer ces deux indices sur des journaux de parties de playtest et les corréler aux notes de tension données par les joueurs manche par manche.

### A6 · [MODÈLE/THÉORIE] Carleton (2016) ; Grupe & Nitschke (2013) — peur de l'inconnu et anticipation sous incertitude
*Journal of Anxiety Disorders* 41, 5–21 et 39, 30–43 ; *Nature Reviews Neuroscience* 14(7), 488–501. Lecture : résumés (texte intégral partiel pour Grupe & Nitschke).
1. **Résultats établis** — Ce sont des synthèses. Carleton avance, « de façon provocatrice » selon ses propres termes, que la peur de l'inconnu pourrait être une peur fondamentale, voire la peur fondamentale, sous-jacente à l'anxiété. Grupe & Nitschke relisent la neurobiologie de l'anxiété à travers l'incertitude et proposent un modèle (UAMA) à cinq processus de réponse à une menace future incertaine.
2. **Hypothèses proposées** — La peur de l'inconnu comme « peur unique » est une proposition théorique, pas un fait démontré. L'intolérance à l'incertitude (échelle IUS-12 de Carleton et al. 2007, deux facteurs) serait un trait transdiagnostique.
3. **Limites** — Littérature clinique, centrée sur l'anxiété pathologique ; pas de données sur la peur recherchée par plaisir. Forte variabilité individuelle : ce qui stimule un joueur peut en faire décrocher un autre.
4. **Applications au jeu** — Fonder l'horreur sur ce qui n'est pas montré ni expliqué (identité de l'adversaire, sens des cartes, conséquence d'une défaite) plutôt que sur des images choquantes. Prévoir que les joueurs très intolérants à l'incertitude auront besoin d'ancrages (règles stables, bilan de manche clair).
5. **Expérimentation** — Faire passer l'IUS-12 avant le playtest et examiner si elle prédit l'abandon, la peur déclarée et le plaisir.

### A7 · [ÉTUDE EMPIRIQUE] Grillon et al. (2004) ; de Berker et al. (2016) ; Bar-Anan, Wilson & Gilbert (2009) — l'imprévisible pèse plus que le prévisible
*Behavioral Neuroscience* 118(5), 916–924 ; *Nature Communications* 7:10996 ; *Emotion* 9(1), 123–127. Lecture : résumés (texte intégral partiel pour de Berker).
1. **Résultats établis** — Grillon : en attente d'un choc électrique, un contexte où le choc n'est pas signalé potentialise davantage le réflexe de sursaut qu'un contexte où il est signalé ; pas d'effet avec un stimulus moins aversif (souffle d'air). De Berker (45 sujets) : dans une tâche d'apprentissage probabiliste avec chocs, le stress subjectif, le diamètre pupillaire et la conductance cutanée suivent l'incertitude « irréductible » estimée par un modèle bayésien. Bar-Anan (4 études) : entretenir un sentiment de « ne pas savoir » pendant un extrait de film intensifie les réactions affectives, positives comme négatives.
2. **Hypothèses proposées** — L'imprévisibilité produirait une anxiété soutenue, distincte de la peur brève déclenchée par un signal ; l'incertitude serait un amplificateur d'affect dans les deux sens.
3. **Limites** — Menaces réelles (chocs) en laboratoire : la transposition à une menace fictive sur téléphone est une extrapolation. Chez Grillon, l'effet exige un stimulus assez aversif. Échantillons modestes.
4. **Applications au jeu** — Alterner des menaces signalées (peur brève, lisible) et des périodes où quelque chose peut arriver sans signal (tension de fond). Ne pas rendre l'aléa total : de Berker montre que le stress suit l'incertitude que le joueur ne peut pas réduire, donc la part de déduction doit rester réelle.
5. **Expérimentation** — Même événement sonore inquiétant, précédé ou non d'un signe annonciateur ; comparer tension déclarée entre les deux versions et, si disponible, fréquence cardiaque par montre connectée.

### A8 · [ÉTUDE EMPIRIQUE] Grillon et al. (1997) — l'obscurité facilite le sursaut
*Biological Psychiatry* 42(6), 453–460. Lecture : résumé.
1. **Résultats établis** — Deux études de 25 sujets : le réflexe de sursaut acoustique est plus ample dans l'obscurité complète qu'à la lumière ; l'inhibition par pré-stimulus n'est pas modifiée. L'augmentation est corrélée à la peur du noir rapportée pour l'enfance.
2. **Hypothèses proposées** — L'effet viendrait d'un changement d'état affectif plutôt que d'une attention accrue au canal auditif (interprétation des auteurs).
3. **Limites** — Petits échantillons, obscurité totale en laboratoire, mesure réflexe. Rien ne garantit l'effet avec un écran lumineux tenu en main.
4. **Applications au jeu** — Recommander de jouer dans le noir avec un casque ; interface très sombre, luminosité de scène qui baisse dans les moments de menace. Un son bref aura plus d'effet dans ces passages.
5. **Expérimentation** — Playtest en pièce éclairée contre pièce sombre (consigne donnée aux testeurs) ; comparer peur déclarée et immersion (IEQ).

### A9 · [ÉTUDE EMPIRIQUE] McCall et al. (2022) — The Underwood Project : menace ambiguë sans menace concrète
*Behavior Research Methods* 55(8), 4002–4017. Lecture : texte intégral (extraits).
1. **Résultats établis** — Un monde virtuel sur écran d'ordinateur, sans aucune menace concrète, construit à partir de la recherche en psychologie et de principes de conception de jeux, est perçu comme inquiétant et imprévisible. Les réponses subjectives et physiologiques (fréquence cardiaque) montent et descendent avec la présentation d'indices d'ambiance ambigus. Trois échantillons d'environ 50 personnes recrutées chacun ; l'un teste une musique de film d'horreur en fond, un autre le rôle du contrôle de la navigation.
2. **Hypothèses proposées** — Analyses exploratoires : l'expérience de menace ambiguë influencerait la mémoire du monde et de son récit. L'effet serait transposable en réalité virtuelle.
3. **Limites** — Les auteurs notent que la familiarité avec l'horreur peut amplifier ou réduire la réponse. Les effets mémoire sont exploratoires. Écran de bureau, exploration 3D : pas un jeu de cartes sur mobile.
4. **Applications au jeu** — Confirme qu'on peut installer un sentiment de danger croissant sans jamais montrer la menace, par des indices d'ambiance (sons, lumière, détails du décor) organisés en arc narratif avec retour au calme. C'est le modèle le plus proche de notre projet.
5. **Expérimentation** — Reprendre le protocole : notes « inquiétant », « imprévisible », « effrayant » par scène, plus un test de reconnaissance d'éléments du décor en fin de session pour voir ce que les joueurs retiennent.

### A10 · [ÉTUDE EMPIRIQUE] Andersen et al. (2020) — « Playing With Fear » : la peur « juste assez »
*Psychological Science* 31(12), 1497–1510. Lecture : résumé et extraits du texte intégral.
1. **Résultats établis** — Étude de terrain dans une maison hantée commerciale, 110 visiteurs de 12 à 57 ans équipés de cardiofréquencemètres, filmés aux points de frayeur, questionnaires répétés. Le plaisir suit une courbe en U inversé en fonction de la peur déclarée. La peur croît linéairement avec les fluctuations cardiaques de grande amplitude ; le plaisir suit un U inversé avec les fluctuations de petite amplitude.
2. **Hypothèses proposées** — Le plaisir de l'horreur récréative tiendrait à un écart « ni trop faible ni trop fort » par rapport à l'état habituel.
3. **Limites** — 18 participants sur 110 exclus ; un seul lieu ; les auteurs disent ne pas savoir si le résultat s'étend aux films, livres ou jeux. Expérience physique et sociale, très différente d'un jeu solitaire sur téléphone.
4. **Applications au jeu** — Il existe une zone de peur optimale, différente selon les personnes. Prévoir des respirations et, si possible, un réglage d'intensité (ou une adaptation discrète) plutôt qu'une montée continue.
5. **Expérimentation** — Demander peur et plaisir (0–9) à 6 à 8 points fixes de la session ; tracer plaisir en fonction de peur et chercher le sommet de la courbe pour notre public.

### A11 · [ÉTUDE EMPIRIQUE] Clasen, Kjeldgaard-Christiansen & Johnson (2020) ; Scrivner et al. (2021, 2023) — qui aime l'horreur et pourquoi
*Evolutionary Behavioral Sciences* 14(3), 213–230 ; *Personality and Individual Differences* 168, 110397 ; *Journal of Media Psychology* 35(2), 87–98. Lecture : résumés.
1. **Résultats établis** — Enquête en ligne (n = 1 070) : la recherche de sensations et le trait intellect/imagination prédisent le goût pour l'horreur ; les personnes croyant davantage au paranormal préfèrent l'horreur surnaturelle. Scrivner 2021 (n = 310, pendant la pandémie) : les amateurs d'horreur déclarent une meilleure résilience psychologique. Scrivner 2023 (n = 256 puis n = 258 visiteurs d'une maison hantée) : trois profils retrouvés dans les deux échantillons (« Adrenaline Junkies », « White Knucklers », « Dark Copers »), qui rapportent des bénéfices différents.
2. **Hypothèses proposées** — Théorie de la « simulation de menace » : l'horreur servirait d'entraînement émotionnel. Les données sont compatibles avec cette idée mais ne la démontrent pas (corrélations).
3. **Limites** — Auto-déclarations, échantillons de volontaires, pas de causalité. Le lien horreur → résilience peut être inversé ou dû à un trait commun.
4. **Applications au jeu** — Trois attentes à servir : sensations fortes, dépassement de soi, exploration de thèmes sombres. Une horreur psychologique cryptique vise surtout les deuxième et troisième profils : soigner le sens et l'après-coup, pas seulement les pics.
5. **Expérimentation** — Classer les testeurs avec quelques items de motivation, puis comparer leur appréciation par profil.

### A12 · [ÉTUDE EMPIRIQUE] Lynch & Martins (2015) — la peur dans les jeux vidéo ; [OUVRAGE/ESSAI] Perron (2018)
*Journal of Broadcasting & Electronic Media* 59(2), 298–317 ; Bloomsbury Academic. Lecture : résumé ; notice éditeur.
1. **Résultats établis** — Enquête auprès de 269 étudiants : plus de la moitié rapportent une peur induite par un jeu vidéo. Sexe, recherche de sensations et empathie sont liés au plaisir, à la consommation et à la fréquence de ces expériences. L'interactivité et le réalisme de présentation prédisent la peur.
2. **Hypothèses proposées** — L'interactivité renforcerait la peur par rapport aux médias passifs. Perron propose une histoire et une théorie de l'horreur vidéoludique (monographie, non lue).
3. **Limites** — Rétrospectif, étudiants d'un seul pays, pas de mesure pendant le jeu.
4. **Applications au jeu** — Le joueur doit **agir** au moment où il a peur (jouer une carte, répondre) : c'est ce qui distingue notre média. Le « réalisme » pertinent ici est la crédibilité du face-à-face, pas le photoréalisme.
5. **Expérimentation** — Comparer une séquence regardée (cinématique) à la même séquence où le joueur doit jouer une carte sous contrainte de temps.

### A13 · [REVUE] Martin (2019) — revue des réponses psychologiques aux films d'horreur
*Frontiers in Psychology* 10:2298. Lecture : résumé et extraits du texte intégral.
1. **Résultats établis** — Synthèse de la littérature empirique : (1) faible empathie et faible propension à la peur associées à plus de plaisir ; (2) relation positive mais inconstante entre recherche de sensations et goût pour l'horreur ; (3) les hommes recherchent et apprécient davantage l'horreur ; (4) sensibilité au dégoût et anxiété pourraient expliquer cette différence ; (5) et (6) résultats développementaux sur l'enfant.
2. **Hypothèses proposées** — Les mécanismes (catharsis, transfert d'excitation, simulation) restent des explications concurrentes.
3. **Limites** — L'auteur souligne l'hétérogénéité des stimuli, les disparités de méthode, les petits échantillons et le manque d'études interculturelles. Films, pas jeux.
4. **Applications au jeu** — Ne pas présumer d'un « joueur d'horreur type ». Limiter le dégoût graphique, qui rebute une partie du public sans servir l'horreur psychologique.
5. **Expérimentation** — Recruter des testeurs variés (genre, habitude du genre) et rapporter les résultats par sous-groupe.

### A14 · [OUVRAGE/ESSAI] Mori (1970/2012) et [ÉTUDE EMPIRIQUE] Mathur & Reichling (2016), Kätsyri et al. (2015), Diel et al. (2021), Tinwell et al. (2010) — vallée de l'étrange
*IEEE Robotics & Automation Magazine* 19(2), 98–100 ; *Cognition* 146, 22–32 ; *Frontiers in Psychology* 6:390 ; *ACM THRI* 11(1) ; *Journal of Gaming & Virtual Worlds* 2(1), 3–25. Lecture : résumés (texte intégral partiel pour Kätsyri).
1. **Résultats établis** — Mori : essai spéculatif, sans données. Mathur & Reichling : une vallée apparaît dans les notes d'amabilité de 80 visages de robots réels et dans la confiance accordée lors d'un jeu d'investissement. Kätsyri (revue) : pas de soutien constant à l'hypothèse naïve ni à l'effet du mouvement ; bon soutien à l'hypothèse d'**incohérence perceptive** (traits humains et artificiels mélangés). Diel (méta-analyse) : effet global important (g de Hedges = 1,01), le plus fort pour les visages déformés (g = 1,46). Tinwell (N = 100) : l'étrangeté d'un personnage virtuel est corrélée à une voix peu humaine, à une expression faciale peu humaine et à une mauvaise synchronisation labiale ; les personnages les moins synchronisés sont jugés les plus effrayants.
2. **Hypothèses proposées** — Les explications (évitement des pathogènes, confusion de catégorie, rappel de la mort) restent débattues ; Mathur & Reichling ne trouvent pas que la confusion de catégorie médie l'effet.
3. **Limites** — La vallée n'apparaît que dans des conditions précises ; forte dépendance aux stimuli. Tinwell est corrélationnel et sert à formuler des hypothèses.
4. **Applications au jeu** — Pour un adversaire dérangeant : mélanger des niveaux de réalisme incohérents (regard très humain dans un visage stylisé, voix légèrement désynchronisée, micro-déformations) plutôt que viser le monstrueux. À l'inverse, si un personnage doit inspirer confiance, garder un style homogène.
5. **Expérimentation** — Montrer trois versions du visage de l'adversaire (cohérent stylisé, cohérent réaliste, incohérent) et mesurer malaise, confiance et envie de continuer.

### A15 · [ÉTUDE EMPIRIQUE] [CONTESTÉ] von Grünau & Anston (1995) ; Mareschal, Calder & Clifford (2013) ; « watching eyes » (Bateson et al. 2006 ; Northover et al. 2017 ; Dear et al. 2019)
*Perception* 24(11), 1297–1313 ; *Current Biology* 23(8), 717–721 ; *Biology Letters* 2(3), 412–414 ; *Evolution and Human Behavior* 38, 144–153 et 40(3), 269–280. Lecture : résumés (Northover : métadonnées seulement).
1. **Résultats établis** — Un regard direct est détecté plus vite et avec moins d'erreurs parmi des regards détournés (recherche visuelle, yeux réalistes ou schématiques). Quand l'information visuelle est dégradée (bruit ajouté aux yeux), tous les participants perçoivent le regard comme davantage dirigé vers eux. Bateson : dans une salle de pause, une image d'yeux près d'une caisse de confiance s'accompagne de paiements près de trois fois plus élevés.
2. **Hypothèses proposées** — Il existerait un a priori « on me regarde » (Mareschal). Le regard direct déclencherait un traitement auto-référentiel (Conty et al. 2016, proposition théorique ; Senju & Johnson 2009, modèle hypothétique de voie rapide).
3. **Limites** — L'effet des « yeux qui surveillent » sur le comportement est **contesté** : deux méta-analyses de Northover et al. concluent, d'après leur titre, à l'absence d'effet sur la générosité, alors que Dear et al. (15 expériences, 2 035 participants) trouvent une réduction de 35 % des comportements antisociaux. La « sensation d'être observé » en tant que telle n'est pas mesurée dans ces études.
4. **Applications au jeu** — Solide : un regard direct capte l'attention, et un regard peu lisible (pénombre, yeux partiellement masqués) sera spontanément interprété comme tourné vers le joueur. Moins solide : compter sur de simples images d'yeux pour modifier le comportement du joueur.
5. **Expérimentation** — Adversaire aux yeux nets contre yeux dans l'ombre ; demander « à quel point vous sentiez-vous observé ? » et suivre le temps de décision.

### A16 · [MODÈLE/THÉORIE] Loewenstein (1994) ; Kidd & Hayden (2015) et [ÉTUDE EMPIRIQUE] Kang et al. (2009) — curiosité et manque d'information
*Psychological Bulletin* 116(1), 75–98 ; *Neuron* 88(3), 449–460 ; *Psychological Science* 20(8), 963–973. Lecture : résumés.
1. **Résultats établis** — Kang et al. : la curiosité déclarée devant des questions de culture générale est corrélée à l'activité du noyau caudé (IRMf) ; dans une étude comportementale, les sujets dépensent plus de ressources rares (jetons, temps d'attente) pour obtenir les réponses qui les intriguent ; une curiosité plus forte est corrélée à un meilleur rappel des réponses surprenantes une à deux semaines plus tard.
2. **Hypothèses proposées** — Loewenstein : la curiosité serait une privation induite par la perception d'un écart entre ce qu'on sait et ce qu'on veut savoir ; elle serait intense, passagère, et décevante une fois satisfaite. Kidd & Hayden proposent d'étudier les motivations de la recherche d'information plutôt que de définir la curiosité.
3. **Limites** — Théorie de l'écart d'information peu formalisée ; Kang et al. utilisent des questions de quiz, pas un récit. Corrélations.
4. **Applications au jeu** — Pour qu'il y ait curiosité, le joueur doit **savoir qu'il lui manque quelque chose** : montrer la carte face cachée, le symbole non expliqué, la règle à moitié énoncée. Faire payer l'information (un pli sacrifié, un risque) lui donne de la valeur. Prévoir que la réponse déçoit souvent : enchaîner sur une nouvelle question.
5. **Expérimentation** — Proposer d'échanger un avantage de jeu contre une révélation ; le taux d'acceptation mesure la curiosité de façon comportementale.

### A17 · [ÉTUDE EMPIRIQUE] Hsee & Ruan (2016) ; Oosterwijk (2017) — curiosité pour le négatif
*Psychological Science* 27(5), 659–666 ; *PLoS ONE* 12(7), e0178399. Lecture : résumés (texte intégral partiel pour Oosterwijk).
1. **Résultats établis** — Hsee & Ruan, quatre expériences : des personnes placées devant une incertitude s'exposent à des stimuli aversifs (jusqu'à des chocs électriques) sans bénéfice apparent, pour lever l'incertitude. Oosterwijk, trois études (53 étudiants dans la première) : sur la base d'un bref indice, les participants choisissent de voir des images négatives à contenu social plus souvent que des images neutres ; les images de blessure physique ou de menace naturelle sont choisies dans environ 35 % des essais.
2. **Hypothèses proposées** — Il existerait un désir de résoudre l'incertitude indépendant des conséquences attendues (« effet Pandore »).
3. **Limites** — Tâches de laboratoire courtes ; échantillons étudiants. Le lien avec la curiosité morbide comme trait (échelle de Scrivner 2021) n'est pas testé ici.
4. **Applications au jeu** — Les « boîtes de Pandore » fonctionnent : offrir au joueur la possibilité de regarder ce qu'il vaudrait mieux ne pas voir (retourner une carte interdite, écouter un enregistrement) et lui en faire porter la responsabilité.
5. **Expérimentation** — Compter la proportion de joueurs qui ouvrent un élément explicitement annoncé comme désagréable et sans gain de jeu.

### A18 · [ÉTUDE EMPIRIQUE] Cahill & McGaugh (1995) — l'activation émotionnelle renforce la mémoire
*Consciousness and Cognition* 4(4), 410–421. Lecture : résumé.
1. **Résultats établis** — Deux expériences : les mêmes diapositives sont accompagnées d'un récit neutre ou d'un récit émotionnellement activant. Le groupe « récit activant » rapporte une réaction émotionnelle plus forte et retient mieux l'histoire et les images, surtout pour la phase où survient le passage émotionnel. Les images étant identiques, la différence ne vient pas du matériel.
2. **Hypothèses proposées** — Rôle de l'amygdale et des hormones de stress dans cette consolidation (développé par les mêmes auteurs en 1998, article de synthèse).
3. **Limites** — La mémoire émotionnelle est plus vive mais pas nécessairement plus exacte (Talarico & Rubin 2003, titre explicite, non lu en détail). Les détails périphériques peuvent être moins bien retenus.
4. **Applications au jeu** — Placer les informations narratives que le joueur doit retenir **au moment** des pics émotionnels, et au centre de la scène, pas en marge. Ne pas confier un indice crucial à un détail périphérique d'une scène effrayante.
5. **Expérimentation** — Questionnaire de rappel à 24–48 h : quels moments, quelles phrases, quelles cartes ? Croiser avec les pics de tension déclarés.

### A19 · [ÉTUDE EMPIRIQUE] Kahneman et al. (1993) ; Fredrickson & Kahneman (1993) ; Gutwin et al. (2016) — règle pic-fin
*Psychological Science* 4(6), 401–405 ; *JPSP* 65(1), 45–55 ; actes CHI 2016. Lecture : résumés. Méta-analyse Alaybek et al. 2022 : métadonnées seulement.
1. **Résultats établis** — Main plongée 60 s dans une eau à 14 °C, ou 60 s puis 30 s de plus avec remontée à 15 °C : une majorité préfère répéter l'essai long, pourtant plus douloureux au total. Fredrickson & Kahneman (32 puis 96 sujets, extraits de films) : la durée pèse très peu dans l'évaluation rétrospective. Gutwin et al., trois jeux occasionnels : le souvenir de la **difficulté** suit nettement le pic et la fin ; pour le plaisir et l'envie de rejouer, les résultats sont variables, parfois significatifs, jamais contraires.
2. **Hypothèses proposées** — L'évaluation d'un épisode serait une moyenne pondérée d'« instantanés », dominée par le pire (ou le meilleur) moment et par la fin.
3. **Limites** — Épisodes courts et simples. Pour le plaisir de jeu, l'effet n'est pas robuste chez Gutwin. Une méta-analyse existe (Alaybek et al. 2022, avec corrigendum 2024) mais n'a pas pu être lue.
4. **Applications au jeu** — Investir en priorité dans le moment le plus intense et dans les cinq dernières minutes. Une session de 1 à 3 h peut contenir des longueurs sans ruiner le souvenir, pas une fin ratée.
5. **Expérimentation** — Deux fins de qualité inégale sur le même corps de jeu ; mesurer l'appréciation globale et la recommandation le lendemain.

### A20 · [ÉTUDE EMPIRIQUE] Langer (1975) ; Stefan & David (2013) — illusion de contrôle
*JPSP* 32(2), 311–328 ; *Journal of Applied Social Psychology* 43(2), 377–386. Lecture : résumés.
1. **Résultats établis** — Langer, six études : dans des situations de pur hasard, des éléments propres aux situations d'habileté (choisir soi-même son billet, familiarité, entraînement, implication, adversaire qui paraît nerveux lors d'un tirage de cartes) augmentent la confiance dans le succès. Méta-analyse de Stefan & David : taille d'effet moyenne pondérée de 0,62 (IC 95 % : 0,49–0,75).
2. **Hypothèses proposées** — Le besoin de maîtrise conduirait à confondre hasard et habileté.
3. **Limites** — Forte hétérogénéité des mesures selon la méta-analyse, qui suggère des phénomènes de nature différente sous la même étiquette. Mesures de confiance plus que de comportement.
4. **Applications au jeu** — Laisser le joueur couper, choisir, retourner lui-même les cartes renforce son sentiment de maîtrise même là où l'aléa décide. Un adversaire qui affiche de l'assurance ou de la nervosité modifie la confiance du joueur : levier de mise en scène. Usage honnête : ne pas présenter comme un choix déterminant ce qui ne l'est pas sur la durée (voir E3).
5. **Expérimentation** — Tirage automatique contre tirage déclenché par un geste du joueur ; mesurer la confiance avant résolution et l'attribution de l'issue (hasard ou habileté).

### A21 · [MODÈLE/THÉORIE] Cohen (2001) ; [OUVRAGE/ESSAI] Horton & Wohl (1956) ; [ÉTUDE EMPIRIQUE] Hartmann & Goldhoorn (2011) — identification et relation parasociale
*Mass Communication & Society* 4(3), 245–264 ; *Psychiatry* 19(3), 215–229 ; *Journal of Communication* 61(6), 1104–1121. Lecture : résumés (Horton & Wohl : métadonnées).
1. **Résultats établis** — Hartmann & Goldhoorn (N = 198, plan 2 × 2) : un présentateur qui s'adresse au spectateur par le corps (regard, orientation) et par la parole produit une expérience parasociale plus intense, elle-même liée à plus de plaisir.
2. **Hypothèses proposées** — Cohen distingue l'identification (adopter la perspective du personnage) des autres réactions (affinité, relation parasociale) et en dérive des hypothèses. Horton & Wohl décrivent l'« intimité à distance » avec les figures médiatiques.
3. **Limites** — Cohen et Horton & Wohl sont conceptuels. Hartmann & Goldhoorn portent sur la télévision, avec un personnage bienveillant.
4. **Applications au jeu** — Dans un face-à-face, le joueur n'a pas d'avatar : la relation dominante est parasociale, avec l'adversaire. Adresse directe (regard caméra, tutoiement, réactions aux coups du joueur) pour l'intensifier.
5. **Expérimentation** — Adversaire qui commente les coups du joueur contre adversaire muet ; mesurer l'attachement, la présence sociale et l'envie de « lui répondre ».

### A22 · [MÉTA-ANALYSE] Bond & DePaulo (2006) ; Hartwig & Bond (2011) — on détecte mal le mensonge
*Personality and Social Psychology Review* 10(3), 214–234 ; *Psychological Bulletin* 137(4), 643–659. Lecture : résumés.
1. **Résultats établis** — Synthèse de 206 documents et 24 483 juges : 54 % de jugements vérité/mensonge corrects en moyenne, 47 % des mensonges repérés, 61 % des vérités reconnues. Les mensonges entendus sont mieux détectés que les mensonges vus. Hartwig & Bond : les gens ne se fient pas à de mauvais indices ; ce sont les indices comportementaux du mensonge qui sont faibles.
2. **Hypothèses proposées** — Un biais de vérité par défaut (Levine 2014, théorie) ; un double standard dans l'évaluation de la tromperie.
3. **Limites** — Mensonges à faible enjeu, juges non entraînés, contexte verbal. Le bluff aux cartes est un cas particulier ; une étude suggère que les mouvements de bras de joueurs de poker professionnels informent sur leur main (Slepian et al. 2013, métadonnées seulement).
4. **Applications au jeu** — Les joueurs **croiront** lire l'adversaire bien mieux qu'ils ne le font. Un « tell » doit donc être nettement plus marqué que dans la réalité pour être perçu, et les indices sonores (voix, souffle) seront plus efficaces que les indices visuels. Décider en conception si chaque indice est fiable, trompeur ou aléatoire.
5. **Expérimentation** — Journaliser les prédictions du joueur (« bluffe-t-il ? ») et les comparer à la vérité du jeu ; viser un taux de réussite nettement au-dessus de 54 % si l'on veut que la lecture soit une compétence, autour de 50 % si l'on veut entretenir le doute.

### A23 · [ÉTUDE EMPIRIQUE] [NON RÉPLIQUÉ] Festinger & Carlsmith (1959) ; Vaidis et al. (2024) — dissonance cognitive
*Journal of Abnormal and Social Psychology* 58(2), 203–210 ; *Advances in Methods and Practices in Psychological Science* 7(1). Lecture : résumés.
1. **Résultats établis** — Réplication multi-laboratoires du paradigme de soumission induite (39 laboratoires, 19 pays, N = 4 898) : **pas** de différence d'attitude entre rédaction contre-attitudinale sous choix élevé et sous choix faible, ce qui était l'hypothèse centrale. En revanche, rédiger un texte contre-attitudinal change l'attitude par rapport à un texte neutre.
2. **Hypothèses proposées** — Festinger : un acte contraire à ses opinions, peu justifié de l'extérieur, pousserait à modifier ses opinions. Les auteurs de la réplication disent que leurs résultats mettent en question la robustesse de ce paradigme comme preuve de la dissonance ; deux commentaires parus la même année dans la même revue discutent ce résultat (non lus).
3. **Limites** — Une réplication ne réfute pas toute la théorie, mais interdit de présenter l'effet du « libre choix » comme acquis.
4. **Applications au jeu** — Ne pas bâtir une mécanique sur l'idée que « le joueur justifiera ce qu'on lui a fait choisir ». Ce qui tient : faire **agir** le joueur dans un sens (dire, écrire, jouer une carte) a plus d'effet que le lui montrer.
5. **Expérimentation** — Après un acte moralement ambigu, mesurer l'attitude envers cet acte selon qu'il a été choisi ou imposé ; ne rien présumer du résultat.

---

## B. Sciences cognitives : attention, biais, immersion, motivation

### B1 · [MODÈLE/THÉORIE] Sweller (1988) ; Eysenck et al. (2007) — charge cognitive et anxiété
*Cognitive Science* 12(2), 257–285 ; *Emotion* 7(2), 336–353. Lecture : résumés.
1. **Résultats établis** — Sweller : un modèle computationnel et des données expérimentales soutiennent l'idée que la résolution de problèmes par analyse moyens-fins mobilise une grande part de la capacité de traitement, qui n'est alors plus disponible pour apprendre des schémas. Eysenck et al. : article théorique (théorie du contrôle attentionnel).
2. **Hypothèses proposées** — Selon Eysenck, l'anxiété affaiblirait le contrôle attentionnel dirigé par les buts, renforcerait la capture par les stimuli, augmenterait l'attention portée aux menaces, et dégraderait l'efficience (effort nécessaire) plus que la performance finale, compensée par un surcroît d'effort.
3. **Limites** — La théorie de la charge cognitive vient de l'enseignement ; sa mesure est indirecte. La théorie du contrôle attentionnel concerne surtout l'anxiété-trait. Aucun des deux ne porte sur le jeu.
4. **Applications au jeu** — Un joueur inquiet a moins de ressources pour raisonner : ne pas introduire une règle nouvelle pendant un pic de peur. Enseigner les règles dans le calme, une à la fois ; réserver les moments de forte tension aux décisions que le joueur maîtrise déjà. À l'inverse, pousser volontairement la charge au moment d'un bluff rend l'erreur plausible et « méritée ».
5. **Expérimentation** — Mesurer taux d'erreurs de règle et temps de décision sur une même manche jouée avec et sans ambiance sonore menaçante.

### B2 · [ÉTUDE EMPIRIQUE] [NON RÉPLIQUÉ] Whitson & Galinsky (2008) ; van Elk & Lodder (2018) ; Liu et al. (2014) — motifs illusoires et paréidolie
*Science* 322(5898), 115–117 ; *Collabra: Psychology* 4(1) ; *Cortex* 53, 60–77. Lecture : résumés (texte intégral partiel pour Liu).
1. **Résultats établis** — Liu et al. : des participants à qui l'on fait croire que la moitié d'images de pur bruit contiennent un visage (ou une lettre) déclarent en voir dans 34 % (38 %) des cas ; l'aire fusiforme des visages droite répond spécifiquement quand ils « voient » un visage. Whitson & Galinsky, six expériences : le manque de contrôle augmenterait la perception de motifs illusoires. **Mais** van Elk & Lodder, sept expériences avec analyses bayésiennes : pas d'effet de la menace sur le contrôle ; leur ré-analyse d'une méta-analyse trouve un fort biais de publication et un effet faible.
2. **Hypothèses proposées** — Un besoin de structure motiverait l'apophénie. L'explication évolutionniste (coût asymétrique des erreurs ; modèle de Foster & Kokko 2009) est un modèle théorique.
3. **Limites** — La paréidolie induite par l'attente est établie ici dans une étude d'imagerie dont l'effectif n'a pas été relevé ; le lien causal « perte de contrôle → apophénie » ne doit pas être présenté comme démontré. Un erratum de l'article de 2008 a été publié en 2026 (non lu).
4. **Applications au jeu** — Levier fiable : la **suggestion**. Dire au joueur qu'il y a peut-être quelque chose dans le bruit (visuel ou sonore) suffit à ce qu'une partie d'entre eux le perçoive. Dos de cartes, grain de l'image, souffle sonore peuvent porter des formes à la limite du perceptible. Levier non fiable : priver le joueur de contrôle pour le rendre « paranoïaque ».
5. **Expérimentation** — Même texture de bruit avec ou sans phrase suggestive préalable ; compter les joueurs qui rapportent spontanément y avoir vu ou entendu quelque chose.

### B3 · [ÉTUDE EMPIRIQUE] [CONTESTÉ] Gilovich, Vallone & Tversky (1985) ; Miller & Sanjurjo (2018) ; Ayton & Fischer (2004) ; Croson & Sundali (2005) — main chaude et erreur du joueur
*Cognitive Psychology* 17, 295–314 ; *Econometrica* 86(6), 2019–2047 ; *Memory & Cognition* 32(8), 1369–1378 ; *Journal of Risk and Uncertainty* 30(3), 195–209. Lecture : résumés (1985 : métadonnées seulement).
1. **Résultats établis** — Ayton & Fischer : devant une roulette, les sujets attendent une alternance (récence négative, « erreur du joueur ») pour les résultats, et simultanément une continuation (récence positive) pour leurs propres réussites de prédiction. Croson & Sundali : dans des vidéos de joueurs de casino, les deux biais existent, faibles mais significatifs. Miller & Sanjurjo démontrent un biais statistique dans la mesure classique des séries ; une fois corrigé, les conclusions de l'étude canonique de 1985 (la « main chaude » serait une pure illusion) sont **inversées**.
2. **Hypothèses proposées** — On attendrait de l'alternance des mécanismes inanimés et des séries des performances humaines (Ayton & Fischer).
3. **Limites** — La « main chaude » n'est donc pas un sophisme établi. Les biais de casino sont de petite taille.
4. **Applications au jeu** — Les joueurs chercheront des séries dans un tirage aléatoire et prêteront à l'adversaire des « passes ». Deux options : (a) un hasard réel, que les joueurs jugeront parfois truqué ; (b) un adversaire dont le comportement présente réellement des séries exploitables, ce qui récompense la lecture. Dire clairement dans la fiction si les cartes « ont une mémoire ».
5. **Expérimentation** — Après une série de trois défaites, demander la probabilité estimée de gagner la manche suivante ; comparer à la probabilité réelle.

### B4 · [MODÈLE/THÉORIE] Kahneman & Tversky (1979) ; [ÉTUDE EMPIRIQUE] Ruggeri et al. (2020) ; [CONTESTÉ] Gal & Rucker (2018) — théorie des perspectives, aversion à la perte
*Econometrica* 47(2), 263 et suiv. ; *Nature Human Behaviour* 4(6), 622–633 ; *Journal of Consumer Psychology* 28(3), 497–516. Lecture : résumés.
1. **Résultats établis** — Réplication internationale (n = 4 098, 19 pays, 13 langues) des problèmes de choix de 1979 : 94 % des items répliqués, avec une certaine atténuation ; 12 contrastes théoriques sur 13 confirmés.
2. **Hypothèses proposées** — La valeur porte sur des gains et pertes relatifs à un point de référence ; la fonction de valeur est plus pentue pour les pertes ; les petites probabilités sont surpondérées.
3. **Limites** — Gal & Rucker contestent que « les pertes pèsent plus que les gains » soit un principe général et plaident pour une vision contextuelle. Les schémas de choix se répliquent ; l'ampleur et l'universalité de l'aversion à la perte restent débattues.
4. **Applications au jeu** — Cadrer les enjeux en pertes par rapport à un acquis (« tu as trois souvenirs, tu peux en perdre un ») devrait peser plus qu'un gain équivalent, sans garantie d'ampleur. Les événements rares et graves seront surestimés : une menace à 5 % suffit à colorer une manche.
5. **Expérimentation** — Même pari formulé en gain ou en perte ; mesurer le taux de prise de risque et la tension déclarée.

### B5 · [ÉTUDE EMPIRIQUE] [NON RÉPLIQUÉ] Zeigarnik (1927) ; Ghibellini & Meier (2025) ; Masicampo & Baumeister (2011) — tâches inachevées
Thèse de 1927 (notice OpenAlex) ; *Humanities and Social Sciences Communications* 12, 962 ; *JPSP* 101(4), 667–683. Lecture : résumés (1927 : métadonnées seulement).
1. **Résultats établis** — Méta-analyse de 2025 : **aucun avantage mnésique** global pour les tâches interrompues (effet Zeigarnik), mais une tendance générale à **reprendre** les tâches interrompues (effet Ovsiankina). Masicampo & Baumeister : les buts non atteints produisent des pensées intrusives, que la formulation d'un plan précis fait cesser.
2. **Hypothèses proposées** — L'effet Zeigarnik dépendrait de conditions (autorité de l'expérimentateur, implication) plus fréquentes autrefois, selon les auteurs de la méta-analyse.
3. **Limites** — L'effet Zeigarnik « manque de validité universelle » (formule des auteurs). Il ne faut pas écrire qu'« on retient mieux ce qui est inachevé ».
4. **Applications au jeu** — Ce qui tient : une manche interrompue donne envie d'être reprise. Un fil narratif laissé ouvert motive le retour, pas le souvenir. Dans une expérience en une séance, placer les pauses possibles **au milieu** d'une tension, pas après sa résolution.
5. **Expérimentation** — Proposer une pause à deux endroits (après résolution, en plein suspens) ; mesurer le taux et le délai de reprise.

### B6 · [ÉTUDE EMPIRIQUE] Brown & Cairns (2004) ; Jennett et al. (2008) ; Thompson, Nordin & Cairns (2012) — immersion
Actes CHI 2004 (résumés étendus), 1297–1300 ; *International Journal of Human-Computer Studies* 66(9), 641–661 ; actes BCS-HCI 2012. Lecture : résumés (Jennett : métadonnées seulement).
1. **Résultats établis** — Brown & Cairns, théorie ancrée à partir d'entretiens de joueurs : trois niveaux d'immersion (engagement, absorption, immersion totale). Thompson et al. : sur un même jeu, l'immersion mesurée est plus élevée sur iPad que sur iPod Touch. Jennett et al. est la source de l'Immersive Experience Questionnaire (IEQ).
2. **Hypothèses proposées** — Chaque niveau serait conditionné par la levée de barrières (accès, investissement, empathie, atmosphère), d'après la littérature ; ce point n'est pas détaillé dans le résumé lu. L'immersion serait un déplacement de l'attention et de la conscience du monde réel vers le jeu (synthèse de Cairns, Cox & Nordin 2014).
3. **Limites** — Étude qualitative sur peu de joueurs ; l'étude sur la taille d'écran compare deux appareils de 2012 et son effectif n'est pas indiqué dans le résumé. La « présence » de la réalité virtuelle (Slater 2009) est un concept distinct.
4. **Applications au jeu** — L'iPad devrait être plus immersif que l'iPhone : concevoir l'expérience de référence pour tablette et compenser sur téléphone (casque obligatoire, plein écran, pas d'interface parasite). Supprimer les barrières d'entrée : pas de compte, pas de tutoriel long, première interaction en quelques secondes.
5. **Expérimentation** — IEQ après une même séquence sur iPhone et sur iPad, avec et sans casque (plan 2 × 2).

### B7 · [MODÈLE/THÉORIE] Deci & Ryan (2000) ; [ÉTUDE EMPIRIQUE] Ryan, Rigby & Przybylski (2006) ; [REVUE] Tyack & Mekler (2020) — autodétermination
*Psychological Inquiry* 11(4), 227–268 ; *Motivation and Emotion* 30(4), 344–360 ; actes CHI 2020. Lecture : résumés (Deci & Ryan : métadonnées seulement).
1. **Résultats établis** — Ryan et al., quatre études : l'autonomie et la compétence perçues en jeu sont associées au plaisir, aux préférences et aux variations de bien-être avant/après ; elles sont liées au caractère intuitif des commandes et au sentiment de présence. Dans une communauté en ligne, autonomie, compétence et appartenance prédisent indépendamment le plaisir et l'intention de rejouer. Cet article est généralement cité comme la source du questionnaire PENS.
2. **Hypothèses proposées** — Trois besoins psychologiques fondamentaux (autonomie, compétence, appartenance) dont la satisfaction nourrirait la motivation intrinsèque.
3. **Limites** — Corrélations. Tyack & Mekler montrent que la recherche sur les jeux utilise surtout la théorie de façon descriptive, sans engager ses concepts centraux. Remarque de notre part : la théorie est peu adaptée aux expériences volontairement inconfortables.
4. **Applications au jeu** — Un jeu d'horreur **frustre** délibérément l'autonomie et la compétence par moments. Hypothèse de travail : le faire sur fond de compétence réelle (règles apprises, progrès sensible dans la lecture de l'adversaire), sinon l'impuissance devient simple ennui. Commandes immédiates et intuitives.
5. **Expérimentation** — PENS (compétence, autonomie, présence) après la première demi-heure et en fin de session ; repérer une chute de compétence perçue précédant les abandons.

### B8 · [OUVRAGE/ESSAI] Csikszentmihalyi (1990) ; [ÉTUDE EMPIRIQUE] Abuhamdeh et al. (2015), Klimmt et al. (2009), Lomas et al. (2017) — flow, incertitude de l'issue, suspense en jeu
*Motivation and Emotion* 39(1), 1–10 ; *CyberPsychology & Behavior* 12(1), 29–31 ; actes CHI 2017. Lecture : résumés (Csikszentmihalyi : métadonnées seulement).
1. **Résultats établis** — Abuhamdeh et al., deux études : dans un jeu compétitif à somme nulle, plus l'écart de score est serré, plus le plaisir est grand, effet médié par le suspense ; les joueurs choisissent de rejouer aux parties jugées à fort suspense plutôt qu'à celles qui leur donnent le plus fort sentiment de compétence. Klimmt et al. (63 participants, tirage aléatoire) : la version à suspense élevé d'un jeu de tir est plus appréciée. Lomas et al. (plus de 20 000 sessions d'un jeu éducatif) : la difficulté réduit la motivation quand elle est imposée, la nouveauté modérée et le suspense des « parties serrées » l'augmentent.
2. **Hypothèses proposées** — Le flow naîtrait de l'équilibre défi/compétence (Csikszentmihalyi ; description d'après la littérature, ouvrage non relu).
3. **Limites** — « Flow = équilibre défi/compétence » est un modèle descriptif ; Lomas et al. et Abuhamdeh et al. montrent que c'est le suspense de l'issue, plus que la difficulté, qui motive. Jeux et publics très différents du nôtre.
4. **Applications au jeu** — Viser des **manches serrées jusqu'au dernier pli** plutôt qu'un adversaire « difficile ». Un joueur qui domine largement s'ennuie, même s'il se sent compétent.
5. **Expérimentation** — Corréler l'écart final de chaque manche avec la note de plaisir de la manche ; tester un adversaire qui resserre discrètement l'écart (voir C6).

### B9 · [ÉTUDE EMPIRIQUE] Norton, Mochon & Ariely (2012) ; Aronson & Mills (1959) — effort et attachement
*Journal of Consumer Psychology* 22(3), 453–460 ; *Journal of Abnormal and Social Psychology* 59(2), 177–181. Lecture : résumés (pour 1959, seul le début de l'article était accessible).
1. **Résultats établis** — Norton et al., quatre études : assembler soi-même un objet augmente la valeur qu'on lui attribue, **uniquement** si la tâche est menée à bien ; l'effet disparaît si l'objet est détruit ou inachevé.
2. **Hypothèses proposées** — Aronson & Mills : une initiation coûteuse augmenterait l'attachement au groupe rejoint (justification de l'effort). Résultat classique, non relu en détail, dans un domaine (dissonance) dont la robustesse est discutée (voir A23).
3. **Limites** — Objets matériels, valeur monétaire. Transposition au numérique non établie ici.
4. **Applications au jeu** — Faire construire quelque chose au joueur (son jeu de cartes, un rituel, une carte personnelle) et le laisser l'achever avant de le menacer : la perte n'a de poids que pour un objet terminé.
5. **Expérimentation** — Carte attribuée contre carte composée par le joueur ; mesurer la réticence à la sacrifier.

### B10 · [ÉTUDE EMPIRIQUE] Green & Brock (2000) ; [MODÈLE/THÉORIE] Busselle & Bilandzic (2008) ; [ÉTUDE EMPIRIQUE] Busselle & Bilandzic (2009), Yi et al. (2026) — transport et engagement narratifs
*JPSP* 79(5), 701–721 ; *Communication Theory* 18(2), 255–280 ; *Media Psychology* 12(4), 321–347 ; *Media Psychology* (2026, en ligne). Lecture : résumés.
1. **Résultats établis** — Green & Brock, quatre expériences (N = 97, 69, 274, 258) : le transport (absorption mêlant imagerie, affect et focalisation de l'attention) augmente les croyances cohérentes avec le récit et l'évaluation favorable des protagonistes ; les lecteurs très transportés relèvent moins de « fausses notes » ; l'étiquette « fait » ou « fiction » ne change rien. Busselle & Bilandzic 2009 : échelle à quatre dimensions (compréhension narrative, focalisation attentionnelle, engagement émotionnel, présence narrative) validée par analyses factorielles sur films et séries, deux pays. Yi et al., méta-analyse de 52 études (N = 12 705) : l'engagement narratif est associé aux attitudes, intentions et comportements cohérents avec le récit ; les dimensions ont des corrélats différents.
2. **Hypothèses proposées** — Modèle de 2008 : ce n'est pas la fictionalité qui rompt l'engagement, mais les incohérences avec le monde réel (réalisme externe) ou internes au récit (réalisme narratif), qui perturbent la construction du modèle mental.
3. **Limites** — Récits lus ou regardés. L'interactivité peut aider le transport (action) ou le gêner (interface, échec). Échelles conçues pour des médias linéaires.
4. **Applications au jeu** — Le surnaturel ne gêne pas ; l'**incohérence interne** si. Fixer les règles du monde et s'y tenir : un jeu « cryptique » doit être obscur, pas arbitraire. Toute rupture (bogue, texte d'interface hors fiction, notification) est une fausse note qui coûte de l'engagement.
5. **Expérimentation** — Échelle de transport courte (TS-SF, 6 items) et échelle d'engagement narratif en fin de session ; faire lister aux testeurs les moments où ils sont « sortis » de l'histoire.

---

## C. Théorie des jeux et mécaniques

### C1 · [OUVRAGE/ESSAI] von Neumann & Morgenstern (1944) ; [MODÈLE/THÉORIE] Kuhn (1950), Harsanyi (1967), Friedman (1971) — information incomplète et bluff
Princeton University Press (réédition 2007 vérifiée) ; *Contributions to the Theory of Games* I, 97–104 ; *Management Science* 14(3), 159–182 ; *Management Science* 17(12), B764–B771. Lecture : notices et résumés ; règles et équilibre du poker de Kuhn lus sur Wikipedia.
1. **Résultats établis** — Résultats mathématiques. Poker de Kuhn (trois cartes, deux joueurs, une mise) : pas d'équilibre en stratégies pures ; à l'équilibre le premier joueur perd en moyenne 1/18 par main ; il mise avec la carte la plus faible avec une probabilité α comprise entre 0 et 1/3 et le second joueur bluffe avec la plus faible une fois sur trois. Friedman : fréquence optimale de bluff et de suivi en fonction de la taille du pot. Harsanyi : un jeu à information incomplète se ramène à un jeu bayésien à information complète sur une distribution de « types ».
2. **Hypothèses proposées** — Les joueurs réels se comporteraient comme à l'équilibre : hypothèse normative, souvent fausse en pratique (voir C2).
3. **Limites** — Modèles très simplifiés, joueurs parfaitement rationnels.
4. **Applications au jeu** — Le bluff n'est pas un supplément psychologique : dans un jeu à information cachée, la stratégie optimale est **nécessairement** mixte. Concevoir le jeu fictif de façon qu'aucune stratégie pure ne domine, sinon il n'y a ni bluff ni lecture. Un mini-jeu de la taille du poker de Kuhn est entièrement calculable : on peut connaître exactement l'avantage de position et le compenser par la narration.
5. **Expérimentation** — Résoudre ou simuler le jeu fictif (auto-jeu) pour vérifier qu'aucune stratégie simple ne gagne plus de 55–60 % ; confirmer en playtest qu'aucune « martingale » ne circule entre testeurs.

### C2 · [MODÈLE/THÉORIE] Camerer, Ho & Chong (2004) — hiérarchie cognitive
*Quarterly Journal of Economics* 119(3), 861–898. Lecture : résumé.
1. **Résultats établis** — Le modèle (joueurs de niveau 0 qui jouent au hasard, joueurs de niveau k qui répondent au mieux à des adversaires de niveaux inférieurs) s'ajuste aux données de nombreux jeux expérimentaux ; un nombre moyen d'environ 1,5 étape de raisonnement décrit bien les données.
2. **Hypothèses proposées** — Chaque joueur se croirait le plus sophistiqué de la table.
3. **Limites** — Jeux de laboratoire en un coup ; la profondeur augmente avec l'expérience et les enjeux. Une étude expérimentale sur le poker simplifié existe (Rapoport et al. 1997) mais n'a pas pu être lue.
4. **Applications au jeu** — Les humains raisonnent à une ou deux étapes (« il croit que je crois »). Un adversaire artificiel crédible n'a pas besoin de jouer l'équilibre : il peut être construit explicitement par niveaux (naïf, qui modélise le joueur, qui anticipe d'être modélisé) et **changer de niveau** au fil du récit, ce qui se ressent comme une personnalité.
5. **Expérimentation** — Faire affronter aux testeurs trois adversaires de niveaux 0, 1 et 2 sans le dire ; mesurer lequel est jugé le plus « intelligent » et le plus « humain ».

### C3 · [ÉTUDE EMPIRIQUE] Carter et al. (2012) ; Schlicht et al. (2010) — bluffer face à quelqu'un
*Science* 337(6090), 109–111 ; *PLoS ONE* 5(7), e11663. Lecture : résumés et extraits du texte intégral.
1. **Résultats établis** — Carter et al. (IRMf, 18 participants d'après les statistiques rapportées) : dans un poker simplifié à gains réels, les participants bluffent en moyenne 54 % du temps (29 à 73 %) ; leurs décisions dépendent du comportement de l'adversaire à l'essai précédent, davantage face à un humain que face à un ordinateur ; l'activité de la jonction temporo-pariétale prédit la décision uniquement face à un adversaire jugé social et pertinent. Schlicht et al. (14 participants, scénario simplifié de Texas Hold'em) : le visage de l'adversaire modifie les mises ; face à un visage inspirant confiance, les joueurs se couchent davantage et commettent plus d'erreurs.
2. **Hypothèses proposées** — Le meilleur « visage de poker » pour bluffer ne serait pas un visage neutre mais un visage aux traits associés à la confiance (Schlicht).
3. **Limites** — Très petits échantillons, joueurs novices, visages statiques. Résultats à tenir pour des indications.
4. **Applications au jeu** — Le joueur doit **croire** qu'il affronte un esprit pour entrer dans un raisonnement social : la mise en scène de l'adversaire (visage, regard, mémoire des coups passés) conditionne la profondeur du jeu, pas seulement l'ambiance. Un adversaire d'apparence bienveillante peut être plus déstabilisant qu'un masque inexpressif.
5. **Expérimentation** — Même algorithme derrière trois présentations (interface abstraite, visage neutre, visage chaleureux) ; mesurer taux d'abandon de mise, sentiment d'être « lu » et temps de décision.

### C4 · [OUVRAGE/ESSAI] Costikyan (2013) ; Elias, Garfield & Gutschera (2012) ; Caillois (trad. anglaise) ; To et al. (2016) — hasard, maîtrise, incertitude
MIT Press ; MIT Press ; traduction anglaise de M. Barash (recension de 1963 indexée) ; actes DiGRA/FDG 2016. Lecture : notices d'éditeur et recensions ; résumé pour To et al.
1. **Résultats établis** — Aucun résultat expérimental : ce sont des ouvrages d'analyse. Costikyan soutient que l'incertitude est constitutive du jeu et en distingue plusieurs sources. *Characteristics of Games* compare les jeux selon le nombre de joueurs, les règles, les parts de chance et d'habileté, le rapport effort/récompense. Caillois définit le jeu comme activité libre, séparée, incertaine et réglée. To et al. relient cinq formes de curiosité aux sources d'incertitude de Costikyan.
2. **Hypothèses proposées** — Varier les sources d'incertitude (hasard, information cachée, adversaire, exécution, récit) soutiendrait l'intérêt ; le hasard donnerait une chance au plus faible et l'habileté donnerait du sens à la victoire.
3. **Limites** — Typologies utiles mais non validées empiriquement. Auteurs de *Characteristics of Games* non confirmés par une notice en session.
4. **Applications au jeu** — Cartographier l'incertitude de chaque manche : part de donne (hasard), part de cartes cachées (déduction), part d'intentions adverses (bluff), part de règles inconnues (récit). Une manche où tout vient de la donne paraît injuste ; une manche sans hasard devient un casse-tête et perd sa menace.
5. **Expérimentation** — Demander après chaque manche « votre résultat tenait-il surtout à vos choix, à la chance, ou à l'adversaire ? » ; viser une répartition équilibrée sur la session.

### C5 · Note — cadre MDA (Hunicke, LeBlanc & Zubek, 2004) : référence non vérifiée
Cette référence, très citée en conception de jeux, n'a pu être vérifiée ni dans Crossref, ni dans OpenAlex, ni sur une page d'éditeur : elle n'est attestée que par des citations concordantes dans Wikipedia (atelier AAAI « Challenges in Game AI », 2004), et le PDF est hébergé sur un hôte inaccessible. Conformément à la règle de vérification, **elle n'est pas utilisée comme source** dans ce dossier et figure dans la liste « non vérifiées, à ne pas citer » de la bibliographie. Il s'agit en tout état de cause d'un cadre de conception sans étude empirique. Recommandation de méthode, qui n'en dépend pas : écrire l'émotion visée avant les règles, puis vérifier par simulation et en playtest que les comportements qui émergent des règles y conduisent.

### C6 · [ÉTUDE EMPIRIQUE] Hunicke (2005) ; Denisova & Cairns (2015a, 2015b) — ajustement dynamique de la difficulté et effet placebo
Actes ACM ACE 2005, 429–433 ; actes CHI PLAY 2015, 23–33 et 97–101. Lecture : résumés.
1. **Résultats établis** — Hunicke : système d'ajustement « Hamlet » et résultats **préliminaires** qui, selon l'auteure, contredisent l'idée que l'ajustement dégrade l'expérience. Denisova & Cairns (b) : un chronomètre ajusté à la performance, à l'insu des joueurs, rend le jeu plus immersif. Denisova & Cairns (a), deux études : dire aux joueurs que le jeu contient une intelligence artificielle adaptative, alors qu'il n'y en a pas, augmente l'immersion déclarée.
2. **Hypothèses proposées** — Un ajustement invisible améliorerait l'expérience sans que le joueur se sente « triché ».
3. **Limites** — Évaluations de petite taille, jeux d'action ou de réflexion, effets à court terme. Rien sur un ajustement découvert après coup par le joueur.
4. **Applications au jeu** — Deux leviers distincts : (a) resserrer réellement les manches en modulant l'agressivité de l'adversaire ; (b) **dire** dans la fiction que l'adversaire apprend du joueur, ce qui suffit à modifier la perception. Garde-fou : un ajustement justifié par la fiction (« il joue avec toi ») est moins risqué qu'un tirage truqué.
5. **Expérimentation** — Plan 2 × 2 : adaptation réelle (oui/non) × annonce d'un adversaire qui s'adapte (oui/non) ; mesurer immersion, sentiment d'équité et tension.

### C7 · [OUVRAGE/ESSAI] Bates (1994) ; Lankoski & Björk (2007) ; [ÉTUDE EMPIRIQUE] Soni & Hingston (2008) — adversaires crédibles
*Communications of the ACM* 37(7), 122–125 ; actes DiGRA 2007 ; actes IEEE IJCNN 2008, 363–369. Lecture : résumés.
1. **Résultats établis** — Soni & Hingston : des adversaires entraînés par réseau de neurones à jouer comme des humains dans un jeu de tir sont nettement préférés par les testeurs à un adversaire programmé à la main.
2. **Hypothèses proposées** — Bates : la crédibilité d'un agent (l'« illusion de vie » des animateurs) tient à l'expression claire et opportune de ses émotions, pas à son intelligence. Lankoski & Björk dérivent de l'analyse d'un personnage non joueur des patrons de conception : conscience de l'environnement, initiative, objectifs propres, sens de soi, réponses conversationnelles contextuelles, attachement émotionnel.
3. **Limites** — Essais et analyse d'un seul personnage ; étude empirique de petite taille dans un autre genre. La tendance à traiter les ordinateurs en acteurs sociaux (Nass et al. 1994) est attestée par ses métadonnées seulement.
4. **Applications au jeu** — L'adversaire doit **réagir visiblement** : hésiter, se réjouir, se souvenir d'un coup, avoir un but qui n'est pas seulement de gagner. Un adversaire optimal mais inexpressif sera perçu comme une machine ; un adversaire imparfait mais expressif comme quelqu'un.
5. **Expérimentation** — Même stratégie avec et sans réactions émotionnelles synchronisées aux événements ; mesurer « humanité » perçue et malaise.

### C8 · [MODÈLE/THÉORIE] Cheong & Young (2015) ; O'Neill & Riedl (2014) — modèles computationnels du suspense
*IEEE Transactions on Computational Intelligence and AI in Games* 7(1), 39–52 ; actes AAAI 28(1). Lecture : résumés.
1. **Résultats établis** — Dramatis : le niveau de suspense calculé correspond aux notes de lecteurs humains pour des histoires de trois domaines, et des tests d'ablation en confirment les composants. Suspenser : système qui choisit quels événements raconter pour moduler le suspense, avec évaluations empiriques rapportées.
2. **Hypothèses proposées** — Le suspense serait inversement lié à la capacité du public à imaginer un plan par lequel le protagoniste échapperait à l'issue redoutée, et à la probabilité de succès perçue de ce plan.
3. **Limites** — Récits textuels courts, évaluations de petite taille, connaissances du domaine codées à la main.
4. **Applications au jeu** — Heuristique calculable pour un jeu de cartes : le suspense d'un état de jeu croît quand le **nombre de sorties encore possibles pour le joueur diminue sans tomber à zéro**. Afficher ou suggérer les sorties qui se ferment (cartes défaussées, options grisées) fait monter la tension.
5. **Expérimentation** — Calculer pour chaque état le nombre de lignes de jeu gagnantes restantes ; vérifier la corrélation négative avec la tension déclarée.

### C9 · [ÉTUDE EMPIRIQUE] Cohensius et al. (2020) ; Backhus et al. (2013) ; Schumacher & Pleines (2022) ; Cowling, Powley & Whitehouse (2012) ; Buro et al. (2009) — intelligence artificielle pour jeux de plis et d'annonce exacte
*Frontiers in Artificial Intelligence and Applications* (IOS Press, 2020), 387–394 ; IEEE GCCE 2013 ; IEEE CoG 2022, 307–314 ; *IEEE TCIAIG* 4(2), 120–143 ; actes IJCAI 2009, 1407–1413. Lecture : résumés. Règles du jeu « Oh Hell » lues sur Wikipedia (sources : Parlett 1991, 1996, 2008).
1. **Résultats établis** — Un algorithme d'annonce pour Spades, fondé sur l'utilité espérée de chaque annonce et corrigé par apprentissage sur des données humaines, bat des programmes à règles et le joueur récréatif moyen. Pour Wizard (annonce exacte du nombre de plis), l'apprentissage par renforcement progresse de 0 % à environ 26 % de parties gagnées à quatre joueurs ; une étude de 2022 relève une forte asymétrie d'information selon la position d'annonce, et ni mémoire récurrente ni recherche arborescente n'y dépassent un agent de base. La recherche arborescente Monte-Carlo sur ensembles d'information (ISMCTS) surpasse les approches antérieures dans trois jeux à information cachée. Un programme de Skat de niveau expert a été obtenu en ajoutant l'inférence sur les mains cachées.
2. **Hypothèses proposées** — L'inférence sur la main adverse à partir des annonces et des cartes jouées serait le principal gain pour un agent de jeu de plis.
3. **Limites** — Aucune étude trouvée sur le **ressenti** des joueurs dans les jeux d'annonce exacte ; la littérature est algorithmique. La famille « Oh Hell » (prendre exactement le nombre de plis annoncé, taille de main variable, contrainte du donneur dont l'annonce ne peut pas équilibrer le total) est documentée par des ouvrages de référence sur les jeux de cartes, pas par la recherche.
4. **Applications au jeu** — Un jeu d'annonce exacte est techniquement à portée d'un agent léger : heuristique d'utilité pour l'annonce, échantillonnage de mains compatibles pour le jeu de la carte (réalisable dans un navigateur). La position d'annonce est un déséquilibre à exploiter narrativement (qui parle en dernier en sait plus, mais subit la contrainte). L'annonce est un **engagement public** : matière idéale pour le bluff et pour la peur de « trop bien réussir ».
5. **Expérimentation** — Mesurer par simulation l'avantage de position ; en playtest, relever la fréquence des annonces exactement tenues (cible à calibrer, par exemple un tiers à une moitié des manches) et la tension déclarée au dernier pli.

---

## D. Son

Michel Chion (*L'Audio-vision*, notion d'acousmatique) est traité dans un autre dossier ; il n'est que mentionné ici. L'édition anglaise *Audio-Vision: Sound on Screen* (Columbia University Press, rééd. 2019) est attestée par Crossref.

### D1 · [ÉTUDE EMPIRIQUE] Arnal et al. (2015) ; Trevor, Arnal & Frühholz (2020) — la rugosité des cris
*Current Biology* 25(15), 2051–2056 ; *Journal of the Acoustical Society of America* 147(6), EL540–EL545. Lecture : résumés et extraits du texte intégral (2015).
1. **Résultats établis** — Les cris humains occupent une zone acoustique restreinte, des modulations d'amplitude rapides entre environ 30 et 150 Hz, qui correspond à l'attribut perceptif de **rugosité** et que la parole n'utilise pas. La rugosité est présente dans les signaux d'alarme naturels et artificiels ; sa présence améliore la détection des sons dans plusieurs tâches ; en IRMf, elle engage des structures sous-corticales impliquées dans l'évaluation rapide du danger. Trevor et al. : la musique « de type cri » des films d'horreur présente cette même rugosité.
2. **Hypothèses proposées** — La rugosité serait un signal de danger privilégié, exploitable par la voix comme par la musique.
3. **Limites** — Stimuli courts, écoute en laboratoire. L'effet d'une rugosité prolongée (habituation, fatigue) n'est pas traité. Trevor et al. est une analyse acoustique accompagnée de notes de valence et d'activation, pas une mesure de peur en situation.
4. **Applications au jeu** — Paramètre directement synthétisable en Web Audio : moduler l'amplitude d'un son entre 30 et 150 Hz pour le rendre alarmant, en doses brèves et rares. Appliquée à une voix ou à un instrument, la rugosité permet un « presque cri » sans cri. À garder hors des passages calmes pour préserver le contraste.
5. **Expérimentation** — Même événement sonore avec et sans modulation à environ 70 Hz ; mesurer sursaut déclaré, désagrément et temps de réaction du joueur.

### D2 · [ÉTUDE EMPIRIQUE] Blumstein, Davitian & Kaye (2010) ; Blumstein, Bryant & Kaye (2012) — non-linéarités sonores
*Biology Letters* 6(6), 751–754 et 8(5), 744–747. Lecture : résumés.
1. **Résultats établis** — Analyse de bandes-son : les films d'horreur contiennent plus de cris bruités et de bandes latérales non musicales qu'attendu, et moins de transitions de fréquence abruptes ; les films dramatiques suivent un autre profil. Étude de 2012 : l'ajout de bruit ou de sauts de fréquence vers le bas à de la musique modifie les jugements émotionnels, mais en présence d'une image vidéo l'effet sur l'activation disparaît (seule la valence baisse).
2. **Hypothèses proposées** — Les cinéastes imiteraient les vocalisations non linéaires des animaux en détresse (sons rauques, imprévisibles) pour manipuler l'émotion.
3. **Limites** — La première étude est descriptive (ce que font les films), pas causale. La seconde montre que l'effet dépend du contexte : l'image peut l'annuler.
4. **Applications au jeu** — Saturation, sous-harmoniques, sauts de hauteur et instabilités sont des ingrédients plausibles d'un son inquiétant, à générer procéduralement. Leur effet sera plus net quand l'écran est pauvre ou immobile : un argument pour des moments « écran presque noir, son seul ».
5. **Expérimentation** — Même son inquiétant sur écran fixe et sur écran animé ; comparer l'activation déclarée.

### D3 · [ÉTUDE EMPIRIQUE] Bach et al. (2008) ; Neuhoff (1998) — l'intensité croissante comme signal d'alerte
*Cerebral Cortex* 18(1), 145–150 ; *Nature* 395(6698), 123–124. Lecture : résumé (Neuhoff : métadonnées seulement).
1. **Résultats établis** — Les sons d'intensité croissante provoquent un réflexe d'orientation autonome et une vigilance phasique accrue envers des cibles auditives, avec une activité de l'amygdale et de régions d'intégration multisensorielle. Le résumé rappelle que les auditeurs surestiment le changement d'intensité d'un son montant par rapport à un son descendant.
2. **Hypothèses proposées** — L'intensité croissante serait un signal d'alerte intrinsèque, parce qu'elle indique une source qui approche.
3. **Limites** — Sons simples, imagerie ; pas de mesure de peur subjective prolongée.
4. **Applications au jeu** — Un crescendo lent, même sur un son neutre, signale « quelque chose approche ». Utile pour annoncer sans montrer ; l'associer parfois à rien du tout entretient l'imprévisibilité (A7).
5. **Expérimentation** — Crescendo de 8 s contre son d'intensité constante avant un même événement ; mesurer anticipation déclarée et moment où le joueur cesse d'agir.

### D4 · [ÉTUDE EMPIRIQUE] Toprac & Abdel-Meguid (2011) ; Garner, Grimshaw & Abdel Nabi (2010) — paramètres sonores et peur en jeu
Chapitre 9 de *Game Sound Technology and Player Interaction* (IGI Global), 176–191 ; actes Audio Mostly 2010. Lecture : résumés.
1. **Résultats établis** — Toprac & Abdel-Meguid manipulent trois propriétés des effets sonores diégétiques (volume, synchronisation avec l'image, source visible ou non). Selon leur résumé : la **peur** est la mieux provoquée par des effets forts et synchronisés à un événement visuel ; l'**anxiété** par des effets à volume moyen ; les sons acousmatiques (source non visible) et non synchronisés évoquent plutôt le **suspense** ; les sons faibles sont inefficaces, probablement masqués. Garner et al. : une manipulation grossière de paramètres audio peut moduler l'intensité de la peur dans un jeu d'horreur ; l'enregistrement des événements et des réactions vocales des joueurs fournit des données exploitables.
2. **Hypothèses proposées** — Un moteur audio pourrait ajuster la peur en temps réel selon l'état affectif du joueur (Garner & Grimshaw 2011, cadre théorique).
3. **Limites** — Études exploratoires ou préliminaires, publiées en chapitre et en actes ; tailles d'échantillon non indiquées dans les résumés ; jeux d'action à la première personne.
4. **Applications au jeu** — Table de correspondance de départ : sursaut = fort + synchronisé + source visible ; inquiétude de fond = volume moyen ; suspense = sons hors champ, non synchronisés à l'action. Ne pas compter sur des sons très faibles sur haut-parleur de téléphone : imposer ou recommander fortement le casque.
5. **Expérimentation** — Reprendre le plan volume × synchronisation × source sur une scène du jeu ; journaliser les réactions vocales si le testeur y consent.

### D5 · [OUVRAGE/ESSAI] Roux-Girard (2011) ; Ekman & Lankoski (2009) ; Collins (2008) — analyses du son dans l'horreur vidéoludique
Chapitre 10 de *Game Sound Technology and Player Interaction* (IGI Global), 192–212 ; chapitre d'ouvrage collectif de 2009 (notice OpenAlex/DiVA ; ouvrage hôte non confirmé en session) ; MIT Press. Lecture : résumé (Roux-Girard), notices seulement pour les deux autres.
1. **Résultats établis** — Aucun résultat expérimental. Roux-Girard analyse comment la structure sonore et les fonctions du son de jeu sont manipulées pour produire peur et effroi.
2. **Hypothèses proposées** — D'après les titres et la littérature : le son d'horreur joue sur l'incertitude de la source et du sens (ce bruit est-il une menace ? vient-il du monde du jeu ?) ; Ekman & Lankoski étudient émotions, son et structure dans *Silent Hill 2* et *Fatal Frame*.
3. **Limites** — Analyses d'œuvres par des spécialistes ; le chapitre d'Ekman & Lankoski et l'ouvrage de Collins n'ont pas été lus en session.
4. **Applications au jeu** — Entretenir le doute sur le statut des sons : appartiennent-ils à la pièce de l'adversaire, à la pièce réelle du joueur, à l'interface ? Un son d'interface qui « déraille » est une source d'inquiétude peu coûteuse.
5. **Expérimentation** — Demander aux testeurs d'où venait tel son (du jeu, de chez eux, de l'appareil) ; un taux élevé d'hésitation indique que l'ambiguïté fonctionne.

### D6 · [ÉTUDE EMPIRIQUE] [CONTESTÉ] French et al. (2009) — infrasons et « présences »
*Cortex* 45(5), 619–629. Lecture : résumé.
1. **Résultats établis** — Projet « Haunt » : dans une pièce où l'on manipulait infrasons et champs électromagnétiques complexes, de nombreux participants ont rapporté des sensations anormales, mais leur nombre était **sans rapport avec la condition expérimentale** ; il était lié à un score de traits individuels. Les auteurs retiennent la suggestibilité comme explication la plus économe.
2. **Hypothèses proposées** — L'idée qu'un infrason vers 19 Hz puisse causer malaise et apparitions est couramment attribuée à une étude de cas de Tandy & Lawrence (1998). Cette référence n'a pas pu être vérifiée en session : elle figure dans la liste « non vérifiées, à ne pas citer » de la bibliographie.
3. **Limites** — L'hypothèse infrasonore repose sur des observations non contrôlées ; le seul essai contrôlé trouvé ne la confirme pas. Remarque technique de notre part, hors littérature : les haut-parleurs de téléphone et la plupart des casques ne restituent pas de niveau utile sous 20 Hz.
4. **Applications au jeu** — Ne pas investir dans les infrasons. Investir dans la **suggestion** (dire qu'il y a peut-être quelque chose) et dans des graves audibles (40–80 Hz au casque), dont l'effet est d'ambiance et non « physiologique caché ».
5. **Expérimentation** — Annoncer à la moitié des testeurs que le jeu contient « des fréquences qui provoquent un malaise » (sans rien changer) ; comparer les sensations rapportées. Informer les participants de la manipulation au débriefing.

### D7 · [ÉTUDE EMPIRIQUE] Lehne, Rohrmeier & Koelsch (2014) ; Bernardi, Porta & Sleight (2006) ; Margulis (2007) — tension musicale et silence
*Social Cognitive and Affective Neuroscience* 9(10), 1515–1523 ; *Heart* 92(4), 445–452 ; *Music Perception* 24(5), 485–506. Lecture : résumés.
1. **Résultats établis** — Lehne et al. : la tension musicale ressentie s'accompagne d'une activité du cortex orbitofrontal latéral gauche, et de l'amygdale droite pendant les phases de tension **croissante**. Bernardi et al. : la musique produit une activation cardio-respiratoire liée surtout au tempo ; la détente est particulièrement nette pendant une **pause** silencieuse. Margulis : un silence qui suit une cadence conclusive est repéré plus vite et jugé moins tendu qu'un silence qui suit une musique non résolue.
2. **Hypothèses proposées** — La tension musicale reposerait sur l'attente et la prédiction (cohérent avec A1). Huron (*Sweet Anticipation*, 2006) en donne une théorie générale, non relue.
3. **Limites** — Musique tonale occidentale, auditeurs en laboratoire, effectifs non relevés. Dans une étude sur un jeu de tir, les mesures physiologiques toniques n'ont pas distingué les conditions sonores alors que les questionnaires le faisaient (Nacke, Grimshaw & Lindley 2010).
4. **Applications au jeu** — Le silence n'a pas un effet unique : après une résolution il repose, après une phrase laissée en suspens il **prolonge** la tension. Couper le son au milieu d'un motif non résolu avant une révélation ; offrir de vrais silences « résolus » après les pics pour laisser redescendre l'activation. Le tempo est le levier le plus direct sur l'activation.
5. **Expérimentation** — Avant une révélation, silence après motif résolu contre silence après motif interrompu ; mesurer la tension déclarée pendant le silence.

---

## E. Narration interactive

### E1 · [OUVRAGE/ESSAI] Jenkins (2004) — « Game Design as Narrative Architecture »
Dans *First Person: New Media as Story, Performance, and Game* (dir. Wardrip-Fruin & Harrigan, MIT Press). Lecture : aucune en session (chapitre non indexé, texte inaccessible ; livre attesté).
1. **Résultats établis** — Aucun : essai théorique.
2. **Hypothèses proposées** — D'après la présentation courante de ce texte, à relire sur l'original : le concepteur de jeu serait moins un conteur qu'un architecte d'espaces narratifs, qui peuvent évoquer des récits déjà connus, faire jouer des événements, contenir des récits enfouis dans le décor, ou laisser émerger des histoires du jeu lui-même.
3. **Limites** — Non lu pendant cette session ; ne pas citer textuellement. Pensé pour des mondes explorables, pas pour un huis clos.
4. **Applications au jeu** — Traiter la table, les cartes et la pièce comme un **espace narratif** : chaque carte, usure, marque ou objet posé raconte quelque chose sans texte. Le récit « enfoui » convient à un jeu cryptique : le joueur le reconstitue.
5. **Expérimentation** — En fin de session, faire raconter l'histoire par le testeur ; coder quels éléments du décor et des cartes il cite spontanément.

### E2 · [OUVRAGE/ESSAI] Murray (1997) ; Ryan (2001, 2006, 2009) ; Aarseth (1997, 2012) ; Koenitz (2015, 2023) ; Roth & Koenitz (2016) — cadres de la narration interactive
Free Press/MIT Press ; Johns Hopkins University Press, University of Minnesota Press, *StoryWorlds* 1(1), 43–59 ; Johns Hopkins University Press, actes FDG 2012 ; Routledge ; actes d'atelier ACM 2016. Lecture : notices d'éditeur ; résumé pour Roth & Koenitz.
1. **Résultats établis** — Aucun résultat expérimental dans ces ouvrages. Roth & Koenitz proposent une boîte à outils d'évaluation quantitative de l'expérience utilisateur qui relie le cadre de Murray à des dimensions mesurables.
2. **Hypothèses proposées** — Murray : plaisirs propres au médium numérique (immersion, agentivité, transformation, selon la présentation usuelle). Ryan : tension entre immersion et interactivité, distinction entre jeux narratifs et histoires jouables. Aarseth : texte « ergodique » exigeant un effort non trivial du lecteur ; théorie narrative des jeux. Koenitz : théorie spécifique du récit numérique interactif (système, processus, produit).
3. **Limites** — Cadres conceptuels, vocabulaire non unifié entre auteurs. Ouvrages non relus en session, sauf résumés.
4. **Applications au jeu** — Vocabulaire commun pour l'équipe : distinguer ce que le **système** permet, ce que **chaque partie** produit, et le **récit** que le joueur en retire. Pour une expérience unique, c'est ce dernier qui compte.
5. **Expérimentation** — Utiliser la boîte à outils de Roth & Koenitz comme liste de dimensions à couvrir dans le questionnaire de fin (voir protocole).

### E3 · [ÉTUDE EMPIRIQUE] Fendt et al. (2012) ; Thue et al. (2011) ; [OUVRAGE/ESSAI] Day & Zhu (2017), Wardrip-Fruin et al. (2009), Tanenbaum & Tanenbaum (2010) — agentivité perçue
*Lecture Notes in Computer Science* (Springer, 2012), 114–125 ; actes AIIDE 7(1), 91–96 ; actes FDG 2017 ; actes DiGRA 2009 ; *Digital Creativity* 21(1), 11–17. Lecture : résumés.
1. **Résultats établis** — Fendt et al. : dans une histoire textuelle à choix forcés, il n'y a dans la plupart des cas **pas de différence significative** de sentiment d'agentivité entre une histoire réellement ramifiée et une histoire linéaire qui reconnaît explicitement les choix du joueur par un retour textuel immédiat. Thue et al. (141 participants) : des séquences d'événements choisies par un modèle fondé sur la désirabilité des conséquences pour le joueur augmentent l'agentivité perçue.
2. **Hypothèses proposées** — L'agentivité serait moins la liberté d'agir que l'engagement dans un sens (Tanenbaum), ou l'accord entre ce que la fiction donne envie de faire et ce que le système permet (Wardrip-Fruin et al.). On peut modifier l'agentivité perçue sans toucher à l'agentivité réelle (Day & Zhu).
3. **Limites** — Fendt : récit textuel court, une seule traversée ; l'illusion ne résiste pas forcément à une deuxième partie ni à la comparaison entre joueurs. Résultat formulé « dans la plupart des cas ».
4. **Applications au jeu** — Pour une expérience **unique**, reconnaître chaque choix (une phrase de l'adversaire, une carte marquée, un son) vaut presque autant qu'une ramification coûteuse. Réserver les vraies bifurcations à deux ou trois moments mémorables. Risque à assumer : les joueurs compareront leurs parties en ligne.
5. **Expérimentation** — Version ramifiée contre version linéaire avec accusés de réception ; mesurer agentivité perçue et, une semaine plus tard, après discussion entre testeurs, le sentiment d'avoir été « trompé ».

### E4 · [ÉTUDE EMPIRIQUE] Iten, Steinemann & Opwis (2018) ; Bopp, Mekler & Opwis (2016) — choix signifiants et émotions négatives appréciées
Actes CHI 2018 ; actes CHI 2016, 2996–3006. Lecture : résumés.
1. **Résultats établis** — Iten et al. (étude qualitative puis expérience) : les choix jugés signifiants ont un caractère moral, social et des conséquences ; leur présence augmente l'**appréciation** (au sens d'une expérience marquante). Bopp et al. : les moments de jeu émouvants rapportés par les joueurs impliquent surtout des émotions négatives comme la tristesse, liées à la perte en jeu, à l'attachement aux personnages et à l'agentivité ou à son absence ; ils sont pourtant jugés positivement.
2. **Hypothèses proposées** — L'affect négatif pourrait contribuer au plaisir de jeu ; plaisir et appréciation seraient deux gratifications distinctes (Oliver & Bartsch 2010).
3. **Limites** — Récits de joueurs rétrospectifs ; une seule expérience ; jeux narratifs classiques.
4. **Applications au jeu** — Viser l'appréciation plus que l'amusement. Un choix marque s'il engage une valeur, touche quelqu'un et laisse une trace visible. Retirer l'agentivité à un moment précis peut être un outil émotionnel, à condition qu'il soit lisible comme voulu.
5. **Expérimentation** — Mesurer séparément plaisir et appréciation (items d'Oliver & Bartsch) ; demander quel choix le testeur referait autrement.

### E5 · [ÉTUDE EMPIRIQUE] [CONTESTÉ] Leavitt & Christenfeld (2011, 2013) ; Johnson & Rosenbaum (2015) ; Levine, Betzner & Autry (2016) ; Daniel & Katz (2019) ; Yan & Tsang (2016) — divulgâchage
*Psychological Science* 22(9), 1152–1154 ; *Scientific Study of Literature* 3(1), 93–104 ; *Communication Research* 42(8), 1068–1088 ; *Discourse Processes* 53(7), 513–531 ; *Psychological Reports* 122(5), 1794–1807 ; *Journal of Consumer Psychology* 26(1), 81–90. Lecture : résumés (le résultat de 2011 est connu ici par les résumés des études suivantes).
1. **Résultats établis** — Leavitt & Christenfeld (trois expériences, nouvelles de trois genres) rapportent que révéler la fin n'abîme pas, voire augmente, le plaisir de lecture ; en 2013 ils attribuent l'effet à la fluidité de traitement et montrent qu'il disparaît pour des textes très faciles. **Résultats contraires** : Johnson & Rosenbaum (N = 412, intra-sujets), les histoires non divulgâchées sont plus amusantes, plus prenantes, plus émouvantes ; Levine et al., le divulgâchage avant lecture réduit le plaisir, en milieu de lecture il n'a pas d'effet décelable ; Daniel & Katz, effet négatif pour des épisodes télévisés, pas pour des nouvelles.
2. **Hypothèses proposées** — Les gens surestimeraient l'effet négatif d'un divulgâchage parce qu'ils se focalisent sur l'issue plutôt que sur le déroulement (Yan & Tsang), avec inversion quand c'est le déroulement qui est révélé.
3. **Limites** — Résultats dépendants du média, du type de révélation et de la méthode. Aucune étude sur le jeu, où découvrir fait partie de l'activité.
4. **Applications au jeu** — Ne pas s'appuyer sur « les spoilers ne gâchent rien ». Pour une expérience unique fondée sur la découverte, protéger les révélations (répertoire `SPOILERS/`, communication sans éléments d'intrigue) et concevoir pour que le **déroulement** garde sa valeur même quand l'issue a fuité.
5. **Expérimentation** — Donner à un groupe de testeurs un résumé de la fin avant de jouer ; comparer tension, curiosité et appréciation.

### E6 · [ÉTUDE EMPIRIQUE] Gilbert & Ebert (2002) ; [REVUE] Gilovich & Medvec (1995) — décisions irréversibles et regret
*JPSP* 82(4), 503–514 ; *Psychological Review* 102(2), 379–395. Lecture : résumés.
1. **Résultats établis** — Gilbert & Ebert : des étudiants en photographie qui peuvent revenir sur le choix du tirage qu'ils gardent l'aiment **moins** que ceux dont le choix est définitif ; pourtant la plupart préfèrent avoir la possibilité de changer d'avis et ne prévoient pas cet effet. Gilovich & Medvec (revue) : à court terme on regrette davantage ses actions, à long terme ses inactions.
2. **Hypothèses proposées** — L'irréversibilité déclencherait les processus de rationalisation qui rendent satisfait de ce qu'on a ; les regrets d'inaction resteraient plus disponibles en mémoire (Savitsky, Medvec & Gilovich 1997).
3. **Limites** — Objets de faible enjeu ; le schéma temporel du regret a été discuté par la suite. Aucune donnée sur les choix en jeu vidéo.
4. **Applications au jeu** — Un format sans retour arrière ni sauvegarde multiple n'est pas qu'une contrainte : les choix définitifs sont mieux assumés que les choix révisables, même si les joueurs demandent l'inverse. Pour un regret qui dure après la partie, concevoir des occasions manquées (ce que le joueur n'a **pas** fait) plutôt que des fautes commises.
5. **Expérimentation** — Version avec possibilité d'annuler un choix clé pendant 30 s contre version sans ; mesurer la satisfaction envers le choix et le souvenir à 48 h.

---

## F. Synthèse : 15 principes de conception fondés sur les preuves

Niveau de confiance : **fort** = plusieurs études convergentes ou méta-analyse, mécanisme proche de notre cas ; **modéré** = preuve réelle mais limitée, indirecte ou à transposer ; **spéculatif** = cadre théorique ou extrapolation de notre part.

| N° | Principe | Fiches | Confiance |
|---|---|---|---|
| 1 | **L'imprévisible pèse plus que le prévisible.** Alterner menaces annoncées (peur brève) et périodes où quelque chose peut survenir sans signal (tension de fond), en gardant une part de déduction réelle. | A7, A6 | Fort en laboratoire ; modéré pour un jeu |
| 2 | **Menacer sans montrer.** Un danger croissant peut être installé par de seuls indices d'ambiance organisés en arc, avec retours au calme. | A9, A6 | Modéré |
| 3 | **Viser la peur « juste assez ».** Le plaisir suit une courbe en U inversé avec la peur ; prévoir respirations et marge de réglage. | A10 | Modéré (une étude de terrain, autre contexte) |
| 4 | **Le suspense exige un enjeu auquel on tient et une issue redoutée probable mais non certaine.** L'incertitude à 50/50 n'est pas l'optimum. | A2, A1 | Modéré (étude ancienne, spectateurs) |
| 5 | **Des manches serrées valent mieux qu'un adversaire difficile.** C'est le suspense de l'issue qui motive, plus que la difficulté ou le sentiment de compétence. | B8 | Fort |
| 6 | **Rendre le manque visible et faire payer l'information.** La curiosité naît d'un écart perçu ; les joueurs acceptent un coût, y compris désagréable, pour le combler. | A16, A17 | Modéré |
| 7 | **Soigner le pic et la fin.** Le souvenir d'un épisode est dominé par son moment le plus intense et par sa conclusion ; la durée compte peu. | A19 | Fort pour le souvenir d'épisodes ; modéré en jeu |
| 8 | **Placer ce qui doit être retenu au cœur des moments forts.** L'activation émotionnelle renforce la mémoire de ce qui est central, pas des détails. | A18 | Fort pour l'effet ; spéculatif pour le placement |
| 9 | **Un jeu de bluff a besoin d'une stratégie optimale mixte, et d'un adversaire qui raisonne à un ou deux niveaux.** Aucun coup pur ne doit dominer ; les humains raisonnent peu profond. | C1, C2 | Fort (résultat mathématique et ajustement expérimental) |
| 10 | **Les joueurs croient lire le mensonge mieux qu'ils ne le font.** Indices nettement marqués, de préférence sonores ; décider si chaque indice est fiable ou trompeur. | A22 | Fort pour le constat ; modéré pour l'application |
| 11 | **Faire de l'adversaire un esprit social et expressif.** Le raisonnement social s'active face à un adversaire perçu comme humain ; l'expression d'émotions fait plus pour la crédibilité que la force de jeu. | C3, C7, A21 | Modéré (petits échantillons, essais) |
| 12 | **Obscur, mais cohérent.** Ce sont les incohérences internes, pas le surnaturel, qui rompent l'engagement narratif. | B10 | Modéré |
| 13 | **Ne pas enseigner sous la peur.** L'anxiété réduit les ressources attentionnelles : règles nouvelles au calme, décisions maîtrisées sous tension. | B1 | Modéré (théories solides, transposition) |
| 14 | **Reconnaître chaque choix, n'en ramifier que quelques-uns, et les rendre définitifs.** L'agentivité perçue tient à l'accusé de réception ; les choix irréversibles sont mieux assumés. | E3, E6, E4 | Modéré |
| 15 | **Composer le son avec des leviers attestés : rugosité (30–150 Hz), intensité croissante, sons hors champ pour le suspense, silence après un motif non résolu.** Jouer au casque et dans le noir. | D1, D3, D4, D7, A8 | Fort pour la rugosité et l'intensité croissante ; modéré pour le reste |

Principes complémentaires de moindre confiance : la suggestion suffit à faire percevoir des formes dans le bruit (B2, modéré) ; un regard peu lisible est perçu comme dirigé vers soi (A15, fort pour la perception) ; un visage aux niveaux de réalisme incohérents dérange (A14, modéré) ; annoncer un adversaire « qui apprend » modifie l'expérience même sans adaptation réelle (C6, modéré) ; faire achever une création au joueur avant de la menacer (B9, spéculatif).

---

## G. Idées reçues à ne pas présenter comme démontrées

1. **« On retient mieux ce qui est inachevé » (effet Zeigarnik).** La méta-analyse de 2025 ne trouve pas d'avantage mnésique. Seule la tendance à reprendre une tâche interrompue tient (B5).
2. **« Les infrasons à 19 Hz font peur ou font voir des fantômes. »** Hypothèse issue d'une étude de cas ; l'essai contrôlé trouvé conclut à la suggestibilité (D6).
3. **« La vallée de l'étrange est une loi. »** Mori a écrit un essai ; l'effet existe dans des conditions précises, surtout en cas d'incohérence perceptive (A14).
4. **« Une image d'yeux suffit à modifier le comportement. »** Méta-analyses contradictoires selon le comportement mesuré (A15). Aucune étude trouvée ne mesure la « sensation d'être observé » elle-même.
5. **« Les spoilers ne gâchent pas les histoires. »** Plusieurs études trouvent l'inverse (E5).
6. **« La main chaude est une pure illusion. »** L'analyse de 1985 souffrait d'un biais statistique ; ses conclusions sont inversées après correction (B3).
7. **« Les gens justifient ce qu'ils ont librement choisi de faire » (dissonance, paradigme de soumission induite).** L'effet du libre choix ne s'est pas répliqué à grande échelle (A23).
8. **« Perdre le contrôle rend superstitieux ou paranoïaque. »** Non répliqué (B2).
9. **« Une perte pèse deux fois plus qu'un gain. »** Les schémas de choix de la théorie des perspectives se répliquent, mais aucun coefficient universel n'est à citer et la généralité de l'aversion à la perte est contestée (B4).
10. **« La peur de l'inconnu est la peur fondamentale. »** C'est une proposition théorique assumée comme provocatrice par son auteur (A6).
11. **« L'horreur rend plus résilient. »** Corrélation en auto-déclaration, sans preuve causale (A11).
12. **« Le flow, c'est l'équilibre entre défi et compétence. »** Modèle descriptif ; les expériences disponibles montrent que la difficulté imposée démotive et que le suspense de l'issue compte davantage (B8).
13. **« On reconnaît un menteur à son visage. »** 54 % de réussite en moyenne, les indices visuels sont les moins utiles (A22).
14. **« Plus de choix ramifiés = plus d'agentivité ressentie. »** Non confirmé dans la seule comparaison directe trouvée (E3).
15. **« Le pic-fin décide du plaisir de jeu. »** Net pour le souvenir de la difficulté, variable pour le plaisir (A19).
16. **« La loi de Yerkes-Dodson » (performance optimale à activation moyenne) comme loi générale.** Son statut de « loi » est discuté (Teigen 1994, métadonnées seulement) ; ne pas la confondre avec la courbe peur/plaisir d'Andersen et al.
17. **MDA, architecture narrative de Jenkins, typologies de Caillois ou de Costikyan.** Ce sont des cadres de pensée utiles, pas des résultats (et la référence MDA n'a pas pu être vérifiée, voir C5).
18. **Le questionnaire GEQ comme instrument validé.** Sa structure en sept facteurs n'a pas été retrouvée dans une étude de validation sur 633 personnes (Law, Brühlmann & Mekler 2018).
19. **Les mesures physiologiques « objectivent » la peur.** Elles sont sensibles au protocole ; dans une étude sur le son, les mesures toniques n'ont rien montré alors que les questionnaires distinguaient les conditions (D7).

---

## H. Protocole de playtest : tension, curiosité, transport narratif

Ce protocole est réaliste pour un petit studio. Il ne remplace pas une étude scientifique ; il vise des décisions de conception.

### H.1 Instruments vérifiés

| Construit | Instrument | Source vérifiée | Remarques |
|---|---|---|---|
| Transport narratif | Transportation Scale ; forme courte TS-SF, 6 items | Green & Brock 2000 ; Appel, Gnambs, Richter & Green 2015 (validation de la forme courte sur N = 179, 131, 246, 301) | Conçue pour des récits lus ; adapter « le récit » en « l'histoire du jeu ». |
| Engagement narratif | Narrative Engagement Scale, 4 dimensions | Busselle & Bilandzic 2009 ; méta-analyse Yi et al. 2026 | Rapporter les dimensions séparément (elles ont des corrélats différents). |
| Immersion | Immersive Experience Questionnaire (IEQ) | Jennett et al. 2008 (métadonnées seulement ; notice « Immersion Questionnaire » dans PsycTESTS) | Texte de l'article non lu en session : récupérer le questionnaire original. |
| Besoins psychologiques en jeu | PENS (compétence, autonomie, appartenance, présence, contrôles) | Ryan, Rigby & Przybylski 2006 ; validation Johnson, Gardner & Perry 2018 (métadonnées seulement) | Vérifier les conditions d'utilisation de l'instrument avant emploi. |
| Expérience de jeu, alternative | Player Experience Inventory (PXI) | Abeele et al. 2020 | Validé sur plusieurs échantillons ; relie choix de conception et réponses émotionnelles. |
| Affect instantané | Self-Assessment Manikin (plaisir, activation, dominance) | Bradley & Lang 1994 | Pictural, rapide, utilisable en cours de jeu. |
| Anxiété-état | STAI forme courte à 6 items | Marteau & Bekker 1992 | Avant et après la session. |
| Intolérance à l'incertitude (trait) | IUS-12, deux facteurs | Carleton, Norton & Asmundson 2007 | Variable de profil, à passer avant. |
| Curiosité (trait et privation) | Échelle de curiosité comme sentiment de privation ; curiosité morbide | Litman & Jimerson 2004 ; Scrivner 2021 | Profil ; la curiosité **d'état** se mesure par items ponctuels et par comportement. |
| Suspense et curiosité d'état | Items séparés par séquence | Knobloch et al. 2004 (les deux dimensions sont discriminables) | Items maison, à formuler simplement. |
| Plaisir et appréciation | Items d'amusement, de suspense, d'expérience marquante | Oliver & Bartsch 2010 | Distingue « c'était amusant » de « ça m'a marqué ». |
| À éviter | Game Experience Questionnaire (GEQ) | Law, Brühlmann & Mekler 2018 | Structure factorielle non confirmée. |

Précautions : aucune version française validée de ces échelles n'a été recherchée pendant cette session. Une traduction maison donne des indications internes, pas des scores comparables à la littérature. Garder les formulations et l'ordre des items constants d'une vague à l'autre.

### H.2 Déroulé en trois vagues

**Vague 1 — qualitative (5 à 8 testeurs par itération, deux ou trois itérations).**
But : repérer incompréhensions de règles, ruptures d'immersion, moments forts. Observation silencieuse, pas de verbalisation pendant le jeu (elle perturbe l'expérience ; les verbalisations concurrentes sont elles-mêmes un objet de débat méthodologique, voir Ericsson & Simon 1980). Entretien rétrospectif immédiatement après, appuyé sur le journal de la partie : « que pensiez-vous à ce moment ? ».

**Vague 2 — courbes d'expérience (20 à 30 testeurs, session complète).**
But : obtenir les courbes de tension, peur, curiosité et plaisir sur toute la durée.
- Avant : âge, habitude du genre, appareil, IUS-12, STAI-6, quelques items de motivation (A11).
- Pendant : au plus 6 à 8 sondes d'un écran, placées à des points fixes du récit entre deux manches, quatre curseurs de 0 à 9 (tension, peur, curiosité, plaisir). Journal automatique : durée de chaque décision, annonces et résultats, bluffs tentés et détectés, pauses, sortie de l'application, volume, casque branché ou non.
- Après : TS-SF, échelle d'engagement narratif, IEQ ou PXI, STAI-6, items plaisir/appréciation, « à quel moment avez-vous décroché ? », récit libre de l'histoire (E1).
- À 24–48 h : rappel libre (A18), trois moments les plus marquants, recommandation, pensées revenues depuis.
Lecture des résultats : plaisir en fonction de la peur (A10) ; tension en fonction de l'écart de score (B8) ; indices de suspense et de surprise calculés sur les journaux (A5) confrontés aux curseurs.

**Vague 3 — comparaisons A/B ciblées.**
But : trancher deux ou trois questions de conception parmi les expériences proposées dans les fiches (par exemple signal ou non avant une menace, adversaire expressif ou non, silence résolu ou non).
- Privilégier les plans intra-sujet sur de courtes séquences quand la découverte n'est pas en jeu ; inter-sujets pour tout ce qui touche au récit.
- Ordre de grandeur des effectifs : pour détecter une différence moyenne (d = 0,5) entre deux groupes indépendants avec une puissance de 80 %, il faut environ 64 personnes par groupe ; un plan intra-sujet en demande nettement moins (une étude lue vise 52 participants pour d = 0,4). Avec 15 personnes par groupe, seuls les très gros effets sont détectables : dans ce cas, rapporter les tailles d'effet avec leur intervalle et ne pas conclure sur une valeur de p.
- Écrire **avant** la vague l'hypothèse, la mesure principale et le critère de décision.

### H.3 Mesures physiologiques (facultatives)

La fréquence cardiaque par montre ou ceinture est accessible et a été informative en situation réelle (A10). Limites : 18 participants exclus sur 110 dans cette étude pour raisons pratiques ; les mesures toniques peuvent ne rien montrer (D7) ; l'interprétation demande des événements horodatés. À n'ajouter qu'en vague 2, comme complément, en synchronisant l'horloge du journal de jeu. Revue de méthode : Kivikangas et al. 2011.

### H.4 Biais à contrôler

- **Effet d'attente** : ce qu'on dit du jeu avant change l'expérience (C6, D6). Script d'accueil identique pour tous ; ne pas annoncer « jeu d'horreur très effrayant » à un groupe et pas à l'autre.
- **Contexte** : noter lumière, casque, appareil, heure, seul ou accompagné (A8, B6).
- **Familiarité avec le genre** : elle module la réponse (A9, A13) ; la mesurer et l'utiliser comme covariable.
- **Expérience unique** : un testeur ne peut servir qu'une fois pour le récit ; ne pas réutiliser les mêmes personnes d'une vague à l'autre sur les mêmes séquences.
- **Divulgâchage entre testeurs** : demander la discrétion, espacer les sessions (E5, E3).

### H.5 Éthique

Participants majeurs ; avertissement de contenu avant inscription ; consentement écrit précisant les données collectées (journal de jeu, réponses, éventuellement fréquence cardiaque et réactions vocales) ; droit d'arrêter à tout moment sans justification ; débriefing systématique, obligatoire quand une information trompeuse a été donnée (expériences C6 et D6) ; données pseudonymisées et durée de conservation annoncée ; personne de contact en cas de malaise après la session.

---

## I. Ce qui manque

- Aucune étude trouvée sur le ressenti des joueurs dans les jeux de plis à annonce exacte, ni sur l'horreur dans les jeux de cartes numériques.
- Aucune étude trouvée mesurant directement la « sensation d'être observé » par un personnage virtuel sur mobile.
- La recherche sur le suspense en situation **interactive** reste mince (B8, C8) ; l'essentiel vient du cinéma et de la lecture.
- Plusieurs textes fondateurs n'ont pas pu être lus (voir 0.3) ; ils sont à relire avant toute communication publique s'appuyant sur eux.
