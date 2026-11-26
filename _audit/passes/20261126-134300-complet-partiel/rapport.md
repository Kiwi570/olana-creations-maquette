# Rapport d’audit

Projet : `olana-creations-maquette` · 26/11/2026 14:50:09 · 7 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261126-134300-complet-partiel` · version ?v=2
- Échecs : **0**
- À regarder : **5**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5), tient dans l’écran (8)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-130252-standard-partiel | standard | toutes | true | 0 | 0 | 0 | complet |
| 20261126-130300-standard-partiel | standard | toutes | parcours | 2 | 2 | 0 | échecs |
| 20261126-130843-standard-cible-partiel | standard | /,/atelier,/boutique | fichiers, parcours | 1 | 4 | 0 | échecs |
| 20261126-131331-standard-partiel | standard | toutes | fichiers, parcours | 1 | 2 | 0 | échecs |
| 20261126-132057-standard | standard | toutes | toutes | 2 | 13 | 1 | échecs |
| 20261126-134057-standard-cible-partiel | standard | /,/contact | fichiers, mesures | 3 | 2 | 0 | échecs |
| 20261126-134200-standard-cible-partiel | standard | /,/contact | fichiers, mesures | 0 | 2 | 0 | complet |
| **20261126-134300-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 0 | 5 | 0 | complet |

## Échecs

Aucun.

## À regarder

### texte de contenu sous 13 px (ordinateur) (1)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#univers > div.conteneur > p.univers-refs > span « DÉJÀ ÉQUIPÉS » — 12.9 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_

### section sans visuel (4)

- **section sans visuel** — `/clubs-et-ecoles` — section#deroule « Comment ça se passe 1 Votre demande Nombre de pièc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#faq « Questions fréquentes Comment commander une ou plus » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#debut « CONTACT · PARIS 11E Venez nous voir Mercredi au ve » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs, 768×1024 sansJs, 1024×768 sansJs, 1000×560 sansJs, +6)_
- **section sans visuel** — `/contact` — section#debut « Venez nous voir Mercredi au vendredi 14 h – 19 h 3 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 sansJs)_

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
