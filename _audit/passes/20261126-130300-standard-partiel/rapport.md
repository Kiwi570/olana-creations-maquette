# Rapport d’audit

Projet : `olana-creations-maquette` · 26/11/2026 14:07:46 · 5 min · 6 page(s) · audit standard (étapes : parcours)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261126-130300-standard-partiel` · version ?v=2
- Échecs : **2**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (13), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-130252-standard-partiel | standard | toutes | true | 0 | 0 | 0 | complet |
| **20261126-130300-standard-partiel** (celle-ci) | standard | toutes | parcours | 2 | 2 | 0 | échecs |

## Échecs

### clavier (1)

- **clavier** — `/atelier` — a « Accueil » — le focus arrive sur un élément caché _(1366×768)_

### panier (1)

- **panier** — `/boutique` — le panier affiche des frais de port chiffrés au lieu du forfait selon poids et destination

## À regarder

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (5.3 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/atelier` — écran différent à la même position après rechargement (20.1 %), voir comparaisons/rechargement-atelier-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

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
node _audit/audit.mjs --pages=/,/atelier,/boutique --seulement=fichiers,parcours
```
