# Rapport d’audit

Projet : `olana-creations-maquette` · 26/11/2026 12:12:04 · 5 min · 6 page(s) · audit standard (étapes : fichiers, mesures, films)

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261126-110712-standard-partiel` · version ?v=1
- Échecs : **0**
- À regarder : **7**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (66), balayage (5), films d’ouverture (10), films de transition (10)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-102154-rapide | rapide | toutes | toutes | 71 | 16 | 1 | échecs |
| 20261126-103028-standard | standard | toutes | toutes | 37 | 30 | 1 | échecs |
| 20261126-105203-standard-cible-partiel | standard | /,/404,/atelier,/boutique,/clubs-et-ecoles,/contact | fichiers, mesures, films, parcours, fluidite, mouvement | 3 | 14 | 1 | échecs |
| **20261126-110712-standard-partiel** (celle-ci) | standard | toutes | fichiers, mesures, films | 0 | 7 | 0 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `clubs-et-ecoles.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (3)

- **section sans visuel** — `/clubs-et-ecoles` — section#deroule « Comment ça se passe 1 Votre demande Nombre de pièc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#faq « Questions fréquentes Comment commander une ou plus » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « CONTACT · PARIS 11E Venez nous voir Mercredi au ve » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.horaires__grille > div.horaires__cadran:nth-of-type(1) > div.horaires__centre > span « HEURE DE PARIS » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — dl.horaires__semaine > div.horaires__jour.est-aujourdhui:nth-of-type(4) > dt > span.horaires__auj « · aujourd'hui » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 49 min de travail pour 115 min de budget, 26 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films » 7 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /atelier, /boutique, /clubs-et-ecoles, /contact.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2806 ms depuis le premier octet
- Ouverture /atelier (1366×768) : 2695 ms depuis le premier octet
- Ouverture /boutique (1366×768) : 2892 ms depuis le premier octet
- Ouverture /clubs-et-ecoles (1366×768) : 2841 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2725 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2833 ms depuis le premier octet
- Ouverture /atelier (390×844) : 2695 ms depuis le premier octet
- Ouverture /boutique (390×844) : 2886 ms depuis le premier octet
- Ouverture /clubs-et-ecoles (390×844) : 2816 ms depuis le premier octet
- Ouverture /contact (390×844) : 2704 ms depuis le premier octet

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
