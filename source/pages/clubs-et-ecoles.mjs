/* Clubs et écoles : ouverture scindée sur la piste (le couvre-casque Piste en avant-plan), huit modèles de ski avec leur
   patron qui se colore, estimateur (20 pièces minimum), équipes à cheval, déroulé, paiement des associations, devis en étapes. */
import { html, brut } from '../../outils/gabarit.mjs';
import { prix, carteProduit } from '../gabarits/composants.mjs';

export const page = { cle: 'clubs-et-ecoles', fichier: 'clubs-et-ecoles', imagePartage: 'grok/piste-groupe-1280.webp' };

/* Patron d'après les schémas de l'atelier : pièce centrale (dos → devant), deux pièces latérales, bandes éventuelles. */
const PATRONS = {
  'ski-uni': { lobes: '#C8262B', centre: '#C8262B' },
  'ski-piste': { lobes: '#C8262B', centre: '#FFFFFF' },
  'ski-double-piste': { lobes: '#C8262B', centre: '#FFFFFF', bandes: '#66696E' },
  'ski-elite': { lobes: '#C8262B', centre: '#FFFFFF', bande: '#C8262B' },
  'ski-pros': { lobes: '#FFFFFF', centre: '#C8262B' },
  'ski-sillon': { lobes: '#C8262B', centre: '#C8262B', bandes: '#FFFFFF' },
  'ski-fleche': { lobes: '#C8262B', centre: '#1C2147' },
  'ski-sublimation': { lobes: '#4C9CD1', centre: '#4C9CD1', impression: true },
};
function patron(c, id, actif) {
  const p = PATRONS[id];
  const lobe = 'M28 160 C26 104 74 86 116 96 C150 104 160 140 156 176 C152 214 120 236 84 232 C48 228 30 200 28 160Z';
  return html`<svg class="patron" viewBox="0 -6 400 318" data-patron="${id}"${actif ? '' : brut(' hidden')} role="img" aria-label="${c.s('clubs.modeles.schema')}">
  <path class="patron-piece" d="M176 26 Q200 16 224 26 L236 150 Q244 230 226 282 L174 282 Q156 230 164 150 Z" fill="${p.centre}"/>
  ${p.bande ? html`<path class="patron-piece" d="M192 30 L208 30 L214 280 L186 280 Z" fill="${p.bande}"/>` : ''}
  <path class="patron-piece" d="${lobe}" fill="${p.lobes}"/>
  <path class="patron-piece" d="${lobe}" transform="translate(400 0) scale(-1 1)" fill="${p.lobes}"/>
  ${p.bandes ? html`<path class="patron-piece" d="M150 108 Q172 164 146 226 L136 222 Q160 164 140 112Z" fill="${p.bandes}"/><path class="patron-piece" d="M250 108 Q228 164 254 226 L264 222 Q240 164 260 112Z" fill="${p.bandes}"/>` : ''}
  ${p.impression ? html`<g class="patron-impression"><circle cx="92" cy="160" r="30"/><circle cx="308" cy="160" r="30"/><path d="M200 70 l8 18 20 2 -15 13 5 20 -18 -10 -18 10 5 -20 -15 -13 20 -2z"/></g>` : ''}
  <g class="patron-traits"><path d="M28 160 C26 104 74 86 116 96 C150 104 160 140 156 176 C152 214 120 236 84 232 C48 228 30 200 28 160Z M176 26 Q200 16 224 26 L236 150 Q244 230 226 282 L174 282 Q156 230 164 150 Z"/><path d="${lobe}" transform="translate(400 0) scale(-1 1)"/></g>
  <text x="200" y="14" text-anchor="middle">${c.s('clubs.modeles.dos').toUpperCase()}</text><text x="200" y="298" text-anchor="middle">${c.s('clubs.modeles.devant').toUpperCase()}</text>
  <text x="92" y="166" text-anchor="middle" class="patron-num">1</text><text x="308" y="166" text-anchor="middle" class="patron-num">1</text><text x="200" y="196" text-anchor="middle" class="patron-num">2</text>
  <rect class="patron-logo" x="58" y="120" width="68" height="24" rx="4"/><text x="92" y="137" text-anchor="middle" class="patron-logo-txt">${c.s('clubs.modeles.logo').toUpperCase()}</text>
  <rect class="patron-logo" x="274" y="120" width="68" height="24" rx="4"/><text x="308" y="137" text-anchor="middle" class="patron-logo-txt">${c.s('clubs.modeles.logo').toUpperCase()}</text>
</svg>`;
}

export default (c) => {
  const ski = c.donnees.produits.filter((p) => p.univers === 'skieurs');
  return html`
<section class="c-ouverture" id="debut">
  <div class="c-ouverture-texte">
    <p class="surtitre" data-anime="gsap" data-ouv>${c.t('clubs.surtitre')}</p>
    <h1 class="c-titre" data-anime="gsap" data-ouv>${c.t('clubs.titre1')} <em>${c.t('clubs.titre2')}</em></h1>
    <p class="masque-ecran-tres-bas" data-anime="gsap" data-ouv>${c.t('clubs.texte')}</p>
    <p class="c-info" data-info-cle data-anime="gsap" data-ouv>${c.t('clubs.info')}</p>
    <p class="b-actions" data-anime="gsap" data-ouv><a class="bouton" href="#devis" data-action-principale>${c.t('clubs.action')}</a> <a class="bouton bouton--contour" href="#estimer">${c.t('clubs.action2')}</a></p>
  </div>
  <div class="c-ouverture-visuel">
    ${c.media({ nom: 'grok/piste-groupe', alt: c.s('clubs.alt'), cadrage: '62% 60%', priorite: true, classe: 'c-ouverture-media', sizes: '(max-width: 760px) 100vw, 55vw' })}
    <img class="c-ouverture-objet" src="/assets/images/produits/ski-piste.webp" width="424" height="423" alt="" data-iris-centre data-effet="couvre-casque" fetchpriority="high">
  </div>
</section>

<section class="c-modeles conteneur" id="modeles">
  <h2 class="titre-section" data-anime="lignes">${c.t('clubs.modeles.titre1')} <em>${c.t('clubs.modeles.titre2')}</em></h2>
  <p class="c-modeles-texte">${c.t('clubs.modeles.texte')}</p>
  <div class="catalogue-grille c-grille" data-anime="cascade">${ski.map((p) => carteProduit(c, p))}</div>
</section>

<section class="c-estimer" id="estimer">
  <div class="conteneur c-estimer-grille">
    <div class="c-patrons" data-effet="patron">
      ${ski.map((p, i) => patron(c, p.id, i === 3))}
      <p class="c-schema">${c.t('clubs.modeles.schema')}</p>
    </div>
    <form class="c-estimateur" data-estimateur onsubmit="return false">
      <h2 class="titre-section" data-anime="lignes">${c.t('clubs.estimer.titre1')} <em>${c.t('clubs.estimer.titre2')}</em></h2>
      <label class="champ champ--clair"><span>${c.t('clubs.estimer.modele')}</span>
        <select name="modele">${ski.map((p) => html`<option value="${p.id}" data-prix="${p.prix}"${p.id === 'ski-piste' ? brut(' selected') : ''}>${p.nom.replace('Couvre-casque ', '')} · ${prix(p.prix)}</option>`)}</select></label>
      <div class="champ champ--clair"><label for="estime-qte">${c.t('clubs.estimer.quantite')}</label>
        <div class="qte"><button type="button" data-qte="-10" aria-label="${c.s('clubs.estimer.moins')}">−10</button><input id="estime-qte" name="quantite" type="number" inputmode="numeric" min="20" step="1" value="40"><button type="button" data-qte="10" aria-label="${c.s('clubs.estimer.plus')}">+10</button></div></div>
      <p class="c-total"><span>${c.t('clubs.estimer.total')}</span> <strong data-prix data-estime-total>${prix(561.6)}</strong> <small data-estime-detail>40 × 14,04 €</small></p>
      <p class="note">${c.t('clubs.estimer.aide')}</p>
      <a class="bouton bouton--jaune" href="#devis" data-estime-devis data-sans-transition>${c.t('clubs.estimer.devis')}</a>
    </form>
  </div>
</section>

<section class="c-equipes conteneur" id="equipes">
  <div>
    <h2 class="titre-section" data-anime="lignes">${c.t('clubs.equipes.titre1')} <em>${c.t('clubs.equipes.titre2')}</em></h2>
    <p>${c.t('clubs.equipes.texte')}</p>
    <ul class="c-refs-liste"><li>${c.t('clubs.equipes.ref1')}</li><li>${c.t('clubs.equipes.ref2')}</li></ul>
    ${c.lien('boutique', { params: 'univers=cavaliers', classe: 'lien-fleche', texte: c.t('clubs.equipes.lien') })}
  </div>
  <div class="polaroids" data-anime="cascade">
    ${[['vie-cavalier-top-star', 'a1'], ['vie-cavaliere-top-star', 'a2'], ['vie-ski-groupe', 'a3'], ['vie-velo-pirania', 'a4']].map(([n, a]) => html`<figure class="polaroid">${c.media({ nom: n, alt: c.s('clubs.alts.' + a), classe: 'polaroid-media', sizes: '200px' })}</figure>`)}
  </div>
</section>

<section class="c-deroule" id="deroule">
  <div class="conteneur">
    <h2 class="titre-section" data-anime="lignes">${c.t('clubs.etapes.titre1')} <em>${c.t('clubs.etapes.titre2')}</em></h2>
    <ol class="c-etapes" data-effet="etapes">
      ${['e1', 'e2', 'e3', 'e4'].map((e, i) => html`<li><span class="etape-num">${i + 1}</span><h3>${c.t(`clubs.etapes.${e}t`)}</h3><p>${c.t(`clubs.etapes.${e}`)}</p></li>`)}
    </ol>
    <div class="c-asso" data-anime>
      <p><strong>${c.t('clubs.asso.titre')}</strong> ${c.t('clubs.asso.texte')}</p>
      <p><strong>${c.t('clubs.refs.titre')}</strong> ${c.t('clubs.refs.liste')}</p>
    </div>
  </div>
</section>

<section class="c-devis" id="devis">
  <div class="conteneur c-devis-grille">
    <div>
      <h2 class="titre-section" data-anime="lignes">${c.t('clubs.devis.titre1')} <em>${c.t('clubs.devis.titre2')}</em></h2>
      <p>${c.t('clubs.devis.texte')}</p>
      <p class="devis-repris" data-devis-repris hidden role="status">${c.t('clubs.devis.repris')}</p>
      <script type="application/json" data-textes-estime>${brut(JSON.stringify({ modele: c.s('clubs.devis.estModele'), pieces: c.s('clubs.devis.estPieces'), estimation: c.s('clubs.devis.estEstimation') }))}</script>
      <img class="c-devis-objet" src="/assets/images/produits/groupe-ski-clubs.webp" width="687" height="426" alt="" loading="lazy" data-effet="devis-objet">
    </div>
    <div class="fpe" data-module="formulaire-par-etapes">
      <div class="fpe__carton">
        <form class="fpe__form" novalidate>
          <fieldset class="fpe__etape" data-etape="${c.s('clubs.devis.e1')}">
            <legend class="fpe__legende"><h3 class="fpe__titre">${c.t('clubs.devis.q1')}</h3></legend>
            <div class="fpe__groupe fpe__cartes" data-libelle="${c.s('clubs.devis.e1')}">
              ${['ski', 'toques', 'dossards', 'velo'].map((k, i) => html`<label class="fpe__carte"><input type="radio" name="projet" value="${k}" required${i === 0 ? brut(' checked') : ''}><span class="fpe__carte-titre">${c.t('clubs.devis.' + k)}</span></label>`)}
            </div>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="${c.s('clubs.devis.e2')}">
            <legend class="fpe__legende"><h3 class="fpe__titre">${c.t('clubs.devis.q2')}</h3></legend>
            <label class="fpe__champ"><span>${c.t('clubs.devis.quantite')}</span><input type="number" name="quantite" min="1" value="20" required inputmode="numeric"></label>
            <label class="fpe__champ"><span>${c.t('clubs.devis.structure')}</span><input type="text" name="structure" required autocomplete="organization"></label>
            <label class="fpe__case"><input type="checkbox" name="logo" value="oui"> <span>${c.t('clubs.devis.logo')}</span></label>
            <label class="fpe__champ"><span>${c.t('clubs.devis.precisions')}</span><textarea name="precisions" rows="3"></textarea></label>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="${c.s('clubs.devis.e3')}">
            <legend class="fpe__legende"><h3 class="fpe__titre">${c.t('clubs.devis.q3')}</h3></legend>
            <label class="fpe__champ"><span>${c.t('clubs.devis.nom')}</span><input type="text" name="nom" required autocomplete="name"></label>
            <label class="fpe__champ"><span>${c.t('clubs.devis.email')}</span><input type="email" name="email" required autocomplete="email"></label>
            <label class="fpe__champ"><span>${c.t('clubs.devis.tel')}</span><input type="tel" name="tel" autocomplete="tel" pattern="[0-9 +().-]{8,}"></label>
            <p class="fpe__rgpd">${c.t('clubs.devis.rgpd')}</p>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="${c.s('clubs.devis.e4')}" data-recap>
            <legend class="fpe__legende"><h3 class="fpe__titre">${c.t('clubs.devis.q4')}</h3></legend>
            <div class="fpe__recap"></div>
          </fieldset>
          <div class="fpe__nav"><button type="button" class="bouton bouton--contour" data-precedent>${c.t('clubs.devis.retour')}</button><button type="button" class="bouton" data-suivant>${c.t('clubs.devis.suivant')}</button><button type="submit" class="bouton">${c.t('clubs.devis.envoyer')}</button></div>
        </form>
        <div class="fpe__fin" hidden><h3>${c.t('clubs.devis.merci')}</h3><p>${c.t('clubs.devis.simule')}</p><p data-resume></p><button type="button" class="bouton bouton--contour" data-recommencer>${c.t('clubs.devis.recommencer')}</button></div>
      </div>
    </div>
  </div>
</section>

<section class="fin-appel fin-appel--vert" id="fin">
  <div class="conteneur fin-simple">
    <img class="fin-objet" src="/assets/images/produits/groupe-abeilles.webp" width="677" height="433" alt="" loading="lazy" decoding="async" data-effet="fin-objet">
    <h2 class="titre-section" data-anime="lignes">${c.t('clubs.fin.titre1')} <em>${c.t('clubs.fin.titre2')}</em></h2>
    <p>${c.t('clubs.fin.texte')}</p>
    <p class="fin-actions"><a class="bouton bouton--jaune" href="tel:${c.site.contact.telephoneLien}">${c.t('clubs.fin.action')} · ${c.site.contact.telephone}</a> ${c.lien('atelier', { classe: 'bouton bouton--contour', texte: c.t('clubs.fin.action2') })}</p>
  </div>
</section>
`;
};
