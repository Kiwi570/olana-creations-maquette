# Rapport d’audit

Projet : `olana-creations-maquette` · 26/11/2026 14:12:38 · 4 min · 3 page(s) · audit standard ciblé sur /,/atelier,/boutique (étapes : fichiers, parcours)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261126-130843-standard-cible-partiel` · version ?v=2
- Échecs : **1**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), intro accélérable et passable (7), menu (1), clavier (3), liens et boutons (3), liens profonds (13), liens vers la page en cours (3), changements de hauteur (3), parcours du projet (1)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-130252-standard-partiel | standard | toutes | true | 0 | 0 | 0 | complet |
| 20261126-130300-standard-partiel | standard | toutes | parcours | 2 | 2 | 0 | échecs |
| **20261126-130843-standard-cible-partiel** (celle-ci) | standard | /,/atelier,/boutique | fichiers, parcours | 1 | 4 | 0 | échecs |

## Échecs

### lien profond (1)

- **lien profond** — `/boutique → /contact?sujet=commande#formulaire` — section introuvable à l’arrivée _(1366×768 lien profond, 390×844 lien profond)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `clubs-et-ecoles.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (5.2 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/atelier` — écran différent à la même position après rechargement (20.4 %), voir comparaisons/rechargement-atelier-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /atelier, /boutique.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,parcours
```
