/* Parcours propres à Sliim : panier (total, deux onglets, donnée abîmée), filtres de la boutique gardés dans l'adresse,
   fiche ouverte par l'ancre, demande de retouche en trois étapes (pas de double envoi). */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  const { ctx, page } = await contexte({ taille: T('390×844') });
  try {
    /* Panier : deux ajouts, total juste, même compte dans un second onglet. */
    await page.goto(BASE + '/boutique', { waitUntil: 'load' });
    await attendrePret(page);
    await page.evaluate(() => localStorage.removeItem('sliim-panier'));
    await page.reload({ waitUntil: 'load' }); await attendrePret(page);
    await page.locator('.carte-piece[data-piece="sabrina"] [data-ajout]').click();
    await attendre(900);
    await page.locator('.carte-piece[data-piece="cuban"] [data-ajout]').click();
    await attendre(900);
    const etat = await page.evaluate(() => ({ compte: document.querySelector('[data-panier-compte]').textContent.trim(), total: document.querySelector('[data-panier-total]').textContent.replace(/\s/g, '') }));
    if (etat.compte !== '2') R.echec('panier', `compte ${etat.compte} au lieu de 2`, { page: '/boutique', taille: '390×844' });
    if (etat.total !== '190€') R.echec('panier', `total ${etat.total} au lieu de 190 €`, { page: '/boutique', taille: '390×844' });
    const autre = await ctx.newPage();
    await autre.goto(BASE + '/contact', { waitUntil: 'load' }); await attendrePret(autre);
    const c2 = await autre.evaluate(() => document.querySelector('[data-panier-compte]').textContent.trim());
    if (c2 !== '2') R.echec('panier', `second onglet : compte ${c2} au lieu de 2`, { page: '/contact', taille: '390×844' });
    await autre.close();
    /* Donnée abîmée : nettoyée sans bloquer. */
    await page.evaluate(() => localStorage.setItem('sliim-panier', '{abîmé'));
    await page.reload({ waitUntil: 'load' });
    if ((await attendrePret(page)) === 'jamais-pret') R.echec('panier', 'une donnée abîmée bloque le site', { page: '/boutique' });
    const c3 = await page.evaluate(() => document.querySelector('[data-panier-compte]').textContent.trim());
    if (c3 !== '0') R.echec('panier', `donnée abîmée non nettoyée (compte ${c3})`, { page: '/boutique' });

    /* Filtres gardés dans l'adresse. */
    await page.goto(BASE + '/boutique?genre=lui', { waitUntil: 'load' }); await attendrePret(page);
    const vis = await page.evaluate(() => [...document.querySelectorAll('.boutique-liste .carte-piece')].filter((c) => !c.hidden).map((c) => c.dataset.piece));
    if (vis.join(',') !== 'cuban,e-quality') R.echec('filtres', `?genre=lui montre ${vis.join(', ')}`, { page: '/boutique?genre=lui' });

    /* Fiche ouverte par l'ancre, fermée par Échap. */
    await page.goto(BASE + '/boutique#naida', { waitUntil: 'load' }); await attendrePret(page); await attendre(600);
    const ouverte = await page.evaluate(() => document.getElementById('naida').classList.contains('ouverte'));
    if (!ouverte) R.echec('fiche', 'boutique#naida n’ouvre pas la fiche', { page: '/boutique#naida' });
    await page.keyboard.press('Escape'); await attendre(300);
    const fermee = await page.evaluate(() => !document.getElementById('naida').classList.contains('ouverte'));
    if (!fermee) R.echec('fiche', 'Échap ne ferme pas la fiche', { page: '/boutique#naida' });

    /* Demande de retouche : étape 1 bloquée sans choix, puis envoi unique. */
    await page.goto(BASE + '/retouches', { waitUntil: 'load' }); await attendrePret(page);
    await page.locator('[data-d-etape="1"] [data-d-suivant]').click(); await attendre(200);
    const bloque = await page.evaluate(() => !document.querySelector('[data-d-etape="1"]').hidden && !!document.querySelector('.champ-erreur'));
    if (!bloque) R.echec('retouche', 'l’étape 1 passe sans vêtement choisi', { page: '/retouches' });
    await page.locator('.puce').first().click();
    await page.locator('[data-d-etape="1"] [data-d-suivant]').click(); await attendre(500);
    await page.fill('#d-retouche', 'Raccourcir de 3 cm');
    await page.locator('[data-d-etape="2"] [data-d-suivant]').click(); await attendre(500);
    await page.fill('#d-nom', 'Essai'); await page.fill('#d-email', 'essai@exemple.fr');
    await page.locator('[data-d-etape="3"] [type="submit"]').click(); await attendre(300);
    const fin = await page.evaluate(() => ({ msg: document.querySelector('[data-demande] [data-message-envoi]').textContent, off: document.querySelector('[data-d-etape="3"] [type="submit"]').disabled }));
    if (!fin.msg || !fin.off) R.echec('retouche', 'envoi simulé sans message ou bouton encore actif', { page: '/retouches' });
  } finally { await ctx.close(); }
}
