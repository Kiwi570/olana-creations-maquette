# Olana Créations : maquette v2

Maquette du futur site d'Olana Créations (atelier de toques, casaques, dossards et couvre-casques, 29 rue Richard Lenoir, Paris 11e), direction « Prêt-à-Imaginer » : blanc craie, vert paddock, rouge casaque, jaune étoile ; titres Anybody, un mot en Instrument Serif italique, texte Figtree.

Adresse prévue : https://olana-creations-maquette.vercel.app

## Pages

| Page | Ouverture | Contenu |
|---|---|---|
| Accueil | Intro : la toque se monte quartier par quartier puis file vers la toque 3D de l'ouverture, qui tourne et change de motif ; six couleurs à toucher | Trois univers et les références (« Déjà équipés »), configurateur (motif, gamme, nuancier réel, étoiles, visière, prénom, prix réel, ajout au panier sans quitter la page), collection et nouveautés, plein écran du cross, ménagerie, clubs, atelier, appel final |
| Boutique | Étagère : les produits tombent en place | 41 articles réels, filtres par univers (les gammes s'affichent chez les cavaliers), recherche (accents et pluriels ignorés, activée par la loupe de l'en-tête), filtres gardés dans l'adresse, fiche en fenêtre avec nuancier en pastilles, aperçu des deux couleurs, visière, taille, prénom offert, panier simulé ; guide « Bien choisir » |
| Clubs & écoles | Scindée : piste enneigée et couvre-casque Piste | 8 modèles de ski, patrons qui se colorent, estimateur (20 pièces minimum) qui préremplit le devis, équipes à cheval, déroulé, paiement des associations, devis en 4 étapes |
| L'atelier | Plein cadre noir et blanc, titre cousu, cachet qui tourne | Anna Sokolska, du patron à la toque, le nuancier des 30 coloris, Style & couture, presse (Cheval Pratique, article agrandissable) |
| Contact | Cadran des horaires à l'heure de Paris | Coordonnées (e-mail cliquable, accès métro Voltaire et bus), plan simplifié, formulaire simulé (sujet prérempli par l'adresse), questions fréquentes |
| 404 | La chauve-souris égarée | Retour à l'accueil ou à la boutique |

Pages du site actuel non reprises en v1 : « Bonnes affaires » (vide sur le site actuel), fiches produit individuelles (remplacées par la fiche en fenêtre), page Aide séparée (son contenu est dans Contact), Conditions de vente complètes.

## À fournir par le client (à compléter)

- Mentions légales : raison sociale, SIRET, adresse du siège, directeur de la publication.
- Politique de confidentialité (le site actuel indique une déclaration CNIL).
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (à vérifier au moment de la mise en ligne).
- Conditions générales de vente à jour (paiement, livraison, retours, garantie : reprises du site actuel dans la FAQ).
- Montant des frais de port : le site actuel parle d'un forfait selon le poids et la destination, sans montant ; le panier affiche « Forfait selon poids et destination » et un total hors livraison.
- Nuancier : le n° 39 est attribué à deux coloris (Brindille et Brun). À confirmer.
- Fermetures annuelles et jours fériés de l'atelier (les horaires affichés sont indicatifs).
- Photo d'Anna Sokolska et de l'atelier en couleur, si elle le souhaite (aucune sur le site actuel).
- Photos du produit AQUA STOP Olana (absente du site actuel : visuel dessiné en attendant).
- Différence exacte entre les gammes Tradition et Olana, reprise des fiches produit : à relire par l'atelier.
- Photos de grande taille des produits (celles du site font 687 px de large) et autorisation pour les photos de cavaliers, de skieurs et d'enfants.

## Retiré ou remplacé faute d'information

- Aucun avis client (aucun sur le site actuel).
- Rubrique « Bonnes affaires » et bandeau « −30 % » : retirés (aucun article soldé).
- Tailles des toques : non indiquées sur le site actuel ; les fiches de toques reprennent « s'ajuste sur tout type de bombes et de casques » et proposent les choix connus (visière, pièces, taille des dossards, type de casque). Un guide des tailles reste à fournir s'il existe.
- Délai de confection des toques : seule « livraison en 7 jours ouvrables » est reprise ; 15 jours ouvrables pour les couvre-casques de ski.

## Données

Tout le texte est dans `donnees/textes/fr.json` ; le catalogue (`donnees/produits.json`, prix réels du site actuel), le nuancier (`donnees/nuancier.json`), les horaires (`donnees/horaires.json`) et la FAQ (`donnees/faq.json`) sont des fichiers à part. Les pages se régénèrent avec `node outils/generer.mjs`.

Images : photos du site actuel détourées (`assets/images/produits/`, script `recu/` non mis en ligne), photo de l'atelier et vignettes produites par le pipeline de la bibliothèque (`plan-images.json`). Sept illustrations générées (Grok), toutes marquées « Illustration générée » : parcours de cross, piste de ski, piste cyclable, tissus, table de coupe, cônes de fil. Aucune ne montre un produit d'Olana Créations.

## Crédits à reporter

- Illustrations générées par Grok : garder la mention « Illustration générée » sur le site final.
- Polices : Anybody, Figtree, Instrument Serif (SIL Open Font License).
- Article de presse : Cheval Pratique, « Tout à vos couleurs ».

## À retirer à la mise en ligne définitive

- `noindex, nofollow` dans chaque page et l'en-tête `X-Robots-Tag` de `vercel.json`.
- Panier, paiement et formulaires simulés (à brancher sur Stripe et sur l'adresse e-mail de l'atelier).
- Les mentions « à compléter » du pied de page, une fois les pages légales écrites.
- Le statut « ouvert maintenant » doit être tenu à jour avec les fermetures réelles (`donnees/horaires.json` et `assets/js/site.js`).

## À garder

- La mention « Illustration générée » sur chaque image Grok.

## Audit de la v2

- Audit standard complet sur les six pages, puis passe des formats (13 tailles, mesures et premier écran) : aucun échec après correction du contraste « Ouvert » du cadran (vert menthe sur fond vert).
- Parcours du projet ajoutés : ajout du configurateur sans quitter l'accueil, panier au forfait de port et sans texte caché visible, devis repris de l'estimateur, gammes selon l'univers, nuancier de la fiche, loupe qui active la recherche.
- Restent à regarder (choix de design pour une v3) : aucun fil qui relie les sections, titre « événement » seulement sur L'atelier, déroulé des clubs et FAQ sans visuel.
- Safari : toujours à vérifier sur le Mac.

## Audit de la v1

- Audit rapide, puis audit standard sur les six pages (6 tailles, avec et sans WebGL, sans JavaScript, balayage de 320 à 1920 px, films d'ouverture, de voile, de retour et d'ancres, fluidité, mouvement, parcours propres au projet : configurateur, estimateur, filtres, recherche, fiche, panier dans deux onglets et donnée abîmée), puis passe des formats (13 tailles, mesures et premier écran).
- Rapport : `_audit/rapport/rapport.md` ; passes précédentes dans `_audit/passes/`.
- Safari : non testé ici (WebKit indisponible) : à vérifier sur le Mac (voir le rapport).
