/* Effets propres à Olana Créations. Le socle gère l'ouverture, le voile, l'en-tête, le défilement et la bibliothèque d'effets.
   Effets du plan : toque-tournante (ouverture), configurateur, eventail (univers), rail (collection), etoiles (Flex Star),
   menagerie (couvre-casques qui sautillent au défilement), file (couvre-casques des clubs qui se rangent). */
import { demarrer, boucle, versObjet, quand } from './socle/index.js?v=2';
import { creerToque } from './toque.js?v=2';
import { init as initPanier } from './modules/panier-en-tiroir/module.js?v=2';
import { pages } from './pages.js?v=2';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const souris = matchMedia('(hover: hover) and (pointer: fine)').matches;
/* Les boucles WebGL se mettent en pause pendant le défilement (et 180 ms après). */
let defile = 0;
addEventListener('scroll', () => { defile = performance.now(); }, { passive: true });
const enDefilement = () => performance.now() - defile < 180;
const prixTexte = (v) => `${Number(v).toFixed(2).replace('.', ',')} €`;

/* Horaires de l'atelier (heure de Paris), d'après la page Contact du site actuel. */
const SEMAINE = { mercredi: ['14:00', '19:30'], jeudi: ['14:00', '19:30'], vendredi: ['14:00', '19:30'], samedi: ['11:00', '19:00'] };
const FERIES = ['2026-12-25', '2027-01-01', '2027-03-29', '2027-05-01', '2027-05-08', '2027-05-06', '2027-05-17', '2027-07-14', '2027-08-15', '2027-11-01', '2027-11-11', '2027-12-25'];
const JOURS = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];
const hm = (s) => s.replace(':00', ' h').replace(':', ' h ');
export function statutAtelier(d = new Date()) {
  const f = new Intl.DateTimeFormat('fr-FR', { timeZone: 'Europe/Paris', weekday: 'long', hour: '2-digit', minute: '2-digit', year: 'numeric', month: '2-digit', day: '2-digit', hourCycle: 'h23' });
  const p = Object.fromEntries(f.formatToParts(d).map((x) => [x.type, x.value]));
  const jour = p.weekday, minutes = +p.hour * 60 + +p.minute, iso = `${p.year}-${p.month}-${p.day}`;
  const m = (s) => +s.slice(0, 2) * 60 + +s.slice(3);
  if (FERIES.includes(iso)) return { ouvert: false, texte: 'Jour férié : appelez avant de passer' };
  const h = SEMAINE[jour];
  if (h && minutes >= m(h[0]) && minutes < m(h[1])) return { ouvert: true, texte: `Atelier ouvert jusqu'à ${hm(h[1])}` };
  if (h && minutes < m(h[0])) return { ouvert: false, texte: `L'atelier ouvre aujourd'hui à ${hm(h[0])}` };
  let i = JOURS.indexOf(jour);
  for (let k = 1; k <= 7; k++) { const j = JOURS[(i + k) % 7]; if (SEMAINE[j]) return { ouvert: false, texte: `Sur rendez-vous aujourd'hui · ouvert ${k === 1 ? 'demain' : j} dès ${hm(SEMAINE[j][0])}` }; }
  return { ouvert: false, texte: '' };
}
function statuts() {
  const s = statutAtelier();
  for (const el of $$('[data-statut]')) { el.classList.toggle('est-ouvert', s.ouvert); const t = $('[data-statut-texte]', el); if (t && s.texte) t.textContent = s.texte; }
}

/* ---------- Toque de l'ouverture ---------- */
const CYCLE = [
  { motif: 'flex-star', c1: '#FE0000', cs: '#FFFFFF', legende: 'Toque FLEX STAR, rouge à étoiles blanches' },
  { motif: '6-quartiers', c1: '#096DC2', c2: '#BEBFC1', legende: 'Toque 6 QUARTIERS, bleu Caraïbes et gris perle' },
  { motif: 'saturne', c1: '#D61477', c2: '#FFFFFF', legende: 'Toque SATURNE, rose fuchsia et blanc' },
  { motif: 'rayures', c1: '#1C2147', c2: '#FFFF01', legende: 'Toque À RAYURES, bleu marine et jaune' },
];
let heroToque = null;
function toqueOuverture() {
  const canvas = $('[data-toque="hero"]');
  if (!canvas) return;
  heroToque = creerToque(canvas, { ...CYCLE[0], visiere: 1, yaw: -0.55, pitch: 0.34 });
  const legende = $('[data-toque-legende]'), zone = $('.hero-toque');
  let n = 0, libre = true, dernier = 0;
  const changer = (o) => { heroToque.regler(o); if (legende && o.legende) legende.textContent = o.legende; };
  for (const b of $$('[data-hero-couleur]')) b.addEventListener('click', () => {
    libre = false;
    for (const x of $$('[data-hero-couleur]')) x.setAttribute('aria-pressed', String(x === b));
    const nom = b.textContent.trim();
    const actuel = CYCLE[n % CYCLE.length];
    changer({ c1: b.dataset.heroCouleur, legende: `Toque ${actuel.legende.split(',')[0].replace('Toque ', '')}, ${nom.replace(/\s*\(.*\)/, '').toLowerCase()}` });
    if (gsap) gsap.fromTo(zone, { scale: 0.94 }, { scale: 1, duration: 0.6, ease: 'elastic.out(1, .5)' });
  });
  boucle(canvas, (dt, t) => {
    if (enDefilement()) return;
    heroToque.tourner(-0.55 + Math.sin(t * 0.45) * 0.75);
    if (zone) zone.style.transform = `translate3d(0, ${(Math.sin(t * 1.1) * 6).toFixed(2)}px, 0)`;
    for (const o of $$('[data-orbite]')) { const k = +o.dataset.orbite; o.style.transform = `translate3d(0, ${(Math.sin(t * 0.9 + k * 2) * 10).toFixed(1)}px, 0) rotate(${(Math.sin(t * 0.6 + k) * 6).toFixed(1)}deg)`; }
    if (libre && t - dernier > 3.4) { dernier = t; n++; changer(CYCLE[n % CYCLE.length]); }
  });
}

/* ---------- Configurateur ---------- */
function configurateur() {
  const form = $('[data-configurateur]');
  const canvas = $('[data-toque="config"]');
  if (!form || !canvas) return;
  const toque = creerToque(canvas, { motif: 'flex-star', c1: '#FE0000', c2: '#FFFFFF', cs: '#FFFFFF', visiere: 1, yaw: -0.4, pitch: 0.34 });
  const prixMotifs = JSON.parse(form.dataset.prixMotifs || '{}');
  const nomMotif = (m) => form.querySelector(`input[name="motif"][value="${m}"]`)?.closest('label').textContent.trim();
  const val = (n) => form.querySelector(`input[name="${n}"]:checked`);
  const zone = $('.imaginer-toque'), nomEl = $('[data-config-nom]'), recap = $('[data-config-recap]');
  const bouton = $('[data-config-ajouter]'), voir = $('[data-config-voir]'), prixEl = $('[data-config-prix]'), indispo = $('[data-config-indispo]');
  let yaw = -0.4, touche = false;
  function maj() {
    const motif = val('motif').value; let gamme = val('gamme').value;
    const p = prixMotifs[motif] || {};
    const oInput = form.querySelector('input[name="gamme"][value="o"]');
    oInput.disabled = p.o == null;
    if (p.o == null && gamme === 'o') { form.querySelector('input[name="gamme"][value="t"]').checked = true; gamme = 't'; }
    indispo.hidden = p.o != null;
    const deux = !['uni', 'flex-star'].includes(motif);
    form.querySelector('[data-choix="c2"]').hidden = !deux;
    form.querySelector('[data-choix="cs"]').hidden = motif !== 'flex-star';
    for (const s of $$('[data-vis]', form)) s.textContent = gamme === 't' ? s.dataset.t : s.dataset.o;
    const vis = +val('visiere').value;
    const visiere = gamme === 't' ? vis : (vis === 2 ? 1 : 0);
    const c1 = val('c1'), c2 = val('c2'), cs = val('cs');
    toque.regler({ motif, c1: c1.value, c2: c2.value, cs: cs.value, visiere });
    $('[data-valeur="c1"]').textContent = c1.dataset.nom; $('[data-valeur="c2"]').textContent = c2.dataset.nom; $('[data-valeur="cs"]').textContent = cs.dataset.nom;
    const prix = gamme === 't' ? p.t : p.o;
    const nom = `Toque ${nomMotif(motif)} ${gamme === 't' ? 'Tradition' : 'Olana'}`;
    prixEl.textContent = prixTexte(prix);
    const prenom = form.prenom.value.trim();
    nomEl.textContent = prenom;
    const options = { 'Pièce n° 1': c1.dataset.nom, ...(deux ? { 'Pièce n° 2': c2.dataset.nom } : {}), ...(motif === 'flex-star' ? { 'Étoiles': cs.dataset.nom } : {}), 'Visière': $(`[data-vis="${vis}"]`, form).textContent, ...(prenom ? { 'Inscription offerte': prenom } : {}) };
    recap.textContent = `${nom} · ${prixTexte(prix)}`;
    const id = `${motif}-${gamme === 't' ? 'tradition' : 'olana'}`.replace('6-quartiers-olana', '6-quarts-olana');
    Object.assign(bouton.dataset, { nom, prix: String(prix), options: JSON.stringify(options), image: `/assets/images/produits/${id}.webp` });
    voir.href = voir.href.replace(/modele=[^&#]*/, `modele=${id}`);
  }
  form.addEventListener('change', maj);
  form.prenom.addEventListener('input', maj);
  /* Faire tourner la toque à la souris ou au doigt (glissement horizontal ; le défilement vertical reste libre). */
  let x0 = null, y0 = 0, glisse = false;
  zone.addEventListener('pointerdown', (e) => { x0 = e.clientX; y0 = e.clientY; glisse = false; });
  zone.addEventListener('pointermove', (e) => {
    if (x0 == null) return;
    const dx = e.clientX - x0;
    if (!glisse && Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(e.clientY - y0)) { glisse = true; touche = true; zone.setPointerCapture?.(e.pointerId); }
    if (glisse) { yaw += dx * 0.012; x0 = e.clientX; toque.tourner(yaw); nomEl.style.opacity = Math.max(0, 1 - Math.abs(Math.sin(yaw)) * 2.2); }
  });
  const fin = () => { x0 = null; };
  zone.addEventListener('pointerup', fin); zone.addEventListener('pointercancel', fin);
  boucle(canvas, (dt, t) => {
    if (enDefilement()) return;
    if (!touche) { yaw = -0.35 + Math.sin(t * 0.5) * 0.5; toque.tourner(yaw); nomEl.style.opacity = Math.max(0, 1 - Math.abs(Math.sin(yaw)) * 2.2); }
    zone.style.transform = `translate3d(0, ${(Math.sin(t * 1.2) * 5).toFixed(2)}px, 0)`;
  });
  maj();
}

/* ---------- Effets liés au défilement (ordinateur et téléphone) ---------- */
function defilement() {
  if (!gsap || !window.ScrollTrigger) return;
  const ST = window.ScrollTrigger;
  /* Ouverture : la toque recule et les orbites s'écartent quand on descend. */
  const scene = $('.hero-scene');
  if (scene) gsap.fromTo('.hero-disque', { scale: 1 }, { scale: 0.82, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  /* Univers : les cartes arrivent en éventail et se redressent. */
  const cartes = $$('.univers-carte');
  if (cartes.length) {
    gsap.fromTo(cartes, { rotate: (i) => (i - 1) * 7, y: (i) => 90 + Math.abs(i - 1) * 30, xPercent: (i) => (1 - i) * 12 }, { rotate: 0, y: 0, xPercent: 0, duration: 1.1, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: '.univers-grille', start: 'top 85%', once: true } });
    cartes.forEach((c) => gsap.fromTo($('.univers-visuel img', c), { y: 20, rotate: -6 }, { y: -12, rotate: 4, ease: 'none', scrollTrigger: { trigger: c, start: 'top bottom', end: 'bottom top', scrub: true } }));
    $('.univers-grille').dataset.effet = 'eventail';
  }
  /* Collection : la rangée glisse à l'horizontale pendant que la section passe (sans épinglage, jamais plus vite que le défilement). */
  const rail = $('[data-rail]');
  if (rail) {
    gsap.matchMedia().add('(min-width: 761px)', () => {
      const tw = gsap.fromTo(rail, { x: 0 }, { x: () => -Math.max(0, rail.scrollWidth - innerWidth + 40), ease: 'none', scrollTrigger: { trigger: '.rail-fenetre', start: 'top 92%', end: 'bottom 5%', scrub: 0.4, invalidateOnRefresh: true } });
      return () => tw.scrollTrigger?.kill();
    });
    gsap.matchMedia().add('(max-width: 760px)', () => {
      const tw = gsap.fromTo(rail, { y: 36 }, { y: -12, ease: 'none', scrollTrigger: { trigger: '.rail-fenetre', start: 'top bottom', end: 'bottom top', scrub: true } });
      return () => tw.scrollTrigger?.kill();
    });
  }
  /* Flex Star : les étoiles jaillissent autour de la toque, puis scintillent. */
  const etoiles = $$('.etoiles-jaillies path');
  if (etoiles.length) {
    gsap.fromTo(etoiles, { scale: 0, rotate: -90, transformOrigin: '50% 50%' }, { scale: 1, rotate: 0, duration: 0.7, stagger: 0.07, ease: 'back.out(2.4)', scrollTrigger: { trigger: '.nouveaute--flex', start: 'top 80%', once: true } });
    gsap.fromTo('.nouveaute--flex .nouveaute-visuel img', { y: 30, rotate: -4 }, { y: -10, rotate: 2, ease: 'none', scrollTrigger: { trigger: '.nouveaute--flex', start: 'top bottom', end: 'bottom top', scrub: true } });
  }
  /* Ménagerie : les couvre-casques sautillent en vague, au rythme du défilement. */
  const troupe = $$('.menagerie-troupe img');
  if (troupe.length) {
    const etat = { p: 0 };
    gsap.to(etat, { p: 1, ease: 'none', scrollTrigger: { trigger: '.menagerie', start: 'top bottom', end: 'bottom top', scrub: 0.3 }, onUpdate: () => {
      troupe.forEach((im, i) => { const s = Math.abs(Math.sin(etat.p * Math.PI * 5 - i * 0.7)); gsap.set(im, { y: -s * 34, rotate: Math.sin(etat.p * Math.PI * 5 - i * 0.7) * 6, scaleY: 1 - (1 - s) * 0.06 }); });
    } });
  }
  /* Clubs : les couvre-casques arrivent dispersés et se rangent en file. */
  const file = $$('.clubs-file img');
  if (file.length) { gsap.fromTo(file, { x: (i) => (i % 3 - 1) * 40, y: (i) => 70 + (i % 2) * 40, rotate: (i) => (i % 2 ? 14 : -12), opacity: 0.3 }, { x: 0, y: 0, rotate: 0, opacity: 1, duration: 1, stagger: 0.06, ease: 'power3.out', scrollTrigger: { trigger: '.clubs-file', start: 'top 85%', once: true } }); gsap.fromTo('.clubs-file', { y: 30 }, { y: -30, ease: 'none', scrollTrigger: { trigger: '.clubs', start: 'top bottom', end: 'bottom top', scrub: true } }); }
  const fin = $('.fin-toque');
  if (fin) gsap.fromTo(fin, { y: 50, rotate: -6 }, { y: -20, rotate: 3, ease: 'none', scrollTrigger: { trigger: '.fin-appel', start: 'top bottom', end: 'bottom top', scrub: true } });
  ST.sort(); ST.refresh();
}

/* ---------- Intro : la toque se monte, puis file vers l'objet de la page ---------- */
function jouerIntro() {
  if (!gsap) return null;
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.fromTo('.ouverture-logo', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.35 }, 0.05)
    .fromTo('.ouverture-ligne', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0.2)
    .fromTo('.intro-quartier', { opacity: 0, y: 60, scaleY: 0.2, rotate: (i) => (i - 1) * 18 }, { opacity: 1, y: 0, scaleY: 1, rotate: 0, duration: 0.5, stagger: 0.09, ease: 'back.out(1.5)' }, 0.1)
    .fromTo('.intro-couture', { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.5)
    .fromTo('.intro-visiere', { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.3 }, 0.55)
    .fromTo('.intro-bouton', { opacity: 0, scale: 0, transformOrigin: '50% 50%' }, { opacity: 1, scale: 1, duration: 0.25, ease: 'back.out(3)' }, 0.62)
    .fromTo('.intro-etoile', { opacity: 0, scale: 0 }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.07, ease: 'back.out(3)' }, 0.68)
    .to('.ouverture-logo, .ouverture-ligne', { opacity: 0, duration: 0.25 }, 0.95);
  versObjet(tl, { a: 1.05, duree: 0.5, ouverture: 0.8 });
  arrivee(tl, 1.55);
  return tl;
}
/* Arrivée du premier écran : depuis l'intro (dans sa timeline) ou pendant que le voile se retire. */
function arrivee(tl, t0 = 0.15) {
  if (!gsap) return;
  const t = tl || gsap.timeline();
  if ($('.hero-ligne')) {
    t.set('.hero-titre', { opacity: 1 }, t0);
    t.fromTo('.hero-ligne', { yPercent: 135 }, { yPercent: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, t0)
      .fromTo('.hero-sur, .hero-intro, .hero-actions, .hero-info, .hero-choix', { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.07 }, t0 + 0.1);
  }
  pages.arrivee?.(t, t0);
}

demarrer({
  preparer() {
    for (const el of $$('[data-module="panier-en-tiroir"]')) initPanier(el);
    statuts(); setInterval(statuts, 60000);
    toqueOuverture();
    configurateur();
    defilement();
    try { pages.preparer?.(); } catch (e) { console.warn('[pages]', e); }
  },
  jouer: jouerIntro,
  etatFinal() {
    if (!gsap) return;
    gsap.set('.hero-ligne', { yPercent: 0 }); gsap.set('.hero-titre', { opacity: 1 });
    gsap.set('.hero-sur, .hero-intro, .hero-actions, .hero-info, .hero-choix', { y: 0, opacity: 1 });
    pages.etatFinal?.();
  },
  arrivee() { arrivee(null, 0.15); },
});
void quand; void souris;
