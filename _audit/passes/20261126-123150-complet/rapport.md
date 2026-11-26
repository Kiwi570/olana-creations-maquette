# Rapport d’audit

Projet : `olana-creations-maquette` · 26/11/2026 13:55:29 · 24 min · 6 page(s) · audit complet

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261126-123150-complet` · version ?v=1
- Échecs : **0**
- À regarder : **21**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (234), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (13), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), tient dans l’écran (8), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (7), souris immobile (2), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ⚠ à regarder | présent sur /atelier ; absent sur /boutique, /clubs-et-ecoles, /contact, / |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✓ présent | sur / |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261126-102154-rapide | rapide | toutes | toutes | 71 | 16 | 1 | échecs |
| 20261126-103028-standard | standard | toutes | toutes | 37 | 30 | 1 | échecs |
| 20261126-105203-standard-cible-partiel | standard | /,/404,/atelier,/boutique,/clubs-et-ecoles,/contact | fichiers, mesures, films, parcours, fluidite, mouvement | 3 | 14 | 1 | échecs |
| 20261126-110712-standard-partiel | standard | toutes | fichiers, mesures, films | 0 | 7 | 0 | complet |
| 20261126-111212-complet-partiel | complet | toutes | mesures, ecran | 6 | 6 | 0 | échecs |
| 20261126-111932-complet-cible-partiel | complet | /,/clubs-et-ecoles,/contact | fichiers, mesures | 0 | 9 | 0 | complet |
| **20261126-123150-complet** (celle-ci) | complet | toutes | toutes | 0 | 21 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `clubs-et-ecoles.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### numéro de version (1)

- **numéro de version** — ?v=1 est celui de la dernière livraison : à changer avant de livrer

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (4)

- **grille : aucun titre ne fait l’événement (point 5)** — `/boutique` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/clubs-et-ecoles` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/contact` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/clubs-et-ecoles` — 126 × 22 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### section sans visuel (4)

- **section sans visuel** — `/clubs-et-ecoles` — section#deroule « Comment ça se passe 1 Votre demande Nombre de pièc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#faq « Questions fréquentes Comment commander une ou plus » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#debut « CONTACT · PARIS 11E Venez nous voir Mercredi au ve » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs, 768×1024 sansJs, 1024×768 sansJs, 1000×560 sansJs, +6)_
- **section sans visuel** — `/contact` — section#debut « Venez nous voir Mercredi au vendredi 14 h – 19 h 3 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 sansJs)_

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.horaires__grille > div.horaires__cadran:nth-of-type(1) > div.horaires__centre > span « HEURE DE PARIS » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1440×900 normal, 1366×768 normal, 1728×1000 normal, 1920×1080 normal, +8)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — dl.horaires__semaine > div.horaires__jour.est-aujourdhui:nth-of-type(4) > dt > span.horaires__auj « · aujourd'hui » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1024×768 normal, 1280×720 normal, 1440×900 normal, 1366×768 normal, 1728×1000 normal, 1920×1080 normal, +8)_

### bouton sans effet visible (4)

- **bouton sans effet visible** — `/boutique` — Tradition _(1366×768)_
- **bouton sans effet visible** — `/boutique` — Olana _(1366×768)_
- **bouton sans effet visible** — `/boutique` — Dossards _(1366×768)_
- **bouton sans effet visible** — `/boutique` — Vélo et roller _(1366×768)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/atelier` — écran différent à la même position après rechargement (19.8 %), voir comparaisons/rechargement-atelier-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — section#imaginer.imaginer — configurateur : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 7 étape(s) notée(s), 113 min de travail pour 145 min de budget, 26 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films » 7 min pour 5 prévues.
- Journal : « audit standard, regard neuf et corrections » 61 min pour 25 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2833 ms depuis le premier octet
- Ouverture /atelier (1366×768) : 2631 ms depuis le premier octet
- film de l'ouverture /atelier 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /boutique (1366×768) : 2892 ms depuis le premier octet
- film de l'ouverture /boutique 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /clubs-et-ecoles (1366×768) : 2836 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2718 ms depuis le premier octet
- Ouverture / (390×844) : 2770 ms depuis le premier octet
- Ouverture /atelier (390×844) : 2627 ms depuis le premier octet
- Ouverture /boutique (390×844) : 2894 ms depuis le premier octet
- Ouverture /clubs-et-ecoles (390×844) : 2834 ms depuis le premier octet
- film de l'ouverture /clubs-et-ecoles 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2710 ms depuis le premier octet
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 421 images d’intro, 36 de voile et 134 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /boutique : aucune section épinglée ou plein écran.
- Tient dans l'écran /clubs-et-ecoles : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 1 % d'images lentes sur 458, tâche la plus longue 0 ms
- Fluidité /atelier 1366×768 (molette) : 0 % d'images lentes sur 282, tâche la plus longue 0 ms
- Fluidité /boutique 1366×768 (molette) : 1 % d'images lentes sur 333, tâche la plus longue 57 ms
- Fluidité /clubs-et-ecoles 1366×768 (molette) : 0 % d'images lentes sur 281, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 223, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1460, tâche la plus longue 50 ms
- Fluidité /atelier 390×844 (doigt) : 0 % d'images lentes sur 1419, tâche la plus longue 0 ms
- Fluidité /boutique 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /clubs-et-ecoles 390×844 (doigt) : 0 % d'images lentes sur 1365, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1351, tâche la plus longue 0 ms
- Vitesse / : 0.87 s de calcul au chargement (téléphone ralenti).
- Vitesse /atelier : 0.62 s de calcul au chargement (téléphone ralenti).
- Vitesse /boutique : 0.62 s de calcul au chargement (téléphone ralenti).
- Vitesse /clubs-et-ecoles : 0.57 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.51 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
