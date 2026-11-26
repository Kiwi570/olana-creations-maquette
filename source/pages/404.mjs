/* Page 404 aux couleurs du client : la chauve-souris égarée. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', partage: false };

export default (c) => html`
<section class="introuvable conteneur" id="debut">
  <div>
    <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-anime>${c.t('introuvable.texte')}</p>
    <p class="introuvable-actions" data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('boutique', { classe: 'bouton bouton--contour', texte: c.t('introuvable.boutique') })}</p>
  </div>
  <div class="introuvable-visuel" data-iris-centre="disque"><img data-effet="egaree" src="/assets/images/produits/chauve-souris.webp" alt="${c.s('introuvable.alt')}" width="420" height="330" fetchpriority="high"></div>
</section>
`;
