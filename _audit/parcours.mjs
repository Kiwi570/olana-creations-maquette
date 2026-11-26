/* Parcours propres à Olana Créations : configurateur (prix réel du catalogue), estimateur des clubs (total = quantité × prix),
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

    /* Estimateur des clubs : 50 couvre-casques PISTE = 50 × 14,04 € = 702,00 €. */
    await page.goto(BASE + '/clubs-et-ecoles', { waitUntil: 'load' });
    await attendrePret(page);
    await page.selectOption('[data-estimateur] select[name="modele"]', 'ski-piste');
    await page.fill('[data-estimateur] input[name="quantite"]', '50');
    await page.dispatchEvent('[data-estimateur] input[name="quantite"]', 'input');
    await attendre(200);
    const total = await page.evaluate(() => document.querySelector('[data-estime-total]').textContent.replace(/\s/g, ' '));
    if (!/702,00/.test(total)) R.echec('estimateur', `50 × 14,04 € affiche ${total} au lieu de 702,00 €`, { page: '/clubs-et-ecoles', taille: '390×844' });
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
  } finally { await ctx.close(); }
}
