# Rapport d’audit

Projet : `olana-creations-maquette` · 26/11/2026 11:27:32 · 6 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **71 échec(s)**
- Passe : `20261126-102154-rapide` · version ?v=1
- Échecs : **71**
- À regarder : **16**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (10), liens vers la page en cours (1), changements de hauteur (1), parcours du projet (1), tient dans l’écran (2), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (7), souris immobile (1), vitesse (1), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en iris |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### lien mort (6)

- **lien mort** — `404.html` — href=""
- **lien mort** — `atelier.html` — href=""
- **lien mort** — `boutique.html` — href=""
- **lien mort** — `clubs-et-ecoles.html` — href=""
- **lien mort** — `contact.html` — href=""
- **lien mort** — `index.html` — href=""

### image de partage (5)

- **image de partage** — `atelier.html` — fichier introuvable : /assets/partage/atelier-fr.jpg
- **image de partage** — `boutique.html` — fichier introuvable : /assets/partage/boutique-fr.jpg
- **image de partage** — `clubs-et-ecoles.html` — fichier introuvable : /assets/partage/clubs-et-ecoles-fr.jpg
- **image de partage** — `contact.html` — fichier introuvable : /assets/partage/contact-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg

### zone tactile sous 44 px (25)

- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(1) > div.produit-texte > h3 > a « UNI » — 34 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(2) > div.produit-texte > h3 > a « 6 QUARTIERS » — 123 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(3) > div.produit-texte > h3 > a « ÉTOILE » — 63 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(4) > div.produit-texte > h3 > a « 4 QUARTIERS » — 122 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(5) > div.produit-texte > h3 > a « SATURNE » — 88 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(6) > div.produit-texte > h3 > a « OXER » — 50 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(7) > div.produit-texte > h3 > a « À RAYURES » — 106 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(8) > div.produit-texte > h3 > a « FLEX STAR » — 98 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(9) > div.produit-texte > h3 > a « TOP STAR » — 91 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(10) > div.produit-texte > h3 > a « FLIP STAR » — 92 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(11) > div.produit-texte > h3 > a « FLASCH » — 72 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(12) > div.produit-texte > h3 > a « SATURNE » — 88 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(13) > div.produit-texte > h3 > a « VAGUE » — 62 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(14) > div.produit-texte > h3 > a « VICI » — 38 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(15) > div.produit-texte > h3 > a « UNI » — 34 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(16) > div.produit-texte > h3 > a « À RAYURES » — 106 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(17) > div.produit-texte > h3 > a « ÉTOILE » — 63 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(18) > div.produit-texte > h3 > a « FLÈCHE » — 68 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(19) > div.produit-texte > h3 > a « 6 QUARTS » — 93 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(20) > div.produit-texte > h3 > a « SPIRALE » — 78 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(21) > div.produit-texte > h3 > a « BAI » — 32 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(22) > div.produit-texte > h3 > a « JAVELOT » — 82 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(23) > div.produit-texte > h3 > a « FLIP STAR » — 92 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(24) > div.produit-texte > h3 > a « FLEX STAR » — 98 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — article.produit.produit--petit:nth-of-type(25) > div.produit-texte > h3 > a « TOP STAR » — 91 × 17 px _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_

### texte coupé (7)

- **texte coupé** — `/` — h1.hero-titre > span.ligne-masque:nth-of-type(2) > span.hero-ligne > em « Imaginer » — coupé par section#debut > div.hero-texte:nth-of-type(1) > h1.hero-titre > span.ligne-masque:nth-of-type(2) « Imaginer » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **texte coupé** — `/` — div.conteneur > div.univers-grille > article.univers-carte.univers-carte--rouge:nth-of-type(3) > p.univers-sous:nth-of-type(1) « COUVRE-CASQUES SKI, CLUBS ET ÉCOLES » — coupé par section#univers « Trois façons de porter vos couleurs TOQUES, CASAQU » _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **texte coupé** — `/` — div.conteneur > div.univers-grille > article.univers-carte.univers-carte--rouge:nth-of-type(3) > h3 « Mieux repérer vos groupes » — coupé par section#univers « Trois façons de porter vos couleurs TOQUES, CASAQU » _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **texte coupé** — `/` — div.conteneur > div.univers-grille > article.univers-carte.univers-carte--rouge:nth-of-type(3) > p:nth-of-type(2) « Vos couleurs et votre logo sur chaque casque : on  » — coupé par section#univers « Trois façons de porter vos couleurs TOQUES, CASAQU » _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **texte coupé** — `/` — div.conteneur > div.univers-grille > article.univers-carte.univers-carte--rouge:nth-of-type(3) > p.univers-prix:nth-of-type(3) « Dès 12,96 € la pièce » — coupé par section#univers « Trois façons de porter vos couleurs TOQUES, CASAQU » _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **texte coupé** — `/` — div.conteneur > div.univers-grille > article.univers-carte.univers-carte--rouge:nth-of-type(3) > a.lien-fleche « Clubs et écoles » — coupé par section#univers « Trois façons de porter vos couleurs TOQUES, CASAQU » _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **texte coupé** — `/` — section#nouveautes > h2.titre-section « Nouveautés » — coupé par section#nouveautes « Nouveautés NOUVEAU FLEX STAR Une nouvelle techniqu » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### textes qui se chevauchent (7)

- **textes qui se chevauchent** — `/` — div.conteneur > div.univers-grille > article.univers-carte.univers-carte--vert:nth-of-type(1) > p.univers-sous:nth-of-type(1) « TOQUES, CASAQUES, DOSSARDS » — avec div.conteneur > div.univers-grille > article.univers-carte.univers-carte--vert:nth-of-type(1) > h3 « Monter en couleurs » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_
- **textes qui se chevauchent** — `/` — div.conteneur > div.univers-grille > article.univers-carte.univers-carte--vert:nth-of-type(1) > h3 « Monter en couleurs » — avec div.conteneur > div.univers-grille > article.univers-carte.univers-carte--vert:nth-of-type(1) > p:nth-of-type(2) « Cross, TREC, course, endurance, attelage, pony gam » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_
- **textes qui se chevauchent** — `/` — div.conteneur > div.univers-grille > article.univers-carte.univers-carte--rouge:nth-of-type(3) > p.univers-sous:nth-of-type(1) « COUVRE-CASQUES SKI, CLUBS ET ÉCOLES » — avec div.conteneur > div.univers-grille > article.univers-carte.univers-carte--rouge:nth-of-type(3) > h3 « Mieux repérer vos groupes » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_
- **textes qui se chevauchent** — `/` — div.conteneur > div.univers-grille > article.univers-carte.univers-carte--rouge:nth-of-type(3) > h3 « Mieux repérer vos groupes » — avec div.conteneur > div.univers-grille > article.univers-carte.univers-carte--rouge:nth-of-type(3) > p:nth-of-type(2) « Vos couleurs et votre logo sur chaque casque : on  » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_
- **textes qui se chevauchent** — `/` — div.conteneur > div.univers-grille > article.univers-carte.univers-carte--vert:nth-of-type(1) > p.univers-sous:nth-of-type(1) « TOQUES, CASAQUES, DOSSARDS » — avec div.conteneur > div.univers-grille > article.univers-carte.univers-carte--vert:nth-of-type(1) > p:nth-of-type(2) « Cross, TREC, course, endurance, attelage, pony gam » _(844×390 normal)_
- **textes qui se chevauchent** — `/` — div.conteneur > div.univers-grille > article.univers-carte.univers-carte--rouge:nth-of-type(3) > p:nth-of-type(2) « Vos couleurs et votre logo sur chaque casque : on  » — avec div.conteneur > div.univers-grille > article.univers-carte.univers-carte--rouge:nth-of-type(3) > p.univers-prix:nth-of-type(3) « Dès 12,96 € la pièce » _(844×390 normal)_
- **textes qui se chevauchent** — `/` — div > p.plein-mots:nth-of-type(1) > span:nth-of-type(2) > em « en couleurs » — avec section#monter > div > p.plein-legende:nth-of-type(2) « Du cross au pony games, une toque se voit de loin  » _(320×568 sansJs)_

### image non chargée (1)

- **image non chargée** — `/` — body#haut > div.pet.pet--pret:nth-of-type(5) > div.pet__annonce:nth-of-type(2) > img _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal)_

### élément recouvert (8)

- **élément recouvert** — `/` — div.rail > article.produit.produit--petit:nth-of-type(1) > div.produit-texte > p.produit-prix:nth-of-type(2) « 44,50 € » — par article.produit.produit--petit:nth-of-type(1) > div.produit-texte > h3 > a « UNI » _(390×844 normal)_
- **élément recouvert** — `/` — div.rail > article.produit.produit--petit:nth-of-type(2) > div.produit-texte > p.produit-prix:nth-of-type(2) « 46,50 € » — par article.produit.produit--petit:nth-of-type(2) > div.produit-texte > h3 > a « 6 QUARTIERS » _(390×844 normal)_
- **élément recouvert** — `/` — div.rail > article.produit.produit--petit:nth-of-type(14) > div.produit-texte > p.produit-prix:nth-of-type(2) « 43,00 € » — par article.produit.produit--petit:nth-of-type(14) > div.produit-texte > h3 > a « VICI » _(1366×768 normal)_
- **élément recouvert** — `/` — div.rail > article.produit.produit--petit:nth-of-type(15) > div.produit-texte > p.produit-prix:nth-of-type(2) « 41,00 € » — par article.produit.produit--petit:nth-of-type(15) > div.produit-texte > h3 > a « UNI » _(1366×768 normal)_
- **élément recouvert** — `/` — div.rail > article.produit.produit--petit:nth-of-type(16) > div.produit-texte > p.produit-prix:nth-of-type(2) « 43,00 € » — par article.produit.produit--petit:nth-of-type(16) > div.produit-texte > h3 > a « À RAYURES » _(1366×768 normal)_
- **élément recouvert** — `/` — div.rail > article.produit.produit--petit:nth-of-type(17) > div.produit-texte > p.produit-prix:nth-of-type(2) « 43,00 € » — par article.produit.produit--petit:nth-of-type(17) > div.produit-texte > h3 > a « ÉTOILE » _(1366×768 normal)_
- **élément recouvert** — `/` — div.rail > article.produit.produit--petit:nth-of-type(18) > div.produit-texte > p.produit-prix:nth-of-type(2) « 43,00 € » — par article.produit.produit--petit:nth-of-type(18) > div.produit-texte > h3 > a « FLÈCHE » _(1366×768 normal)_
- **élément recouvert** — `/` — div.rail > article.produit.produit--petit:nth-of-type(19) > div.produit-texte > p.produit-prix:nth-of-type(2) « 43,00 € » — par article.produit.produit--petit:nth-of-type(19) > div.produit-texte > h3 > a « 6 QUARTS » _(1366×768 normal)_

### contraste sur image (1)

- **contraste sur image** — `/` — div.hero-scene:nth-of-type(2) > div.hero-choix:nth-of-type(2) > p.consigne:nth-of-type(1) > span.si-souris:nth-of-type(1) « Choisissez une couleur » — 1.00:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_

### lien profond (1)

- **lien profond** — `/ → /boutique#recherche` — section pas en haut de l'écran (205 px) _(1366×768 lien profond)_

### fiche (1)

- **fiche** — `/boutique?modele=abeille` — le lien ?modele= n’ouvre pas la fiche

### ne tient pas dans l’écran (9)

- **ne tient pas dans l’écran** — `/` — section#monter > div > p.plein-mots:nth-of-type(1) « Monter en couleurs » — coupé en bas de 4 px (à 4 % de la scène) _(1000×560 épinglé, 1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — div > figure.media > picture > img « Parcours de cross au lever du jour, un cavalier en » — coupé en bas de 6 px (à 50 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#monter > div > p.plein-mots:nth-of-type(1) « Monter en couleurs » — coupé en bas de 6 px (à 50 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div > figure.media > picture > img « Parcours de cross au lever du jour, un cavalier en » — coupé en bas de 6 px (à 96 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#monter > div > p.plein-mots:nth-of-type(1) « Monter en couleurs » — coupé en bas de 6 px (à 96 % de la scène) _(1000×560 épinglé)_
- **ne tient pas dans l’écran** — `/` — div > figure.media > picture > img « Parcours de cross au lever du jour, un cavalier en » — coupé en bas de 8 px (à 50 % de la scène) _(1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#monter > div > p.plein-mots:nth-of-type(1) « Monter en couleurs » — coupé en bas de 8 px (à 50 % de la scène) _(1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — div > figure.media > picture > img « Parcours de cross au lever du jour, un cavalier en » — coupé en bas de 8 px (à 96 % de la scène) _(1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#monter > div > p.plein-mots:nth-of-type(1) « Monter en couleurs » — coupé en bas de 8 px (à 96 % de la scène) _(1366×768 épinglé)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `clubs-et-ecoles.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### clearProps « all » (1)

- **clearProps « all »** — assets/js/modules/formulaire-par-etapes/module.js : efface aussi les variables CSS posées dans le HTML ; nommer les propriétés (clearProps: 'transform,opacity')

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### identifiant en double (1)

- **identifiant en double** — `/` — id="" _(390×844 normal, 1366×768 normal, 390×844 sansJs)_

### texte de contenu sous 13 px (ordinateur) (5)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.rail > article.produit.produit--petit:nth-of-type(3) > div.produit-texte > p.produit-gamme:nth-of-type(1) « Tradition · Nouveau » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.rail > article.produit.produit--petit:nth-of-type(8) > div.produit-texte > p.produit-gamme:nth-of-type(1) « Tradition · Nouveau » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.rail > article.produit.produit--petit:nth-of-type(17) > div.produit-texte > p.produit-gamme:nth-of-type(1) « Olana · Nouveau » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.rail > article.produit.produit--petit:nth-of-type(24) > div.produit-texte > p.produit-gamme:nth-of-type(1) « Olana · Nouveau » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#monter > div > figure.media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### fluidité (1)

- **fluidité** — `/` — 6 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/` — img.fin-toque — zoom : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/` — div.rail — rail : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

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
- Journal v1 : 1 étape(s) notée(s), 10 min de travail pour 20 min de budget, 1 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2863 ms depuis le premier octet
- Ouverture / (390×844) : 2821 ms depuis le premier octet
- Bords de l’écran : 61 images d’intro, 6 de voile et 22 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1447, tâche la plus longue 0 ms
- Vitesse / : 1.28 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,parcours,ecran
```
