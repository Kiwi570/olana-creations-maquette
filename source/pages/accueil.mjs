/* Accueil d'Olana Créations, direction « Prêt-à-Imaginer ».
   Ordre : ouverture (toque qui tourne et se colore), trois univers, configurateur, collection, plein écran du cross,
   nouveautés, ménagerie, clubs et écoles, atelier, appel final. Chaque section bouge au défilement, aussi sur téléphone. */
import { html, brut } from '../../outils/gabarit.mjs';
import { prix, carteProduit, nuancierBoutons } from '../gabarits/composants.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'grok/cross-aube-1280.webp' };

const HERO = [
  { num: '3', hex: '#FE0000', nom: 'Rouge' }, { num: '40', hex: '#096DC2', nom: 'Bleu Caraïbes' }, { num: '46', hex: '#8EC60D', nom: 'Vert pomme' },
  { num: '35', hex: '#D61477', nom: 'Rose fuchsia' }, { num: '5', hex: '#F26D20', nom: 'Orange potiron' }, { num: '9', hex: '#1C2147', nom: 'Bleu marine' },
];
const MOTIFS = [['flex-star', 'FLEX STAR'], ['6-quartiers', '6 QUARTIERS'], ['4-quartiers', '4 QUARTIERS'], ['rayures', 'À RAYURES'], ['saturne', 'SATURNE'], ['uni', 'UNI']];
const ETOILES = [['Blanc', '#FFFFFF'], ['Or', '#D4AF37'], ['Argent', '#C0C0C0'], ['Noir', '#111111'], ['Rouge', '#FE0000'], ['Rose malabar', '#F976AC'], ['Bleu ciel', '#80B1D1'], ['Bleu de Prusse', '#010B84'],
  ['Bleu marine', '#1C2147'], ['Jaune', '#FFFF01'], ['Vert pomme', '#8EC60D'], ['Vert anglais', '#0F4D2E'], ['Orange', '#F26D20'], ['Aubergine', '#3D1A3A'], ['Gris titanium', '#66696E'], ['Marron', '#4B2C0F'], ['Blanc pailleté', '#F4F1E8'], ['Noir pailleté', '#2A2A2A']];

export default (c) => {
  const P = c.donnees.produits;
  const toques = P.filter((p) => p.univers === 'cavaliers' && p.photo && p.gamme !== 'Dossards');
  const animaux = P.filter((p) => p.univers === 'cyclistes');
  /* Prix réels du catalogue pour chaque motif du configurateur (Tradition et Olana). */
  const prixMotif = Object.fromEntries(MOTIFS.map(([m]) => [m, {
    t: P.find((p) => p.motif === m && p.gamme === 'Tradition')?.prix ?? null,
    o: P.find((p) => p.motif === m && p.gamme === 'Olana')?.prix ?? null,
  }]));
  return html`
<section class="hero ecran" id="debut">
  <div class="hero-texte">
    <p class="surtitre hero-sur" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre" data-anime="gsap"><span class="ligne-masque"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span></span><span class="ligne-masque"><span class="hero-ligne"><em>${c.t('accueil.hero.titre2')}</em></span></span></h1>
    <p class="hero-intro masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions" data-anime="gsap">
      <a class="bouton" href="#imaginer" data-action-principale data-survol="magnetique">${c.t('accueil.hero.action')}</a>
      ${c.lien('boutique', { classe: 'bouton bouton--contour', texte: c.t('accueil.hero.action2') })}
    </p>
    <p class="hero-info" data-info-cle data-anime="gsap">${c.t('accueil.hero.info')}</p>
  </div>
  <div class="hero-scene" data-effet="toque-tournante">
    <span class="hero-disque" aria-hidden="true"></span>
    <img class="orbite orbite--1" src="/assets/images/produits/flex-star-tradition.webp" alt="" width="482" height="432" data-orbite="1" fetchpriority="low">
    <img class="orbite orbite--2" src="/assets/images/produits/abeille.webp" alt="" width="425" height="430" data-orbite="2">
    <img class="orbite orbite--3" src="/assets/images/produits/ski-piste.webp" alt="" width="424" height="423" data-orbite="3">
    <div class="hero-toque" data-iris-centre>
      <canvas class="toque-canvas" data-toque="hero" role="img" aria-label="${c.s('accueil.hero.toqueAlt')}"></canvas>
    </div>
    <div class="hero-choix" data-anime="gsap">
      <p class="consigne"><span class="si-souris">${c.t('accueil.hero.consigneSouris')}</span><span class="si-doigt">${c.t('accueil.hero.consigneDoigt')}</span></p>
      <div class="pastilles" role="group" aria-label="${c.s('accueil.hero.consigneSouris')}">
        ${HERO.map((n, i) => html`<button type="button" class="pastille" style="--p:${n.hex}" data-hero-couleur="${n.hex}" aria-pressed="${i === 0 ? 'true' : 'false'}"><span class="visuellement-cache">${n.nom} (${n.num})</span></button>`)}
      </div>
      <p class="hero-legende" data-toque-legende aria-live="polite">${c.t('accueil.hero.legende')}</p>
    </div>
  </div>
</section>

<section class="univers" id="univers">
  <div class="conteneur">
    <h2 class="titre-section" data-anime="lignes">${c.t('accueil.univers.titre1')} <em>${c.t('accueil.univers.titre2')}</em></h2>
    <div class="univers-grille" data-effet="eventail">
      ${[['cavaliers', 'top-star-tradition', 'boutique', 'univers=cavaliers', 'vert'], ['cyclistes', 'abeille', 'boutique', 'univers=cyclistes', 'jaune'], ['skieurs', 'ski-elite', 'clubs-et-ecoles', '', 'rouge']].map(([k, img, cible, params, teinte], i) => html`
      <article class="univers-carte univers-carte--${teinte}" style="--i:${i}">
        <div class="univers-visuel"><img src="/assets/images/produits/${img}.webp" alt="" loading="lazy" decoding="async"></div>
        <p class="univers-sous">${c.t(`accueil.univers.${k}.sous`)}</p>
        <h3>${c.t(`accueil.univers.${k}.titre`)}</h3>
        <p>${c.t(`accueil.univers.${k}.texte`)}</p>
        <p class="univers-prix" data-prix>${c.t(`accueil.univers.${k}.prix`)}</p>
        ${c.lien(cible, { params, classe: 'lien-fleche', texte: c.t(`accueil.univers.${k}.lien`) })}
      </article>`)}
    </div>
  </div>
</section>

<section class="imaginer" id="imaginer" data-effet="configurateur">
  <div class="conteneur imaginer-grille">
    <div class="imaginer-scene" data-masque-barre>
      <div class="imaginer-toque" data-grille="manipuler">
        <canvas class="toque-canvas" data-toque="config" role="img" aria-label="${c.s('accueil.hero.toqueAlt')}"></canvas>
        <p class="imaginer-nom" data-config-nom aria-hidden="true"></p>
      </div>
      <p class="consigne consigne--clair"><span class="si-souris">${c.t('accueil.imaginer.tournerSouris')}</span><span class="si-doigt">${c.t('accueil.imaginer.tournerDoigt')}</span></p>
      <p class="imaginer-recap" data-config-recap aria-live="polite">FLEX STAR · Tradition</p>
    </div>
    <form class="imaginer-form" data-configurateur data-prix-motifs="${JSON.stringify(prixMotif)}" onsubmit="return false">
      <p class="surtitre surtitre--clair">${c.t('accueil.imaginer.surtitre')}</p>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.imaginer.titre1')} <em>${c.t('accueil.imaginer.titre2')}</em></h2>
      <p class="imaginer-intro">${c.t('accueil.imaginer.texte')}</p>
      <fieldset class="choix">
        <legend>${c.t('accueil.imaginer.motif')}</legend>
        <div class="choix-motifs">${MOTIFS.map(([m, n], i) => html`<label class="motif"><input type="radio" name="motif" value="${m}"${i === 0 ? brut(' checked') : ''}><span class="motif-icone motif-icone--${m}" aria-hidden="true"></span><span>${n}</span></label>`)}</div>
      </fieldset>
      <fieldset class="choix">
        <legend>${c.t('accueil.imaginer.gamme')}</legend>
        <div class="choix-gammes">
          <label class="gamme"><input type="radio" name="gamme" value="t" checked><strong>${c.t('accueil.imaginer.tradition')}</strong><span>${c.t('accueil.imaginer.traditionAide')}</span></label>
          <label class="gamme"><input type="radio" name="gamme" value="o"><strong>${c.t('accueil.imaginer.olana')}</strong><span>${c.t('accueil.imaginer.olanaAide')}</span></label>
        </div>
        <p class="choix-alerte" data-config-indispo hidden>${c.t('accueil.imaginer.indisponible')}</p>
      </fieldset>
      <fieldset class="choix" data-choix="c1">
        <legend>${c.t('accueil.imaginer.piece1')} <span class="choix-valeur" data-valeur="c1">Rouge (3)</span></legend>
        ${nuancierBoutons(c, 'c1', '3')}
      </fieldset>
      <fieldset class="choix" data-choix="c2" hidden>
        <legend>${c.t('accueil.imaginer.piece2')} <span class="choix-valeur" data-valeur="c2">Blanc (18)</span></legend>
        ${nuancierBoutons(c, 'c2', '18')}
      </fieldset>
      <fieldset class="choix" data-choix="cs">
        <legend>${c.t('accueil.imaginer.etoiles')} <span class="choix-valeur" data-valeur="cs">Blanc</span></legend>
        <div class="nuancier nuancier--etoiles">${ETOILES.map(([n, h], i) => html`<label class="nuance" style="--n:${h}"><input type="radio" name="cs" value="${h}" data-nom="${n}"${i === 0 ? brut(' checked') : ''}><span class="visuellement-cache">${n}</span></label>`)}</div>
      </fieldset>
      <fieldset class="choix">
        <legend>${c.t('accueil.imaginer.visiere')}</legend>
        <div class="choix-visiere">
          <label class="puce-choix"><input type="radio" name="visiere" value="1" checked><span data-vis="1" data-t="${c.s('accueil.imaginer.visiereT1')}" data-o="${c.s('accueil.imaginer.visiereO1')}">${c.t('accueil.imaginer.visiereT1')}</span></label>
          <label class="puce-choix"><input type="radio" name="visiere" value="2"><span data-vis="2" data-t="${c.s('accueil.imaginer.visiereT2')}" data-o="${c.s('accueil.imaginer.visiereO2')}">${c.t('accueil.imaginer.visiereT2')}</span></label>
        </div>
      </fieldset>
      <label class="champ champ--clair"><span>${c.t('accueil.imaginer.prenom')} <small>${c.t('accueil.imaginer.prenomAide')}</small></span><input type="text" name="prenom" maxlength="16" autocomplete="off" placeholder="${c.s('accueil.imaginer.prenomExemple')}"></label>
      <div class="imaginer-total">
        <p><span>${c.t('accueil.imaginer.prix')}</span> <strong data-prix data-config-prix>${prix(51.5)}</strong> <small>${c.t('accueil.imaginer.prixAide')}</small></p>
        <p class="imaginer-actions">
          <a class="bouton bouton--jaune" href="${c.url('contact', 'formulaire', 'sujet=commande')}" data-panier-ajouter="toque-sur-mesure" data-nom="Toque FLEX STAR Tradition" data-prix="51.50" data-image="/assets/images/produits/flex-star-tradition.webp" data-options="{}" data-config-ajouter data-grille="retour">${c.t('accueil.imaginer.ajouter')}</a>
          <a class="lien-fleche lien-fleche--clair" href="${c.url('boutique', '', 'modele=flex-star-tradition')}" data-config-voir>${c.t('accueil.imaginer.voir')}</a>
        </p>
      </div>
      <p class="note">${c.t('accueil.imaginer.note')}</p>
    </form>
  </div>
</section>

<section class="collection" id="collection">
  <div class="conteneur collection-tete">
    <h2 class="titre-section" data-anime="lignes">${c.t('accueil.collection.titre1')} <em>${c.t('accueil.collection.titre2')}</em></h2>
    <p>${c.t('accueil.collection.texte')}</p>
  </div>
  <div class="rail-fenetre">
    <div class="rail" data-rail data-galerie data-effet="rail" tabindex="0" role="region" aria-label="${c.s('accueil.collection.region')}">
      ${toques.map((p) => carteProduit(c, p, { petite: true, attrs: 'data-fx="vitesse"' }))}
    </div>
  </div>
  <p class="conteneur collection-pied">${c.lien('boutique', { classe: 'bouton bouton--contour', texte: c.t('accueil.collection.lien') })}</p>
</section>

<section class="plein" data-fx="plein-ecran" id="monter">
  <div data-collant>
    ${c.media({ nom: 'grok/cross-aube', alt: c.s('accueil.plein.alt'), cadrage: '60% 55%', sizes: '100vw', attrs: 'data-audit-ignorer' })}
    <p class="plein-mots" aria-hidden="true"><span data-fx-ecarte="g">${c.t('accueil.plein.mot1')}</span> <span data-fx-ecarte="d"><em>${c.t('accueil.plein.mot2')}</em></span></p>
    <h2 class="visuellement-cache">${c.t('accueil.plein.mot1')} ${c.t('accueil.plein.mot2')}</h2>
    <p class="plein-legende" data-fx-apres>${c.t('accueil.plein.legende')}</p>
  </div>
</section>

<section class="nouveautes conteneur" id="nouveautes">
  <h2 class="titre-section" data-anime="lettres">${c.t('accueil.nouveautes.titre')}</h2>
  <div class="nouveautes-grille">
    <article class="nouveaute nouveaute--flex" data-effet="etoiles">
      <div class="nouveaute-visuel">
        <img src="/assets/images/produits/groupe-flex-coeurs.webp" alt="${c.s('accueil.nouveautes.flexAlt')}" loading="lazy" decoding="async">
        <svg class="etoiles-jaillies" viewBox="0 0 400 300" aria-hidden="true">${[[60, 60, 18], [330, 50, 14], [370, 170, 20], [40, 200, 12], [210, 24, 10], [300, 260, 16], [110, 270, 11], [250, 120, 9]].map(([x, y, r], i) => html`<path style="--i:${i}" transform="translate(${x} ${y}) scale(${r / 10})" d="M0-10L2.9-3.1 10.5-3.1 4.3 1.4 6.6 8.6 0 4.2-6.6 8.6-4.3 1.4-10.5-3.1-2.9-3.1Z"/>`)}</svg>
      </div>
      <div>
        <p class="badge">${c.t('commun.nouveau')}</p>
        <h3>${c.t('accueil.nouveautes.flexTitre')}</h3>
        <p>${c.t('accueil.nouveautes.flexTexte')}</p>
        <p class="nouveaute-prix" data-prix>${c.t('accueil.nouveautes.flexPrix')}</p>
        ${c.lien('boutique', { params: 'modele=flex-star-olana', classe: 'lien-fleche', texte: c.t('accueil.nouveautes.flexLien') })}
      </div>
    </article>
    <article class="nouveaute nouveaute--sub">
      <div class="nouveaute-visuel" data-anime="rideau"><img src="/assets/images/produits/groupe-sublimation.webp" alt="${c.s('accueil.nouveautes.subAlt')}" loading="lazy" decoding="async"></div>
      <div>
        <p class="badge">${c.t('commun.nouveau')}</p>
        <h3>${c.t('accueil.nouveautes.subTitre')}</h3>
        <p>${c.t('accueil.nouveautes.subTexte')}</p>
        <p class="nouveaute-prix" data-prix>${c.t('accueil.nouveautes.subPrix')}</p>
        ${c.lien('clubs-et-ecoles', { ancre: 'modeles', classe: 'lien-fleche', texte: c.t('accueil.nouveautes.subLien') })}
      </div>
    </article>
  </div>
  <p class="nouveautes-prenom" data-anime>${c.t('accueil.nouveautes.prenom')}</p>
</section>

<section class="menagerie" id="menagerie">
  <div class="conteneur menagerie-grille">
    <div>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.menagerie.titre1')} <em>${c.t('accueil.menagerie.titre2')}</em></h2>
      <p>${c.t('accueil.menagerie.texte')}</p>
      <ul class="menagerie-points" data-anime="cascade"><li>${c.t('accueil.menagerie.p1')}</li><li>${c.t('accueil.menagerie.p2')}</li><li>${c.t('accueil.menagerie.p3')}</li></ul>
      <p class="menagerie-prix"><strong data-prix>${c.t('accueil.menagerie.prix')}</strong> ${c.lien('boutique', { params: 'univers=cyclistes', classe: 'bouton', texte: c.t('accueil.menagerie.lien') })}</p>
    </div>
    <ul class="menagerie-troupe" data-effet="menagerie">
      ${animaux.map((p, i) => html`<li style="--i:${i}"><a href="${c.url('boutique', '', 'modele=' + p.id)}" data-libelle="${c.libelle('boutique')}"><img src="/assets/images/produits/${p.photo}.webp" alt="${p.nom}" loading="lazy" decoding="async"><span>${p.nom.replace('Couvre-casque ', '')}</span></a></li>`)}
    </ul>
  </div>
</section>

<section class="clubs conteneur" id="clubs">
  <div class="clubs-tete">
    <h2 class="titre-section" data-anime="lignes">${c.t('accueil.clubs.titre1')} <em>${c.t('accueil.clubs.titre2')}</em></h2>
    <p>${c.t('accueil.clubs.texte')}</p>
    <p class="clubs-chiffre"><strong data-prix>${c.t('accueil.clubs.chiffre')}</strong> <span>${c.t('accueil.clubs.chiffreTexte')}</span></p>
    ${c.lien('clubs-et-ecoles', { ancre: 'devis', classe: 'bouton', texte: c.t('accueil.clubs.action'), attrs: 'data-survol="magnetique"' })}
  </div>
  <div class="clubs-file" data-effet="file">
    ${['ski-double-piste', 'ski-elite', 'ski-fleche', 'ski-piste', 'ski-sillon', 'ski-sublimation'].map((n, i) => html`<img style="--i:${i}" src="/assets/images/produits/${n}.webp" alt="" loading="lazy" decoding="async">`)}
  </div>
  <p class="clubs-refs"><span>${c.t('accueil.clubs.refs')}</span> ${c.t('accueil.clubs.refsListe')}</p>
</section>

<section class="atelier-bloc" id="atelier">
  ${c.media({ nom: 'atelier-machine', alt: c.s('accueil.atelier.alt'), cadrage: '58% 45%', classe: 'atelier-bloc-media', sizes: '(max-width: 760px) 100vw, 60vw', attrs: 'data-fx="parallaxe"' })}
  <div class="atelier-bloc-texte">
    <h2 class="titre-section" data-anime="lignes">${c.t('accueil.atelier.titre1')} <em>${c.t('accueil.atelier.titre2')}</em></h2>
    <p>${c.t('accueil.atelier.texte')}</p>
    <p class="statut" data-statut><span class="statut-point" aria-hidden="true"></span><span data-statut-texte>${c.t('accueil.atelier.horaires')}</span></p>
    <p class="atelier-horaires">${c.t('accueil.atelier.horaires')}</p>
    <a class="presse" href="${c.url('atelier', 'presse')}" data-libelle="${c.libelle('atelier')}">${c.media({ nom: 'presse-cheval-pratique', alt: c.s('accueil.atelier.presseAlt'), classe: 'presse-media', sizes: '160px' })}<span>${c.t('accueil.atelier.presse')}</span></a>
    ${c.lien('atelier', { classe: 'lien-fleche', texte: c.t('accueil.atelier.lien') })}
  </div>
</section>

<section class="fin-appel" id="fin">
  <div class="conteneur fin-grille">
    <img class="fin-toque" src="/assets/images/produits/groupe-flex-star.webp" alt="" loading="lazy" decoding="async" data-effet="fin-toque">
    <div>
      <h2 class="titre-section titre-geant" data-anime="lignes">${c.t('accueil.fin.titre1')} <em>${c.t('accueil.fin.titre2')}</em></h2>
      <p>${c.t('accueil.fin.texte')}</p>
      <p class="fin-actions"><a class="bouton" href="#imaginer" data-survol="magnetique">${c.t('accueil.fin.action')}</a> ${c.lien('contact', { classe: 'bouton bouton--contour', texte: c.t('accueil.fin.action2') })}</p>
    </div>
  </div>
</section>
`;
};
