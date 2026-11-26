/* Composants partagés par les pages : prix, carte produit, nuancier de 30 coloris. */
import { html, brut } from '../../outils/gabarit.mjs';

export const prix = (v) => `${Number(v).toFixed(2).replace('.', ',')} €`;

/* Carte d'un produit du catalogue (photo détourée sur aplat). Sans photo : toque dessinée en code. */
export function carteProduit(c, p, { petite = false, attrs = '' } = {}) {
  const lien = c.url('boutique', '', `modele=${p.id}`);
  return html`<article class="produit${petite ? ' produit--petit' : ''}"${petite ? '' : brut(` id="p-${p.id}"`)} data-produit="${p.id}" data-univers="${p.univers}" data-gamme="${p.gamme}" data-panier-produit${brut(attrs ? ' ' + attrs : '')}>
  <a class="produit-visuel" href="${lien}" data-libelle="${c.libelle('boutique')}" tabindex="-1" aria-hidden="true">
    ${p.photo ? html`<img src="/assets/images/produits/${p.photo}.webp" alt="" loading="lazy" decoding="async">` : html`<span class="produit-dessin" data-visuel></span>`}
  </a>
  <div class="produit-texte">
    <p class="produit-gamme">${p.gamme}${p.nouveau ? html` · <span class="produit-nouveau">${c.t('commun.nouveau')}</span>` : ''}${p.note ? html` · ${p.note}` : ''}</p>
    <h3><a href="${lien}" data-libelle="${c.libelle('boutique')}">${p.nom}</a></h3>
    <p class="produit-prix" data-prix>${p.min ? html`${prix(p.prix)} <small>${c.t('commun.piece')}, ${c.t('commun.min20')}</small>` : prix(p.prix)}</p>
  </div>
</article>`;
}

/* Nuancier réel (donnees/nuancier.json) en boutons radio. */
export function nuancierBoutons(c, nom, coche) {
  return html`<div class="nuancier">${c.donnees.nuancier.map((n, i) => html`<label class="nuance" style="--n:${n.hex}"><input type="radio" name="${nom}" value="${n.hex}" data-nom="${n.nom} (${n.num})"${n.num === coche && !(n.num === '39' && i > 19) ? brut(' checked') : ''}><span class="visuellement-cache">${n.nom}, n° ${n.num}</span></label>`)}</div>`;
}
