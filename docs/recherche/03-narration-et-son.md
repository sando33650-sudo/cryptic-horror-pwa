# 03 — Narration et son : dossier de recherche

> **Objet.** Fondations théoriques et pratiques pour l'écriture et le design sonore d'un jeu d'horreur psychologique narratif, cryptique, « one shot » (1 à 3 h), en huis clos, face-à-face autour d'une table, à révélation finale recontextualisante, dont tous les sons sont synthétisés (Web Audio API).
> **Statut.** Document de recherche. **Aucune révélation sur notre propre scénario** : toutes les applications sont génériques ; les exemples de répliques sont fictifs et sans rapport avec notre histoire.
> **Attention.** Ce dossier divulgue la fin de plusieurs œuvres étudiées (*Œdipe roi*, *Sixième Sens*, *Les Autres*, *Shutter Island*, *Intérieur*, *BioShock*).
> **Date de vérification des sources :** 14 décembre 2026. Bibliographie détaillée et statut de vérification de chaque entrée : `bibliographie-narration-son.md`.

## 0. Mode d'emploi

### 0.1 Trois catégories de sources, jamais confondues

| Étiquette | Signification | Ce qu'on peut en attendre |
|---|---|---|
| **[OT]** OUVRAGE THÉORIQUE | Poétique, narratologie, esthétique, philosophie, théorie du cinéma, du son ou du jeu. | Des concepts et un vocabulaire. Pas de preuve expérimentale. |
| **[MP]** MÉTHODE PROFESSIONNELLE | Manuels de scénario, préfaces et « règles » d'auteurs, conférences de praticiens, manuels techniques. | Des recettes éprouvées par l'usage, souvent normatives, rarement testées. |
| **[ES]** ÉTUDE SCIENTIFIQUE | Article expérimental ou revue de littérature publiés dans une revue ou des actes à comité de lecture. | Un résultat mesuré, avec ses limites (échantillon, matériel, réplication). |

Deux marqueurs complémentaires : **[ŒUVRE]** désigne un exemple canonique (pièce, film, jeu) ; **[règle maison]** désigne une proposition de ce dossier, qui n'a d'autre autorité que sa cohérence avec les sources et qui devra être validée en test.

Les études scientifiques sont rares en narration. Un manuel de scénario n'est pas une science : quand McKee ou Truby affirment qu'une structure « fonctionne », c'est un savoir d'atelier **[MP]**. Les quelques résultats **[ES]** cités ici portent sur des objets étroits (courtes nouvelles lues en laboratoire, extraits sonores notés sur des échelles) et ne se transposent à un jeu de deux heures qu'avec prudence.

### 0.2 Régime de citation

- Une citation entre guillemets provient **toujours** d'un texte réellement consulté pendant cette session (domaine public sur Project Gutenberg ou archive.org, ou passage reproduit par une notice Wikipédia, auquel cas la notice est nommée). Les traductions françaises de citations anglaises ou allemandes sont les nôtres et signalées comme telles.
- Tout le reste est **paraphrase**. La mention « de mémoire » signale un contenu que je n'ai pas pu relire dans l'ouvrage (ouvrages sous droits, inaccessibles depuis cet environnement) : l'existence et la référence du livre sont vérifiées, pas la page.

### 0.3 Hypothèses de travail sur le jeu

Un lieu unique, une nuit, une table, un interlocuteur en face du joueur, peu de personnages, peu d'objets. Le joueur lit des répliques courtes sur téléphone ou tablette et agit par choix. L'expérience se joue une fois ; la fin oblige à relire tout ce qui précède. Le son (feu, vent, bois, horloge, cloche, essieu, murmures, respiration, silences) est produit par synthèse.

Conséquence méthodologique : dans un huis clos, **il n'y a presque rien à montrer**. La narration passe par ce qui se dit, ce qui se tait, ce qui est posé sur la table et ce qui s'entend. C'est pourquoi les deux parties de ce dossier sont solidaires.

---

# PARTIE 1 — THÉORIE ET PRATIQUE DE LA NARRATION

## 1.1 Carte des sources

| Source | Cat. | Ce que nous lui empruntons |
|---|---|---|
| Aristote, *Poétique* (v. 335 av. J.-C.) | [OT] | Unité d'action, causalité, péripétie et reconnaissance, refus du *deus ex machina*. |
| Genette, *Figures III* (1972) | [OT] | Ordre, durée, fréquence, focalisation, niveaux narratifs, métalepse. |
| Bordwell, *Narration in the Fiction Film* (1985) | [OT] | Fabula et syuzhet ; le spectateur fabrique des hypothèses ; narration plus ou moins restreinte et communicative. |
| Sternberg, *Expositional Modes…* (1978) | [OT] | Curiosité, suspense, surprise comme trois jeux sur les lacunes d'information. |
| Barthes, *S/Z* (1970) | [OT] | Code herméneutique : l'énigme et ses retards. |
| Eco, *Lector in fabula* (1979) | [OT] | Lecteur modèle, coopération interprétative, limites de l'interprétation. |
| Booth, *The Rhetoric of Fiction* (1961) ; Chatman, *Story and Discourse* (1978) | [OT] | Narrateur non fiable ; histoire et discours. |
| Todorov (1970), Freud (1919), Fisher (2016), Carroll (1990) | [OT] | Hésitation fantastique, inquiétante étrangeté, *weird* et *eerie*, structure du récit d'horreur. |
| Murray (1997), Aarseth (1997), Ryan (2001, 2006), Fernández-Vara (2011) | [OT] | Agentivité, texte ergodique, tension récit/interactivité, narration indicielle. |
| McCloud, *Understanding Comics* (1993) | [OT] | Ellipse et clôture : le lecteur complète entre les cases. |
| McKee, *Story* (1997) ; Truby, *The Anatomy of Story* (2007) ; Vogler, *The Writer's Journey* (1992) ; Lavandier, *La Dramaturgie* (1994) | [MP] | Scène, valeur, désir et besoin, préparation et paiement, ironie dramatique. |
| Schell, *The Art of Game Design* (2008) | [MP] | Courbe d'intérêt, récit et mécaniques. |
| Hitchcock/Truffaut (1966), Tchekhov, M. R. James, Lovecraft, Aickman, Ligotti, Short, Ingold | [MP] (propos d'auteurs) | Suspense contre surprise, économie des détails, règles du récit de fantômes, écriture interactive. |
| Maeterlinck, Sartre, Pinter, Beckett | [ŒUVRE] + essais | Dramaturgie du huis clos, théâtre statique, menace. |
| Brewer & Lichtenstein (1982), Loewenstein (1994), Gerrig (1989), Leavitt & Christenfeld (2011), Johnson & Rosenbaum (2015) | [ES] | Affects narratifs, curiosité, relecture, effet des divulgations. |

## 1.2 Vingt principes

Chaque fiche suit le même plan : **(a)** définition, **(b)** source, **(c)** exemple canonique, **(d)** application à un huis clos one-shot.

### N1 — Construction dramatique : une seule action, enchaînée par la cause

**(a)** Un récit dramatique est l'imitation d'une action unique et complète, dont chaque événement découle du précédent par nécessité ou vraisemblance. L'épisode qu'on peut retirer sans rien changer est un défaut.

**(b)** Aristote, *Poétique*, chap. VII-IX **[OT]** : « A whole is that which has a beginning, a middle, and an end. » ; « Of all plots and actions the epeisodic are the worst. » (trad. S. H. Butcher, Gutenberg n° 1974 ; « Un tout est ce qui a un commencement, un milieu et une fin » ; « De toutes les intrigues, les épisodiques sont les pires », nos traductions). Aristote fixe aussi la bonne taille : « a length which can be easily embraced by the memory » (une longueur que la mémoire embrasse aisément). McKee et Truby **[MP]** reformulent : chaque scène doit faire basculer une valeur en jeu ; l'intrigue est une chaîne de causes portée par le désir d'un personnage (paraphrase, de mémoire).

**(c)** *Œdipe roi* de Sophocle **[ŒUVRE]**, modèle d'Aristote : chaque témoin convoqué pour rassurer resserre le piège.

**(d)** Un one-shot de 1 à 3 h a exactement la taille aristotélicienne : jouable d'une traite, mémorisable en entier, ce qui est la condition d'une révélation qui recontextualise. Règle de coupe **[règle maison]** : pour chaque scène, écrire en une ligne ce qu'elle change (dans la situation ou dans le savoir du joueur) ; si rien ne change, la scène devient une réplique ou disparaît.

### N2 — Structures : trois actes, kishōtenketsu, spirale, enquête rétrospective

**(a)** Quatre gabarits utiles. *Trois actes* : exposition, confrontation, résolution, articulées par des points de bascule. *Kishōtenketsu* : introduction (ki), développement (shō), tournant inattendu (ten), conclusion qui intègre le tournant (ketsu). *Spirale* : le récit repasse plusieurs fois par la même situation, chaque passage ajoutant une information qui en change le sens. *Enquête rétrospective* : l'action décisive a déjà eu lieu ; le présent du récit est sa reconstitution.

**(b)** Trois actes : lecture moderne d'Aristote, formalisée par Syd Field, *Screenplay* (1979), reprise par McKee et Vogler **[MP]**. Kishōtenketsu : structure en quatre temps des récits classiques d'Asie de l'Est, qui ne place pas le conflit au centre et retient un élément majeur jusqu'au troisième temps, lequel change souvent le genre du récit (notices Wikipédia en et fr « Kishōtenketsu ») ; je n'ai pas identifié d'ouvrage théorique de référence consultable, à traiter comme tradition de composition. Spirale : Truby décrit une forme de récit qui revient sans cesse vers un même événement pour l'explorer plus profondément **[MP]** (de mémoire). Enquête rétrospective : Todorov, « Typologie du roman policier » (1971), distingue l'histoire du crime, absente mais réelle, et l'histoire de l'enquête, présente mais seconde **[OT]** (de mémoire) ; Sternberg nomme *curiosité* l'intérêt pour une lacune située dans le passé **[OT]**.

**(c)** Trois actes : la plupart du cinéma classique. Kishōtenketsu : les notices Wikipédia citent le yonkoma (strip en quatre cases) et le film *Parasite* (2019). Spirale : *Rashōmon* (1950) ; en jeu, *The Stanley Parable* (2013) et *Slay the Princess* (2023), qui recommencent en se souvenant. Enquête rétrospective : *Œdipe roi* (l'enquêteur découvre qu'il est le coupable, matrice de tous les twists), *Her Story* (2015), *Return of the Obra Dinn* (2018).

**(d)** Ces gabarits se superposent. Proposition **[règle maison]** : *ossature en kishōtenketsu* (le « ten » est la révélation ; le « ketsu » est court, il laisse le joueur relire), *matière en enquête rétrospective* (ce qui compte a eu lieu avant la nuit du jeu) et *mouvement en spirale* (les « tours de table » reviennent sur les mêmes gestes, les mêmes objets, les mêmes phrases, avec une variable déplacée à chaque tour). La répétition avec variation est par ailleurs un ressort d'inquiétude identifié par Freud, qui range « das Moment der Wiederholung des Gleichartigen » (le facteur de la répétition du semblable, notre traduction) parmi les sources de l'inquiétante étrangeté (*Das Unheimliche*, 1919, Gutenberg n° 34222).

### N3 — Narration non linéaire

**(a)** Écart entre l'ordre des événements (histoire, fabula) et l'ordre de leur présentation (récit, syuzhet). Dans un jeu, s'ajoute l'ordre du parcours choisi par le joueur.

**(b)** Genette, *Figures III*, « Discours du récit » **[OT]** : anachronies (analepse, retour en arrière ; prolepse, anticipation), portée et amplitude. Bordwell **[OT]** : le spectateur reconstruit la fabula à partir des indices du syuzhet en formant et révisant des hypothèses. Murray **[OT]** parle de récit multiforme ; Aarseth **[OT]** de texte *ergodique*, que le lecteur ne traverse qu'au prix d'un effort non trivial (notice Wikipédia « Cybertext »).

**(c)** *Her Story* : le joueur atteint les fragments d'interrogatoire dans l'ordre de ses propres mots-clés ; l'histoire tient quel que soit l'ordre.

**(d)** Dans un huis clos en temps continu, la non-linéarité ne peut pas venir du montage. Elle vient de la **parole** (ce qu'on raconte du passé, dans le désordre, par bribes) et des **objets** (chacun ouvre une analepse). Garde-fou : le présent de la table reste strictement linéaire et daté par l'horloge ; c'est le passé qui se recompose. Un joueur qui lit sur téléphone ne doit jamais se demander « quand suis-je ? », seulement « quand cela a-t-il eu lieu ? ».

### N4 — Mise en place et résolution des mystères (la « boîte mystère » et ses échecs)

**(a)** Un mystère est une question que le récit fait poser au public et dont il diffère la réponse. Sa valeur tient à la promesse implicite d'une réponse à la hauteur de l'attente.

**(b)** Barthes, *S/Z* **[OT]** : le *code herméneutique* regroupe tout ce qui pose une énigme, la formule, la retarde (leurre, équivoque, réponse partielle, réponse suspendue, blocage) et enfin la dévoile ; il est irréversible, un secret révélé ne se « dé-révèle » pas (notice Wikipédia « S/Z » ; liste des retards de mémoire). Carroll **[OT]** décrit la narration comme *érotétique* : les scènes posent des questions auxquelles d'autres scènes répondent (de mémoire). Loewenstein (1994) **[ES, revue de littérature]** : la curiosité est une privation d'origine cognitive qui naît de la perception d'un écart dans ce qu'on sait ; elle est intense, transitoire, et tend à décevoir une fois satisfaite (résumé de l'article consulté). La « mystery box » est la doctrine de J. J. Abrams (conférence TED, 2007) **[MP]** : le mystère serait plus désirable que sa solution (non relue ; la notice Wikipédia « Mystery-box show » résume l'idée ainsi et documente la critique).

**(c)** Échec type : la série *Lost*, souvent citée comme récit qui multiplie les questions sans pouvoir toutes les honorer (même notice). Réussite type : le roman à énigme « fair play » de l'âge d'or, où tout est donné au lecteur avant la solution.

**(d)** Trois règles **[règle maison]**. (1) *Registre des questions* : tenir un tableau de chaque question ouverte, avec la scène où elle se pose, les scènes où elle est relancée, la scène où elle se ferme. Un one-shot supporte une question centrale et quatre à six questions secondaires. (2) *Loi de Loewenstein* : puisque la curiosité déçoit quand elle est seulement satisfaite, chaque réponse doit **ouvrir** autre chose (une conséquence, une question plus grave) jusqu'à la dernière. (3) *Écrire la réponse d'abord* : la boîte est construite autour de son contenu, jamais l'inverse. Ce qui reste sans réponse à la fin doit l'être par décision (voir N20).

### N5 — Présages (préparation et paiement)

**(a)** Un présage est un élément posé tôt dont la portée n'apparaît que plus tard. Il rend l'événement futur acceptable et, rétrospectivement, nécessaire.

**(b)** Tchekhov **[MP]**, propos rapportés : « Supprimez tout ce qui n'est pas pertinent dans l'histoire. Si dans le premier acte vous dites qu'il y a un fusil accroché au mur, alors il faut absolument qu'un coup de feu soit tiré avec au second ou au troisième acte. S'il n'est pas destiné à être utilisé, il n'a rien à faire là. » (cité d'après la notice Wikipédia fr « Fusil de Tchekhov » ; la notice anglaise attribue cette version aux souvenirs de S. Chtchoukine, 1911). Genette **[OT]** distingue l'*annonce* explicite, l'*amorce* (simple pierre d'attente) et le *leurre* (fausse amorce) (de mémoire). Lavandier **[MP]** parle de *préparation* et de *paiement*.

**(c)** *Sixième Sens* : la couleur rouge, absente de presque tout le film, marque ce que l'autre monde a touché (notice Wikipédia « The Sixth Sense »).

**(d)** Dans un huis clos, le décor est si pauvre que **tout objet est un fusil**. Conséquences : dresser l'inventaire fermé de la table et de la pièce ; attribuer à chaque objet un paiement ; donner à chaque présage un *alibi* (une raison innocente d'être là) pour qu'il soit vu sans être pesé. Les leurres sont permis s'ils sont eux-mêmes payés (ils disent quelque chose de vrai sur celui qui les a posés). Le son est le meilleur porteur de présages, parce qu'on l'entend sans l'examiner (voir S13).

### N6 — Sous-texte

**(a)** Ce que la scène veut dire sans que personne le dise. Les personnages parlent d'autre chose ; le vrai sujet circule sous les mots.

**(b)** Maeterlinck, « Le tragique quotidien » (*Le Trésor des humbles*, 1896, Gutenberg n° 64719) **[OT, essai de dramaturge]** : « A côté du dialogue indispensable il y a presque toujours un autre dialogue qui semble superflu. Examinez attentivement et vous verrez que c'est le seul que l'âme écoute profondément ». Hemingway, théorie de l'iceberg **[MP]** : le sens profond ne doit pas être en surface (notice Wikipédia « Iceberg theory »). McKee **[MP]** : une scène écrite « sur le nez », où chacun dit exactement ce qu'il pense, est morte (de mémoire). Pinter : la parole comme manière de ne pas dire, le silence comme parole (de mémoire).

**(c)** Pinter, *The Birthday Party* (1958) **[ŒUVRE]** : un salon banal qui s'ouvre sur les horreurs de l'histoire moderne, selon une formule de Wardle rapportée, en paraphrase, par la notice Wikipédia « Comedy of menace ».

**(d)** Écrire chaque scène en deux colonnes : *ce qui se dit* et *ce qui se joue*. Le face-à-face rend le procédé naturel : on parle du feu, du temps, du jeu posé sur la table ; on négocie autre chose. Trois outils concrets : la réponse à côté ; la question retournée ; le détail matériel qui interrompt (« Le feu baisse. »). Pour un twist, le sous-texte a deux étages : celui que le joueur perçoit à la première lecture et celui qu'il ne comprendra qu'à la seconde (voir 1.4).

### N7 — Symbolisme

**(a)** Un objet, un geste ou un son chargé d'un sens second, stable dans l'œuvre, qui condense le thème.

**(b)** Truby **[MP]** : construire un *réseau de symboles* attachés aux personnages, aux lieux et aux objets, plutôt que des symboles isolés (de mémoire). Maeterlinck et le théâtre symboliste **[ŒUVRE]**. McCloud **[OT]** : plus une image est simplifiée, plus le lecteur y projette (ce qu'il appelle l'amplification par la simplification, de mémoire). Eco **[OT]** : l'interprétation est une coopération, mais le texte lui fixe des limites.

**(c)** *L'Intruse* (1890) : la lampe qui baisse, la porte qu'on ne peut refermer, la faux qu'on aiguise au jardin. Rien n'est nommé, tout désigne la mort qui entre.

**(d)** Peu de symboles, très récurrents, **toujours d'abord fonctionnels** : le feu chauffe et éclaire avant de signifier ; l'horloge donne l'heure avant de compter autre chose. Un symbole qui n'a pas d'usage concret dans la scène se lit comme une intention d'auteur et casse l'effroi. Chaque symbole visuel reçoit un double sonore (S3, S6, S7), ce qui permet de le rappeler sans rien montrer.

### N8 — Ellipses

**(a)** Ce que le récit saute. L'ellipse fait travailler l'imagination du public, qui comble le vide avec pire que ce qu'on aurait montré.

**(b)** Genette **[OT]** : quatre vitesses du récit, la pause, la scène, le sommaire et l'ellipse (de mémoire). McCloud **[OT]** : la *clôture*, opération par laquelle le lecteur relie deux cases en imaginant ce qui se passe dans l'espace blanc qui les sépare (de mémoire). M. R. James **[MP]** : « Reticence conduces to effect, blatancy ruins it » (« La réticence sert l'effet, l'étalage le ruine », notre traduction ; essai de 1929 cité d'après la notice Wikipédia « M. R. James »). Lovecraft **[OT, essai d'écrivain]** : « Atmosphere is the all-important thing » (« L'atmosphère est la chose capitale », notre traduction ; *Supernatural Horror in Literature*, éd. 1945 consultée sur archive.org).

**(c)** Shirley Jackson, *The Haunting of Hill House* (1959) **[ŒUVRE]** : on ne voit pas ce qui frappe aux portes.

**(d)** Trois ellipses disponibles en huis clos : *temporelle* (« plus tard dans la nuit », signalée par l'horloge et le feu, qui deviennent des instruments de datation) ; *perceptive* (l'obscurité, le hors-champ sonore) ; *conversationnelle* (la phrase interrompue, la réponse qui ne vient pas). Dans *Sixième Sens*, l'ellipse conversationnelle est le mécanisme même du twist : les scènes commencent après le moment où quelqu'un aurait dû répondre au héros. Règle : ne jamais décrire la chose ; décrire son effet sur le feu, sur l'interlocuteur, sur le son.

### N9 — Narrateur non fiable

**(a)** Instance de narration dont le public a des raisons de mettre la parole en doute : elle ment, se trompe, se ment à elle-même, ou omet.

**(b)** Booth, *The Rhetoric of Fiction* (1961) **[OT]**, à qui l'on doit le terme (notices Wikipédia fr et en « Narrateur non fiable »). Chatman **[OT]** : l'écart entre ce que dit le narrateur et ce que l'auteur impliqué laisse comprendre (de mémoire).

**(c)** Henry James, *The Turn of the Screw* (1898) : la gouvernante voit-elle des fantômes ou les fabrique-t-elle ? Agatha Christie, *Le Meurtre de Roger Ackroyd* (1926) : le narrateur omet sans jamais mentir. En jeu : le Narrateur de *The Stanley Parable* et celui de *Slay the Princess*.

**(d)** Dans notre dispositif, le « narrateur » est double : **l'interlocuteur** assis en face (qui raconte, commente, cadre) et **l'interface** elle-même (ce qu'elle affiche, ce qu'elle tait). Règle d'équité : l'interface peut *omettre*, elle ne doit jamais *affirmer le faux* ; le mensonge est réservé aux personnages, et il a toujours un motif découvrable. Il existe un troisième candidat à la non-fiabilité, le joueur lui-même (voir 1.5) : c'est la variante la plus forte et la plus risquée.

### N10 — Points de vue contradictoires

**(a)** Un même événement rapporté par plusieurs voix incompatibles. Le public doit arbitrer ou accepter de ne pas pouvoir le faire.

**(b)** Genette **[OT]** : *focalisation* (qui perçoit ?) distincte de la *voix* (qui parle ?). « Effet Rashōmon » : nom donné au phénomène d'après le film de Kurosawa (1950), lui-même tiré de la nouvelle d'Akutagawa « Dans le fourré » (notice Wikipédia « Rashomon effect »).

**(c)** *Rashōmon* **[ŒUVRE]** : quatre récits d'un meurtre, chacun flatteur pour celui qui parle.

**(d)** Avec peu de personnages, la contradiction peut venir des **versions successives d'un même personnage** (il ne raconte pas deux fois la même nuit) et des **objets qui contredisent les paroles**. Règle de conception : chaque version est *intéressée*, elle sert celui qui la donne ; la contradiction renseigne donc sur les personnages même si les faits restent indécis. Et le joueur doit disposer d'un moyen d'arbitrage au moins partiel (un objet, un son, une date), faute de quoi la contradiction n'est que du bruit.

### N11 — Révélations progressives

**(a)** Distribution réglée de l'information : quoi, quand, par qui, à quel prix. L'horreur vit de la montée, pas de l'étalage.

**(b)** Sternberg **[OT]** : l'exposition peut être retardée et distribuée ; l'ordre de l'information produit trois intérêts, la *curiosité* (lacune reconnue dans le passé), le *suspense* (lacune dans l'avenir) et la *surprise* (lacune dont on ignorait l'existence, révélée d'un coup) (notice Wikipédia « Meir Sternberg » et de mémoire). Carroll **[OT]** : l'intrigue de *découverte complexe* enchaîne apparition, découverte, confirmation, confrontation (de mémoire). M. R. James **[MP]** : « Two ingredients most valuable in the concocting of a ghost story are, to me, the atmosphere and the nicely managed crescendo. » Il veut des personnages d'abord paisibles, puis « into this calm environment let the ominous thing put out its head, unobtrusively at first, and then more insistently, until it holds the stage » (préface à *Ghosts and Marvels*, 1924, citée d'après la notice Wikipédia « M. R. James » ; « Les deux ingrédients les plus précieux […] sont l'atmosphère et le crescendo bien conduit » ; « que la chose menaçante montre la tête, discrètement d'abord, puis avec plus d'insistance, jusqu'à occuper toute la scène », nos traductions). Brewer & Lichtenstein (1982) **[ES]** ont fondé sur cette tripartition une théorie « structuro-affective » du plaisir du récit ; Hoeken & van Vliet (2000) **[ES]** l'ont testée (références vérifiées, contenus non relus).

**(c)** M. R. James, « Oh, Whistle, and I'll Come to You, My Lad » (1904) **[ŒUVRE]**.

**(d)** Bâtir une **échelle de révélation** en cinq à sept barreaux, du plus anodin au plus grave, et la caler sur la durée. À chaque barreau, quatre décisions : ce que le joueur apprend ; ce qu'il croit apprendre ; ce que cela lui coûte (un choix, un aveu, un tour de jeu) ; quel son change. Le crescendo de James vaut littéralement pour le mixage (S15).

### N12 — Ironie dramatique

**(a)** Le public sait ce qu'un personnage ignore. L'attente se déplace : non plus « que va-t-il se passer ? » mais « quand et comment va-t-il comprendre ? ».

**(b)** Hitchcock, dans ses entretiens avec Truffaut (1966) **[MP]** : une bombe qui explose sans prévenir donne quelques secondes de surprise ; la même bombe montrée d'avance au public donne de longues minutes de suspense (paraphrase, de mémoire). Lavandier **[MP]** nomme « question ironique » l'attente ainsi créée : le personnage finira-t-il par découvrir ce qu'il ignore, et comment ? (notice Wikipédia fr « Ironie dramatique »).

**(c)** Maeterlinck, *Intérieur* (1894) **[ŒUVRE]** : dans le jardin, un vieillard et un étranger regardent par les fenêtres une famille qui veille sous la lampe ; ils savent que la fille s'est noyée et retardent le moment de frapper. « They suspect nothing, and they do not speak. » (trad. anglaise R. Hovey, *Home*, Gutenberg n° 13329). La pièce entière est une ironie dramatique tenue.

**(d)** Un jeu à twist final inverse la situation : c'est le joueur qui ignore. Trois usages restent possibles. (1) Des ironies *locales* : le joueur sait une chose que l'interlocuteur semble ignorer, et choisit de la dire ou de la taire. (2) L'ironie *rétrospective* : à la relecture, chaque scène devient ironique, le joueur d'après regarde le joueur d'avant comme le vieillard regarde la famille. C'est elle que nous écrivons vraiment. (3) L'ironie *jouée* : laisser le joueur prendre de l'avance sur son personnage (voir 1.5, écarts de savoir).

### N13 — Rythme

**(a)** Alternance réglée de tension et de relâchement, de vitesse et de lenteur, de parole et de silence.

**(b)** McKee **[MP]** : la scène se décompose en *beats* (échange action/réaction) ; deux scènes de même charge ne se suivent pas (de mémoire). Schell **[MP]** : *courbe d'intérêt*, accroche, montées et repos successifs, sommet, sortie rapide (de mémoire). Genette **[OT]** : les vitesses du récit (N8). M. R. James : le crescendo (N11). Maeterlinck **[OT]** revendique la lenteur : « Je ne sais s'il est vrai qu'un théâtre statique soit impossible. Il me semble même qu'il existe. » (*Le Trésor des humbles*).

**(c)** Beckett, *En attendant Godot* (publié en 1952, créé en 1953) et *Fin de partie* (1957) **[ŒUVRE]** : l'attente devient la matière même ; rituels, reprises, pauses notées.

**(d)** Sur mobile, **le toucher est l'unité de rythme** : un toucher, un beat. Règles **[règle maison]** : pas plus de trois répliques de l'interlocuteur sans rendre la main ; alterner des blocs denses (échange serré, choix) et des blocs vides (un son, une ligne) ; écrire les pauses comme des répliques à part entière ; ménager un palier de repos avant chaque barreau de révélation. Le rythme de la parole se règle contre celui de l'horloge (S6).

### N14 — Retournements (péripétie et reconnaissance)

**(a)** *Péripétie* : l'action se renverse en son contraire. *Reconnaissance* : un personnage passe de l'ignorance au savoir. Le retournement le plus fort réunit les deux.

**(b)** Aristote, chap. XI **[OT]** : « Recognition, as the name indicates, is a change from ignorance to knowledge » ; « The best form of recognition is coincident with a Reversal of the Situation, as in the Oedipus. » (« La reconnaissance, comme le nom l'indique, est un passage de l'ignorance à la connaissance » ; « La plus belle reconnaissance est celle qui coïncide avec un renversement de situation, comme dans *Œdipe* », nos traductions). Et chap. XVI : la meilleure reconnaissance est celle qui « arises from the incidents themselves » (naît des faits eux-mêmes), non d'un signe plaqué. McKee **[MP]** : le tournant naît de l'écart entre ce que le personnage attendait de son action et ce qu'il obtient (de mémoire).

**(c)** *Œdipe roi* : le messager vient rassurer et, en révélant une origine, produit l'effet inverse (exemple d'Aristote).

**(d)** Distinguer les *retournements de scène* (nombreux, petits : une question se retourne contre celui qui la pose) et **le** retournement final. Celui-ci doit être reconnaissance (le joueur comprend) *et* péripétie (sa position à la table s'inverse : de juge à jugé, d'invité à hôte, de vivant à… selon l'histoire). Une révélation qui n'inverse aucune relation n'est qu'une information.

### N15 — Narration environnementale

**(a)** L'espace raconte : la disposition des choses, leurs traces d'usage, ce qui manque. Le joueur infère une histoire à partir d'indices.

**(b)** Notion issue de la conception de parcs à thème, importée dans le jeu par Don Carson (2000) et par Harvey Smith et Matthias Worch (GDC 2010) **[MP]** (non relus) ; Jenkins, « Game Design as Narrative Architecture » (2004) **[OT]** (non relu). Fernández-Vara (2011) **[OT]** la précise en *narration indicielle* : l'indice est la trace d'un événement ; lire l'espace devient nécessaire pour avancer, et le joueur laisse lui-même des traces (résumé de l'article consulté).

**(c)** *Return of the Obra Dinn* (2018) ; *Inscryption* (2021), où le joueur, assis à une table face à un maître de jeu dans une cabane, peut se lever et fouiller la pièce (notice Wikipédia).

**(d)** Notre environnement, c'est **la table**. Elle doit porter des indices de trois ordres : *traces* (usure, tache, brûlure, place vide), *dispositions* (qui est assis où, combien de couverts, de verres, de chaises) et *traces du joueur* (ce qu'il a déplacé, choisi, consommé, que le jeu lui remontre plus tard). Les objets changent d'état au fil de la nuit (la bougie raccourcit, le feu baisse) : l'environnement raconte aussi le temps. Chaque indice visuel important a un équivalent textuel ou sonore, pour l'accessibilité autant que pour la relecture.

### N16 — Métanarration

**(a)** Le récit désigne sa propre fabrication ou franchit la frontière entre le monde raconté et le monde de celui qui lit ou joue.

**(b)** Genette **[OT]** : *métalepse*, transgression d'un niveau narratif par un autre (de mémoire). Murray **[OT]** : la frontière entre le participant et la fiction comme matériau.

**(c)** *Doki Doki Literature Club!* (2017), *The Stanley Parable* (2013), *Inscryption* (2021, récit « cryptique, métafictionnel » selon sa notice).

**(d)** Le dispositif est déjà métaleptique : un jeu dans le jeu, sur une table, tenue dans la main du joueur, qui est lui-même assis quelque part la nuit. Deux usages sobres : l'interlocuteur s'adresse à « tu » de façon que le pronom hésite entre personnage et joueur ; les règles du jeu de table valent discrètement comme règles du monde. À éviter : le clin d'œil, qui est un soulagement comique et dissout l'effroi (Lovecraft parle du « knowing wink » de l'auteur qui ôte le sentiment du morbide). La métalepse ne doit pas être le twist ; elle peut en être la caisse de résonance.

### N17 — Dilemmes moraux

**(a)** Choix entre deux biens inconciliables ou entre deux maux, sans réponse correcte, dont le coût est réel.

**(b)** McKee **[MP]** : le vrai caractère se révèle dans le choix fait sous pression ; choisir entre le bien et le mal n'est pas un choix (de mémoire). Sicart, *The Ethics of Computer Games* (2009) **[OT]** : le joueur est un agent moral ; un système qui note la morale par des points l'en dispense (de mémoire). Sartre, *Huis clos* (créé le 27 mai 1944) **[ŒUVRE]** : chacun est jugé par le regard des autres, sans sortie.

**(c)** *Huis clos* au théâtre ; en jeu, *Papers, Please* (2013), jeu de guichet où chaque tampon engage.

**(d)** Un huis clos n'offre aucun dilemme d'action spectaculaire ; il offre des **dilemmes de parole** : dire ou taire, croire ou refuser de croire, accuser ou couvrir, rester ou se lever. Règles **[règle maison]** : pas de jauge morale ; conséquence d'abord locale (l'interlocuteur s'en souvient et le dit) puis différée (la fin la remet sur la table) ; et, pour un twist, le dilemme doit changer de sens à la relecture sans devenir injuste : le joueur doit pouvoir se dire « j'ai choisi avec ce que je savais, et ce que j'ai choisi dit quelque chose de moi ».

### N18 — Construction des personnages : désir, besoin, secret, mensonge

**(a)** *Désir* : ce que le personnage veut, consciemment, dans l'histoire. *Besoin* : ce qui lui manque pour vivre autrement, qu'il ignore. *Secret* : ce qu'il cache aux autres. *Mensonge* : ce qu'il se raconte à lui-même.

**(b)** Truby **[MP]** : faiblesse et besoin, désir, adversaire, plan, bataille, révélation sur soi ; le *fantôme* est la blessure passée qui hante le présent (de mémoire). McKee **[MP]** : la *caractérisation* (traits observables) n'est pas le *vrai caractère*, qui n'apparaît que dans le choix (de mémoire). Vogler **[MP]** : archétypes fonctionnels, mentor, gardien du seuil, ombre, changeforme (de mémoire).

**(c)** *Huis clos* : chacun des trois arrive avec une version présentable de soi, que les deux autres démontent.

**(d)** Fiche minimale par personnage : désir *pour cette nuit*, besoin, secret, mensonge, et **ce qu'il sait de la vérité finale** (ce dernier champ commande la double lecture de toutes ses répliques). L'interlocuteur cumule naturellement les fonctions de mentor, de gardien du seuil et d'ombre : c'est un changeforme, dont la fonction perçue doit bouger au moins deux fois. Le joueur-personnage a lui aussi désir, besoin, secret et mensonge ; simplement, il ne les connaît pas encore (1.5).

### N19 — Dénouements mémorables : inévitable et pourtant inattendu

**(a)** La fin surprend, et l'instant d'après paraît la seule possible. La surprise sans nécessité est arbitraire ; la nécessité sans surprise est plate.

**(b)** Aristote, chap. IX **[OT]** : l'effet tragique est le plus fort « when the events come on us by surprise; and the effect is heightened when, at the same time, they follow as cause and effect » (« quand les événements nous prennent par surprise, et l'effet est accru lorsque, en même temps, ils découlent les uns des autres », notre traduction). Chap. XV : le dénouement « must arise out of the plot itself, it must not be brought about by the 'Deus ex Machina' » (doit naître de l'intrigue elle-même, non d'un *deus ex machina*). Chap. XXIV : préférer « probable impossibilities to improbable possibilities » (l'impossible vraisemblable au possible invraisemblable). La formule « inévitable et inattendu » des manuels **[MP]** est une condensation de ces passages.

**(c)** *Œdipe roi*. *Les Autres* (2001).

**(d)** Critères d'une fin réussie pour nous : elle répond à la question centrale (N4) ; elle n'introduit aucune information qui n'ait été présagée (N5) ; elle est reconnaissance et péripétie à la fois (N14) ; elle laisse un temps de relecture avant le noir ; elle se formule en une phrase que le joueur aura envie de **ne pas** répéter à ceux qui n'ont pas joué. Dernière image et dernier son sont choisis avant d'écrire le reste.

### N20 — Ambiguïté construite contre incohérence

**(a)** L'ambiguïté construite propose un petit nombre de lectures, chacune complète et cohérente, entre lesquelles le texte refuse de trancher. L'incohérence ne soutient aucune lecture jusqu'au bout.

**(b)** Todorov, *Introduction à la littérature fantastique* (1970) **[OT]** : le fantastique est le temps d'une *hésitation* entre explication naturelle (l'étrange) et surnaturelle (le merveilleux) (de mémoire). Freud (1919) **[OT]** : l'inquiétant est « jene Art des Schreckhaften, welche auf das Altbekannte, Längstvertraute zurückgeht » (cette sorte d'effrayant qui remonte au connu de longue date, au familier depuis longtemps, notre traduction), et il rappelle chez Jentsch le doute sur le caractère animé d'un être apparemment vivant. Fisher (2016) **[OT]** : le *weird* est la présence de ce qui n'a pas sa place ; l'*eerie* naît d'un défaut d'absence (quelque chose là où il ne devrait rien y avoir) ou d'un défaut de présence (rien là où il devrait y avoir quelque chose), et pose la question de l'agent : qui agit, s'il y a quelqu'un ? (de mémoire). Eco **[OT]** : l'œuvre ouverte programme ses lectures ; toute interprétation n'est pas permise. Empson, *Seven Types of Ambiguity* (1930) **[OT]**.

**(c)** *The Turn of the Screw* (1898) : lecture surnaturelle et lecture psychologique tiennent toutes deux d'un bout à l'autre, et la critique en débat depuis les années 1930 (notice Wikipédia). Aickman et ses « strange stories ».

**(d)** Trois niveaux à ne pas confondre. *Les faits de la nuit* : non ambigus à la fin, le twist les fixe. *Leur nature* (surnaturelle ou non, réelle ou mentale) : peut rester en hésitation todorovienne. *Leur sens moral* : doit rester ouvert. **Test des deux colonnes** : pour chaque lecture voulue, lister les éléments qui la soutiennent et ceux qui la contredisent ; une lecture légitime n'a aucun contradicteur, seulement des éléments qu'elle explique moins bien que l'autre. Tout élément que *aucune* lecture n'explique est une incohérence, à corriger ou à couper. Un huis clos est un terrain d'*eerie* plus que de *weird* : chaise vide, couvert en trop, son sans source.

## 1.3 Traditions de l'horreur et du huis clos : ce que nous retenons

**Lovecraft [OT, essai d'écrivain].** « The oldest and strongest emotion of mankind is fear, and the oldest and strongest kind of fear is fear of the unknown. » (« La plus ancienne et la plus forte émotion de l'humanité est la peur, et la plus ancienne et la plus forte des peurs est celle de l'inconnu », notre traduction). Critère du récit réussi : non l'agencement de l'intrigue mais la création d'une sensation, que Lovecraft décrit comme une écoute, « a subtle attitude of awed listening, as if for the beating of black wings or the scratching of outside shapes and entities on the known universe's utmost rim » (une attitude d'écoute saisie d'effroi, comme si l'on guettait un battement d'ailes noires ou un grattement au bord du monde connu, notre traduction). Leçon : l'horreur est une posture d'écoute. Nous en faisons un principe de conception sonore (Partie 2).

**M. R. James [MP, préfaces d'auteur].** Ses principes, dispersés dans des préfaces (1911, 1924) et un essai (1929) que je n'ai pas pu consulter directement, sont résumés par Lovecraft : « A ghost story, he believes, should have a familiar setting in the modern period, in order to approach closely the reader's sphere of experience. Its spectral phenomena, moreover, should be malevolent rather than beneficent; since fear is the emotion primarily to be excited. » Troisième règle selon Lovecraft : éviter le jargon occultiste ou pseudo-scientifique. Lovecraft ajoute que James introduit ses phénomènes « cautiously and gradually; relieved at every turn by touches of homely and prosaic detail » (prudemment et graduellement, avec à chaque pas des touches de détail domestique et prosaïque, notre traduction). La notice Wikipédia cite en outre James lui-même : le lecteur doit se dire « If I'm not very careful, something of this kind may happen to me! ». Cinq règles à garder : cadre familier ; menace malveillante ; pas d'explication savante ; crescendo ; réticence.

**Jackson, Aickman, Ligotti [ŒUVRE et essais].** Jackson : la maison comme personnage, la focalisation sur une conscience fragile. Aickman : l'étrange sans solution, à condition que l'émotion, elle, soit exacte (lecture personnelle ; ses textes théoriques, les introductions des *Fontana Book of Great Ghost Stories* qu'il dirigea de 1964 à 1972, n'ont pas été consultés). Ligotti, *The Conspiracy Against the Human Race* (2010) : pessimisme philosophique, humains comme marionnettes ; à rapprocher du fait que Maeterlinck destinait *Intérieur* à des marionnettes et du doute de Jentsch sur l'animé. Piste pour l'interlocuteur : qu'on puisse douter un instant qu'il soit quelqu'un.

**Carroll [OT].** L'horreur comme émotion mêlant menace et impureté ; son paradoxe (pourquoi chercher ce qui répugne ?) se résout par la curiosité : le plaisir vient du processus de découverte et de preuve (de mémoire). Conséquence : notre moteur n'est pas la peur brute mais l'envie de savoir sous la crainte de savoir.

**Folk horror [OT].** Scovell, *Folk Horror: Hours Dreadful and Things Strange* (2017). Sa « chaîne » : un *paysage* qui *isole* une communauté, d'où des *croyances et une morale déviées*, qui aboutissent à un *événement* (sacrifice, invocation) (de mémoire ; la notice Wikipédia « Folk horror » cite de lui l'« emphasis on landscape which subsequently isolates its communities and individuals »). Pour un huis clos : le paysage n'est présent que par le son (vent, cloche, essieu sur le chemin), l'isolement est la pièce, la croyance déviée est la règle du jeu de table, l'événement est la fin.

**Maeterlinck et le théâtre statique [ŒUVRE + OT].** Référence centrale pour notre projet. *L'Intruse* (1890) : une famille veille autour d'une lampe pendant qu'une femme repose dans la chambre voisine ; l'aïeul aveugle entend ce que les autres ne perçoivent pas. La mort n'est jamais montrée ni nommée ; elle est une suite d'événements sonores et de silences (voir 2.3). Dans la préface de son *Théâtre* (1901, consultée sur archive.org), Maeterlinck écrit : « La présence infinie, ténébreuse, hypocritement active de la mort remplit tous les interstices du poème. » Il appelle de ses vœux un « troisième personnage, énigmatique, invisible mais partout présent ». Et dans « Le tragique quotidien », il défend l'idée qu'« un vieillard assis dans son fauteuil, attendant simplement sous la lampe, écoutant sans le savoir toutes les lois éternelles qui règnent autour de sa maison, interprétant sans le comprendre ce qu'il y a dans le silence des portes et des fenêtres et dans la petite voix de la lumière » vit d'une vie plus profonde que le héros d'action. *Intérieur* (1894) fournit le modèle de l'ironie dramatique tenue (N12). Trois leçons : le drame peut être immobile ; le personnage principal peut être invisible ; le sous-texte est le texte.

**Sartre, Pinter, Beckett [ŒUVRE].** *Huis clos* : pas de bourreau, les autres suffisent ; la pièce fermée comme machine à vérité. Pinter : la *comedy of menace*, étiquette du critique Irving Wardle (1958), empruntée au sous-titre d'une pièce de David Campton et que Wardle a lui-même retirée ensuite (notice Wikipédia) ; un lieu banal, une conversation banale, une menace qui ne dit pas son nom, et du comique qui rend la menace pire. Beckett : rituels, répétitions, fin annoncée dès le titre. À retenir : la drôlerie n'est pas l'ennemie de l'effroi tant qu'elle appartient aux personnages et non à l'auteur.

## 1.4 Écrire un twist qui survit à la deuxième lecture

### 1.4.1 Définition de travail

Un twist final est, dans les termes de Sternberg **[OT]**, une *surprise* : la révélation d'une lacune dont le public ignorait jusqu'à l'existence, et qui l'oblige à réorganiser tout ce qu'il a cru comprendre. Il est *équitable* s'il satisfait Aristote **[OT]** : la reconnaissance doit naître « from the incidents themselves » et le dénouement de l'intrigue même. Autrement dit, le joueur n'a pas été trompé par une information fausse ; il s'est trompé lui-même, avec l'aide du récit, à partir d'informations vraies. Bordwell **[OT]** fournit le vocabulaire : une narration peut être *restreinte* (elle ne sait que ce que sait un personnage) et peu *communicative* (elle retient ce qu'elle sait) ; le twist équitable retient sans falsifier (de mémoire).

Un twist « survit à la deuxième lecture » quand la relecture est une expérience *différente et meilleure sur un autre plan* : le suspense de l'issue a disparu, l'ironie dramatique l'a remplacé (N12), et chaque réplique rend un second son.

### 1.4.2 Trois anatomies

Les détails ci-dessous sont cités de mémoire, sauf ceux attribués à une notice ; ils servent à dégager des mécanismes, non à faire autorité sur les films.

| | *Sixième Sens* (Shyamalan, 1999) | *Les Autres* (Amenábar, 2001) | *Shutter Island* (Scorsese, 2010, d'après Lehane, 2003) |
|---|---|---|---|
| Vérité retenue | Le psychologue est mort depuis la première séquence. | La mère et ses enfants sont les fantômes ; les « intrus » sont les vivants. | L'enquêteur est le patient ; l'enquête est une mise en scène thérapeutique. |
| Règle du monde donnée avant la fin | L'enfant l'énonce : les morts ne savent pas qu'ils sont morts et ne voient que ce qu'ils veulent voir. | Les règles de la maison (portes, rideaux, lumière) et l'album des morts. | Les anagrammes, la « règle de quatre », les avertissements des patients. |
| Mécanisme d'aveuglement | Ellipses conversationnelles : les scènes commencent après le moment où quelqu'un aurait dû répondre ; nous supposons l'échange qui manque. | Point de vue inversé : nous adoptons le camp de ceux qui ont peur, donc nous les croyons vivants. | Focalisation sur une conscience délirante que le film ne signale pas comme telle. |
| Présages typiques | Le rouge, réservé à ce que l'autre monde a touché ; le lent mouvement de caméra vers le psychologue sur la réplique-clé (notice Wikipédia « The Sixth Sense », qui rapporte que l'équipe craignait d'en dire trop). Le froid, les vêtements, le dîner d'anniversaire. | Domestiques qui « connaissent la maison » ; brouillard ; mari revenu absent. | Gestes maladroits du partenaire, nervosité des gardiens, un verre d'eau qui manque à l'image. |
| Ce qui reste à la relecture | Un film sur un couple en deuil et un homme qui ne sait pas partir. | Un récit de déni maternel ; filiation avec *The Turn of the Screw* suggérée par la critique (notice Wikipédia « The Others »). | Une dernière réplique qui rouvre une ambiguïté (rechute ou choix ?). |

Quatre leçons communes. (1) **La vérité tient en une phrase** et répond à une question que le récit a effectivement posée. (2) **La règle du monde est énoncée à voix haute** avant la révélation, sous un déguisement (parole d'enfant, règlement domestique, jeu de lettres). (3) **Le mécanisme d'aveuglement exploite une habitude du spectateur**, non un mensonge : nous complétons les ellipses, nous épousons le point de vue offert. (4) **Le twist change le sens émotionnel**, pas seulement les faits : l'histoire d'après est plus triste, plus humaine, que l'histoire d'avant. Vera Tobin (*Elements of Surprise*, 2018) **[OT]** rattache la surprise réussie à des biais cognitifs ordinaires, notamment notre difficulté à isoler ce que nous savons de ce que savent les autres (de mémoire ; référence vérifiée).

### 1.4.3 Ce que dit la recherche expérimentale

- Leavitt & Christenfeld (2011) **[ES]**, *Psychological Science* : des nouvelles précédées d'un paragraphe qui en divulguait l'issue ont été *davantage* appréciées que les versions intactes. Les auteurs avancent que connaître la fin libère l'attention pour les détails et la qualité du récit (résumé consulté).
- Johnson & Rosenbaum (2015) **[ES]**, *Communication Research* (N = 412, plan intra-sujets) : résultat inverse. Les récits non divulgués ont été jugés plus amusants, plus prenants, et aussi plus émouvants et plus agréables en général (résumé consulté).
- Gerrig (1989) **[ES]** : le « suspense anomal ». Des lecteurs peuvent être rendus momentanément incertains d'une issue qu'ils connaissent parfaitement lorsqu'un obstacle est mis en scène (trois expériences ; résumé consulté).

**Lecture honnête.** Les résultats se contredisent ; ils portent sur de courtes nouvelles lues en laboratoire, pas sur des jeux. On peut seulement en tirer ceci : l'effet d'une divulgation n'est pas uniformément destructeur, et une part du plaisir narratif ne dépend pas de l'ignorance de l'issue. Décision de conception **[règle maison]** : protéger la surprise (one-shot, pas de bande-annonce explicative), *et* écrire comme si le joueur connaissait la fin, pour que la relecture mentale tienne.

### 1.4.4 Checklist des présages équitables

À cocher sur le scénario complet, par quelqu'un qui connaît la fin.

1. **Phrase-vérité.** La révélation s'écrit en une phrase simple. Si elle demande trois subordonnées, elle n'est pas prête.
2. **Question posée.** Elle répond à la question centrale ouverte dans le premier quart (N4).
3. **Règle énoncée.** La loi qui rend la vérité possible est dite au joueur avant le dernier tiers, par un personnage qui a une raison de la dire.
4. **Trois présages indépendants au moins.** Si le joueur en manque deux, il en reste un. (Heuristique voisine de la *règle des trois indices* en usage chez les concepteurs de scénarios de jeu de rôle **[MP]**, non relue.)
5. **Quatre canaux.** Présages *verbaux* (une réplique), *matériels* (un objet, une place vide), *sonores* (un motif, un silence), *mécaniques* (une règle du jeu de table qui se comporte étrangement).
6. **Alibi.** Chaque présage a une explication naïve entièrement satisfaisante au moment où il apparaît.
7. **Calendrier.** Un présage dans le premier quart, un au milieu, un juste avant la révélation ; le dernier est le plus lisible.
8. **Aucun fait nouveau au moment du twist.** La révélation réarrange ; elle n'ajoute rien (Aristote, contre le *deus ex machina*).
9. **Zéro phrase fausse de l'interface.** Descriptions, sous-titres sonores et intitulés de choix sont vrais dans les deux lectures.
10. **Mensonges motivés.** Tout mensonge d'un personnage a un motif que le joueur pourra reconstituer, et laisse une trace.
11. **Actes du joueur recontextualisés.** Ce que le joueur a *fait* prend un sens nouveau, cohérent avec la vérité (comme dans *BioShock*, 2007, où l'obéissance du joueur devient le sujet). Aucun de ses choix n'a été truqué.
12. **Temps de reconnaissance.** Après la révélation, le jeu rejoue ou remontre trois à cinq moments antérieurs (images, répliques, sons) pour amorcer la relecture, puis se tait.
13. **Reste.** Une ambiguïté de sens survit au twist (N20), comme la dernière réplique de *Shutter Island*.

### 1.4.5 La double lecture de chaque réplique

**Méthode.** Le script est tenu dans un tableau à quatre colonnes ; aucune ligne n'est validée tant que la colonne 3 est vide.

| Réplique | Lecture naïve (1re partie) | Lecture vraie (relecture) | Procédé |
|---|---|---|---|
| *exemple fictif* « Tu es resté longtemps. » | Reproche poli à un invité qui s'attarde. | Constat littéral sur une durée bien plus grande. | Adverbe de durée sans borne. |
| *exemple fictif* « Personne ne t'a rien demandé. » | Rebuffade. | Description exacte : personne ne s'est adressé à lui. | Idiotisme pris au pied de la lettre. |
| *exemple fictif* « On veille, ce soir. » | On reste éveillé tard. | On veille quelqu'un. | Polysémie de *veiller*. |

**Procédés disponibles en français** (boîte à outils, non exhaustive) :

- *Pronoms et déictiques sans ancrage* : « il », « elle », « ici », « ce soir », « depuis », dont l'antécédent change d'une lecture à l'autre.
- *« On »* : inclut ou exclut le joueur selon la lecture.
- *Idiotismes littéralisés* : l'expression figée est vraie mot à mot.
- *Polysémies* : veiller, passer, partir, rester, garder, reconnaître, revenir.
- *Temps verbaux* : un imparfait là où le joueur attend un présent ; un passé composé sans date.
- *Présuppositions* : la phrase tient pour acquis ce que le joueur ignore (« encore », « déjà », « toujours », « de nouveau »).
- *Réponses à côté* : l'interlocuteur répond exactement, mais à une autre question que celle que le joueur croit avoir posée.
- *Tutoiement et vouvoiement* : le passage de l'un à l'autre est une information.

**Contrainte d'intensité.** Une réplique à double fond toutes les six à dix répliques suffit **[règle maison]**. Au-delà, le joueur sent le procédé et se met à chercher la trappe ; le dialogue cesse d'être une conversation.

### 1.4.6 Fair play : sept engagements

Le roman à énigme de l'âge d'or s'est donné des codes d'honneur (Knox, 1929 ; Van Dine, 1928) **[MP]** dont l'esprit est : tout indice utile est montré au lecteur, le coupable apparaît tôt, rien ne se résout par hasard ou par un pouvoir non annoncé (de mémoire). Transposition pour nous **[règle maison]** :

1. Tout ce qui est nécessaire pour comprendre la fin a été montré, dit ou donné à entendre.
2. Ce qui porte la vérité est présent dès le premier quart.
3. L'interface ne ment pas ; elle choisit ce qu'elle montre.
4. Le surnaturel éventuel obéit à des règles, et ces règles sont données.
5. Aucun choix du joueur n'est puni pour une information qu'il ne pouvait pas avoir.
6. L'ignorance du joueur a une cause dans la fiction.
7. La fin ne dit pas « rien de tout cela n'a eu lieu » : ce qui a été vécu garde son poids.

### 1.4.7 Protocole de test

- **Relecteur informé.** Une personne qui connaît la fin lit tout le script et marque chaque ligne qui triche (fausse dans la lecture vraie) ou qui crie (présage sans alibi). Objectif : zéro triche.
- **Joueurs naïfs.** Après la partie, trois questions : « À quel moment avez-vous soupçonné ? », « Qu'est-ce qui aurait dû vous alerter ? », « Qu'est-ce qui vous semble injuste ? ». Cible indicative **[règle maison]** : une minorité devine avant la fin ; presque tous citent spontanément au moins deux présages après coup ; personne ne répond à la troisième question.
- **Joueurs avertis.** Quelques testeurs jouent en connaissant la fin. Si l'expérience s'effondre, l'atmosphère et les personnages ne portent pas assez.
- **Écoute seule.** Faire entendre la bande-son d'une partie à quelqu'un qui connaît la fin : les présages sonores sont-ils repérables ?

### 1.4.8 Anti-modèles

Le rêve ou l'hallucination qui annule tout ; le jumeau, le double ou le pouvoir sorti de nulle part ; le twist qui contredit une image ou une phrase de l'interface ; le twist purement factuel, sans effet sur le sens ; l'empilement de twists, où le dernier dévalue les précédents ; la révélation expliquée par un monologue, alors qu'un objet posé sur la table ou un son qui s'arrête suffirait.

## 1.5 Écrire pour un joueur qui agit

### 1.5.1 Trois écarts de savoir

La notice Wikipédia consacrée à Jon Ingold relève que ses œuvres se distinguent par l'attention portée aux niveaux de connaissance respectifs du joueur et du personnage joué, l'effet reposant souvent sur un joueur qui en comprend plus que le personnage, ou l'inverse. C'est la variable centrale de notre écriture **[MP]**.

| Écart | Effet | Usage dans un jeu à twist |
|---|---|---|
| Joueur = personnage | Découverte partagée, identification. | Régime par défaut des deux premiers tiers. |
| Joueur > personnage | Ironie dramatique jouée : le joueur choisit pour quelqu'un qui ne voit pas le danger. | Ponctuel, pour donner au joueur de l'avance et de la culpabilité. |
| Joueur < personnage | Le personnage sait, ou a su, ce que le joueur ignore. | Cœur du twist. Exige les précautions ci-dessous. |

### 1.5.2 Le joueur comme personnage amnésique ou ignorant

**Intérêts.** L'ignorance du joueur et celle du personnage coïncident, donc l'exposition devient de l'action : apprendre, c'est jouer. Le procédé est ancien et éprouvé (*Amnesia: The Dark Descent*, 2010 ; *Disco Elysium*, 2019) **[ŒUVRE]**.

**Risques.**

1. *Le cliché.* L'amnésie pure est usée ; le joueur averti la lit comme l'annonce d'un twist.
2. *La triche perçue.* « Mon personnage le savait, et le jeu me l'a caché » : le joueur se sent dépossédé plutôt que surpris.
3. *Le choix aveugle.* On lui a demandé de décider sans les éléments, puis on le juge.
4. *La dissonance.* Ce que le jeu lui fait faire contredit ce que l'histoire dit de lui. Clint Hocking a nommé « dissonance ludonarrative » le conflit entre le récit porté par les règles et le récit porté par les scènes (2007 ; notice Wikipédia) **[MP]**.
5. *L'injouable à la relecture.* Les répliques du joueur sonnent faux quand on connaît la fin.

**Bonnes pratiques [règle maison], appuyées sur les sources.**

- **Motiver l'ignorance.** Fatigue, nuit, alcool, deuil, déni, convention sociale (on ne pose pas ces questions à table). L'ignorance n'est pas un état, c'est un comportement du personnage, et il dit quelque chose de lui.
- **Préférer le déni à l'amnésie.** Un personnage qui *ne veut pas* savoir permet la double lecture de ses propres répliques ; un personnage qui *ne peut pas* savoir n'en permet aucune.
- **Faire porter la vérité par les autres.** Les personnages non joueurs traitent le joueur, dès la première scène, conformément à ce qu'il est vraiment. C'est le principe de *Sixième Sens* transposé.
- **Proposer des choix d'attitude plutôt que des choix de faits.** Le joueur ne sait pas ce qui s'est passé ; il sait très bien s'il veut être doux, méfiant, insolent, s'il veut rester ou partir. Ces choix restent vrais dans les deux lectures.
- **Écrire les options du joueur à double fond**, comme le reste (1.4.5).
- **Aucun choix aveugle sanctionné** (engagement 5 de 1.4.6).
- **Rendre au joueur ses actes.** À la révélation, lui remontrer ce qu'il a choisi. La reconnaissance porte alors sur lui-même, ce qui est la forme la plus forte depuis *Œdipe*.

### 1.5.3 Agentivité, effort, tension entre récit et interaction

- Murray **[OT]** définit l'*agency* comme « the satisfying power to take meaningful action and see the results of our decisions and choices » (le pouvoir gratifiant d'accomplir une action qui a du sens et d'en voir les résultats, notre traduction ; cité d'après la notice Wikipédia « Hamlet on the Holodeck »). Dans un récit court et très écrit, l'agentivité n'est pas la quantité d'embranchements ; c'est le fait que **chaque choix soit reconnu** : l'interlocuteur s'en souvient, le reprend, s'en sert contre le joueur. Cible **[règle maison]** : tout choix reçoit un écho dans les deux beats qui suivent, et un tiers des choix reçoivent un second écho beaucoup plus tard.
- Aarseth **[OT]** : un texte ergodique exige du lecteur un effort non trivial pour être traversé. Le caractère « cryptique » du jeu est cet effort. Il doit rester un effort d'**interprétation** (relier un son, un objet, une phrase), jamais un effort de manipulation.
- Ryan **[OT]** : le récit, conçu d'en haut par un auteur, et l'interaction, qui vient d'en bas, tirent en sens contraires ; plus l'arc est serré, moins la liberté est grande (de mémoire). Un récit à révélation finale est du côté serré. Mieux vaut l'assumer : une colonne vertébrale unique, une forte variation de *texture* (ton de la relation, ordre des aveux, objets manipulés), et une divergence réelle seulement dans la manière dont la fin est reçue.
- Emily Short **[MP]**, autrice de *Galatea* (2000), jeu-conversation avec un unique personnage, et de chapitres sur les systèmes de conversation avec des personnages non joueurs (*IF Theory Reader*, 2011 ; notice Wikipédia). Leçon de ce courant, de mémoire : dans un face-à-face, l'état à modéliser n'est pas l'intrigue mais la **relation** (confiance, irritation, ce qui a déjà été dit). Quelques variables relationnelles suffisent à donner l'impression d'un interlocuteur qui écoute.

### 1.5.4 La seconde personne

La fiction interactive textuelle s'écrit au « tu » depuis ses origines (Montfort, *Twisty Little Passages*, 2003 **[OT]**). Le français ajoute une ressource que l'anglais n'a pas.

- **« Tu » ou « vous ».** « Vous » installe la distance, le rituel, l'ancien temps. « Tu » installe l'intimité ou l'emprise. Deux voix sont à distinguer : celle de l'interface (descriptions, intitulés) et celle de l'interlocuteur. Proposition **[règle maison]** : interface neutre, au présent, presque sans pronom ; interlocuteur au « vous » ou au « tu » selon la relation, **avec un basculement unique** de l'un à l'autre, placé sur un barreau de l'échelle de révélation. Ce basculement est un retournement en soi.
- **Présent de l'indicatif.** Il colle au temps réel de la table et rend les imparfaits de l'interlocuteur remarquables (1.4.5).
- **Ne pas dicter les émotions.** « Tu as peur » est une phrase que le joueur peut démentir. Écrire des perceptions (« Le feu ne chauffe plus ton côté de la table ») et laisser la peur lui appartenir. C'est la réticence de James et l'atmosphère de Lovecraft appliquées à la grammaire.
- **Laisser le pronom flotter.** Certains « tu » de l'interlocuteur peuvent viser le personnage ou la personne qui tient le téléphone (N16). À doser : une ou deux fois dans la partie.

### 1.5.5 Dialogues courts lisibles sur mobile

Ces règles sont des **[règles maison]**, à valider en test sur appareil ; elles s'appuient sur la pratique du genre, non sur des études.

- **Une idée par réplique.** Deux lignes à l'écran d'un téléphone tenu en portrait, trois au maximum ; soit, selon la mise en page, de l'ordre de 60 à 120 signes.
- **La main rendue souvent.** Jamais plus de trois répliques consécutives de l'interlocuteur sans un toucher du joueur, même s'il ne s'agit que de continuer.
- **Le mot important en fin de phrase.** C'est le dernier mot lu qui résonne pendant le silence qui suit.
- **Pas de ping-pong question/réponse.** Une réplique sur trois au moins ne répond pas à la précédente (N6).
- **Les silences sont écrits.** Un écran qui ne contient qu'un sous-titre sonore, ou rien, est une réplique. Pinter notait ses pauses ; nous les codons.
- **Choix.** Deux ou trois options, rarement quatre ; six à huit mots chacune ; un verbe en tête ; des intentions réellement différentes (pas trois façons de dire oui). Ce que le personnage dit ensuite peut être plus long que l'intitulé, jamais contraire à lui.
- **Typographie comme mise en scène.** Italique pour ce qui est entendu ou pensé ; crochets pour les sous-titres sonores (2.6) ; la réplique apparaît avec un son discret qui lui donne du poids (S14).
- **Mémoire à court terme.** Un nom propre ou un objet important est répété dans les trois écrans qui suivent sa première mention ; le lecteur sur mobile est interrompu, distrait, dans le noir.

**Budget de mots (estimation).** La méta-analyse de Brysbaert (2019) **[ES]** situe la vitesse de lecture silencieuse des adultes, en anglais, autour de 240 à 260 mots par minute (chiffres de mémoire ; référence vérifiée, texte non relu). Un jeu d'ambiance lu sur petit écran, avec pauses, sons et choix, se lit bien plus lentement. En retenant 150 mots par minute et 40 % du temps passé à lire, une partie de 1 à 3 h représente de l'ordre de **3 500 à 11 000 mots lus**. C'est le volume d'une nouvelle. Chaque réplique compte ; il n'y a pas de place pour le remplissage.

---

# PARTIE 2 — LE SON DANS L'HORREUR

## 2.1 Outils conceptuels

### 2.1.1 Michel Chion [OT]

Références vérifiées : *La Voix au cinéma* (Cahiers du cinéma / Éditions de l'Étoile, 1982 selon OpenAlex ; les notices Wikipédia française et anglaise donnent 1984, discordance signalée en bibliographie) et *L'Audio-vision. Son et image au cinéma* (Nathan, 1990 ; rééditions Armand Colin). Les ouvrages sont sous droits et n'ont pas pu être relus ici : **les définitions ci-dessous sont des paraphrases de mémoire**, à contrôler sur pièce avant toute citation publique.

| Concept | Définition (paraphrase) | Usage pour nous |
|---|---|---|
| **Son acousmatique** | Son entendu sans que sa cause soit vue. Terme repris de Pierre Schaeffer (*Traité des objets musicaux*, 1966), qui l'emploie pour l'écoute par haut-parleur. | Régime normal d'un huis clos nocturne : presque tout s'entend sans se voir. |
| **Acousmêtre** | Personnage-voix qu'on entend sans voir son corps, ni tout à fait dans l'image ni tout à fait dehors. On lui prête quatre pouvoirs : être partout, tout voir, tout savoir, tout pouvoir. Le montrer (*désacousmatisation*) les lui retire. | Toute présence qui parle ou respire sans être située. Ne la « montrer » qu'une fois, à la fin, ou jamais. |
| **Valeur ajoutée** | Ce qu'un son apporte à une image en donnant l'illusion que cela venait de l'image seule. | Une image fixe et pauvre (une table, une flamme) change de sens selon ce qu'on entend autour. Notre budget visuel peut rester faible. |
| **Synchrèse** | Soudure spontanée et irrésistible entre un événement sonore et un événement visuel qui tombent ensemble, même sans lien logique. | Un son synthétique bref, calé sur l'apparition d'un texte ou d'une carte, devient « le bruit de » cette chose. |
| **Point d'écoute** | Double question : d'où entend-on (sens spatial) ? qui entend (sens subjectif) ? | Le joueur est assis ; le point d'écoute ne bouge pas. Tout changement d'espace sonore signifie donc un changement *intérieur*. |
| **Trois écoutes** | *Causale* : qu'est-ce qui fait ce bruit ? *Sémantique* : que dit ce message ? *Réduite* (Schaeffer) : comment est ce son en lui-même, cause et sens mis à part ? | L'inquiétude est une écoute causale qui n'aboutit pas ; le murmure, une écoute sémantique qui n'aboutit pas. Le sound designer, lui, travaille en écoute réduite. |
| **In, hors-champ, off** | Source visible ; source non visible mais présente dans la scène ; source étrangère à l'espace-temps de la scène (musique « de fosse », voix de commentaire). Le hors-champ est *actif* quand il fait poser des questions, *passif* quand il installe un milieu. | Vent et feu : hors-champ passif. Pas, grattement, essieu : hors-champ actif. Le drone est off, et sa dérive vers le diégétique est un événement narratif. |
| **Silence** | Jamais un vide neutre : le négatif d'un son entendu juste avant ou imaginé, le produit d'un contraste. On le fait entendre par un petit bruit que lui seul rend audible. | Voir S11. |
| **Suspension** | Suppression d'un son que la situation devrait faire entendre ; le spectateur ressent un manque sans toujours l'identifier. | Couper le vent avant un événement ; l'horloge qui ne bat plus. |
| **Sons « en creux »** | Sons que l'image appelle et qu'on ne donne pas à entendre, tandis que d'autres sons de la scène restent audibles. | Un geste visible et muet de l'interlocuteur ; une flamme qui danse sans crépiter. |
| **Extension** | Étendue de l'espace que les sons d'ambiance laissent percevoir autour de la scène, de nulle (ce qu'un seul personnage entend) à vaste (lointains). | Voir S15 : l'extension se referme au fil de la nuit. |
| **Effet anempathique** | Son ou musique indifférents au drame (mécanique, ritournelle), dont l'indifférence redouble l'émotion. | L'horloge, qui continue. |
| **Rendu ; indices sonores matérialisants** | Le son juste n'est pas le son réel mais celui qui *rend* la sensation. Les détails de frottement, de souffle, d'irrégularité font sentir la matière de la source. | Justifie la synthèse : nous fabriquons un rendu, pas une reproduction. Les irrégularités sont à synthétiser exprès. |

### 2.1.2 Schaeffer, Schafer, Murch

- **Pierre Schaeffer, *Traité des objets musicaux* (Seuil, 1966) [OT].** L'*objet sonore* : un son considéré pour lui-même dans l'écoute réduite, indépendamment de sa cause et de son sens. Son vocabulaire descriptif (masse, grain, allure, profil dynamique, de mémoire) sert de **langue de spécification** : on ne commande pas « un grincement inquiétant », on commande « masse complexe étroite vers 900 Hz, grain serré, allure irrégulière lente, attaque douce, extinction par à-coups ».
- **R. Murray Schafer, *The Tuning of the World* (1977) [OT].** Le *paysage sonore* (soundscape) et trois fonctions : *toniques* (keynote sounds, fond qu'on n'écoute plus), *signaux* (figures qu'on écoute) et *empreintes* (soundmarks, sons propres à un lieu). Un paysage *hi-fi* a un rapport signal/bruit favorable : chaque son se détache, on entend loin ; un paysage *lo-fi* masque tout (de mémoire). La campagne la nuit est le paysage hi-fi par excellence.
- **Walter Murch [MP].** Premier crédité « Sound Designer », pour *Apocalypse Now* (notice Wikipédia). Dans l'essai « Dense Clarity – Clear Density », il formule une *loi des deux et demi* : l'attention suit distinctement un ou deux éléments sonores de même nature ; à partir de trois, ils fusionnent en une masse. Un mixage peut être dense et clair à condition de ne pas empiler plus de deux couches de même type (de mémoire ; essai non accessible ici, **[NV]**).

### 2.1.3 Le son de jeu

- **Karen Collins, *Game Sound* (MIT Press, 2008) [OT].** L'audio *dynamique* regroupe l'audio *interactif* (répond aux gestes du joueur) et l'audio *adaptatif* (répond aux états du jeu) (de mémoire).
- **Superposition verticale et reséquencement horizontal [MP]** (Winifred Phillips, *A Composer's Guide to Game Music*, MIT Press, 2014 ; de mémoire) : faire varier la musique en ajoutant ou retirant des couches synchrones, ou en changeant l'ordre de segments.
- **Mark Grimshaw [OT]** : l'« écologie acoustique » du jeu, où le joueur est à la fois auditeur et source ; direction de *Game Sound Technology and Player Interaction* (IGI Global, 2011).
- **Kristine Jørgensen (2007) [OT]** : les sons *transdiégétiques*, qui appartiennent à la fois au monde du jeu et à l'interface (résumé consulté). C'est exactement le statut d'un signal narratif discret.
- **Whittington et Donnelly [OT].** William Whittington, *Sound Design and Science Fiction* (University of Texas Press, 2007) : référence vérifiée, mais l'ouvrage porte sur la science-fiction ; son intérêt est indirect. K. J. Donnelly, *The Spectre of Sound* (BFI, 2005), contient un chapitre « Demonic Possession: Horror Film Music » (titre vérifié par Crossref), et *Occult Aesthetics: Synchronization in Sound Film* (Oxford UP, 2014) traite de la synchronisation. Contenus non relus.

### 2.1.4 Andy Farnell, *Designing Sound* (MIT Press, 2010) [MP, manuel technique]

Référence vérifiée (OpenAlex). Thèse, de mémoire : au lieu d'enregistrer un son, on modélise le **processus physique** qui le produit, puis on le simplifie jusqu'à ce qu'il tourne en temps réel (audio procédural). Les exercices pratiques, écrits pour Pure Data, couvrent précisément notre inventaire : feu, vent, eau, grincements (frottement par adhérence et glissement), horloges, pas, cloches. Les recettes de la section 2.5 transposent ces modèles en nœuds Web Audio ; la transposition est la nôtre et la table des chapitres n'a pas pu être relue.

## 2.2 Ce que mesurent les études [ES]

| Étude | Résultat (d'après le résumé consulté, sauf mention) | Conséquence, avec ses limites |
|---|---|---|
| Shepard (1964), *JASA* | Des sons complexes faits de composantes à l'octave abolissent la transitivité des jugements de hauteur : on peut les disposer en cercle, chaque voisin paraissant plus aigu que le précédent. | Fondement de S10. |
| Risset (1969), *JASA* | Version en glissement continu (référence vérifiée, contenu de mémoire). | Idem. |
| Plomp & Levelt (1965), *JASA* | La dissonance de deux sons purs dépend de leur écart rapporté à la bande critique ; elle est maximale vers un quart de bande critique et disparaît au-delà d'une bande. | Fondement de S9 : l'inconfort se règle par l'écart de fréquence. |
| Zwicker & Fastl, *Psychoacoustics* (3e éd., 2007) | Traité de référence sur la rugosité et la force de fluctuation (chapitres vérifiés ; valeurs de mémoire : rugosité maximale pour une modulation d'amplitude vers 70 Hz, fluctuation vers 4 Hz). | Idem. |
| Arnal et al. (2015), *Current Biology* | Les cris humains occupent une zone de modulation rapide, la rugosité (de l'ordre de 30 à 150 Hz), peu utilisée par la parole ; les sons rugueux sont jugés plus alarmants (de mémoire ; pas de résumé disponible). | La rugosité est un signal d'alarme. À doser, jamais à imposer. |
| Trevor, Arnal & Frühholz (2020), *JASA* | La musique de film « terrifiante » imite la rugosité des cris. | Confirme S9 pour la musique. |
| Blumstein, Davitian & Kaye (2010), *Biology Letters* | Les bandes-son de films d'horreur contiennent plus de bruits non linéaires (cris bruités, bandes latérales non musicales) qu'attendu. | Analyse de corpus, pas une expérience. |
| Blumstein, Bryant & Kaye (2012), *Biology Letters* | Ajouter du bruit ou des sauts de fréquence à une musique neutre modifie l'éveil et la valence ; **associé à une vidéo anodine, l'effet sur l'éveil disparaît**. | Le contexte commande. Un son « effrayant » posé sur une scène qui ne l'est pas ne fonctionne pas. |
| Toprac & Abdel-Meguid (2011), in Grimshaw (dir.) | Dans un jeu : volume fort et son synchronisé à l'image produisent la *peur* ; volume moyen, l'*anxiété* ; sons acousmatiques et non synchronisés, le *suspense* ; volume faible, rien, par masquage. | Notre cible est l'anxiété et le suspense : niveau moyen, source cachée, désynchronisation. La combinaison « fort et synchronisé » est celle du sursaut, que nous écartons. |
| Garner, Grimshaw & Abdel Nabi (2010), Audio Mostly | Étude préliminaire : la manipulation de paramètres sonores peut moduler l'intensité de la peur dans un survival horror. | Résultat exploratoire. |
| Blumenthal et al. (2005), *Psychophysiology* | Recommandations de méthode pour l'étude du réflexe de sursaut. De mémoire : il est déclenché par des sons intenses à montée quasi instantanée. | Fonde les garde-fous sur le temps de montée et le contraste (2.6). |

**Réserve générale.** Ces études portent sur des extraits courts, notés sur des échelles, avec de petits échantillons. Elles indiquent des directions. Aucune ne valide un réglage : tous nos seuils chiffrés sont des **[règles maison]** à ajuster par tests d'écoute.

## 2.3 Études de cas

**Maeterlinck, *L'Intruse* (1890) : une partition avant l'heure [ŒUVRE].** Lue comme un conducteur sonore (texte de l'édition de 1901 consulté sur archive.org, orthographe de l'OCR rectifiée), la pièce enchaîne quatre gestes que nous reprenons tels quels.

1. *Retrait d'un son du fond.* « Je n'entends plus les rossignols. » Puis : « Il doit y avoir quelqu'un dans le jardin ; les rossignols se sont tus tout à coup. » Le premier signe de la présence est une disparition.
2. *Signal acousmatique muni d'un alibi.* Didascalie : « On entend, tout à coup, le bruit d'une faux qu'on aiguise au dehors. » C'est le jardinier, dit-on. Le spectateur entend autre chose.
3. *Le fond devient figure.* « Il me semble que l'horloge fait bien du bruit !… » Réponse : « C'est qu'on ne parle plus, grand-père. »
4. *Silence complet.* « Il y a un silence de mort. » Et plus loin, la fenêtre ouverte : « On entendrait marcher un ange. »

**Silent Hill (Konami, 1999 ; son : Akira Yamaoka) [ŒUVRE].** D'après la notice Wikipédia : une radio de poche prévient par des salves de parasites de l'approche des créatures, et le joueur peut l'éteindre ; Yamaoka a choisi une musique industrielle pour donner au jeu un caractère froid et rouillé, au point que l'équipe a d'abord pris ses compositions pour un bogue. Leçons : un **signal diégétique d'alerte** remplace la surprise par l'attente ; la frontière entre bruit, musique et défaut technique est elle-même un matériau. Étude universitaire : Bernard Perron, *Silent Hill: The Terror Engine* (2012) **[OT]**.

**Limbo (Playdead, 2010 ; son : Martin Stig Andersen) [ŒUVRE].** D'après la notice Wikipédia : Andersen, formé à la musique acousmatique, a construit une « musique » faite uniquement des sons de l'environnement ; il a évité les sons trop reconnaissables pour laisser le joueur interpréter ; il cite comme exemple le vent rendu muet à l'approche de l'araignée ; il a assemblé les sons en « grains » plutôt qu'en boucles ; il estime que l'absence de musique qui dise quoi ressentir rend le joueur plus effrayé. Pour *Inside* (2016), du même studio et du même concepteur sonore, on rapporte un traitement des sons par conduction à travers un crâne humain (de mémoire, **[NV]**, la notice n'ayant pas pu être chargée).

**Darkwood (Acid Wizard Studio, 2017) [ŒUVRE].** Survival horror en vue de dessus, où l'on se barricade la nuit dans un abri ; le jeu se présente comme effrayant « without having jump scares », et une critique le loue de ne pas reposer sur les sursauts (notice Wikipédia). C'est la preuve par l'exemple que le sursaut n'est pas nécessaire au genre, et le modèle le plus proche de notre situation : dedans, la nuit, ce qui est dehors ne s'atteint que par l'oreille.

**Drone et bruit comme musique.** La *drone music*, « the sustained tone branch of minimalism » selon La Monte Young, cité par la notice Wikipédia (la branche des sons tenus du minimalisme, notre traduction), et le *dark ambient*, fait de bourdons sombres et de partiels discordants (idem), fournissent le langage du fond musical. *Eraserhead* (Lynch, 1977), dont le réalisateur a lui-même conçu le son (idem), a montré qu'un ronflement continu peut tenir lieu de partition.

## 2.4 Architecture audio

Quatre bus, un par réglage utilisateur, vers un maître protégé par un limiteur de sécurité. Une variable unique, la **tension** (0 à 1), pilotée par la narration, commande les paramètres de toutes les sources (S15). Le générateur aléatoire est à graine fixe : les présages sonores sont identiques d'une partie à l'autre, condition du fair play (1.4.6).

```
sources d'ambiance (feu, vent, pièce) ──► bus AMBIANCES ─┐
sources ponctuelles (bois, cloche, essieu, horloge) ► bus EFFETS ─┤
drone, Shepard, rugosité ──► bus MUSIQUE ─┼─► MAÎTRE ─► limiteur ─► sortie
murmures, respiration ──► bus VOIX ─┘
```

> **Avertissement.** Les extraits de code qui suivent sont des **esquisses** : leur syntaxe a été contrôlée et ils ont été exécutés à blanc sur un simulacre de l'API (sans aucun rendu sonore), mais ils n'ont été ni exécutés dans un navigateur ni écoutés dans cette session (pas de navigateur ni d'appareil iOS disponibles). Toutes les valeurs sont des points de départ à régler à l'oreille. Les noms de nœuds et de méthodes sont ceux de la Web Audio API du W3C, cités de mémoire.

```js
// Socle : contexte, graine, bus, limiteur de sécurité
function mulberry32(a) {                       // générateur pseudo-aléatoire à graine
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = mulberry32(20261214);              // graine fixe : mêmes présages à chaque partie
const ctx = new AudioContext({ latencyHint: 'interactive' });

const maitre = ctx.createGain(); maitre.gain.value = 0.8;
const garde = ctx.createDynamicsCompressor();  // filet de sécurité, pas un outil de mixage
garde.threshold.value = -12; garde.knee.value = 6; garde.ratio.value = 20;
garde.attack.value = 0.003; garde.release.value = 0.25;
maitre.connect(garde).connect(ctx.destination);

const bus = {};
for (const nom of ['ambiances', 'effets', 'musique', 'voix']) {
  bus[nom] = ctx.createGain();                 // un curseur utilisateur par bus
  bus[nom].connect(maitre);
}

function bruit(secondes, brun) {               // tampon de bruit blanc ou brun, bouclable
  const n = Math.floor(secondes * ctx.sampleRate);
  const tampon = ctx.createBuffer(1, n, ctx.sampleRate);
  const d = tampon.getChannelData(0);
  let m = 0;
  for (let i = 0; i < n; i++) {
    const b = rnd() * 2 - 1;
    if (brun) { m = (m + 0.02 * b) / 1.02; d[i] = m * 3.5; } else { d[i] = b; }
  }
  return tampon;
}
const BLANC = bruit(4, false), BRUN = bruit(4, true);

function source(tampon) {                      // source de bruit en boucle, phase aléatoire
  const s = ctx.createBufferSource();
  s.buffer = tampon; s.loop = true;
  s.start(0, rnd() * tampon.duration);
  return s;
}
// Les navigateurs exigent un geste de l'utilisateur avant de produire du son.
document.addEventListener('pointerdown', () => ctx.resume(), { once: true });
```

## 2.5 Quinze principes de sound design pour un huis clos nocturne

Chaque fiche : **principe**, **source**, **recette** de synthèse, **garde-fous** propres. Les garde-fous communs sont en 2.6.

### S1 — Ne jamais montrer la source : le hors-champ acousmatique

**Principe.** Ce qui menace s'entend et ne se voit pas. Tant que l'écoute causale n'aboutit pas, l'inquiétude dure.
**Source.** Chion (acousmatique, acousmêtre, hors-champ actif) **[OT]** ; Schaeffer **[OT]** ; Toprac & Abdel-Meguid **[ES]** (acousmatique et non synchronisé : suspense) ; Fisher **[OT]** (l'*eerie* comme défaut d'absence) ; Limbo **[ŒUVRE]**.
**Recette (une présence derrière la cloison).** Bruit brun en boucle → `BiquadFilterNode` passe-bas 300 à 500 Hz (la cloison mange l'aigu) → `GainNode` à enveloppe lente (montée 1 à 2 s, tenue, chute 2 à 3 s) → `StereoPannerNode` dont le `pan` glisse sur plusieurs secondes → envoi partiel vers un `ConvolverNode` chargé d'une réponse impulsionnelle synthétique (bruit blanc à décroissance exponentielle de 1,5 à 2,5 s). Variante frottée : multiplier le gain par un oscillateur de 6 à 12 Hz, irrégulier.
**Garde-fous.** Rare : trois à cinq occurrences par partie. Jamais de panoramique brusque d'une oreille à l'autre. Sous-titre qui décrit le son, pas la cause : « [un frottement, derrière la cloison] ».

### S2 — Un lit hi-fi : peu de sons, tous lisibles

**Principe.** Le fond est calme et creux, pour que le moindre signal se détache et que l'on « entende loin ».
**Source.** Schafer (hi-fi, tonique, signal, empreinte) **[OT]** ; Toprac & Abdel-Meguid **[ES]** (un son faible est inefficace s'il est masqué).
**Recette (le ton de la pièce).** Bruit brun → passe-bas 180 à 250 Hz → gain très bas (vers −40 dBFS), plus une résonance douce (`peaking`, 110 à 140 Hz, Q 2 à 3, +4 dB) qui donne une « taille » à la pièce. Réserver la bande de 500 Hz à 4 kHz aux signaux : ne rien y laisser de permanent hormis les crépitements.
**Garde-fous.** Pas de souffle aigu continu (fatigue). Ne jamais descendre au silence numérique complet : sur téléphone, il se lit comme une panne.

### S3 — Le feu : tonique, source de lumière et baromètre

**Principe.** Le feu est le son-repère de la pièce. Son état (flambée, braises, cendres) date la nuit et suit la tension sans qu'on le remarque.
**Source.** Farnell (modèle du feu en trois composantes : ronflement, sifflement, crépitements) **[MP]** ; Schafer (tonique) ; Chion (rendu, indices matérialisants).
**Recette.** Voir le code. *Ronflement* : bruit brun, passe-bande grave, gain agité par un bruit très lent. *Sifflement* : bruit blanc, passe-haut 2,5 kHz, très bas. *Crépitements* : salves de bruit de 4 à 25 ms dans un passe-bande de fréquence aléatoire, tirées selon une loi exponentielle (2 à 12 par seconde selon l'intensité).

```js
function feu(sortie, intensite) {              // intensite : 0 (braises) … 1 (flambée)
  const ronfle = ctx.createBiquadFilter(); ronfle.type = 'bandpass';
  ronfle.frequency.value = 110; ronfle.Q.value = 0.8;
  const gRonfle = ctx.createGain(); gRonfle.gain.value = 0.10 * intensite;
  const lent = ctx.createBiquadFilter(); lent.type = 'lowpass'; lent.frequency.value = 3;
  const profondeur = ctx.createGain(); profondeur.gain.value = 0.5 * intensite;
  source(BRUN).connect(lent).connect(profondeur).connect(gRonfle.gain); // modulation lente du gain
  source(BRUN).connect(ronfle).connect(gRonfle).connect(sortie);

  const siffle = ctx.createBiquadFilter(); siffle.type = 'highpass'; siffle.frequency.value = 2500;
  const gSiffle = ctx.createGain(); gSiffle.gain.value = 0.012 * intensite;
  source(BLANC).connect(siffle).connect(gSiffle).connect(sortie);

  let t = ctx.currentTime + 0.1;
  setInterval(function () {                    // crépitements planifiés un peu en avance
    if (t < ctx.currentTime) t = ctx.currentTime + 0.05;
    while (t < ctx.currentTime + 0.5) {
      const s = ctx.createBufferSource(); s.buffer = BLANC;
      const f = ctx.createBiquadFilter(); f.type = 'bandpass';
      f.frequency.value = 1200 + rnd() * 5000; f.Q.value = 3 + rnd() * 5;
      const g = ctx.createGain(), duree = 0.004 + rnd() * 0.02;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.03 + rnd() * 0.12, t + 0.002);
      g.gain.exponentialRampToValueAtTime(0.0001, t + duree);
      s.connect(f).connect(g).connect(sortie);
      s.start(t, rnd() * 3, duree + 0.01);
      t += -Math.log(1 - rnd()) / (2 + 10 * intensite);
    }
  }, 250);
}
// feu(bus.ambiances, 0.6);
```

**Garde-fous.** Crête des crépitements sous −16 dBFS. Un crépitement plus fort que les autres peut servir de ponctuation, pas de sursaut. Le feu ne s'éteint jamais d'un coup sans cause visible et sous-titrée.

### S4 — Le vent : le dehors, et son retrait

**Principe.** Le vent est tout ce qui reste du monde extérieur. On le module pour faire respirer la pièce ; on le *retire* pour annoncer.
**Source.** Farnell (bruit filtré dont la fréquence et le niveau suivent un signal lent de rafale) **[MP]** ; Chion (suspension, extension) **[OT]** ; Limbo (vent rendu muet à l'approche du danger) et *L'Intruse* (les rossignols se taisent) **[ŒUVRE]**.
**Recette.** Bruit blanc → passe-bande (Q 2 à 6) dont la fréquence centrale glisse entre 300 et 900 Hz selon une « rafale » : somme de deux ou trois oscillateurs très lents (0,05 à 0,3 Hz, périodes sans rapport simple) envoyée dans `frequency` et, au carré, dans le gain. Sifflement de serrure : second passe-bande étroit (Q 20 à 40, 700 à 2 000 Hz), audible seulement au sommet des rafales. Vent entendu de l'intérieur : passe-bas final vers 600 Hz.
**Garde-fous.** Le sifflement étroit est fatigant : par bouffées de moins de trois secondes. Le retrait dure au moins deux secondes (`setTargetAtTime`), et il est sous-titré quand il compte : « [le vent est tombé] ».

### S5 — Le bois et l'essieu : la matière qui travaille

**Principe.** Craquements de charpente et grincement d'essieu sont des sons de *matière sous contrainte*. Ils suggèrent un poids, un mouvement, une approche, sans rien montrer.
**Source.** Farnell (grincement par adhérence et glissement, excitant des résonances) **[MP]** ; Chion (indices sonores matérialisants) **[OT]** ; Scovell **[OT]** pour l'imaginaire rural.
**Recette.** *Excitation* : train d'impulsions irrégulier, par un `OscillatorNode` en dent de scie dont la fréquence suit une courbe de « force » lente et bruitée (5 à 60 Hz pour un craquement, 200 à 900 Hz pour un cri d'essieu), ou par un `AudioWorklet` qui modélise le frottement. *Corps* : banc de trois à cinq passe-bandes en parallèle (bois : environ 180, 420, 950, 1 800 Hz, Q 10 à 30 ; essieu : deux résonances vers 1,2 et 2,8 kHz). *Enveloppe* : montée douce, extinction par à-coups. Pour l'essieu, répéter le gémissement au rythme d'un tour de roue (toutes les 0,7 à 1,5 s) : la **périodicité** dit « véhicule », son ralentissement dit « il s'arrête ».
**Garde-fous.** Les résonances aiguës de l'essieu sont agressives : niveau bas, passe-bas de distance, jamais plus de quelques secondes d'affilée.

### S6 — L'horloge : le temps qui ne compatit pas

**Principe.** L'horloge mesure la nuit, cadence la parole et reste indifférente. Elle s'entend davantage quand on se tait. Son arrêt est l'événement sonore le plus fort dont nous disposions.
**Source.** Chion (effet anempathique ; le silence rendu audible par un petit bruit) **[OT]** ; *L'Intruse* **[ŒUVRE]** ; Farnell (horloges) **[MP]**.
**Recette.** Chaque battement : deux clics rapprochés (bruit de 50 ms, passe-bande vers 3 kHz) et une résonance de caisse (passe-bande vers 420 Hz) ; le « tac » un peu plus grave que le « tic ». La planification se fait sur l'horloge audio (`ctx.currentTime`), avec une minuterie qui ne sert qu'à remplir la file.

```js
function horloge(sortie, periode) {            // periode : fonction qui rend la durée du prochain battement
  let t = ctx.currentTime + 0.2, tac = false;
  function clic(quand, niveau, grave) {
    const s = ctx.createBufferSource(); s.buffer = BLANC;
    const aigu = ctx.createBiquadFilter(); aigu.type = 'bandpass';
    aigu.frequency.value = grave ? 2600 : 3100; aigu.Q.value = 6;
    const caisse = ctx.createBiquadFilter(); caisse.type = 'bandpass';
    caisse.frequency.value = 420; caisse.Q.value = 8;
    const gCaisse = ctx.createGain(); gCaisse.gain.value = 0.6;
    const g = ctx.createGain();
    g.gain.setValueAtTime(niveau, quand);
    g.gain.exponentialRampToValueAtTime(0.0001, quand + 0.05);
    s.connect(aigu).connect(g);
    s.connect(caisse).connect(gCaisse).connect(g);
    g.connect(sortie);
    s.start(quand, rnd() * 3, 0.06);
  }
  const minuterie = setInterval(function () {
    if (t < ctx.currentTime) t = ctx.currentTime + 0.05;
    while (t < ctx.currentTime + 0.3) {
      clic(t, 0.10, tac); clic(t + 0.012, 0.05, tac);   // échappement : deux clics
      tac = !tac; t += periode();
    }
  }, 100);
  return { arreter: function () { clearInterval(minuterie); } };
}
// const pendule = horloge(bus.effets, () => 1.0);
```

**Usages narratifs.** Dérive imperceptible du tempo (la période passe de 1,00 à 1,06 s sur une heure) ; remontée lente de 3 dB quand aucun texte n'est apparu depuis quelques secondes (« C'est qu'on ne parle plus ») ; arrêt.
**Garde-fous.** Un tic-tac répété est pénible pour certaines personnes : option pour l'atténuer. L'arrêt est sous-titré : « [l'horloge s'est arrêtée] ».

### S7 — La cloche lointaine : un signal rare, qui compte

**Principe.** Un seul son vient de très loin. Il est rare, il se compte, il marque les actes. Parce qu'on le compte, il peut porter un indice.
**Source.** Schafer (signal, empreinte sonore) **[OT]** ; Farnell (synthèse additive de cloche) **[MP]** ; folk horror (la communauté qu'on ne voit pas) **[OT]**.
**Recette.** Somme de partiels inharmoniques à décroissances inégales (rapports usuels approximatifs d'une cloche d'église : 0,5 ; 1 ; 1,2 ; 1,5 ; 2 ; 2,5 ; 3 ; 4), chaque partiel doublé à moins d'un hertz pour obtenir le battement lent caractéristique. La distance se code par un passe-bas (l'air absorbe l'aigu), un niveau bas et beaucoup de réverbération.

```js
function cloche(sortie, f0, quand, niveau) {   // ex. cloche(bus.effets, 196, ctx.currentTime + 1, 0.03)
  const partiels = [[0.5, 1.0, 9], [1.0, 0.8, 6], [1.2, 0.6, 4.5], [1.5, 0.35, 3],
                    [2.0, 0.5, 2.5], [2.5, 0.2, 1.6], [3.0, 0.15, 1.2], [4.0, 0.1, 0.8]];
  const lointain = ctx.createBiquadFilter(); lointain.type = 'lowpass';
  lointain.frequency.value = 1400; lointain.connect(sortie);
  for (const [rapport, ampli, duree] of partiels) {
    for (const ecart of [0, 0.7]) {            // doublet désaccordé : battement lent
      const o = ctx.createOscillator(), g = ctx.createGain();
      o.frequency.value = f0 * rapport + ecart;
      g.gain.setValueAtTime(0.0001, quand);
      g.gain.exponentialRampToValueAtTime(niveau * ampli / 2, quand + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, quand + duree);
      o.connect(g).connect(lointain);
      o.start(quand); o.stop(quand + duree + 0.1);
    }
  }
}
```

**Garde-fous.** Si le nombre de coups est un indice, il est sous-titré avec son compte : « [la cloche, au loin : onze coups] ». Attaque de 20 ms au moins.

### S8 — Le drone : une tenue presque immobile

**Principe.** Sous la scène, une note tenue qui ne va nulle part. Elle installe une attente sans objet et se dégrade lentement.
**Source.** Drone music, dark ambient (définitions : notices Wikipédia) ; Yamaoka et *Eraserhead* **[ŒUVRE]** ; Collins **[OT]** pour l'adaptativité.
**Recette.** Deux à quatre `OscillatorNode` (sinus ou triangle) : fondamentale entre 55 et 110 Hz, octave, quinte, chacun doublé à 0,1 à 0,5 Hz d'écart (battements très lents) → passe-bas 300 à 800 Hz dont la coupure dérive (oscillateur à 0,02 à 0,1 Hz) → bus MUSIQUE. Ajouter les harmoniques 2 et 3 à niveau audible : un haut-parleur de téléphone restitue très peu le grave, et c'est par eux que l'oreille reconstitue la fondamentale.
**Garde-fous.** Niveau de fond (−30 à −24 dBFS). Aucune promesse d'effet par infrasons. Curseur MUSIQUE séparé : le jeu doit rester complet sans drone.

### S9 — Battements et rugosité : l'inconfort dosé

**Principe.** Deux fréquences voisines battent ; rapprochées autrement, elles râpent. On dispose ainsi d'un réglage continu, du trouble léger à l'alarme.
**Source.** Plomp & Levelt (1965) **[ES]** ; Zwicker & Fastl **[ES]** ; Arnal et al. (2015), Trevor et al. (2020) **[ES]** ; Schaeffer (grain, allure) **[OT]**.
**Recette.** *Battement* : deux sinus à f et f + Δ, Δ de 0,3 à 4 Hz, pour une pulsation lente, presque une respiration. *Rugosité* : modulation d'amplitude entre 30 et 150 Hz, la profondeur servant de curseur.

```js
function rugueux(sortie, porteuseHz, modulationHz) {
  const porteuse = ctx.createOscillator(); porteuse.frequency.value = porteuseHz; // ex. 220
  const am = ctx.createGain(); am.gain.value = 0.02;                              // niveau moyen
  const mod = ctx.createOscillator(); mod.frequency.value = modulationHz;         // 30 à 150
  const profondeur = ctx.createGain(); profondeur.gain.value = 0;                 // 0 → 0.02
  mod.connect(profondeur).connect(am.gain);    // un signal branché sur un AudioParam s'ajoute à sa valeur
  porteuse.connect(am).connect(sortie);
  porteuse.start(); mod.start();
  return profondeur.gain;                      // à automatiser : la rugosité monte et redescend
}
```

**Garde-fous.** La rugosité est conçue par la nature pour alarmer : moins de quinze secondes par épisode, profondeur partielle, jamais à fort niveau ni entre 2 et 5 kHz. Réservée aux deux ou trois sommets de la partie.

### S10 — L'effet Shepard-Risset : une chute qui n'arrive jamais

**Principe.** Un glissement qui semble monter ou descendre sans fin. Une tension sans résolution possible, donc sans relâchement tant qu'on ne l'arrête pas.
**Source.** Shepard (1964), Risset (1969) **[ES]**. Emplois connus : l'escalier sans fin de *Super Mario 64*, *Dunkirk* (notice Wikipédia « Shepard tone »).
**Recette.** Plusieurs sinus espacés d'une octave glissent ensemble ; chacun a un gain en cloche selon sa position dans le registre, nul aux deux extrémités, de sorte que l'entrée par le grave et la sortie par l'aigu sont inaudibles.

```js
function shepard(sortie, dureeOctave, niveau, montant) {   // ex. shepard(bus.musique, 60, 0.01, false)
  const N = 7, fBas = 27.5, t0 = ctx.currentTime;
  const voix = [];
  for (let i = 0; i < N; i++) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    g.gain.value = 0; o.connect(g).connect(sortie); o.start();
    voix.push({ o: o, g: g });
  }
  return setInterval(function () {             // pas de 40 ms : inaudible pour un glissement aussi lent
    const phase = (ctx.currentTime - t0) / dureeOctave * (montant ? 1 : -1);
    voix.forEach(function (v, i) {
      const p = (((i + phase) % N) + N) % N;                 // position dans le registre, en octaves
      v.o.frequency.value = fBas * Math.pow(2, p);
      v.g.gain.value = niveau * (0.5 - 0.5 * Math.cos(2 * Math.PI * p / N));
    });
  }, 40);
}
```

**Usage.** Très bas, sous le drone, dans le dernier tiers. L'arrêter net *à* la révélation : le relâchement est physique. Une version descendante convient à un récit de veille et d'épuisement.
**Garde-fous.** Peut donner une sensation de malaise : niveau inférieur à −30 dBFS, sous le curseur MUSIQUE, jamais porteur d'information. En production, préférer un `AudioWorklet` à la minuterie.

### S11 — Le silence se construit, et ne se paie jamais d'un coup

**Principe.** Le silence est un événement fabriqué par retrait. Il n'existe que par ce qui le précède et par le petit son qu'il laisse entendre.
**Source.** Chion (silence, suspension) **[OT]** ; *L'Intruse* **[ŒUVRE]** ; Limbo **[ŒUVRE]** ; Murch **[MP]**.
**Recette.** Retirer les couches dans l'ordre du plus lointain au plus proche : le vent (2 à 4 s), le sifflement du feu, les crépitements, enfin l'horloge. Conserver le ton de pièce (S2) vers −50 dBFS. Laisser durer : cinq à vingt secondes selon la scène. Le premier son *après* le silence est faible et proche (un souffle, un craquement de chaise) : il paraît énorme.
**Garde-fous.** Interdiction absolue de la formule silence puis coup fort. Sous-titre : « [silence] », car un joueur sourd ou sans le son doit savoir que quelque chose vient de se retirer.

### S12 — Voix sans corps : murmures et respiration

**Principe.** Une voix qu'on ne situe pas et qu'on ne comprend pas mobilise toute l'attention. Une respiration dont on ne sait pas à qui elle est suffit à peupler la pièce.
**Source.** Chion, *La Voix au cinéma* (acousmêtre ; la voix organise tout l'espace sonore autour d'elle) **[OT]** ; les trois écoutes ; Freud et Jentsch **[OT]** (doute sur l'animé) ; Tinwell, Grimshaw & Williams, « Uncanny Speech » (2011) **[OT]** (titre vérifié, contenu non relu).
**Recette.** *Murmure* : bruit blanc ou rose → trois passe-bandes en parallèle jouant les formants (F1 300 à 800 Hz, F2 900 à 2 300 Hz, F3 2 500 à 3 200 Hz, Q 5 à 10), dont les fréquences glissent d'une voyelle à l'autre toutes les 80 à 200 ms ; enveloppe d'amplitude au rythme syllabique (3 à 6 Hz, irrégulier) ; de brefs éclats de bruit au-dessus de 4 kHz pour les consonnes. Aucun mot : l'intelligibilité est refusée, c'est le principe. *Respiration* : bruit → passe-bande (inspiration vers 1,5 kHz, étroite ; expiration vers 700 Hz, plus large) ; cycle inspiration 1,2 s, pause 0,3 s, expiration 1,8 s, pause 0,8 s, avec 10 % d'irrégularité ; le rythme suit la tension.
**Garde-fous.** Les sons de bouche et de souffle sont insupportables pour certaines personnes : interrupteur dédié, en plus du curseur VOIX. Pas de murmure collé à une seule oreille. Sous-titre : « [murmures indistincts] », sans inventer de paroles.

### S13 — Le motif-signal : un son vaut un personnage, ou une vérité

**Principe.** Un petit motif reconnaissable est attaché à une présence ou à un fait. Posé tôt dans un contexte neutre, il revient transformé et, à la fin, livre son sens : c'est un présage sonore (N5).
**Source.** Le leitmotiv, phrase brève associée à une personne, un lieu ou une idée, qui doit garder son identité quand elle est modifiée (notice Wikipédia « Leitmotif ») ; *Silent Hill* et sa radio **[ŒUVRE]** ; Jørgensen (2007), sons transdiégétiques **[OT]** ; Collins **[OT]**.
**Recette.** Deux possibilités. *Musicale* : deux ou trois notes sur un timbre propre, par modulation de fréquence simple (porteuse et modulante en rapport non entier, vers 1 : 1,4, indice de modulation décroissant) pour une couleur de métal frappé. *Concrète* : un contour singulier dans un son du décor (le gémissement à deux hauteurs de l'essieu, un craquement toujours suivi du même écho). Variations : ralenti, filtré, renversé, fragmenté, mais intervalle et rythme conservés.
**Garde-fous.** Tout motif porteur d'information est sous-titré de façon *constante* (toujours les mêmes mots, pour qu'un joueur sans le son puisse lui aussi le reconnaître) et doublé d'un signe visuel discret.

### S14 — Clarté dense et synchrèse : deux éléments et demi, un point de contact

**Principe.** À tout instant : un fond et deux figures au plus. Et chaque geste d'interface reçoit un son bref qui le rend matériel.
**Source.** Murch (loi des deux et demi) **[MP]** ; Chion (valeur ajoutée, synchrèse) **[OT]** ; Schafer (hi-fi) **[OT]**.
**Recette.** *Priorités* : un gestionnaire de voix n'autorise que deux sons de premier plan ; un troisième attend ou fait baisser les autres de 6 dB (`setTargetAtTime`, constante de 0,1 à 0,3 s). *Partage du spectre* : fond sous 300 Hz ; signaux entre 500 Hz et 3 kHz. *Synchrèse* : apparition d'une réplique, carte posée, objet déplacé reçoivent un son de 20 à 60 ms (bruit filtré, enveloppe percussive douce), calé à l'image près, avec de légères variations pour éviter l'effet de mitraillette.
**Garde-fous.** Les sons d'interface sont les plus répétés : très bas, variés, désactivables.

### S15 — Une seule variable de tension ; l'espace qui se referme

**Principe.** Toute la bande-son suit une variable unique, la tension, que la narration fait monter par paliers (N11). En parallèle, l'*extension* se réduit : d'abord les lointains, puis la pièce seule, enfin le corps seul.
**Source.** Collins (audio adaptatif) **[OT]** ; Phillips (couches verticales, reséquencement horizontal) **[MP]** ; Chion (extension) **[OT]** ; M. R. James (crescendo) **[MP]**.
**Recette.** *Vertical* : la tension t commande les gains des couches en fondu à puissance constante (g = sin(t·π/2) pour celle qui entre, cos pour celle qui sort), la coupure du drone, la cadence des crépitements, le niveau de l'horloge, la profondeur de rugosité. *Horizontal* : chaque scène est un état ; les transitions sont déclenchées sur un événement diégétique (coup de cloche, battement d'horloge) planifié sur l'horloge audio, pas au milieu d'une phrase sonore. *Extension* : trois préréglages de distance (lointain : passe-bas et réverbération longue ; pièce : réverbération courte ; corps : son sec, proche, centré) ; au fil de la nuit, les sources lointaines s'éteignent une à une.
**Garde-fous.** Hystérésis et lissage (aucune variation de paramètre en moins de deux secondes hors événement) ; la tension ne monte jamais par un saut de niveau.

## 2.6 Garde-fous communs

1. **Niveaux non agressifs [règle maison].** Il n'existe pas de norme de niveau pour un jeu web ; la recommandation EBU R 128 (normalisation de l'intensité sonore perçue, mesurée en LUFS) vaut pour la radiodiffusion et sert seulement de référence de méthode. Cibles internes de départ : fond entre −40 et −28 dBFS ; événements entre −24 et −14 dBFS en crête ; aucune crête de source au-dessus de −9 dBFS ; sortie maître sous −3 dBFS ; limiteur en filet de sécurité. Écran d'entrée de calibrage : « Réglez le volume pour entendre tout juste le feu », qui protège l'auditeur et sert d'entrée dans la fiction.
2. **Pas de sursaut gratuit.** Le sursaut est un réflexe déclenché par un son intense à montée très rapide (Blumenthal et al., 2005 **[ES]**) ; au cinéma, la formule calme puis bruit violent remonte à *Cat People* (1942) (notice Wikipédia « Jump scare »). Règles **[règle maison]** : aucun événement ne dépasse de plus de 12 dB le niveau moyen des trois secondes précédentes ; tout son dont la crête dépasse −15 dBFS a un temps de montée d'au moins 20 ms ; les transitoires brefs (crépitement, tic) restent sous −16 dBFS ; jamais de coup synchronisé à une apparition visuelle soudaine. *Darkwood* montre que le genre s'en passe. Option « Réduire les sons soudains » pour les rares accents voulus.
3. **Réglages séparés.** Curseurs AMBIANCES, EFFETS, MUSIQUE, VOIX, et maître. Interrupteurs : sons soudains réduits ; sons de bouche et de souffle réduits ; tic-tac atténué ; sortie mono. (Recommandations usuelles d'accessibilité du jeu vidéo, **[NV]** : source non consultable ici.)
4. **Sous-titres pour les sons signifiants.** Tout son qui porte une information narrative est sous-titré, entre crochets, en italique, avec direction si elle compte. Pour un son acousmatique, décrire **le son et non la cause** (« [un grattement, sous le plancher] », jamais « [la chose approche] »), faute de quoi le sous-titre détruit l'effet et triche. Libellés stables pour les motifs (S13). Aucune information indispensable ne passe par le son seul : chaque signal a un double visuel discret (vacillement de la flamme, tremblement du texte).
5. **Fatigue.** Rugosité, Shepard et sifflements par épisodes courts ; plages de fond nu entre les scènes ; pas de bande étroite continue entre 2 et 5 kHz.
6. **Contrôle automatique.** Rendre chaque scène hors ligne (`OfflineAudioContext`), mesurer crête et niveau moyen, et faire échouer l'intégration si un seuil est franchi. Les garde-fous deviennent des tests.
7. **Appareils [NV, à instruire dans le dossier technique].** Démarrage du contexte audio sur un geste ; reprise après interruption (appel, mise en veille) ; comportement du commutateur silencieux de l'iPhone ; grave quasi absent des haut-parleurs intégrés ; casque recommandé mais jamais requis. Aucun appareil iOS n'était accessible : rien de cela n'a été testé.

---

# PARTIE 3 — SYNTHÈSE

## 3.1 Correspondances entre narration et son

| Principe narratif | Relais sonore |
|---|---|
| N4 Mystère, question centrale | S1 : une source qu'on n'identifie pas est une question posée à l'oreille. |
| N5 Présages | S13 : motif planté tôt ; S7 : coups de cloche comptés. |
| N6 Sous-texte | S6 : l'horloge dit ce que la conversation évite ; S11 : le silence comme réplique. |
| N8 Ellipses | S3, S6 : feu et horloge datent le temps sauté. |
| N11 Révélations progressives | S15 : tension par paliers, extension qui se referme. |
| N12 Ironie dramatique (rétrospective) | S13 : le motif entendu vingt fois prend son sens à la fin. |
| N14 Retournement final | S10 : arrêt du glissement ; S6 : arrêt de l'horloge. |
| N16 Métanarration | S14 : les sons d'interface glissent du statut d'outil à celui de monde. |
| N20 Ambiguïté construite | S12 : voix qu'on ne comprend pas ; S1 : cause indécidable, mais son toujours *exact*. |
| 1.4 Fair play | Graine fixe, sous-titres véridiques, présages sonores vérifiables à la réécoute. |

## 3.2 Ce qui décide du projet

**Dix principes narratifs.**

1. Écrire la vérité d'abord, en une phrase ; bâtir la boîte autour de son contenu (N4, N19).
2. Tenir chaque réplique en double lecture ; l'interface omet, elle ne ment jamais (1.4.5, N9).
3. Au moins trois présages indépendants, sur quatre canaux, chacun avec son alibi (N5, 1.4.4).
4. Une échelle de révélation en crescendo, à la manière de M. R. James (N11).
5. L'unité aristotélicienne : une action, une nuit, et tout objet posé sur la table est un fusil (N1, N15).
6. Une fin qui soit reconnaissance *et* péripétie : elle inverse la relation autour de la table (N14).
7. Le sous-texte du théâtre statique : on parle d'autre chose, et c'est cela qu'on écoute (N6, Maeterlinck, Pinter).
8. Un joueur en déni plutôt qu'amnésique ; des choix d'attitude ; aucun choix aveugle sanctionné ; ses actes lui sont rendus à la fin (1.5).
9. Une ambiguïté à trois étages : faits fixés, nature hésitante, sens ouvert (N20).
10. Une forme en spirale dans un gabarit kishōtenketsu : tours de table répétés et variés, tournant, conclusion courte, temps de relecture (N2, N13).

**Six principes sonores.**

1. Hors-champ acousmatique : la menace est une écoute qui n'aboutit pas (S1).
2. Silence construit par retrait de couches, jamais suivi d'un coup (S11, S4).
3. Lit hi-fi et clarté dense : peu de sons, tous signifiants, deux figures au plus (S2, S14).
4. Motif-signal planté tôt et recontextualisé : le présage sonore équitable (S13, S7).
5. Feu et horloge comme instruments du temps, pilotés par une variable de tension unique, dans un espace qui se referme (S3, S6, S15).
6. Garde-fous traités comme des exigences testables : niveaux plafonnés, aucun sursaut, curseurs séparés, sous-titres (2.6).

## 3.3 Questions ouvertes

- La phrase-vérité du jeu (à traiter dans `docs/SPOILERS/`, pas ici) : c'est d'elle que dépendent la table de double lecture et le choix des motifs sonores.
- Tutoiement, vouvoiement et moment du basculement.
- Part respective du texte et du son seul dans une partie ; tolérance des joueurs aux plages sans texte sur mobile.
- Validation à l'écoute de toutes les recettes, sur haut-parleur de téléphone et au casque.
- Tests avec des joueurs avertis de la fin, pour mesurer ce qui survit.

## 3.4 Limites de vérification

- **Réseau.** Seuls Wikipédia (API), Crossref, OpenAlex, Project Gutenberg et archive.org ont répondu utilement. L'API de Wikipédia a souvent renvoyé des erreurs 429 ; quelques notices n'ont pas pu être chargées (*Inside*, « Soundscape »). HAL a refusé les requêtes automatiques. Un sous-domaine de téléchargement d'archive.org a été refusé par le proxy ; les textes ont été lus par l'interface de lecture en ligne.
- **Ouvrages sous droits.** Chion, Genette, Bordwell, Eco, Barthes, Todorov, Carroll, Fisher, McKee, Truby, Vogler, Schell, Murray, Ryan, Sternberg, Collins, Farnell, Murch, Schafer, Schaeffer, Scovell : **références bibliographiques vérifiées, contenus paraphrasés de mémoire**. Aucune phrase ne leur est attribuée entre guillemets. Toute reprise publique d'une définition doit être contrôlée sur l'ouvrage.
- **Citations.** Les seules citations littérales proviennent de textes consultés : Aristote (trad. Butcher), Lovecraft (éd. 1945, OCR), Maeterlinck (*Le Trésor des humbles* ; *Théâtre* I, 1901, OCR rectifiée ; *Intérieur* en traduction anglaise), Freud (texte allemand de 1919), et de passages reproduits par des notices Wikipédia (M. R. James, Tchekhov, Murray, Scovell, *Darkwood*), qui sont des sources de seconde main.
- **M. R. James.** Ses préfaces théoriques de 1911, 1924 et 1929 n'ont pas été trouvées en texte intégral ; ses règles sont connues ici par le résumé de Lovecraft et par les extraits de la notice.
- **Dates discordantes.** *La Voix au cinéma* : 1982 (OpenAlex, usage courant) ou 1984 (Wikipédia). *The Weird and the Eerie* : 2016 (mention usuelle de l'éditeur, de mémoire) ou 2017 (OpenAlex, Wikipédia). *In the Blink of an Eye* : 1992 ou 1995 selon les notices.
- **Études scientifiques.** Lues par leurs résumés (OpenAlex), non en texte intégral ; quelques-unes sans résumé disponible (Arnal 2015, Brewer & Lichtenstein 1982, Hoeken & van Vliet 2000) sont décrites de mémoire et signalées.
- **Détails de films et de jeux** (présages de *Sixième Sens*, *Les Autres*, *Shutter Island* ; traitement sonore d'*Inside*) : de mémoire, sauf ceux attribués à une notice.
- **Code et réglages.** Esquisses contrôlées en syntaxe et exécutées à blanc sur un simulacre de l'API ; jamais exécutées dans un navigateur, jamais écoutées, non testées sur iOS. Tous les seuils chiffrés sont des règles maison.

