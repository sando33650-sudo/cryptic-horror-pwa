# Licences

> Sans révélations.

## Ce qui est distribué avec le jeu (`app/`)

| Élément | Origine | Licence |
|---|---|---|
| Code du jeu (HTML, CSS, JavaScript) | Écrit pour ce projet | Propriété du commanditaire — aucune licence ouverte accordée à ce jour (`UNLICENSED`) |
| Textes du jeu | Écrits pour ce projet | Idem |
| Décor, personnages, cartes | Dessinés par le programme à l'exécution (aucun fichier image) | Idem |
| Sons et musique | Synthétisés par le programme à l'exécution (aucun enregistrement) | Idem |
| Icônes (`app/assets/icons/*.png`) | Dessin vectoriel écrit pour ce projet (`tools/make-icons.mjs`) | Idem |
| Police **IM Fell English** (romain, italique) — Igino Marini | Google Fonts, sous-ensemble latin, `woff2` | SIL Open Font License 1.1 — texte : `app/assets/fonts/OFL-imfellenglish.txt` |
| Police **Spectral** (400, 400 italique, 600) — Production Type | Google Fonts, sous-ensemble latin, `woff2` | SIL Open Font License 1.1 — texte : `app/assets/fonts/OFL-spectral.txt` |

La licence OFL autorise l'usage, l'intégration et la redistribution des polices avec un logiciel, à condition
de joindre le texte de la licence (c'est le cas) et de ne pas les vendre seules.

**Aucune bibliothèque tierce** n'est incluse ni chargée. **Aucune ressource** (image, son, texte) n'a été
empruntée à un autre jeu ou à une banque de ressources.

## Ce qui sert seulement au développement (non distribué)

| Outil | Usage | Licence |
|---|---|---|
| Node.js | Tests unitaires, outils | MIT et autres (voir nodejs.org) |
| Playwright + Chromium | Essais de bout en bout, fabrication des icônes | Apache 2.0 / BSD |

## Sources et citations

- Le jeu de cartes joué dans le récit est inventé pour ce projet.
- Le récit s'appuie sur des sources folkloriques et historiques anciennes, toutes du domaine public. Leur
  titre dirait le sujet du jeu : elles sont détaillées dans `docs/SPOILERS/recherche-folklore-et-contexte.md`
  et, dans le jeu, à l'écran « À propos » une fois la veillée terminée. Le jeu ne reproduit aucun de ces textes.
- Les travaux scientifiques et les jeux cités dans `docs/recherche/` le sont à titre de référence ; aucun
  contenu protégé n'en est repris.

## Intelligence artificielle

Le jeu n'appelle aucun service d'intelligence artificielle, payant ou non, pendant son exécution. Les
adversaires sont des algorithmes classiques inclus dans le code (`app/js/core/ai.js`, `final.js`).
