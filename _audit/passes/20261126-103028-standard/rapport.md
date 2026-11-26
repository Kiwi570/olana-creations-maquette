# Rapport d’audit

Projet : `olana-creations-maquette` · 26/11/2026 11:50:04 · 20 min · 6 page(s) · audit standard

## Résumé

- Statut : **37 échec(s)**
- Passe : `20261126-103028-standard` · version ?v=1
- Échecs : **37**
- À regarder : **30**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (13), liens vers la page en cours (5), changements de hauteur (5), parcours du projet (1), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (7), souris immobile (2), vitesse (5), captures (1)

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
| **20261126-103028-standard** (celle-ci) | standard | toutes | toutes | 37 | 30 | 1 | échecs |

## Échecs

### texte coupé (4)

- **texte coupé** — `/` — article.produit.produit--petit:nth-of-type(4) > div.produit-texte > h3 > a « 4 QUARTIERS » — coupé par section#collection > div.rail-fenetre:nth-of-type(2) « Tradition UNI 44,50 € Tradition 6 QUARTIERS 46,50  » _(768×1024 normal)_
- **texte coupé** — `/boutique` — article#p-ski-sublimation > div.produit-texte > h3 > a « Couvre-casque SUBLIMATION » — coupé par article#p-ski-sublimation « Ski, collectivités · Nouveau Couvre-casque SUBLIMA » _(320×568 normal, 320×568 sansJs)_
- **texte coupé** — `/clubs-et-ecoles` — article#p-ski-sublimation > div.produit-texte > h3 > a « Couvre-casque SUBLIMATION » — coupé par article#p-ski-sublimation « Ski, collectivités · Nouveau Couvre-casque SUBLIMA » _(320×568 normal, 320×568 sansJs)_
- **texte coupé** — `/clubs-et-ecoles` — div.conteneur.c-estimer-grille > div.c-patrons > svg.patron:nth-of-type(4) > text:nth-of-type(2) — coupé par section#estimer > div.conteneur.c-estimer-grille > div.c-patrons > svg.patron:nth-of-type(4) « Schéma indicatif d'après les patrons de l'atelier  » _(390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, +3)_

### erreur de console ou ressource (6)

- **erreur de console ou ressource** — `/` — console : [socle] preparer TypeError: Cannot read properties of null (reading 'dataset')
    at clubs (http://127.0.0.1:33607/assets/js/pages.js?v=1:138:19)
    at Object.preparer (http://127.0.0.1:33607/assets _(320×568 normal, 844×390 normal, 768×1024 normal, 390×844 normal, 390×844 sansWebgl, 1920×1080 normal, +15)_
- **erreur de console ou ressource** — `/404` — console : [socle] preparer TypeError: Cannot read properties of null (reading 'dataset')
    at clubs (http://127.0.0.1:33607/assets/js/pages.js?v=1:138:19)
    at Object.preparer (http://127.0.0.1:33607/assets _(320×568 normal, 844×390 normal, 390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal, +3)_
- **erreur de console ou ressource** — `/atelier` — console : [socle] preparer TypeError: Cannot read properties of null (reading 'dataset')
    at clubs (http://127.0.0.1:33607/assets/js/pages.js?v=1:138:19)
    at Object.preparer (http://127.0.0.1:33607/assets _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal, +10)_
- **erreur de console ou ressource** — `/boutique` — console : [socle] preparer TypeError: Cannot read properties of null (reading 'dataset')
    at clubs (http://127.0.0.1:33607/assets/js/pages.js?v=1:138:19)
    at Object.preparer (http://127.0.0.1:33607/assets _(320×568 normal, 844×390 normal, 390×844 normal, 768×1024 normal, 1366×768 normal, 390×844 sansWebgl, +11)_
- **erreur de console ou ressource** — `/contact` — console : [socle] preparer TypeError: Cannot read properties of null (reading 'dataset')
    at clubs (http://127.0.0.1:33607/assets/js/pages.js?v=1:138:19)
    at Object.preparer (http://127.0.0.1:33607/assets _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +11)_
- **erreur de console ou ressource** — `/clubs-et-ecoles` — console : [socle] preparer TypeError: Cannot read properties of null (reading 'dataset')
    at clubs (http://127.0.0.1:33607/assets/js/pages.js?v=1:138:19)
    at Object.preparer (http://127.0.0.1:33607/assets _(1366×768 film, 390×844 film, 1366×768 bords, 1366×768 lien profond, 390×844 lien profond)_

### élément recouvert (2)

- **élément recouvert** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.hero-actions:nth-of-type(3) > a.bouton.bouton--contour:nth-of-type(2) « Voir la boutique » — par section#debut > div.hero-scene:nth-of-type(2) > span.hero-disque _(768×1024 normal)_
- **élément recouvert** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.hero-info:nth-of-type(4) « Prénom imprimé offert · livraison en 7 jours ouvra » — par section#debut > div.hero-scene:nth-of-type(2) > div.hero-toque:nth-of-type(1) > canvas.toque-canvas « Toque dessinée aux couleurs choisies » _(768×1024 normal)_

### premier écran : bouton principal hors de l’écran (2)

- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div:nth-of-type(1) > p.introuvable-actions:nth-of-type(2) > a.bouton:nth-of-type(1) « Retour à l'accueil » _(844×390 normal, 1366×768 sansJs)_
- **premier écran : bouton principal hors de l’écran** — `/atelier` — section#debut > div.conteneur.a-ouverture-texte:nth-of-type(1) > p.b-actions:nth-of-type(3) > a.bouton.bouton--jaune « Venir à l'atelier » _(1366×768 sansJs)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/atelier` — section#debut > div.conteneur.a-ouverture-texte:nth-of-type(1) > p.b-actions:nth-of-type(3) > span.statut « L'atelier ouvre aujourd'hui à 14 h » _(320×568 normal)_
- **premier écran : information clé hors de l’écran** — `/atelier` — section#debut > div.conteneur.a-ouverture-texte:nth-of-type(1) > p.b-actions:nth-of-type(3) > span.statut « Mercredi au vendredi 14 h – 19 h 30 · samedi 11 h  » _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

### textes qui se chevauchent (4)

- **textes qui se chevauchent** — `/atelier` — section#debut > div.conteneur.a-ouverture-texte:nth-of-type(1) > p.surtitre.surtitre--clair:nth-of-type(1) « L'ATELIER · 29 RUE RICHARD LENOIR » — avec svg > g.cachet-texte > text > textpath _(320×568 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/atelier` — section#debut > div.conteneur.a-ouverture-texte:nth-of-type(1) > h1.a-titre.tcu > span.tcu__ligne:nth-of-type(1) « Cousu » — avec svg > g.cachet-texte > text > textpath _(320×568 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/atelier` — div.conteneur.a-ouverture-texte:nth-of-type(1) > p.b-actions:nth-of-type(3) > span.statut > span:nth-of-type(2) « Mercredi au vendredi 14 h – 19 h 30 · samedi 11 h  » — avec section#tissus > figure.media.a-tissus-media > figcaption.mention-ia « Illustration générée » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/boutique` — section#debut > div.conteneur.b-ouverture-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « BOUTIQUE · COUSU À LA COMMANDE » — avec section#debut > div.conteneur.b-ouverture-texte:nth-of-type(1) > h1.b-titre « La boutique » _(1920×1080 normal)_

### photo faible affichée en grand (2)

- **photo faible affichée en grand** — `/atelier` — section#tissus > figure.media.a-tissus-media > picture > img « Jerseys techniques pliés et rangés par couleur » — grok/tissus (4/5, faible, 35 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/contact` — div > figure.media.k-form-media > picture > img « Mur de cônes de fil de toutes les couleurs » — grok/bobines (4/5, faible, 31 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### titres dans l’ordre (1)

- **titres dans l’ordre** — `/boutique` — article#p-uni-tradition > div.produit-texte > h3 « UNI » — h1 suivi de h3 _(390×844 normal, 1366×768 normal, 390×844 sansJs, 1366×768 sansJs)_

### texte sous 12 px (2)

- **texte sous 12 px** — `/clubs-et-ecoles` — div.conteneur.c-estimer-grille > div.c-patrons > svg.patron:nth-of-type(4) > text.patron-logo-txt:nth-of-type(6) — 10.0 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **texte sous 12 px** — `/clubs-et-ecoles` — div.conteneur.c-estimer-grille > div.c-patrons > svg.patron:nth-of-type(4) > text.patron-logo-txt:nth-of-type(7) — 10.0 px _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### contraste insuffisant (2)

- **contraste insuffisant** — `/clubs-et-ecoles` — form.fpe__form > fieldset.fpe__etape:nth-of-type(3) > p.fpe__rgpd > span.a-completer « (à compléter) » — 1.63:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/contact` — div.conteneur.k-form-grille > form.k-formulaire > p.fpe__rgpd:nth-of-type(1) > span.a-completer « (à compléter) » — 1.63:1 (minimum 4.5:1) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### zone tactile sous 44 px (4)

- **zone tactile sous 44 px** — `/contact` — ul.k-cartes.fx-fini > li:nth-of-type(2) > p.k-valeur:nth-of-type(2) > a « 01 43 70 21 49 » — 111 × 20 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/contact` — ul.k-cartes.fx-fini > li:nth-of-type(4) > p.k-valeur:nth-of-type(2) > a « facebook.com/75olana » — 178 × 20 px _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/contact` — ul.k-cartes > li:nth-of-type(2) > p.k-valeur:nth-of-type(2) > a « 01 43 70 21 49 » — 111 × 20 px _(390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/contact` — ul.k-cartes > li:nth-of-type(4) > p.k-valeur:nth-of-type(2) > a « facebook.com/75olana » — 178 × 20 px _(390×844 sansJs, 320×568 sansJs)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/contact` — .fpe__rgpd > .a-completer — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### clavier (1)

- **clavier** — `/boutique` — input «  » — focus invisible (aucun contour) _(1366×768)_

### panier (2)

- **panier** — `/boutique` — compteur à 0 après un ajout
- **panier** — `/contact` — second onglet : compteur à 0

### fluidité (1)

- **fluidité** — `/` — 14 % d'images de plus de 50 ms, tâche la plus longue 96 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/contact` — section#debut.k-ouverture — ses effets (cadran) ne bougent pas, ou sont cachés à cette taille _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `clubs-et-ecoles.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (4)

- **grille : aucun titre ne fait l’événement (point 5)** — `/boutique` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/clubs-et-ecoles` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/contact` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/clubs-et-ecoles` — 125 × 23 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### section sans visuel (10)

- **section sans visuel** — `/atelier` — section#anna « Anna Sokolska Créatrice d'Olana Créations, Anna So » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/atelier` — section#fin « Passez à l'atelier Toucher les tissus, essayer une » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/boutique` — section#fin « Une idée qui n'est pas dans la boutique ? Couleurs » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal, +5)_
- **section sans visuel** — `/clubs-et-ecoles` — section#deroule « Comment ça se passe 1 Votre demande Nombre de pièc » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/clubs-et-ecoles` — section#devis « Votre devis Trois étapes, deux minutes. L'atelier  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/clubs-et-ecoles` — section#fin « Un projet plus large ? Tenues de spectacle, séries » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « CONTACT · PARIS 11E Venez nous voir Mercredi au ve » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, +4)_
- **section sans visuel** — `/contact` — section#faq « Questions fréquentes Comment commander une ou plus » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#fin « Une toque à imaginer ? Ouvrir le configurateur Voi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « Venez nous voir Mercredi au vendredi 14 h – 19 h 3 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_

### typographie française (1)

- **typographie française** — `/atelier` — section#presse > div > blockquote.a-citation > p « « Tout à vos couleurs » » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_

### texte de contenu sous 13 px (ordinateur) (1)

- **texte de contenu sous 13 px (ordinateur)** — `/clubs-et-ecoles` — div.fpe__carton > form.fpe__form > div.fpe__progression:nth-of-type(1) > p.fpe__etat « ÉTAPE 1 SUR 4 · VOTRE PROJET » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl)_

### bouton sans effet visible (4)

- **bouton sans effet visible** — `/boutique` — Tradition _(1366×768)_
- **bouton sans effet visible** — `/boutique` — Olana _(1366×768)_
- **bouton sans effet visible** — `/boutique` — Dossards _(1366×768)_
- **bouton sans effet visible** — `/boutique` — Vélo et roller _(1366×768)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/atelier` — écran différent à la même position après rechargement (20.4 %), voir comparaisons/rechargement-atelier-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (5)

- **effet qui ne bouge pas au défilement** — `/atelier` — h1.a-titre.tcu — titre-cousu : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/atelier` — div.cachet — cachet : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/clubs-et-ecoles` — img.c-devis-objet — zoom : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal)_
- **effet qui ne bouge pas au défilement** — `/contact` — section.horaires — cadran : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/contact` — figure.k-plan — plan : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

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
- Journal v1 : 5 étape(s) notée(s), 56 min de travail pour 115 min de budget, 26 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films » 8 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /atelier, /boutique, /clubs-et-ecoles, /contact.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2852 ms depuis le premier octet
- Ouverture /atelier (1366×768) : 2617 ms depuis le premier octet
- Ouverture /boutique (1366×768) : 2883 ms depuis le premier octet
- Ouverture /clubs-et-ecoles (1366×768) : 2836 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2807 ms depuis le premier octet
- Ouverture / (390×844) : 2832 ms depuis le premier octet
- Ouverture /atelier (390×844) : 2619 ms depuis le premier octet
- Ouverture /boutique (390×844) : 2891 ms depuis le premier octet
- Ouverture /clubs-et-ecoles (390×844) : 2841 ms depuis le premier octet
- Ouverture /contact (390×844) : 2705 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 426 images d’intro, 34 de voile et 143 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /boutique : aucune section épinglée ou plein écran.
- Tient dans l'écran /clubs-et-ecoles : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Fluidité /atelier 1366×768 (molette) : 0 % d'images lentes sur 291, tâche la plus longue 0 ms
- Fluidité /boutique 1366×768 (molette) : 1 % d'images lentes sur 334, tâche la plus longue 73 ms
- Fluidité /clubs-et-ecoles 1366×768 (molette) : 0 % d'images lentes sur 284, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 228, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1392, tâche la plus longue 0 ms
- Fluidité /atelier 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /boutique 390×844 (doigt) : 0 % d'images lentes sur 1352, tâche la plus longue 0 ms
- Fluidité /clubs-et-ecoles 390×844 (doigt) : 0 % d'images lentes sur 1367, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Vitesse / : 1.00 s de calcul au chargement (téléphone ralenti).
- Vitesse /atelier : 0.66 s de calcul au chargement (téléphone ralenti).
- Vitesse /boutique : 0.75 s de calcul au chargement (téléphone ralenti).
- Vitesse /clubs-et-ecoles : 0.81 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.59 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/atelier,/boutique,/clubs-et-ecoles,/contact --seulement=fichiers,mesures,films,parcours,fluidite,mouvement
```
