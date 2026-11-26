/* Contact : ouverture sur les horaires en grand (cadran 24 h, statut à l'heure de Paris), coordonnées, plan simplifié,
   formulaire simulé (sujet prérempli par l'adresse), questions fréquentes (paiement, livraison, retours, garantie). */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/bobines-1168.webp' };

const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];
const heure = (s) => s.replace(/^0/, '').replace(':00', ' h').replace(':', ' h ');

export default (c) => {
  const H = c.donnees.horaires, A = H.adresses[0];
  const osm = 'https://www.openstreetmap.org/search?query=29%20rue%20Richard%20Lenoir%2075011%20Paris';
  return html`
<section class="k-ouverture" id="debut">
  <div class="conteneur k-grille">
    <div class="k-texte">
      <p class="surtitre" data-anime="gsap" data-ouv>${c.t('contact.surtitre')}</p>
      <h1 class="c-titre" data-anime="gsap" data-ouv>${c.t('contact.titre1')} <em>${c.t('contact.titre2')}</em></h1>
      <p class="k-info" data-info-cle data-anime="gsap" data-ouv>${c.t('contact.info')}</p>
      <p class="b-actions" data-anime="gsap" data-ouv><a class="bouton" href="#formulaire" data-action-principale>${c.t('contact.action')}</a> <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    </div>
    <section class="horaires" data-module="horaires-ouvert-maintenant" aria-labelledby="horaires-titre" data-effet="cadran">
      <div class="horaires__grille">
        <div class="horaires__cadran" aria-hidden="true" data-iris-centre="disque" data-visuel></div>
        <div class="horaires__texte">
          <h2 id="horaires-titre" class="k-horaires-titre">${c.t('contact.horaires.titre')}</h2>
          <p class="horaires__statut" data-horaires-statut><span class="horaires__pastille" aria-hidden="true"></span><span>${c.t('contact.info')}</span></p>
          <noscript><style>.horaires__cadran{display:none!important}.horaires__grille{grid-template-columns:minmax(0,1fr)!important}</style></noscript>
          <script type="application/json" data-horaires>${brut(JSON.stringify(H).replace(/<\//g, '<\\/'))}</script>
          <div class="horaires__texte-adresse" data-horaires-texte><div class="horaires__bloc" id="horaires-atelier">
            <dl class="horaires__semaine" aria-label="${c.s('contact.horaires.titre')}">${JOURS.map((j) => html`<div class="horaires__jour"><dt>${j[0].toUpperCase() + j.slice(1)}</dt><dd>${A.semaine[j].length ? A.semaine[j].map((cr) => cr.split('-').map(heure).join(' – ')).join(' · ') : html`<span class="horaires__ferme">${c.t('contact.horaires.rdv')}</span>`}</dd></div>`)}</dl>
          </div></div>
          <p class="note">${c.t('contact.horaires.indicatif')}</p>
        </div>
      </div>
    </section>
  </div>
</section>

<section class="k-coords conteneur" id="coordonnees">
  <ul class="k-cartes" data-anime="cascade">
    <li><p class="k-label">${c.t('contact.coords.adresse')}</p><p class="k-valeur">${c.site.contact.adresse}</p><p class="k-acces">${c.t('contact.coords.acces')}</p><a class="lien-fleche" href="${osm}" target="_blank" rel="noopener">${c.t('contact.coords.itineraire')}</a></li>
    <li><p class="k-label">${c.t('contact.coords.tel')}</p><p class="k-valeur"><a class="k-lien" href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p><p>${c.t('contact.coords.rdv')}</p></li>
    <li><p class="k-label">${c.t('contact.coords.email')}</p><p class="k-valeur courriel"><a class="k-lien" href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p></li>
    <li><p class="k-label">${c.t('contact.coords.facebook')}</p><p class="k-valeur"><a class="k-lien" href="https://www.facebook.com/75olana/" target="_blank" rel="noopener">facebook.com/75olana</a></p></li>
  </ul>
  <figure class="k-plan" data-effet="plan" data-visuel>
    <svg viewBox="0 0 600 340" role="img" aria-label="${c.s('contact.plan.alt')}">
      <rect width="600" height="340" rx="22" fill="#0F3B2E"/>
      <path class="k-rue" d="M-10 250 C 140 230 260 200 360 150 S 540 70 620 50" fill="none" stroke="#FAF7F0" stroke-width="22" stroke-linecap="round"/>
      <path d="M-10 250 C 140 230 260 200 360 150 S 540 70 620 50" fill="none" stroke="#0F3B2E" stroke-width="2" stroke-dasharray="10 12" data-fx-trait/>
      <text x="120" y="212" fill="#FAF7F0" font-size="17" font-weight="700" transform="rotate(-8 120 212)">${c.s('contact.plan.rue')}</text>
      <g class="k-epingle" transform="translate(360 150)"><circle r="34" fill="#C8262B" opacity=".25"/><path d="M0 -54 C 22 -54 32 -38 32 -24 C 32 -4 0 18 0 18 C 0 18 -32 -4 -32 -24 C -32 -38 -22 -54 0 -54Z" fill="#C8262B"/><circle cy="-26" r="11" fill="#FAF7F0"/></g>
      <text x="400" y="214" fill="#F6C445" font-size="20" font-weight="800">29</text>
      <text x="24" y="40" fill="#F6C445" font-size="15" font-weight="700">PARIS 11E</text>
      <text x="24" y="320" fill="#FAF7F0" font-size="13" opacity=".85">${c.s('contact.plan.simplifie')}</text>
    </svg>
    <figcaption>${c.t('contact.plan.texte')} ${c.t('contact.coords.acces')}. <a href="${osm}" target="_blank" rel="noopener">${c.t('contact.plan.lien')}</a></figcaption>
  </figure>
</section>

<section class="k-form" id="formulaire">
  <div class="conteneur k-form-grille">
    <div>
      <h2 class="titre-section" data-anime="lignes">${c.t('contact.form.titre1')} <em>${c.t('contact.form.titre2')}</em></h2>
      <p>${c.t('contact.form.texte')}</p>
      ${c.media({ nom: 'grok/bobines', alt: c.s('contact.form.alt'), classe: 'k-form-media', sizes: '(max-width: 760px) 100vw, 35vw', attrs: 'data-fx="parallaxe"' })}
    </div>
    <form class="k-formulaire" data-formulaire novalidate>
      <label class="champ"><span>${c.t('contact.form.sujet')}</span><select name="sujet">${['commande', 'projet', 'devis', 'echantillons', 'autre'].map((k) => html`<option value="${k}">${c.t('contact.form.sujets.' + k)}</option>`)}</select></label>
      <label class="champ"><span>${c.t('contact.form.nom')}</span><input type="text" name="nom" required autocomplete="name"></label>
      <label class="champ"><span>${c.t('contact.form.email')}</span><input type="email" name="email" required autocomplete="email"></label>
      <label class="champ"><span>${c.t('contact.form.tel')}</span><input type="tel" name="tel" autocomplete="tel"></label>
      <label class="champ"><span>${c.t('contact.form.message')}</span><textarea name="message" rows="5" required></textarea></label>
      <p class="fpe__rgpd">${c.t('contact.form.rgpd')}</p>
      <p><button type="submit" class="bouton">${c.t('contact.form.envoyer')}</button></p>
      <p class="k-message" data-message-envoi role="status" hidden>${c.t('contact.form.simule')}</p>
    </form>
  </div>
</section>

<section class="k-faq conteneur" id="faq">
  <h2 class="titre-section" data-anime="lignes">${c.t('contact.faq.titre1')} <em>${c.t('contact.faq.titre2')}</em></h2>
  <div class="k-faq-liste">${c.donnees.faq.map((f, i) => html`<details class="faq-item"${i === 0 ? brut(' open') : ''}><summary>${f.q}</summary><p>${f.r}</p></details>`)}</div>
</section>

<section class="fin-appel fin-appel--vert" id="fin">
  <div class="conteneur fin-simple">
    <img class="fin-objet" src="/assets/images/produits/groupe-dossards.webp" width="687" height="427" alt="" loading="lazy" decoding="async" data-effet="fin-objet">
    <h2 class="titre-section" data-anime="lignes">${c.t('contact.fin.titre1')} <em>${c.t('contact.fin.titre2')}</em></h2>
    <p class="fin-actions">${c.lien('accueil', { ancre: 'imaginer', classe: 'bouton bouton--jaune', texte: c.t('contact.fin.action') })} ${c.lien('boutique', { classe: 'bouton bouton--contour', texte: c.t('contact.fin.action2') })}</p>
  </div>
</section>
`;
};
