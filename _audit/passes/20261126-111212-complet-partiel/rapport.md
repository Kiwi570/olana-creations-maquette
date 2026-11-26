# Rapport d’audit

Projet : `olana-creations-maquette` · 26/11/2026 12:19:17 · 7 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261126-111212-complet-partiel` · version ?v=1
- Échecs : **6**
- À regarder : **6**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5), tient dans l’écran (8)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-102154-rapide | rapide | toutes | toutes | 71 | 16 | 1 | échecs |
| 20261126-103028-standard | standard | toutes | toutes | 37 | 30 | 1 | échecs |
| 20261126-105203-standard-cible-partiel | standard | /,/404,/atelier,/boutique,/clubs-et-ecoles,/contact | fichiers, mesures, films, parcours, fluidite, mouvement | 3 | 14 | 1 | échecs |
| 20261126-110712-standard-partiel | standard | toutes | fichiers, mesures, films | 0 | 7 | 0 | complet |
| **20261126-111212-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 6 | 6 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.hero-info:nth-of-type(4) « Prénom imprimé offert · livraison en 7 jours ouvra » _(1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.k-grille > div.k-texte > p.k-info:nth-of-type(2) « Mercredi au vendredi 14 h – 19 h 30 · samedi 11 h  » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

### texte coupé (2)

- **texte coupé** — `/clubs-et-ecoles` — div.fpe__progression:nth-of-type(1) > ol.fpe__reperes > li.fpe__repere:nth-of-type(3) > span.fpe__nom:nth-of-type(2) « Coordonnées » — le contenu dépasse de son cadre _(1024×768 normal, 1000×560 normal, 1024×768 sansWebgl, 1000×560 sansWebgl)_
- **texte coupé** — `/clubs-et-ecoles` — div.fpe__progression:nth-of-type(1) > ol.fpe__reperes > li.fpe__repere:nth-of-type(4) > span.fpe__nom:nth-of-type(2) « Récapitulatif » — le contenu dépasse de son cadre _(1000×560 normal, 1000×560 sansWebgl)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/contact` — div.conteneur.k-grille > div.k-texte > p.b-actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Écrire à l'atelier » _(1024×768 normal, 1000×560 normal, 1000×560 sansJs, 1024×768 sansWebgl, 1000×560 sansWebgl)_

### premier écran : titre hors de l’écran (1)

- **premier écran : titre hors de l’écran** — `/contact` — section#debut > div.conteneur.k-grille > div.k-texte > h1.c-titre « Venez nous voir » — haut 547 px, bas 668 px, zone 65–560 px _(1000×560 normal, 1000×560 sansWebgl)_

## À regarder

### section sans visuel (4)

- **section sans visuel** — `/clubs-et-ecoles` — section#deroule « Comment ça se passe 1 Votre demande Nombre de pièc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#faq « Questions fréquentes Comment commander une ou plus » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#debut « CONTACT · PARIS 11E Venez nous voir Mercredi au ve » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs, 768×1024 sansJs, 1024×768 sansJs, 1000×560 sansJs, +6)_
- **section sans visuel** — `/contact` — section#debut « Venez nous voir Mercredi au vendredi 14 h – 19 h 3 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 sansJs)_

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.horaires__grille > div.horaires__cadran:nth-of-type(1) > div.horaires__centre > span « HEURE DE PARIS » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1440×900 normal, 1366×768 normal, 1728×1000 normal, 1920×1080 normal, +8)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — dl.horaires__semaine > div.horaires__jour.est-aujourdhui:nth-of-type(4) > dt > span.horaires__auj « · aujourd'hui » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1440×900 normal, 1366×768 normal, 1728×1000 normal, 1920×1080 normal, +8)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /boutique : aucune section épinglée ou plein écran.
- Tient dans l'écran /clubs-et-ecoles : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/clubs-et-ecoles,/contact --seulement=fichiers,mesures
```
