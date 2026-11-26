# Rapport d’audit

Projet : `olana-creations-maquette` · 26/11/2026 12:06:33 · 15 min · 6 page(s) · audit standard ciblé sur /,/404,/atelier,/boutique,/clubs-et-ecoles,/contact (étapes : fichiers, mesures, films, parcours, fluidite, mouvement)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261126-105203-standard-cible-partiel` · version ?v=1
- Échecs : **3**
- À regarder : **14**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (66), balayage (5), films d’ouverture (9), films de transition (10), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (13), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (7), souris immobile (2)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-102154-rapide | rapide | toutes | toutes | 71 | 16 | 1 | échecs |
| 20261126-103028-standard | standard | toutes | toutes | 37 | 30 | 1 | échecs |
| **20261126-105203-standard-cible-partiel** (celle-ci) | standard | /,/404,/atelier,/boutique,/clubs-et-ecoles,/contact | fichiers, mesures, films, parcours, fluidite, mouvement | 3 | 14 | 1 | échecs |

## Échecs

### texte coupé (2)

- **texte coupé** — `/atelier` — svg > g.cachet-texte > text > textpath — coupé par section#debut « Cousu à Paris 11e Venir à l'atelier L'atelier ouvr » _(844×390 normal)_
- **texte coupé** — `/atelier` — svg > g.cachet-texte > text > textpath — coupé par section#debut « L'ATELIER · 29 RUE RICHARD LENOIR Cousu à Paris 11 » _(768×1024 normal, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/contact` — div.horaires__grille > div.horaires__cadran:nth-of-type(1) > svg.horaires__svg > text.horaires__plage:nth-of-type(5) — avec div.horaires__grille > div.horaires__cadran:nth-of-type(1) > div.horaires__centre > span « HEURE DE PARIS » _(390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 390×844 sansWebgl, +1)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `clubs-et-ecoles.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (3)

- **section sans visuel** — `/clubs-et-ecoles` — section#deroule « Comment ça se passe 1 Votre demande Nombre de pièc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#faq « Questions fréquentes Comment commander une ou plus » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « CONTACT · PARIS 11E Venez nous voir Mercredi au ve » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.horaires__grille > div.horaires__cadran:nth-of-type(1) > div.horaires__centre > span « HEURE DE PARIS » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — dl.horaires__semaine > div.horaires__jour.est-aujourdhui:nth-of-type(4) > dt > span.horaires__auj « · aujourd'hui » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_

### bouton sans effet visible (4)

- **bouton sans effet visible** — `/boutique` — Tradition _(1366×768)_
- **bouton sans effet visible** — `/boutique` — Olana _(1366×768)_
- **bouton sans effet visible** — `/boutique` — Dossards _(1366×768)_
- **bouton sans effet visible** — `/boutique` — Vélo et roller _(1366×768)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/atelier` — écran différent à la même position après rechargement (19.9 %), voir comparaisons/rechargement-atelier-*.png _(1366×768)_

### fluidité (1)

- **fluidité** — `/` — 4 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — section#imaginer.imaginer — configurateur : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **film de l'ouverture /clubs-et-ecoles 390×844** : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page (3 tentatives)

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 49 min de travail pour 115 min de budget, 26 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films » 7 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /atelier, /boutique, /clubs-et-ecoles, /contact.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2856 ms depuis le premier octet
- Ouverture /atelier (1366×768) : 2682 ms depuis le premier octet
- Ouverture /boutique (1366×768) : 2887 ms depuis le premier octet
- Ouverture /clubs-et-ecoles (1366×768) : 2835 ms depuis le premier octet
- film de l'ouverture /clubs-et-ecoles 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (1366×768) : 2682 ms depuis le premier octet
- Ouverture / (390×844) : 2836 ms depuis le premier octet
- Ouverture /atelier (390×844) : 2708 ms depuis le premier octet
- Ouverture /boutique (390×844) : 2886 ms depuis le premier octet
- Ouverture /contact (390×844) : 2684 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Fluidité /atelier 1366×768 (molette) : 0 % d'images lentes sur 277, tâche la plus longue 53 ms
- Fluidité /boutique 1366×768 (molette) : 1 % d'images lentes sur 334, tâche la plus longue 87 ms
- Fluidité /clubs-et-ecoles 1366×768 (molette) : 0 % d'images lentes sur 290, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 226, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1414, tâche la plus longue 0 ms
- Fluidité /atelier 390×844 (doigt) : 0 % d'images lentes sur 1404, tâche la plus longue 0 ms
- Fluidité /boutique 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /clubs-et-ecoles 390×844 (doigt) : 0 % d'images lentes sur 1369, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,films
```
