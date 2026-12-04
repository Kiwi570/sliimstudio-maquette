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
<link rel="stylesheet" href="${c.asset('css/site.css')}">
<link rel="modulepreload" href="${c.asset('js/site.js')}">
<link rel="modulepreload" href="${c.asset('js/socle/index.js')}">
<script src="/assets/vendor/gsap.min.js" defer></script>
<script src="/assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="/assets/vendor/SplitText.min.js" defer></script>
<script type="module" src="${c.asset('js/site.js')}"></script>
<meta name="theme-color" content="${c.site.couleurs.theme || c.site.couleurs.fond}">
<link rel="icon" href="/assets/images/favicon.png" type="image/png">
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
    <a class="entete-logo" href="${c.url('accueil')}" aria-label="${c.site.nom}" data-libelle="${c.libelle('accueil')}"${c.page.cle === 'accueil' ? brut(' aria-current="page"') : ''}>
      <img src="/assets/images/logo-encre.png" alt="" width="360" height="188">
    </a>
    <nav data-nav aria-label="${c.s('commun.navigation')}">
      <ul>${navigation(c).filter((k) => k !== 'accueil').map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    <div class="entete-actions">
      ${autreLangue.map((a) => html`<a class="entete-langue" href="${a.url}" hreflang="${a.l}" lang="${a.l}" data-langue="${a.l}" aria-label="${c.s('commun.langueAutre')}">${a.l}</a>`)}
      <button type="button" class="bouton panier-bouton" data-panier-ouvrir aria-controls="panier" aria-expanded="false"><span>${c.t('commun.panier')}</span> <span class="panier-compte" data-panier-compte>0</span></button>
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
  <p class="menu-contact"><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
  <p class="menu-contact">${c.site.contact.instagram.map((i) => html`<a href="${i.url}" target="_blank" rel="noopener">${i.nom}</a> `)}</p>
  ${autreLangue.map((a) => html`<p><a class="entete-langue" href="${a.url}" hreflang="${a.l}" lang="${a.l}" data-langue="${a.l}">${c.s('commun.langueAutre')}</a></p>`)}
</div>`;
}

function pied(c) {
  return html`<footer class="pied" id="pied" data-masque-barre>
  <div class="conteneur pied-haut">
    <img class="pied-logo" src="/assets/images/logo-ecru.png" alt="Sliim" width="360" height="188" loading="lazy">
    <form class="pied-lettre" data-formulaire novalidate>
      <p class="pied-titre">${c.t('commun.newsletterTitre')}</p>
      <p>${c.t('commun.newsletterTexte')}</p>
      <div class="pied-champ"><label for="lettre-email" class="visuellement-cache">${c.t('commun.newsletterChamp')}</label><input id="lettre-email" name="email" type="email" required autocomplete="email" placeholder="${c.s('commun.newsletterChamp')}"><button class="bouton" type="submit">${c.t('commun.newsletterBouton')}</button></div>
      <p class="pied-note" data-message-envoi aria-live="polite"></p>
    </form>
  </div>
  <div class="conteneur pied-grille">
    <nav aria-label="${c.s('commun.sommaire')}">
      <p class="pied-titre">${c.t('commun.sommaire')}</p>
      <ul>${navigation(c).map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    <div>
      <p class="pied-titre">${c.t('commun.ecrire')}</p>
      <p><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a><br>${c.site.contact.ville}</p>
    </div>
    <div>
      <p class="pied-titre">${c.t('commun.suivre')}</p>
      <ul>${c.site.contact.instagram.map((i) => html`<li><a href="${i.url}" target="_blank" rel="noopener">Instagram ${i.nom}</a></li>`)}<li><a href="#haut" data-sans-transition>${c.t('commun.retourHaut')}</a></li></ul>
    </div>
  </div>
  <div class="conteneur pied-bas"><p>${c.t('commun.mentions')}</p><p>${c.t('commun.maquette')} © Sliim</p></div>
</footer>`;
}

function barre(c) {
  return html`<div data-barre-fixe>
  ${c.page.cle === 'boutique' ? html`<a class="bouton bouton--contour" href="${c.url('retouches')}" data-libelle="${c.libelle('retouches')}">${c.libelle('retouches')}</a>` : html`<a class="bouton bouton--contour" href="${c.url('boutique')}" data-libelle="${c.libelle('boutique')}">${c.t('commun.actionEntete')}</a>`}
  <button type="button" class="bouton" data-panier-ouvrir aria-controls="panier" aria-expanded="false">${c.t('commun.panier')} <span class="panier-compte" data-panier-compte>0</span></button>
</div>`;
}

function panier(c) {
  return html`<div class="panier" id="panier" data-panier data-recouvrement role="dialog" aria-modal="true" aria-labelledby="panier-titre" hidden>
  <div class="panier-fond" data-panier-fermer></div>
  <div class="panier-volet">
    <div class="panier-tete"><h2 id="panier-titre">${c.t('commun.panier')}</h2><button type="button" class="panier-x" data-panier-fermer>${c.t('commun.fermer')}</button></div>
    <ul class="panier-liste" data-panier-liste></ul>
    <p class="panier-vide" data-panier-vide>${c.t('commun.panierVide')}</p>
    <div class="panier-pied">
      <p class="panier-total"><span>${c.t('commun.panierTotal')}</span> <strong data-panier-total>0 €</strong></p>
      <button type="button" class="bouton" data-panier-commander>${c.t('commun.panierCommander')}</button>
      <p class="panier-note" data-panier-message aria-live="polite">${c.t('commun.panierSimule')}</p>
    </div>
  </div>
</div>
<p class="visuellement-cache" aria-live="polite" data-panier-annonce></p>
<script type="application/json" id="donnees-pieces">${brut(JSON.stringify(c.donnees.boutique.pieces.map((p) => ({ id: p.id, nom: p.nom, type: p.type, prix: p.prix, image: '/assets/images/' + p.images[0] + '-480.webp' }))).replace(/</g, '\\u003c'))}</script>
<script type="application/json" id="textes-panier">${brut(JSON.stringify({ retirer: c.s('commun.panierRetirer'), ajoute: c.s('commun.panierAjoute'), merci: c.s('commun.panierMerci'), simule: c.s('commun.panierSimule'), taille: c.s('commun.taille') }))}</script>`;
}

/* Voile : sa forme (glisse, iris, vague, rideau) vient de donnees/site.json (formeVoile) ; voir assets/js/socle/voile.js. */
const FORMES_VOILE = ['glisse', 'iris', 'vague', 'rideau'];
function voile(c) {
  const forme = FORMES_VOILE.includes(c.site.formeVoile) ? c.site.formeVoile : 'glisse';
  const vagues = forme === 'vague'
    ? html`<svg class="voile-vague voile-vague--haut" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C 240 20 480 20 720 70 S 1200 130 1440 40 V 120 H 0 Z"/></svg><svg class="voile-vague voile-vague--bas" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 C 240 100 480 100 720 50 S 1200 -10 1440 80 V 0 H 0 Z"/></svg>`
    : '';
  return html`<div data-voile data-forme="${forme}" aria-hidden="true">${vagues}<div class="voile-contenu"><img src="/assets/images/logo-ecru.png" alt="" width="360" height="188"><span data-voile-libelle>${c.libelle(c.page.cle)}</span></div></div>`;
}

export function page(c, contenu) {
  return html`<!doctype html>
<html lang="${c.l}" data-v="${c.v}"${c.site.curseur ? brut(' data-curseur') : ''}>
${tete(c)}
<body id="haut">
${voile(c)}
<div class="ouverture-panneau" data-ouverture aria-hidden="true">
  <div class="ouverture-cadre"><svg class="ouverture-couture" viewBox="0 0 300 160" preserveAspectRatio="none" aria-hidden="true"><rect x="4" y="4" width="292" height="152" rx="10" pathLength="100"/></svg><img class="ouverture-logo" src="/assets/images/logo-ecru.png" alt="" width="360" height="188" data-ouverture-objet></div>
  <p class="ouverture-ligne">${c.t('commun.introLigne')}</p>
</div>
<a class="evitement" href="#contenu">${c.t('commun.evitement')}</a>
${entete(c)}
<main id="contenu" tabindex="-1"${c.page.sansAction ? brut(' data-sans-action') : ''}${c.page.sansEffet ? brut(' data-sans-effet') : ''}>
${contenu}
</main>
${pied(c)}
${barre(c)}
${panier(c)}
</body>
</html>`;
}
