/* Comportements propres aux pages intérieures : boutique (filtres, recherche, fiche), clubs et écoles (patrons qui se
   colorent, estimateur, devis en étapes), atelier (titre cousu), contact (horaires, formulaire). Chaque ouverture a
   son propre mouvement, joué à la fin de l'intro ou pendant le retrait du voile. */
import { init as initEtapes } from './modules/formulaire-par-etapes/module.js?v=2';
import { init as initCousu } from './modules/titre-cousu/module.js?v=2';
import { init as initHoraires } from './modules/horaires-ouvert-maintenant/module.js?v=2';
import { ajouter as ajouterPanier } from './modules/panier-en-tiroir/module.js?v=2';
import { suivre, lacher, boucle } from './socle/index.js?v=2';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const prixTexte = (v) => `${Number(v).toFixed(2).replace('.', ',')} €`;
const sansAccent = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/s\b/g, '');

/* ---------- Boutique ---------- */
function boutique() {
  const cat = $('[data-catalogue]');
  if (!cat) return;
  const donnees = JSON.parse($('[data-produits]').textContent);
  const T = donnees.textes;
  const cartes = $$('[data-produit]', cat);
  const etat = { univers: '', gamme: '', q: '' };
  const params = new URLSearchParams(location.search);
  etat.univers = params.get('univers') || ''; etat.gamme = params.get('gamme') || ''; etat.q = params.get('q') || '';
  /* v2 : une gamme appartient à un univers ; une adresse avec la gamme seule retrouve son univers. */
  if (etat.gamme && !etat.univers) etat.univers = donnees.produits.find((x) => x.gamme === etat.gamme)?.univers || '';
  const rangGammes = $('[data-filtres-gammes]', cat);
  const champ = $('[data-recherche]', cat); champ.value = etat.q;
  function appliquer(ecrire = true) {
    const q = sansAccent(etat.q.trim());
    let n = 0;
    const gammesVues = new Set();
    for (const c of cartes) {
      const p = donnees.produits.find((x) => x.id === c.dataset.produit);
      const okU = !etat.univers || p.univers === etat.univers;
      if (okU) gammesVues.add(p.gamme);
      const ok = okU && (!etat.gamme || p.gamme === etat.gamme) && (!q || sansAccent(`${p.nom} ${p.gamme} ${p.motif || ''} ${p.univers}`).includes(q));
      c.hidden = !ok; if (ok) n++;
    }
    for (const b of $$('[data-filtre-univers]')) b.setAttribute('aria-pressed', String(b.dataset.filtreUnivers === etat.univers));
    for (const b of $$('[data-filtre-gamme]')) { b.setAttribute('aria-pressed', String(b.dataset.filtreGamme === etat.gamme)); b.hidden = !!b.dataset.filtreGamme && !gammesVues.has(b.dataset.filtreGamme); }
    /* Les gammes ne s'affichent que dans un univers qui en compte plusieurs (les cavaliers) : plus de doublon avec les univers. */
    if (rangGammes) rangGammes.hidden = !etat.univers || gammesVues.size < 2;
    $('[data-compte]').textContent = T.compte.replace('{n}', n);
    $('[data-vide]').hidden = n > 0;
    if (ecrire) {
      const u = new URLSearchParams(location.search);
      for (const k of ['univers', 'gamme', 'q']) if (etat[k]) u.set(k, etat[k]); else u.delete(k);
      u.delete('modele');
      history.replaceState(history.state, '', `${location.pathname}${u.toString() ? '?' + u : ''}${location.hash}`);
    }
    window.ScrollTrigger?.refresh();
  }
  function filtrer(o) {
    Object.assign(etat, o);
    const grille = $('[data-grille]');
    if (gsap) gsap.fromTo(grille, { opacity: 0.35 }, { opacity: 1, duration: 0.35, ease: 'power2.out' });
    appliquer();
    const haut = cat.getBoundingClientRect().top;
    if (haut < 0) window.scrollTo({ top: scrollY + haut - parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--entete-h') || 0) - 12 });
    else {
      /* Grille encore sous l'écran : on la fait monter, pour que le tri se voie. */
      const g = grille.getBoundingClientRect().top;
      if (g > innerHeight * 0.72) window.scrollTo({ top: scrollY + g - innerHeight * 0.38, behavior: 'smooth' });
    }
  }
  for (const b of $$('[data-filtre-univers]')) b.addEventListener('click', () => filtrer({ univers: b.dataset.filtreUnivers, gamme: '' }));
  for (const b of $$('[data-filtre-gamme]')) b.addEventListener('click', () => filtrer({ gamme: b.dataset.filtreGamme }));
  for (const a of $$('[data-filtre-lien]')) a.addEventListener('click', (e) => { e.preventDefault(); filtrer({ univers: a.dataset.filtreLien, gamme: '' }); cat.scrollIntoView({ block: 'start' }); });
  champ.addEventListener('input', () => { etat.q = champ.value; appliquer(); });
  /* Loupe de l'en-tête : sur la boutique même, le champ prend la main après le défilement. */
  document.addEventListener('click', (e) => { const a = e.target.closest?.('a[href*="#recherche"]'); if (a) setTimeout(() => champ.focus({ preventScroll: true }), 650); }, true);
  appliquer(false);
  if (gsap && window.ScrollTrigger && $('.etagere')) gsap.fromTo('.etagere', { y: 0 }, { y: -60, ease: 'none', scrollTrigger: { trigger: '.b-ouverture', start: 'top top', end: 'bottom top', scrub: true } });

  /* Fiche produit en fenêtre. */
  const dlg = $('[data-fiche]');
  const options = $('[data-fiche-options]', dlg);
  const select = (nom, opts) => `<label class="champ"><span>${nom}</span><select data-panier-option="${nom}">${opts.map((o) => `<option value="${o.v ?? o}"${o.prix ? ` data-prix="${o.prix}"` : ''}>${o.t ?? o}</option>`).join('')}</select></label>`;
  /* v2 : couleurs en pastilles du nuancier (nom de la couleur choisie dans la légende), petits choix en boutons. */
  const nuancier = (nom, defaut) => {
    const i0 = Math.max(0, donnees.nuancier.findIndex((n) => n.nom === defaut));
    const nm = 'fiche-' + nom.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
    return `<fieldset class="fiche-nuancier"><legend>${nom} <b data-nuance-choisie>${donnees.nuancier[i0].nom}</b></legend><div class="nuancier nuancier--fiche">${donnees.nuancier.map((n, i) => `<label class="nuance" style="--n:${n.hex}" title="${n.nom} (${n.num})"><input type="radio" name="${nm}" value="${n.nom} (${n.num})" data-hex="${n.hex}" data-panier-option="${nom}"${i === i0 ? ' checked' : ''}><span class="visuellement-cache">${n.nom}, n° ${n.num}</span></label>`).join('')}</div></fieldset>`;
  };
  const choix = (nom, opts) => { const nm = 'fiche-' + nom.replace(/[^a-z0-9]+/gi, '-').toLowerCase(); return `<fieldset class="fiche-choix"><legend>${nom}</legend><div class="fiche-choix-liste">${opts.map((o, i) => `<label class="puce-choix"><input type="radio" name="${nm}" value="${o}" data-panier-option="${nom}"${i ? '' : ' checked'}><span>${o}</span></label>`).join('')}</div></fieldset>`; };
  const taille = () => `<p class="fiche-repere"><b>${T.repereTitre}</b> ${T.repereToque}</p>`;
  const duo = $('[data-fiche-duo]', dlg);
  function majDuo() {
    const f = $$('.fiche-nuancier', options).map((x) => $('input:checked', x));
    for (const x of $$('.fiche-nuancier', options)) { const c = $('input:checked', x); if (c) $('[data-nuance-choisie]', x).textContent = c.value.replace(/ \(.*\)$/, ''); }
    duo.hidden = !f.length;
    if (f.length) { duo.style.setProperty('--c1', f[0].dataset.hex); duo.style.setProperty('--c2', (f[1] || f[0]).dataset.hex); }
  }
  options.addEventListener('change', majDuo);
  function ouvrir(id, declencheur) {
    const p = donnees.produits.find((x) => x.id === id);
    if (!p) return;
    $('[data-fiche-img]', dlg).src = p.photo ? `/assets/images/produits/${p.photo}.webp` : '/assets/images/produits/uni-olana.webp';
    $('[data-fiche-img]', dlg).alt = p.nom;
    $('[data-fiche-gamme]', dlg).textContent = p.gamme + (p.note ? ` · ${p.note}` : '');
    $('[data-fiche-nom]', dlg).textContent = p.nom;
    $('[data-fiche-prix]', dlg).textContent = p.min ? `${prixTexte(p.prix)} la pièce` : prixTexte(p.prix);
    $('[data-fiche-desc]', dlg).textContent = donnees.textes.descriptions[p.gamme] || '';
    let h = '';
    if (p.gamme === 'Tradition') h = nuancier(T.piece1, 'Rouge') + (p.motif !== 'uni' ? nuancier(T.piece2, 'Jaune') : '') + choix(T.visiere, [T.trad48, T.trad28]) + taille();
    else if (p.gamme === 'Olana') h = nuancier(T.piece1, 'Rouge') + (p.motif !== 'uni' ? nuancier(T.piece2, 'Jaune') : '') + choix(T.visiere, [T.sans, T.avec]) + taille();
    else if (p.gamme === 'Dossards') h = (p.id === 'dossard-couleur' ? nuancier(T.piece1, 'Rouge') : '') + (p.options?.length > 4 ? select(T.taille, p.options) : choix(T.taille, p.options || []));
    else if (p.univers === 'cyclistes') h = choix(T.casque, [T.velo, T.roller]);
    else if (p.min) h = nuancier(T.piece1, 'Rouge') + `<p class="fiche-min">${T.min}</p>`;
    options.innerHTML = h;
    majDuo();
    const b = $('[data-fiche-ajouter]', dlg);
    Object.assign(b.dataset, { panierAjouter: p.id, nom: p.nom, prix: String(p.prix), image: p.photo ? `/assets/images/produits/${p.photo}.webp` : '', quantite: String(p.min || 1) });
    $('[data-fiche-delai]', dlg).textContent = p.min ? T.delaiSki : T.delai;
    dlg._declencheur = declencheur;
    dlg.showModal(); suivre(dlg); document.documentElement.classList.add('fiche-ouverte');
    if (gsap) gsap.fromTo($('.fiche-corps', dlg), { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
    if (gsap) gsap.fromTo($('[data-fiche-img]', dlg), { scale: 0.8, rotate: -6 }, { scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(1.6)' });
    const u = new URLSearchParams(location.search); u.set('modele', id);
    history.replaceState(history.state, '', `${location.pathname}?${u}`);
  }
  function fermer() {
    if (!dlg.open) return;
    dlg.close();
  }
  dlg.addEventListener('close', () => {
    lacher(dlg); document.documentElement.classList.remove('fiche-ouverte');
    const u = new URLSearchParams(location.search); u.delete('modele');
    history.replaceState(history.state, '', `${location.pathname}${u.toString() ? '?' + u : ''}`);
    dlg._declencheur?.focus?.();
  });
  $('[data-fiche-fermer]', dlg).addEventListener('click', fermer);
  dlg.addEventListener('click', (e) => { if (e.target === dlg) fermer(); });
  $('[data-fiche-ajouter]', dlg).addEventListener('click', () => setTimeout(fermer, 250));
  for (const c of cartes) {
    for (const a of $$('a', c)) a.addEventListener('click', (e) => { e.preventDefault(); ouvrir(c.dataset.produit, $('h3 a', c)); });
  }
  const m = params.get('modele');
  if (m) requestAnimationFrame(() => { const c = cartes.find((x) => x.dataset.produit === m); if (c) { c.hidden = false; ouvrir(m, $('h3 a', c)); } });
}

/* ---------- Clubs et écoles ---------- */
let T_ESTIME = { modele: 'Modèle :', pieces: 'pièces', estimation: 'estimation' };
function clubs() {
  try { const t = $('[data-textes-estime]'); if (t) T_ESTIME = JSON.parse(t.textContent); } catch {}
  const est = $('[data-estimateur]');
  if (est) {
    const maj = () => {
      const opt = est.modele.selectedOptions[0];
      const n = Math.max(20, Math.min(2000, Math.round(+est.quantite.value || 20)));
      const pu = +opt.dataset.prix;
      $('[data-estime-total]').textContent = prixTexte(pu * n);
      $('[data-estime-detail]').textContent = `${n} × ${prixTexte(pu)}`;
      for (const p of $$('[data-patron]')) p.hidden = p.dataset.patron !== est.modele.value;
      const lien = $('[data-estime-devis]');
      lien.href = lien.href.replace(/sujet=[^&#]*/, `sujet=${encodeURIComponent(`devis-${est.modele.value}-${n}`)}`);
    };
    est.addEventListener('input', maj); est.addEventListener('change', maj);
    /* v2 : « Demander ce devis » reprend l'estimation dans le formulaire (projet ski, quantité, modèle). */
    $('[data-estime-devis]').addEventListener('click', () => {
      const f = $('#devis form'); if (!f) return;
      const n = Math.max(20, Math.min(2000, Math.round(+est.quantite.value || 20)));
      const nom = est.modele.selectedOptions[0].textContent.split(' · ')[0].trim();
      const r = f.querySelector('input[name="projet"][value="ski"]'); if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
      if (f.quantite) f.quantite.value = n;
      if (f.precisions && (!f.precisions.value || f.precisions.dataset.auto)) { f.precisions.value = `${T_ESTIME.modele} ${nom} · ${n} ${T_ESTIME.pieces} · ${T_ESTIME.estimation} ${$('[data-estime-total]').textContent}`; f.precisions.dataset.auto = '1'; }
      const note = $('[data-devis-repris]'); if (note) note.hidden = false;
    });
    for (const b of $$('[data-qte]', est)) b.addEventListener('click', () => { est.quantite.value = Math.max(20, (+est.quantite.value || 20) + +b.dataset.qte); maj(); });
    maj();
  }
  /* Patrons : les pièces se colorent au défilement, comme sur la table de coupe. */
  if (gsap && window.ScrollTrigger) {
    for (const p of $$('.patron-piece')) gsap.fromTo(p, { fillOpacity: 0.08 }, { fillOpacity: 1, ease: 'none', scrollTrigger: { trigger: p.closest('svg'), start: 'top 85%', end: 'top 35%', scrub: 0.5 } });
    gsap.fromTo('.c-etapes li', { y: 40, rotate: (i) => (i % 2 ? 2 : -2) }, { y: 0, rotate: 0, duration: 0.9, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: '.c-etapes', start: 'top 85%', once: true } });
  }
  for (const el of $$('[data-module="formulaire-par-etapes"]')) initEtapes(el);
}

/* ---------- Atelier ---------- */
function atelier() {
  for (const el of $$('[data-module="titre-cousu"]')) initCousu(el, { declencher: 'visible' });
  const cachet = $('.cachet-texte');
  if (cachet) boucle($('.cachet'), (dt, t) => { cachet.setAttribute('transform', `rotate(${(t * 14) % 360} 100 100)`); $('.cachet').style.transform = `translate3d(0, ${(Math.sin(t) * 4).toFixed(2)}px, 0)`; });
  const vis = $('[data-visionneuse]');
  if (vis) {
    $('[data-agrandir]').addEventListener('click', () => { vis.showModal(); suivre(vis); if (gsap) gsap.fromTo($('img', vis), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'power3.out' }); });
    $('[data-visionneuse-fermer]').addEventListener('click', () => vis.close());
    vis.addEventListener('click', (e) => { if (e.target === vis) vis.close(); });
    vis.addEventListener('close', () => { lacher(vis); $('[data-agrandir]').focus(); });
  }
  if (gsap && window.ScrollTrigger && $('.a-nuancier')) {
    gsap.fromTo('.a-nuancier i', { scaleY: 0.2, transformOrigin: '50% 100%' }, { scaleY: 1, stagger: 0.02, ease: 'back.out(1.8)', scrollTrigger: { trigger: '.a-nuancier', start: 'top 90%', end: 'top 45%', scrub: 0.5 } });
  }
}

/* ---------- Contact ---------- */
function contact() {
  for (const el of $$('[data-module="horaires-ouvert-maintenant"]')) initHoraires(el);
  if (gsap && window.ScrollTrigger && $('.k-plan')) {
    gsap.fromTo('.k-epingle', { y: -80, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: 'bounce.out', scrollTrigger: { trigger: '.k-plan', start: 'top 80%', once: true } });
    gsap.fromTo('.k-plan', { y: 30 }, { y: -20, ease: 'none', scrollTrigger: { trigger: '.k-coords', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.k-rue', { strokeDasharray: 900, strokeDashoffset: 900 }, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.k-plan', start: 'top 90%', end: 'top 40%', scrub: 0.5 } });
  }
  const egaree = $('[data-effet="egaree"]');
  if (egaree) boucle(egaree, (dt, t) => { egaree.style.transform = `translate3d(${(Math.sin(t * 0.8) * 14).toFixed(1)}px, ${(Math.sin(t * 1.6) * 10).toFixed(1)}px, 0) rotate(${(Math.sin(t * 0.8) * 8).toFixed(1)}deg)`; });
  const objet = $('.c-ouverture-objet');
  if (objet) boucle(objet, (dt, t) => { objet.style.translate = `0 ${(Math.sin(t * 1.2) * 8).toFixed(1)}px`; objet.style.rotate = `${(Math.sin(t * 0.7) * 4).toFixed(1)}deg`; });
}

/* Arrivée des ouvertures intérieures (fin de l'intro ou retrait du voile). */
function viserRecherche() { if (location.hash === '#recherche') $('[data-recherche]')?.focus({ preventScroll: true }); }
function arrivee(t, t0) {
  if (!gsap) { viserRecherche(); return; }
  t.call(viserRecherche, null, t0 + 0.6);
  const ouv = $$('[data-ouv]');
  if (ouv.length) t.fromTo(ouv, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, t0);
  const objets = $$('.etagere-objet');
  if (objets.length) t.fromTo(objets, { y: -260, rotate: (i) => (i % 2 ? 24 : -18), opacity: 0 }, { y: 0, rotate: 0, opacity: 1, duration: 0.9, stagger: 0.08, ease: 'bounce.out' }, t0 + 0.05);
}
function etatFinal() {
  viserRecherche();
  if (!gsap) return;
  gsap.set('[data-ouv]', { y: 0, opacity: 1 });
  gsap.set('.etagere-objet', { y: 0, rotate: 0, opacity: 1 });
}

/* Objets détourés des appels finaux et du devis : ils flottent au rythme du défilement. */
function objets() {
  if (!gsap || !window.ScrollTrigger) return;
  for (const el of $$('[data-effet="fin-objet"], [data-effet="devis-objet"]')) gsap.fromTo(el, { y: 40, rotate: -5 }, { y: -20, rotate: 4, ease: 'none', scrollTrigger: { trigger: el.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true } });
  const h = $('.horaires[data-effet="cadran"]');
  if (h) gsap.fromTo(h, { y: 24 }, { y: -24, ease: 'none', scrollTrigger: { trigger: '.k-ouverture', start: 'top top', end: 'bottom top', scrub: true } });
}

export const pages = {
  preparer() { for (const f of [boutique, clubs, atelier, contact, objets]) { try { f(); } catch (e) { console.warn('[pages]', f.name, e); } } void ajouterPanier; },
  arrivee, etatFinal,
};
