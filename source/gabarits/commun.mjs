/* Gabarit commun : head, en-tête, menu, pied de page, barre fixe du téléphone, voile.
   Les conventions data-* sont celles que lisent le socle JavaScript et l'audit (voir le README). */
import { html, brut } from '../../outils/gabarit.mjs';

const navigation = (c) => c.site.navigation.filter((cle) => c.pages[cle] && (c.pages[cle].langues || c.langues).includes(c.l));

function tete(c) {
  const p = c.page, cle = p.cle;
  const titre = c.s(`pages.${cle}.titre`), description = c.s(`pages.${cle}.description`);
  const ici = c.abs(c.url(cle));
  const imagePartage = c.abs(`/assets/partage/${p.partage === false ? 'accueil' : cle}-${c.l}.jpg`);
  const autres = c.alternatives(cle);
  const structure = c.donnees.structure ? JSON.stringify(c.donnees.structure).replace(/</g, '\\u003c') : '';
  return html`<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titre}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${ici}">
${autres.length > 1 ? autres.map((a) => html`<link rel="alternate" hreflang="${a.l}" href="${c.abs(a.url)}">\n`) : ''}${autres.length > 1 ? html`<link rel="alternate" hreflang="x-default" href="${c.abs(c.alternatives(cle)[0].url)}">` : ''}
<style>${brut(c.critique.css)}</style>
<script>${brut(c.critique.js)}</script>
${(c.site.polices || []).map((f) => html`<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>\n`)}<link rel="stylesheet" href="${c.asset('css/socle.css')}">
<link rel="stylesheet" href="${c.asset('css/modules.css')}">
<link rel="stylesheet" href="${c.asset('css/site.css')}">
<link rel="modulepreload" href="${c.asset('js/site.js')}">
<link rel="modulepreload" href="${c.asset('js/socle/index.js')}">
<script src="/assets/vendor/gsap.min.js" defer></script>
<script src="/assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="/assets/vendor/SplitText.min.js" defer></script>
<script type="module" src="${c.asset('js/site.js')}"></script>
<meta name="theme-color" content="${c.site.couleurs.theme || c.site.couleurs.fond}">
<link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${c.site.nom}">
<meta property="og:locale" content="${c.l === 'fr' ? 'fr_FR' : c.l === 'en' ? 'en_GB' : c.l}">
<meta property="og:title" content="${titre}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${ici}">
<meta property="og:image" content="${imagePartage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${c.s(`pages.${p.partage === false ? 'accueil' : cle}.partageAlt`)}">
<meta name="twitter:card" content="summary_large_image">
${structure ? html`<script type="application/ld+json">${brut(structure)}</script>` : ''}
</head>`;
}

function entete(c) {
  const autreLangue = c.alternatives(c.page.cle).filter((a) => a.l !== c.l);
  return html`<header data-entete>
  <div class="entete-rangee">
    <a class="entete-logo" href="${c.url('accueil')}" aria-label="${c.s('commun.logo')}" data-libelle="${c.libelle('accueil')}"${c.page.cle === 'accueil' ? brut(' aria-current="page"') : ''}>
      <img src="/assets/images/logo-olana.png" alt="${c.s('commun.logo')}" width="375" height="96">
    </a>
    <nav data-nav aria-label="${c.s('commun.navigation')}">
      <ul>${navigation(c).filter((k) => k !== 'accueil').map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    <div class="entete-actions">
      ${autreLangue.map((a) => html`<a class="entete-langue" href="${a.url}" hreflang="${a.l}" lang="${a.l}" data-langue="${a.l}" aria-label="${c.s('commun.langueAutre')}">${a.l}</a>`)}
      <a class="entete-icone" href="${c.url('boutique', 'recherche')}" aria-label="${c.s('commun.rechercher')}" data-libelle="${c.libelle('boutique')}"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg></a>
      <button type="button" class="entete-icone entete-panier" data-panier-ouvrir data-envol-cible aria-label="${c.s('commun.panierOuvrir')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1.2 11.2a1 1 0 0 1-1 .8H7.2a1 1 0 0 1-1-.8L5 8Z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg><span class="pet-compte est-vide" data-panier-compte>0</span></button>
      ${c.site.actionEntete ? html`<a class="bouton entete-action" href="${c.url(c.site.actionEntete.page, c.site.actionEntete.ancre || '')}" data-libelle="${c.libelle(c.site.actionEntete.page)}">${c.t('commun.actionEntete')}</a>` : ''}
      <button type="button" data-menu-bouton aria-controls="menu" aria-expanded="false" data-libelle-ouvrir="${c.s('commun.menu')}" data-libelle-fermer="${c.s('commun.fermer')}"><span data-libelle-bouton>${c.t('commun.menu')}</span></button>
      <a class="menu-sansjs" href="#menu" data-menu-lien>${c.t('commun.menu')}</a>
    </div>
  </div>
</header>
<script>/* Avant le premier affichage : rangées de la navigation (même règle que ajusterNav dans assets/js/socle/entete.js)
   et hauteur réelle de l'en-tête, pour que rien ne saute quand le JavaScript du site prend la main. */
(function () {
  var h = document.documentElement, u = document.querySelector('[data-nav] ul'), e = document.querySelector('[data-entete]');
  if (u) {
    var deborde = function () { return u.scrollWidth > u.clientWidth + 1; }, c = deborde();
    if (c && window.matchMedia('(min-width: 900px)').matches) {
      h.classList.add('nav-deux-rangees'); c = deborde();
      if (c) { h.classList.add('nav-deux-lignes'); var a = u.querySelector('a'); c = !a || u.getBoundingClientRect().height > a.getBoundingClientRect().height * 2.5; }
      if (c) h.classList.remove('nav-deux-rangees', 'nav-deux-lignes');
    }
    if (c) h.classList.add('nav-compacte');
  }
  if (e) h.style.setProperty('--entete-h', Math.round(e.getBoundingClientRect().height) + 'px');
})();</script>
<span id="menu-ferme" aria-hidden="true"></span>
<div id="menu" data-menu role="dialog" aria-modal="true" aria-label="${c.s('commun.menu')}">
  <p class="menu-sansjs-fermer"><a href="#menu-ferme">${c.t('commun.fermer')}</a></p>
  <ul>${navigation(c).map((k, i) => html`<li style="--i:${i}">${c.lien(k, { classe: 'menu-lien' })}</li>`)}</ul>
  <p><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${c.site.contact.telephone}</a></p>
  ${autreLangue.map((a) => html`<p><a class="entete-langue" href="${a.url}" hreflang="${a.l}" lang="${a.l}" data-langue="${a.l}">${c.s('commun.langueAutre')}</a></p>`)}
</div>`;
}

function pied(c) {
  return html`<footer class="pied" id="pied">
  <div class="conteneur pied-grille">
    <div class="pied-marque">
      <img src="/assets/images/logo-olana-clair.png" alt="${c.site.nom}" width="375" height="96" loading="lazy">
      <p>${c.t('commun.introLigne')}</p>
    </div>
    <div>
      <p class="pied-titre">${c.t('commun.atelier')}</p>
      <p>${c.site.contact.adresse}<br><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a><br><span class="courriel">${c.site.contact.email}</span></p>
      <p class="pied-horaires">${c.t('commun.horairesCourts')}</p>
    </div>
    <nav aria-label="${c.s('commun.sommaire')}">
      <p class="pied-titre">${c.t('commun.sommaire')}</p>
      <ul>${navigation(c).map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    <div>
      <p class="pied-titre">${c.t('commun.confort')}</p>
      <ul>
        <li>${c.lien('contact', { ancre: 'faq', texte: c.t('commun.paiement') })}</li>
        <li>${c.lien('contact', { ancre: 'faq', texte: c.t('commun.livraison') })}</li>
        <li><a href="https://www.facebook.com/75olana/" target="_blank" rel="noopener">${c.t('commun.facebook')}</a></li>
        <li><a href="#haut" data-sans-transition>${c.t('commun.retourHaut')}</a></li>
      </ul>
    </div>
  </div>
  <div class="conteneur pied-bas"><p>${c.t('commun.mentions')} <span class="a-completer">(${c.t('commun.aCompleter')})</span> · ${c.t('commun.confidentialite')} <span class="a-completer">(${c.t('commun.aCompleter')})</span></p><p>${c.t('commun.maquette')}</p></div>
</footer>`;
}

function barre(c) {
  const a = c.site.actionEntete;
  /* v2 : l'action de la barre suit la page (panier en boutique, devis chez les clubs, formulaire au contact). */
  const k = c.page.cle;
  let action;
  if (k === 'boutique') action = html`<button type="button" class="bouton" data-panier-ouvrir>${c.t('commun.barrePanier')} <span class="barre-compte est-vide" data-panier-compte>0</span></button>`;
  else if (k === 'clubs-et-ecoles') action = html`<a class="bouton" href="#devis">${c.t('commun.barreDevis')}</a>`;
  else if (k === 'contact') action = html`<a class="bouton" href="#formulaire">${c.t('commun.barreEcrire')}</a>`;
  else action = a ? html`<a class="bouton" href="${c.url(a.page, a.ancre || '')}" data-libelle="${c.libelle(a.page)}">${c.t('commun.actionEntete')}</a>` : '';
  return html`<div data-barre-fixe>
  <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')}</a>
  ${action}
</div>`;
}

/* Toque de l'intro : trois quartiers visibles d'un dôme vu de face (méridiens projetés), visière, bouton, étoiles. */
function toqueIntro() {
  const K = 1.3, R = 100, cx = 120, cy = 150;
  const pt = (phi, lat) => [cx + R * Math.sin(phi) * Math.cos(lat), cy - R * K * Math.sin(lat)];
  const meridien = (phi, sens) => { const a = []; for (let i = 0; i <= 24; i++) { const l = (sens ? i : 24 - i) / 24 * Math.PI / 2; a.push(pt(phi, l)); } return a; };
  const quartier = (p1, p2) => { const a = [...meridien(p1, true), ...meridien(p2, false)]; return 'M' + a.map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join('L') + 'Z'; };
  const q = [[-Math.PI / 2, -Math.PI / 6, '#C8262B'], [-Math.PI / 6, Math.PI / 6, '#F6C445'], [Math.PI / 6, Math.PI / 2, '#C8262B']];
  const couture = (phi) => 'M' + meridien(phi, true).map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join('L');
  const etoile = 'M0-10L2.9-3.1 10.5-3.1 4.3 1.4 6.6 8.6 0 4.2-6.6 8.6-4.3 1.4-10.5-3.1-2.9-3.1Z';
  return `<svg class="intro-toque" viewBox="0 0 240 230" data-ouverture-objet>
  ${q.map(([a, b, f], i) => `<path class="intro-quartier" style="--i:${i}" d="${quartier(a, b)}" fill="${f}"/>`).join('')}
  ${[-Math.PI / 6, Math.PI / 6].map((p) => `<path class="intro-couture" d="${couture(p)}" pathLength="1"/>`).join('')}
  <path class="intro-visiere" d="M22 150 Q120 176 218 150 Q214 166 196 172 Q120 196 44 172 Q26 166 22 150Z" fill="#FAF7F0"/>
  <circle class="intro-bouton" cx="120" cy="20" r="8" fill="#FAF7F0"/>
  ${[[120, 98, 1.5], [78, 70, .9], [164, 72, .9]].map(([x, y, k], i) => `<path class="intro-etoile" style="--i:${i}" transform="translate(${x} ${y}) scale(${k})" d="${etoile}" fill="#FAF7F0"/>`).join('')}
</svg>`;
}

/* Voile : sa forme (glisse, iris, vague, rideau) vient de donnees/site.json (formeVoile) ; voir assets/js/socle/voile.js. */
const FORMES_VOILE = ['glisse', 'iris', 'vague', 'rideau'];
function voile(c) {
  const forme = FORMES_VOILE.includes(c.site.formeVoile) ? c.site.formeVoile : 'glisse';
  const vagues = forme === 'vague'
    ? html`<svg class="voile-vague voile-vague--haut" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C 240 20 480 20 720 70 S 1200 130 1440 40 V 120 H 0 Z"/></svg><svg class="voile-vague voile-vague--bas" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 C 240 100 480 100 720 50 S 1200 -10 1440 80 V 0 H 0 Z"/></svg>`
    : '';
  return html`<div data-voile data-forme="${forme}" aria-hidden="true">${vagues}<div class="voile-contenu"><img src="/assets/images/marque.svg" alt="" width="72" height="58"><span data-voile-libelle>${c.libelle(c.page.cle)}</span></div></div>`;
}

export function page(c, contenu) {
  return html`<!doctype html>
<html lang="${c.l}" data-v="${c.v}"${c.site.curseur ? brut(' data-curseur') : ''}>
${tete(c)}
<body id="haut">
${voile(c)}
<div class="ouverture-panneau" data-ouverture aria-hidden="true">
  ${brut(toqueIntro())}
  <img class="ouverture-logo" src="/assets/images/logo-olana-clair.png" alt="" width="375" height="96">
  <p class="ouverture-ligne">${c.t('commun.introLigne')}</p>
</div>
<a class="evitement" href="#contenu">${c.t('commun.evitement')}</a>
${entete(c)}
<main id="contenu" tabindex="-1"${c.page.sansAction ? brut(' data-sans-action') : ''}${c.page.sansEffet ? brut(' data-sans-effet') : ''}>
${contenu}
</main>
${pied(c)}
${barre(c)}
<div data-module="panier-en-tiroir" data-panier-tiroir><script type="application/json" data-panier-reglages>{"devise":"EUR","seuil_livraison":0,"frais_livraison":0,"libelle_livraison":"Forfait selon poids et destination","tva":null,"cle":"olana-panier","prefixe":"OLA","retrait":{"adresse":"Atelier, 29 rue Richard Lenoir, 75011 Paris","horaires":"Mercredi au vendredi 14 h – 19 h 30, samedi 11 h – 19 h"}}</script></div>
</body>
</html>`;
}
