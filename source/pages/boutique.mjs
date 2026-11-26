/* Boutique : ouverture « étagère » (les toques tombent en place), catalogue filtrable (univers, gamme, recherche, filtres
   gardés dans l'adresse), fiche en fenêtre avec couleurs du nuancier, prénom offert et ajout au panier, guide « Bien choisir ». */
import { html, brut } from '../../outils/gabarit.mjs';
import { carteProduit } from '../gabarits/composants.mjs';

export const page = { cle: 'boutique', fichier: 'boutique', imagePartage: 'grok/tissus-1168.webp' };

const ETAGERE = ['flex-star-tradition', 'abeille', 'top-star-olana', 'ski-sublimation', 'saturne-tradition'];

export default (c) => {
  const P = c.donnees.produits;
  const compte = (u) => P.filter((p) => !u || p.univers === u).length;
  const gammes = [...new Set(P.map((p) => p.gamme))];
  return html`
<section class="b-ouverture" id="debut">
  <div class="conteneur b-ouverture-texte">
    <p class="surtitre" data-anime="gsap" data-ouv>${c.t('boutique.surtitre')}</p>
    <h1 class="b-titre" data-anime="gsap" data-ouv>${c.t('boutique.titre1')} <em>${c.t('boutique.titre2')}</em></h1>
    <p class="b-intro masque-ecran-tres-bas" data-anime="gsap" data-ouv>${c.t('boutique.texte')}</p>
    <p class="b-actions" data-anime="gsap" data-ouv><a class="bouton" href="#catalogue" data-action-principale>${c.t('boutique.action')}</a> <span class="hero-info" data-info-cle>${c.t('boutique.info')}</span></p>
  </div>
  <div class="etagere" data-effet="etagere" aria-hidden="true">
    ${ETAGERE.map((n, i) => html`<img class="etagere-objet" style="--i:${i}" src="/assets/images/produits/${n}.webp" alt=""${i === 2 ? brut(' data-iris-centre') : ''} fetchpriority="${i === 2 ? 'high' : 'auto'}">`)}
    <span class="etagere-planche"></span>
  </div>
</section>

<section class="catalogue conteneur" id="catalogue" data-catalogue>
  <h2 class="visuellement-cache">${c.t('boutique.catalogueTitre')}</h2>
  <div class="filtres" role="group" aria-label="${c.s('boutique.recherche')}">
    <div class="filtres-univers filtres-rang">
      ${[['', 'tous'], ['cavaliers', 'cavaliers'], ['cyclistes', 'cyclistes'], ['skieurs', 'skieurs']].map(([u, k]) => html`<button type="button" class="filtre" data-filtre-univers="${u}" aria-pressed="${u === '' ? 'true' : 'false'}">${c.t('boutique.' + k)} <span>${compte(u)}</span></button>`)}
    </div>
    <div class="filtres-gammes filtres-rang" data-filtres-gammes hidden>
      <span class="filtres-label">${c.t('boutique.gammes')}</span>
      <button type="button" class="filtre filtre--petit" data-filtre-gamme="" aria-pressed="true">${c.t('boutique.toutes')}</button>
      ${gammes.map((g) => html`<button type="button" class="filtre filtre--petit" data-filtre-gamme="${g}" aria-pressed="false">${g}</button>`)}
    </div>
    <label class="recherche" id="recherche"><span class="visuellement-cache">${c.t('boutique.recherche')}</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg>
      <input type="search" data-recherche placeholder="${c.s('boutique.rechercheExemple')}" autocomplete="off"></label>
  </div>
  <p class="catalogue-compte" data-compte aria-live="polite">${c.t('boutique.compte', { n: P.length })}</p>
  <div class="catalogue-grille" data-grille data-anime="cascade">
    ${P.map((p) => carteProduit(c, p))}
  </div>
  <p class="catalogue-vide" data-vide hidden>${c.t('boutique.aucun')} <a href="${c.url('accueil', 'imaginer')}" data-libelle="${c.libelle('accueil')}">${c.t('boutique.imaginer')}</a></p>
</section>

<section class="guide" id="guide">
  <div class="conteneur"><h2 class="titre-section" data-anime="lignes">${c.t('boutique.guide.titre1')} <em>${c.t('boutique.guide.titre2')}</em></h2></div>
  ${[['cav', 'grok/cross-aube', 'altCross', 'univers=cavaliers', 'boutique', ''], ['cyc', 'grok/ville-soir', 'altVille', 'univers=cyclistes', 'boutique', ''], ['ski', 'grok/piste-groupe', 'altPiste', '', 'clubs-et-ecoles', 'devis']].map(([k, img, alt, params, cible, ancre], i) => html`
  <article class="guide-bande${i % 2 ? ' guide-bande--inverse' : ''}">
    ${c.media({ nom: img, alt: c.s('boutique.guide.' + alt), classe: 'guide-media', sizes: '(max-width: 760px) 100vw, 55vw', attrs: 'data-fx="parallaxe"' })}
    <div class="guide-texte">
      <h3 data-anime="lignes">${c.t(`boutique.guide.${k}Titre`)}</h3>
      <p>${c.t(`boutique.guide.${k}Texte`)}</p>
      ${cible === 'boutique' ? html`<a class="lien-fleche" href="?${params}#catalogue" data-sans-transition data-filtre-lien="${params.split('=')[1]}">${c.t(`boutique.guide.${k}Lien`)}</a>` : c.lien(cible, { ancre, classe: 'lien-fleche', texte: c.t(`boutique.guide.${k}Lien`) })}
    </div>
  </article>`)}
</section>

<section class="fin-appel fin-appel--vert" id="fin">
  <div class="conteneur fin-simple">
    <img class="fin-objet" src="/assets/images/produits/groupe-rayures.webp" width="687" height="431" alt="" loading="lazy" decoding="async" data-effet="fin-objet">
    <h2 class="titre-section" data-anime="lignes">${c.t('boutique.fin.titre1')} <em>${c.t('boutique.fin.titre2')}</em></h2>
    <p>${c.t('boutique.fin.texte')}</p>
    <p class="fin-actions">${c.lien('contact', { ancre: 'formulaire', params: 'sujet=projet', classe: 'bouton bouton--jaune', texte: c.t('boutique.fin.action') })} ${c.lien('accueil', { ancre: 'imaginer', classe: 'bouton bouton--contour', texte: c.t('boutique.fin.action2') })}</p>
  </div>
</section>

<dialog class="fiche" data-fiche data-recouvrement aria-labelledby="fiche-titre">
  <div class="fiche-corps" data-panier-produit>
    <button type="button" class="fiche-fermer" data-fiche-fermer aria-label="${c.s('boutique.fiche.fermer')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <div class="fiche-visuel"><img data-fiche-img src="/assets/images/produits/flex-star-tradition.webp" alt=""><p class="fiche-duo" data-fiche-duo hidden><span class="fiche-duo-pastille" aria-hidden="true"></span><span>${c.t('boutique.fiche.vosCouleurs')}</span></p></div>
    <div class="fiche-texte">
      <p class="produit-gamme" data-fiche-gamme></p>
      <h2 id="fiche-titre" data-fiche-nom></h2>
      <p class="fiche-prix" data-prix data-fiche-prix></p>
      <p data-fiche-desc></p>
      <div data-fiche-options></div>
      <label class="champ"><span>${c.t('boutique.fiche.prenom')}</span><input type="text" maxlength="40" data-panier-option="Inscription offerte" autocomplete="off"></label>
      <p class="fiche-actions"><button type="button" class="bouton" data-panier-ajouter="" data-fiche-ajouter>${c.t('boutique.fiche.ajouter')}</button></p>
      <ul class="fiche-notes"><li data-fiche-delai></li><li>${c.t('boutique.fiche.logo')}</li><li>${c.t('boutique.fiche.echantillons')}</li><li>${c.t('boutique.fiche.personnalise')}</li></ul>
    </div>
  </div>
</dialog>
<script type="application/json" data-produits>${brut(JSON.stringify({ produits: P, nuancier: c.donnees.nuancier, textes: { ...['piece1', 'piece2', 'visiere', 'taille', 'casque', 'quantite', 'delai', 'delaiSki', 'min', 'sans', 'avec', 'trad48', 'trad28', 'velo', 'roller', 'compte', 'repereTitre', 'repereToque'].reduce((o, k) => ({ ...o, [k]: k === 'compte' ? c.s('boutique.compte') : c.s('boutique.fiche.' + k) }), {}), descriptions: Object.fromEntries(gammes.map((g) => [g, c.s('boutique.descriptions.' + g)])) } }).replace(/</g, '\\u003c'))}</script>
`;
};
