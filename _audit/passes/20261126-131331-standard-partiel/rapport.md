# Rapport d’audit

Projet : `olana-creations-maquette` · 26/11/2026 14:18:15 · 5 min · 6 page(s) · audit standard (étapes : fichiers, parcours)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261126-131331-standard-partiel` · version ?v=2
- Échecs : **1**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (12), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-130252-standard-partiel | standard | toutes | true | 0 | 0 | 0 | complet |
| 20261126-130300-standard-partiel | standard | toutes | parcours | 2 | 2 | 0 | échecs |
| 20261126-130843-standard-cible-partiel | standard | /,/atelier,/boutique | fichiers, parcours | 1 | 4 | 0 | échecs |
| **20261126-131331-standard-partiel** (celle-ci) | standard | toutes | fichiers, parcours | 1 | 2 | 0 | échecs |

## Échecs

### clavier (1)

- **clavier** — `/atelier` — a « Accueil » — le focus arrive sur un élément caché _(1366×768)_

## À regarder

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (5.3 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/atelier` — écran différent à la même position après rechargement (20.2 %), voir comparaisons/rechargement-atelier-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 2 étape(s) notée(s), 101 min de travail pour 135 min de budget, 2 min d’attente de l’utilisateur.
- Journal : « audit UX, ludique, organisation et design (doc) » 74 min pour 45 prévues.
- Audit standard : étapes lourdes sur /, /atelier, /boutique, /clubs-et-ecoles, /contact.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/atelier --seulement=fichiers,parcours
```
