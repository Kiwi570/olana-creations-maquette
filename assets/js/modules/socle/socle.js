/* Pont entre les modules de la bibliothèque et le socle du site : mêmes GSAP, ScrollTrigger et SplitText (chargés par la page),
   même défilement (celui du socle du site), mêmes mesures (--entete-h, --barres-h tenues par le socle). Aucun chargement ici. */
const html = document.documentElement;
let attente = 0;
function rafraichir() {
  cancelAnimationFrame(attente);
  attente = requestAnimationFrame(() => window.ScrollTrigger?.refresh());
}
function boucle(el, fn) {
  let visible = false, id = 0, avant = 0, fini = false;
  const tour = (t) => { if (!visible || fini || document.hidden) { id = 0; return; } const dt = avant ? Math.min(64, t - avant) : 16; avant = t; fn(t, dt); id = requestAnimationFrame(tour); };
  const relancer = () => { if (!id && visible && !document.hidden && !fini) { avant = 0; id = requestAnimationFrame(tour); } };
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; relancer(); }, { rootMargin: '100px' });
  io.observe(el);
  document.addEventListener('visibilitychange', relancer);
  return { arreter() { fini = true; io.disconnect(); cancelAnimationFrame(id); document.removeEventListener('visibilitychange', relancer); } };
}
export const socle = {
  gsap: null, ScrollTrigger: null, SplitText: null, Flip: null, OGL: null, lenis: null,
  get calme() { return false; },
  get souris() { return matchMedia('(hover: hover) and (pointer: fine)').matches; },
  get telephone() { return innerWidth < 700; },
  webgl() { if (/[?&]sanswebgl\b/.test(location.search)) return false; try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } },
  rafraichir, boucle, mesurer() {},
};
export async function pret() {
  const g = window.gsap || null;
  socle.gsap = g;
  if (g && window.ScrollTrigger) { g.registerPlugin(window.ScrollTrigger); socle.ScrollTrigger = window.ScrollTrigger; }
  if (g && window.SplitText) { g.registerPlugin(window.SplitText); socle.SplitText = window.SplitText; }
  return socle;
}
void html;
