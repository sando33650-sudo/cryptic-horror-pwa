# Dossier de recherche — guide de lecture

> Sans révélations. Le dossier de recherche qui révèle le sujet du jeu (folklore, contexte historique) est à
> part : `docs/SPOILERS/recherche-folklore-et-contexte.md`.

## Les documents

| Document | Contenu | Volume |
|---|---|---|
| [`01-etude-videoludique.md`](01-etude-videoludique.md) | Analyse de 19 jeux de référence et de 29 jeux complémentaires : mécaniques, structures, ce qui fonctionne, ce qui échoue ; synthèses par thème (information cachée, méta-narration, rejouabilité, jeux « à jouer une fois »…) ; relevé d'avis de joueurs | 720 lignes |
| [`02-recherche-scientifique.md`](02-recherche-scientifique.md) | Psychologie de la peur, du suspense et de l'incertitude ; attention, biais, immersion, motivation ; théorie des jeux ; son ; narration interactive. Se termine par 15 principes de conception fondés sur les preuves, une liste d'idées reçues à ne pas présenter comme démontrées, et un protocole de test avec joueurs | 630 lignes |
| [`bibliographie-scientifique.md`](bibliographie-scientifique.md) | Les références du dossier scientifique, chacune avec l'endroit où son existence a été vérifiée et ce qui en a été réellement lu | 309 lignes |
| [`03-narration-et-son.md`](03-narration-et-son.md) | Vingt principes de narration (retournement qui résiste à la relecture, huis clos, écrire pour un joueur qui agit) ; quinze principes de conception sonore pour un huis clos nocturne ; correspondances entre les deux | 880 lignes |
| [`bibliographie-narration-son.md`](bibliographie-narration-son.md) | Ouvrages théoriques, méthodes professionnelles, études et œuvres citées, classés et marqués selon leur degré de vérification | 178 lignes |
| [`../technique/etude-pwa-ios.md`](../technique/etude-pwa-ios.md) | Contraintes de Safari et d'iOS pour une application web installable : installation, service worker, stockage, son, affichage, toucher, cycle de vie ; 20 décisions d'architecture ; points non vérifiés | 767 lignes |

## Règle suivie : ne citer que ce qui existe

Le commanditaire a demandé qu'aucune publication inexistante ne soit citée. La méthode :

1. **Chaque référence scientifique a été cherchée en ligne pendant la session**, sur des bases bibliographiques
   (Crossref, OpenAlex, PubMed) ou sur la page de l'éditeur. Auteurs, titres, revues, volumes et pages
   proviennent des notices, non de la mémoire.
2. **Chaque entrée dit ce qui a été lu** : texte intégral (extraits), résumé, ou notice seulement. Une référence
   dont seule la notice a été lue n'est pas utilisée pour appuyer une affirmation précise.
3. **Ce qui n'a pas pu être vérifié est listé à part** et n'est pas cité comme source : 2 références
   partiellement vérifiées, 8 non vérifiées (section finale de la bibliographie scientifique).
4. **Les limites d'accès sont déclarées** : certains sites d'éditeurs ont refusé la consultation automatique
   (ScienceDirect, ACM) ; les restrictions réseau de l'environnement ont été respectées, sans contournement.
5. **Les ouvrages de narration et de son** sont marqués selon que la référence seule a été vérifiée ou que le
   texte a été consulté ; quand le dossier paraphrase de mémoire, il le dit.

Bilan de la bibliographie scientifique : 240 références à identifiant DOI vérifiées (169 exploitées dans le
dossier), 13 ouvrages ou rapports sans DOI attestés par une notice ; 13 lues en texte intégral partiel, 149 en
résumé, les autres en notice seulement.

## Comment la recherche a pesé sur le jeu

Sans rien dévoiler, voici les décisions de conception qui viennent directement de ces dossiers :

| Constat de la recherche | Décision dans le jeu |
|---|---|
| L'incertitude prolongée inquiète davantage que la menace montrée | Aucun monstre, aucune image violente, aucun sursaut : tout tient à ce qu'on ne sait pas encore |
| La peur récréative demande un sentiment de contrôle | Le joueur garde toujours la main : pause, rythme réglable, rien de chronométré, avertissement de contenu |
| Le souvenir d'une expérience tient à son moment le plus fort et à sa fin | L'essentiel de l'effort d'écriture porte sur la dernière demi-heure et sur ce qui reste après |
| Une révélation ne vaut que si la relecture la confirme | Chaque détail du début est exact à la seconde lecture ; une liste de contrôle a servi à l'écriture |
| Les règles sont un langage : les faire découvrir vaut mieux que les expliquer | On apprend en jouant une donne « pour rire » ; d'autres règles ne se montrent que plus tard |
| Les adversaires lisibles créent du lien | Chaque personnage joue selon ce qu'il veut ; on peut le deviner à sa façon de jouer |
| Les décisions irréversibles n'engagent que si l'on ne peut pas « recharger » | Sauvegarde par journal : rien ne se reprend, tout se poursuit |
| Le silence et les sons hors champ portent plus que la musique continue | Ambiance sobre, musique rare, sons situés ; tout son porteur de sens est aussi écrit |
| Les effets « qui brisent le quatrième mur » inquiètent s'ils touchent à l'appareil | Aucune fausse alerte, aucun accès aux fichiers ni aux permissions : l'étrangeté reste dans le récit |
| Sur iOS, le son et le stockage sont les deux points fragiles d'une application web | Un seul contexte audio lancé sur un geste ; sauvegarde synchrone doublée ; export en texte |
