# Rapport d’audit

Projet : `olana-creations-maquette` · 26/11/2026 14:41:51 · 1 min · 2 page(s) · audit standard ciblé sur /,/contact (étapes : fichiers, mesures)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261126-134057-standard-cible-partiel` · version ?v=2
- Échecs : **3**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (22), balayage (2)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-130252-standard-partiel | standard | toutes | true | 0 | 0 | 0 | complet |
| 20261126-130300-standard-partiel | standard | toutes | parcours | 2 | 2 | 0 | échecs |
| 20261126-130843-standard-cible-partiel | standard | /,/atelier,/boutique | fichiers, parcours | 1 | 4 | 0 | échecs |
| 20261126-131331-standard-partiel | standard | toutes | fichiers, parcours | 1 | 2 | 0 | échecs |
| 20261126-132057-standard | standard | toutes | toutes | 2 | 13 | 1 | échecs |
| **20261126-134057-standard-cible-partiel** (celle-ci) | standard | /,/contact | fichiers, mesures | 3 | 2 | 0 | échecs |

## Échecs

### contraste insuffisant (2)

- **contraste insuffisant** — `/contact` — div.horaires__grille > div.horaires__texte:nth-of-type(2) > p.horaires__statut.est-ouvert:nth-of-type(1) > span:nth-of-type(2) « Ouvert · jusqu'à 19 h 30 » — 1.92:1 (minimum 4.5:1) _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **contraste insuffisant** — `/contact` — div.horaires__grille > div.horaires__texte:nth-of-type(2) > p.horaires__statut.est-ouvert:nth-of-type(1) > span:nth-of-type(2) « Ouvert · jusqu'à 19 h 30 » — 1.92:1 (minimum 3:1) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/contact` — .horaires__statut > span:nth-child(2) — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

## À regarder

### section sans visuel (2)

- **section sans visuel** — `/contact` — section#faq « Questions fréquentes Comment commander une ou plus » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « CONTACT · PARIS 11E Venez nous voir Mercredi au ve » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 2 étape(s) notée(s), 101 min de travail pour 135 min de budget, 2 min d’attente de l’utilisateur.
- Journal : « audit UX, ludique, organisation et design (doc) » 74 min pour 45 prévues.
- Audit standard : étapes lourdes sur /, /contact.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/contact --seulement=fichiers,mesures
```
