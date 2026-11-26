/* L'atelier : ouverture plein cadre noir et blanc (la machine), titre cousu au fil rouge, cachet « fait à Paris » qui tourne ;
   Anna Sokolska, du patron à la toque, le nuancier réel, Style & couture, la presse (article en vignette qui s'agrandit). */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'atelier', fichier: 'atelier', imagePartage: 'atelier-machine-1280.webp' };

export default (c) => html`
<section class="a-ouverture" id="debut">
  ${c.media({ nom: 'atelier-machine', alt: c.s('atelier.alt'), cadrage: '58% 45%', cadrageMobile: '58% 45%', priorite: true, classe: 'a-ouverture-media', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  <div class="conteneur a-ouverture-texte">
    <p class="surtitre surtitre--clair" data-anime="gsap" data-ouv>${c.t('atelier.surtitre')}</p>
    <h1 class="a-titre tcu" data-module="titre-cousu" data-point="satin" data-effet="titre-cousu" data-grille="typo"><span class="tcu__ligne">${c.t('atelier.titre1')}</span><br><span class="tcu__ligne">${c.t('atelier.titre2')}</span></h1>
    <p class="a-intro masque-ecran-tres-bas" data-anime="gsap" data-ouv>${c.t('atelier.texte')}</p>
    <p class="b-actions" data-anime="gsap" data-ouv>${c.lien('contact', { classe: 'bouton bouton--jaune', texte: c.t('atelier.action'), attrs: 'data-action-principale' })}
      <span class="statut" data-statut data-info-cle><span class="statut-point" aria-hidden="true"></span><span data-statut-texte>${c.t('contact.info')}</span></span></p>
  </div>
  <div class="cachet" data-iris-centre="disque" data-effet="cachet" aria-hidden="true">
    <svg viewBox="0 0 200 200"><defs><path id="cercle-cachet" d="M100 100 m-74 0 a74 74 0 1 1 148 0 a74 74 0 1 1 -148 0"/></defs>
      <circle cx="100" cy="100" r="98" fill="#C8262B"/>
      <g class="cachet-texte" data-audit-ignorer><text><textPath href="#cercle-cachet" textLength="458" lengthAdjust="spacingAndGlyphs">${c.t('atelier.cachet')}</textPath></text></g>
      <image href="/assets/images/marque.svg" x="62" y="70" width="76" height="61"/></svg>
  </div>
</section>

<section class="a-anna conteneur" id="anna">
  <div>
    <h2 class="titre-section" data-anime="lignes">${c.t('atelier.anna.titre1')} <em>${c.t('atelier.anna.titre2')}</em></h2>
    <p>${c.t('atelier.anna.texte1')}</p>
    <p>${c.t('atelier.anna.texte2')}</p>
  </div>
  <div class="a-chiffre" data-effet="nuancier">
    <p><strong data-compteur="30">30</strong> <span>${c.t('atelier.anna.chiffreTexte')}</span></p>
    <div class="a-nuancier" aria-hidden="true" data-visuel>${c.donnees.nuancier.map((n) => html`<i style="--n:${n.hex}"></i>`)}</div>
  </div>
</section>

<section class="a-patron" id="patron">
  ${c.media({ nom: 'grok/table-coupe', alt: c.s('atelier.patron.alt'), classe: 'a-patron-media', sizes: '100vw', attrs: 'data-fx="zoom"' })}
  <div class="conteneur a-patron-carte">
    <h2 class="titre-section" data-anime="lignes">${c.t('atelier.patron.titre1')} <em>${c.t('atelier.patron.titre2')}</em></h2>
    <p>${c.t('atelier.patron.texte')}</p>
    <ol class="a-etapes" data-anime="cascade">${['e1', 'e2', 'e3', 'e4'].map((e, i) => html`<li><span class="etape-num">${i + 1}</span>${c.t('atelier.patron.' + e)}</li>`)}</ol>
  </div>
</section>

<section class="a-tissus conteneur" id="tissus">
  ${c.media({ nom: 'grok/tissus', alt: c.s('atelier.tissus.alt'), classe: 'a-tissus-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-anime="rideau"' })}
  <div>
    <h2 class="titre-section" data-anime="lignes">${c.t('atelier.tissus.titre1')} <em>${c.t('atelier.tissus.titre2')}</em></h2>
    <p>${c.t('atelier.tissus.texte')}</p>
    <ul class="a-nuancier-liste" data-anime="cascade">${c.donnees.nuancier.map((n) => html`<li><i style="--n:${n.hex}" aria-hidden="true"></i><span>${n.num}</span> ${n.nom}</li>`)}</ul>
    <p class="note">${c.t('atelier.tissus.note')}</p>
    ${c.lien('contact', { ancre: 'formulaire', params: 'sujet=echantillons', classe: 'lien-fleche', texte: c.t('atelier.tissus.echantillons') })}
  </div>
</section>

<section class="a-couture" id="couture">
  <div class="conteneur">
    <h2 class="titre-section" data-anime="lignes">${c.t('atelier.couture.titre1')} <em>${c.t('atelier.couture.titre2')}</em></h2>
    <p class="a-couture-intro">${c.t('atelier.couture.texte')}</p>
    <div class="a-couture-grille" data-anime="cascade">
      ${[['couture-athanor', 'a1', 'alt1'], ['couture-veste-vintage', 'a2', 'alt2'], ['couture-redingote', 'a3', 'alt3']].map(([n, t, a]) => html`<figure class="a-couture-carte" data-survol="incline">${c.media({ nom: n, alt: c.s('atelier.couture.' + a), classe: 'a-couture-media', sizes: '(max-width: 760px) 100vw, 30vw' })}<figcaption>${c.t('atelier.couture.' + t)}</figcaption></figure>`)}
    </div>
    <p>${c.lien('contact', { ancre: 'formulaire', params: 'sujet=projet', classe: 'bouton bouton--jaune', texte: c.t('atelier.couture.action') })}</p>
  </div>
</section>

<section class="a-presse conteneur" id="presse">
  <button type="button" class="a-presse-vignette" data-agrandir aria-label="${c.s('atelier.presse.ouvrir')}">${c.media({ nom: 'presse-cheval-pratique', alt: c.s('atelier.presse.alt'), classe: 'a-presse-media', sizes: '(max-width: 760px) 90vw, 360px', attrs: 'data-fx="vitesse"' })}</button>
  <div>
    <h2 class="titre-section" data-anime="lignes">${c.t('atelier.presse.titre1')} <em>${c.t('atelier.presse.titre2')}</em></h2>
    <blockquote class="a-citation"><p>${c.t('atelier.presse.citation')}</p><footer>${c.t('atelier.presse.source')}</footer></blockquote>
    <p>${c.t('atelier.presse.texte')}</p>
  </div>
  <dialog class="visionneuse" data-visionneuse data-recouvrement aria-label="${c.s('atelier.presse.alt')}">
    <button type="button" class="fiche-fermer" data-visionneuse-fermer aria-label="${c.s('atelier.presse.fermer')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
    <img src="/assets/images/presse-cheval-pratique-800.webp" alt="${c.s('atelier.presse.alt')}" loading="lazy" width="800" height="600">
  </dialog>
</section>

<section class="fin-appel fin-appel--vert" id="fin">
  <div class="conteneur fin-simple">
    <img class="fin-objet" src="/assets/images/produits/groupe-6-quartiers.webp" width="687" height="433" alt="" loading="lazy" decoding="async" data-effet="fin-objet">
    <h2 class="titre-section" data-anime="lignes">${c.t('atelier.fin.titre1')} <em>${c.t('atelier.fin.titre2')}</em></h2>
    <p>${c.t('atelier.fin.texte')}</p>
    <p class="fin-actions">${c.lien('contact', { classe: 'bouton bouton--jaune', texte: c.t('atelier.fin.action') })} <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('atelier.fin.action2')}</a></p>
  </div>
</section>
`;
