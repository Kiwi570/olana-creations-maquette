/* Parcours propres à Olana Créations (v2 : ajout du configurateur sans quitter l'accueil, forfait de port, devis repris,
   gammes selon l'univers, nuancier de la fiche, loupe) : configurateur (prix réel du catalogue), estimateur des clubs (total = quantité × prix),
   filtres et recherche de la boutique (adresse mise à jour, rien de vide), fiche produit et panier (ajout, deux onglets,
   donnée abîmée). */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  const { ctx, page } = await contexte({ taille: T('390×844') });
  try {
    /* Configurateur : 6 QUARTIERS en Olana coûte 43 €, en Tradition 46,50 € ; 4 QUARTIERS n'existe qu'en Tradition. */
    await page.goto(BASE + '/', { waitUntil: 'load' });
    await attendrePret(page);
    const lire = () => page.evaluate(() => document.querySelector('[data-config-prix]').textContent.replace(/\s/g, ' ').trim());
    await page.locator('input[name="motif"][value="6-quartiers"]').check({ force: true });
    await page.locator('input[name="gamme"][value="o"]').check({ force: true });
    await attendre(200);
    if (!/43,00/.test(await lire())) R.echec('configurateur', `6 QUARTIERS Olana affiche ${await lire()} au lieu de 43,00 €`, { page: '/', taille: '390×844' });
    await page.locator('input[name="motif"][value="4-quartiers"]').check({ force: true });
    await attendre(200);
    const gamme = await page.evaluate(() => document.querySelector('input[name="gamme"]:checked').value);
    if (gamme !== 't' || !/46,50/.test(await lire())) R.echec('configurateur', `4 QUARTIERS : gamme ${gamme}, prix ${await lire()} (attendu Tradition, 46,50 €)`, { page: '/', taille: '390×844' });
    const options = await page.evaluate(() => JSON.parse(document.querySelector('[data-config-ajouter]').dataset.options || '{}'));
    if (!options['Pièce n° 2']) R.echec('configurateur', 'la pièce n° 2 manque dans le panier pour un motif à deux couleurs', { page: '/' });
    /* v2 : « Ajouter au panier » reste sur l'accueil et remplit le panier. */
    await page.locator('[data-config-ajouter]:visible').first().click();
    await attendre(1500);
    if (new URL(page.url()).pathname !== '/') R.echec('configurateur', `l'ajout au panier quitte l'accueil (${new URL(page.url()).pathname})`, { page: '/', taille: '390×844' });
    const cfgCompte = await page.evaluate(() => document.querySelector('[data-panier-compte]')?.textContent.trim());
    if (cfgCompte !== '1') R.echec('configurateur', `compteur du panier à ${cfgCompte} après l'ajout depuis le configurateur`, { page: '/' });
    await page.evaluate(() => localStorage.removeItem('olana-panier'));

    /* Estimateur des clubs : 50 couvre-casques PISTE = 50 × 14,04 € = 702,00 €. */
    await page.goto(BASE + '/clubs-et-ecoles', { waitUntil: 'load' });
    await attendrePret(page);
    await page.selectOption('[data-estimateur] select[name="modele"]', 'ski-piste');
    await page.fill('[data-estimateur] input[name="quantite"]', '50');
    await page.dispatchEvent('[data-estimateur] input[name="quantite"]', 'input');
    await attendre(200);
    const total = await page.evaluate(() => document.querySelector('[data-estime-total]').textContent.replace(/\s/g, ' '));
    if (!/702,00/.test(total)) R.echec('estimateur', `50 × 14,04 € affiche ${total} au lieu de 702,00 €`, { page: '/clubs-et-ecoles', taille: '390×844' });
    /* v2 : « Demander ce devis » reprend 50 pièces et le projet ski dans le formulaire. */
    await page.click('[data-estime-devis]');
    await attendre(600);
    const repris = await page.evaluate(() => { const f = document.querySelector('#devis form'); return { q: f.quantite.value, ski: f.querySelector('input[name="projet"][value="ski"]').checked, p: f.precisions.value }; });
    if (repris.q !== '50' || !repris.ski || !/50/.test(repris.p)) R.echec('estimateur', `le devis ne reprend pas l'estimation (${JSON.stringify(repris)})`, { page: '/clubs-et-ecoles' });
    await page.fill('[data-estimateur] input[name="quantite"]', '5');
    await page.dispatchEvent('[data-estimateur] input[name="quantite"]', 'input');
    await attendre(200);
    const mini = await page.evaluate(() => document.querySelector('[data-estime-detail]').textContent);
    if (!/^20 ×/.test(mini.trim())) R.echec('estimateur', `5 pièces devraient être ramenées au minimum de 20 (affiché : ${mini})`, { page: '/clubs-et-ecoles' });

    /* Boutique : filtre Cyclistes = 5 articles, adresse mise à jour ; recherche sans accent « etoile » trouve les ÉTOILE. */
    await page.goto(BASE + '/boutique', { waitUntil: 'load' });
    await attendrePret(page);
    await page.click('[data-filtre-univers="cyclistes"]');
    await attendre(300);
    const visibles = await page.evaluate(() => [...document.querySelectorAll('[data-produit]')].filter((c) => !c.hidden).length);
    if (visibles !== 5) R.echec('boutique', `filtre Cyclistes : ${visibles} articles au lieu de 5`, { page: '/boutique' });
    if (!/univers=cyclistes/.test(page.url())) R.echec('boutique', 'le filtre n’est pas gardé dans l’adresse', { page: '/boutique' });
    if (await page.evaluate(() => !document.querySelector('[data-filtres-gammes]').hidden)) R.echec('boutique', 'les gammes restent affichées pour les cyclistes (une seule gamme)', { page: '/boutique' });
    await page.click('[data-filtre-univers="cavaliers"]');
    await attendre(300);
    const gammesCav = await page.evaluate(() => [...document.querySelectorAll('[data-filtre-gamme]')].filter((b) => !b.hidden && b.dataset.filtreGamme).map((b) => b.dataset.filtreGamme));
    if (gammesCav.length !== 3) R.echec('boutique', `cavaliers : gammes affichées ${gammesCav.join(', ')} (attendu Olana, Tradition, Dossards)`, { page: '/boutique' });
    await page.click('[data-filtre-univers=""]');
    await page.fill('[data-recherche]', 'etoiles');
    await attendre(300);
    const trouves = await page.evaluate(() => [...document.querySelectorAll('[data-produit]')].filter((c) => !c.hidden).map((c) => c.dataset.produit));
    if (!trouves.includes('etoile-tradition') || !trouves.includes('etoile-olana')) R.echec('boutique', `recherche « etoiles » : ${trouves.join(', ') || 'rien'}`, { page: '/boutique' });

    /* Fiche et panier : ajout depuis la fiche, compteur à jour, même panier dans un second onglet, donnée abîmée sans blocage. */
    await page.goto(BASE + '/boutique?modele=couvre-casque-abeille', { waitUntil: 'load' });
    await attendrePret(page);
    await attendre(400);
    const ouverte = await page.evaluate(() => document.querySelector('[data-fiche]').open);
    if (!ouverte) R.echec('fiche', 'le lien ?modele= n’ouvre pas la fiche', { page: '/boutique?modele=couvre-casque-abeille' });
    else {
      await page.click('[data-fiche-ajouter]');
      await attendre(800);
      const compte = await page.evaluate(() => document.querySelector('[data-panier-compte]').textContent.trim());
      if (compte !== '1') R.echec('panier', `compteur à ${compte} après un ajout`, { page: '/boutique' });
      /* v2 : pas de frais de port inventés, textes des lecteurs d'écran cachés. */
      await page.locator('.entete-panier').first().click();
      await attendre(700);
      const tiroir = await page.evaluate(() => { const t = document.querySelector('[data-panier-tiroir]'); const sr = t.querySelector('.socle-sr'); return { texte: t.innerText, sr: sr ? sr.getBoundingClientRect().width : 0 }; });
      if (/6,50/.test(tiroir.texte) || !/Forfait selon poids et destination/.test(tiroir.texte)) R.echec('panier', 'le panier affiche des frais de port chiffrés au lieu du forfait selon poids et destination', { page: '/boutique' });
      if (tiroir.sr > 2) R.echec('panier', `un texte réservé aux lecteurs d'écran est visible (${tiroir.sr} px)`, { page: '/boutique' });
      await page.keyboard.press('Escape');
      await attendre(300);
      const autre = await ctx.newPage();
      await autre.goto(BASE + '/contact', { waitUntil: 'load' });
      await attendrePret(autre);
      const c2 = await autre.evaluate(() => document.querySelector('[data-panier-compte]').textContent.trim());
      if (c2 !== '1') R.echec('panier', `second onglet : compteur à ${c2}`, { page: '/contact' });
      await autre.evaluate(() => localStorage.setItem('olana-panier', '{abîmé'));
      await autre.reload({ waitUntil: 'load' });
      if ((await attendrePret(autre)) === 'jamais-pret') R.echec('panier', 'une donnée abîmée bloque le site', { page: '/contact' });
      await autre.close();
    }
    /* v2 : fiche d'une toque en pastilles du nuancier, légende à jour ; loupe de l'en-tête qui active la recherche. */
    await page.goto(BASE + '/boutique?modele=flex-star-tradition', { waitUntil: 'load' });
    await attendrePret(page);
    await attendre(500);
    const pastilles = await page.evaluate(() => document.querySelectorAll('[data-fiche] .fiche-nuancier input[type="radio"]').length);
    if (pastilles < 30) R.echec('fiche', `nuancier de la fiche : ${pastilles} pastilles`, { page: '/boutique?modele=flex-star-tradition' });
    else {
      await page.locator('[data-fiche] .fiche-nuancier').first().locator('label[title^="Bleu turquoise"]').click();
      await attendre(200);
      const legende = await page.evaluate(() => document.querySelector('[data-fiche] [data-nuance-choisie]').textContent);
      if (legende !== 'Bleu turquoise') R.echec('fiche', `la légende du nuancier affiche « ${legende} » après le choix Bleu turquoise`, { page: '/boutique' });
    }
    await page.goto(BASE + '/contact', { waitUntil: 'load' });
    await attendrePret(page);
    await page.goto(BASE + '/boutique#recherche', { waitUntil: 'load' });
    await attendrePret(page);
    await attendre(1200);
    if (!(await page.evaluate(() => document.activeElement?.matches('[data-recherche]')))) R.echec('boutique', 'la loupe de l’en-tête n’active pas le champ de recherche', { page: '/boutique#recherche' });
  } finally { await ctx.close(); }
}
