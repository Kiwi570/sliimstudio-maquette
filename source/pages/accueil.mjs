/* Accueil de Sliim Studio. Plan : ouverture épinglée (Cuban et Ciara épinglés comme des pièces de patron),
   manifeste, LE MOMENT « Pièce par pièce » (le patron se monte et devient la pièce portée), la boutique Elle / Lui,
   Dehors (la série photo), l'encart retouche, l'appel final. */
import { html, brut, img, carte, prix } from '../gabarits/outils.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'ouv-cuban-1320.webp' };

/* Pièces de patron (repère 600 × 800) : chaque pièce part dispersée (dx, dy, r) et vient se poser. */
const PATRONS = {
  sabrina: [
    { n: 'Devant', d: 'M222 262 Q300 300 378 262 L436 640 Q300 668 164 640 Z' },
    { n: 'Manche', d: 'M222 268 L150 292 Q104 380 112 474 L168 486 Q190 390 222 336 Z' },
    { n: 'Manche', d: 'M378 268 L450 292 Q496 380 488 474 L432 486 Q410 390 378 336 Z' },
    { n: 'Poignet', d: 'M110 480 L168 492 L163 520 L105 508 Z' },
    { n: 'Poignet', d: 'M490 480 L432 492 L437 520 L495 508 Z' },
    { n: 'Col marin', d: 'M226 236 L374 236 L366 338 L300 296 L234 338 Z' },
    { n: 'Patte', d: 'M291 302 L309 302 L309 470 L291 470 Z' },
  ],
  ciara: [
    { n: 'Ceinture tressée', d: 'M196 236 L404 236 L404 276 L196 276 Z' },
    { n: 'Fond de jupe', d: 'M200 278 L400 278 L426 412 L174 412 Z' },
    { n: 'Volant', d: 'M178 380 Q300 404 424 372 L452 472 Q300 506 150 478 Z' },
    { n: 'Volant', d: 'M156 466 Q300 498 446 458 L478 566 Q300 604 126 574 Z' },
    { n: 'Volant', d: 'M136 560 Q300 596 470 552 L496 640 Q300 684 114 652 Z' },
  ],
  cuban: [
    { n: 'Devant', d: 'M206 160 L296 170 L296 396 L192 396 Z' },
    { n: 'Devant', d: 'M394 160 L304 170 L304 396 L408 396 Z' },
    { n: 'Manche', d: 'M206 164 L134 198 L156 276 L210 256 Z' },
    { n: 'Manche', d: 'M394 164 L466 198 L444 276 L390 256 Z' },
    { n: 'Poche', d: 'M222 226 L270 226 L270 274 L222 274 Z' },
    { n: 'Ceinture', d: 'M206 410 L394 410 L394 438 L206 438 Z' },
    { n: 'Jambe', d: 'M206 440 L296 440 L288 716 L196 716 Z' },
    { n: 'Jambe', d: 'M394 440 L304 440 L312 716 L404 716 Z' },
  ],
};
/* Étiquettes posées sur la photo : côté (g ou d) et hauteur en %. Textes tirés des fiches du site actuel. */
const ETIQUETTES = {
  sabrina: [['g', 47, 20, 'Col façon marin'], ['g', 35, 36, 'Manches légèrement bouffantes'], ['d', 50, 33, 'Patte de boutonnage'], ['d', 65, 47, 'Poignets resserrés'], ['d', 56, 56, 'Broderie anglaise, 100 % coton']],
  ciara: [['d', 50, 43, 'Taille haute, ceinture tressée'], ['g', 31, 50, 'Découpe asymétrique'], ['d', 63, 56, 'Volants superposés'], ['g', 45, 61, '100 % coton']],
  cuban: [['d', 56, 24, 'Chemise oversize, col ouvert'], ['g', 39, 34, 'Poche imprimée du logo'], ['d', 71, 37, 'Manches courtes'], ['g', 51, 46, 'Taille élastique à cordon'], ['d', 60, 75, 'Lin et coton respirant']],
};
/* Deuxième face : une autre pose de la pièce (aucune n'est inventée). */
const DOS = { sabrina: ['sabrina-pas', 'momentTournerMouvement'], ciara: ['ciara-dos', 'momentTournerDos'], cuban: ['dehors-cuban-canal', 'momentTournerDehors'] };
const ETAPES = ['sabrina', 'ciara', 'cuban'];
const PHOTO = { sabrina: 'sabrina-face', ciara: 'ciara-face', cuban: 'cuban-face' };

/* Dispersion fixe (pas de hasard : même page à chaque génération). */
const disperse = (k, j) => {
  const a = (k * 3 + j * 7) % 11;
  return { dx: Math.round(Math.cos(a * 1.7 + j) * (150 + (j % 3) * 50)), dy: Math.round(Math.sin(a * 2.3 + j) * (180 + (j % 2) * 60)), r: ((a * 37 + j * 23) % 120) - 60 };
};

export default (c) => {
  const pieces = c.donnees.boutique.pieces;
  const P = (id) => pieces.find((p) => p.id === id);
  return html`
<section class="ouv ecran" id="debut">
  <div class="ouv-texte">
    <p class="surtitre" data-anime="gsap">${c.t('accueil.surtitre')}</p>
    <h1 class="ouv-titre" data-anime="gsap"><span class="ouv-ligne">${c.t('accueil.titre1')}</span><span class="ouv-ligne">${c.t('accueil.titre2')}<svg class="ouv-surpiqure" viewBox="0 0 400 16" preserveAspectRatio="none" aria-hidden="true"><path d="M4 9 H396" pathLength="100"/></svg></span></h1>
    <p class="ouv-intro" data-anime="gsap">${c.t('accueil.texte')}</p>
    <p class="ouv-actions" data-anime="gsap">
      ${c.lien('boutique', { classe: 'bouton', texte: c.t('accueil.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('retouches', { classe: 'lien-fleche masque-ecran-bas', texte: c.t('accueil.action2') })}
    </p>
    <p class="ouv-info" data-info-cle data-anime="gsap">${c.t('accueil.info')}</p>
  </div>
  <div class="ouv-planche">
    <div class="ouv-piece ouv-piece--grande" data-iris-centre>
      ${img(c, 'ouv-cuban', { ratio: '3 / 4', priorite: true, sizes: '(max-width: 760px) 70vw, 34vw' })}
      <span class="couture" aria-hidden="true"></span>
      <span class="epingle epingle--1" data-effet="epingles" aria-hidden="true"></span><span class="epingle epingle--2" aria-hidden="true"></span>
    </div>
    <div class="ouv-piece ouv-piece--petite" data-effet="balancier">
      <span class="ouv-fil" aria-hidden="true"></span>
      ${img(c, 'ouv-ciara', { ratio: '4 / 5', priorite: true, sizes: '(max-width: 760px) 40vw, 18vw' })}
      <span class="couture" aria-hidden="true"></span>
      <span class="epingle epingle--3" aria-hidden="true"></span>
    </div>
  </div>
</section>

<section class="manifeste" id="manifeste">
  <div class="manifeste-texte conteneur">
    <p class="surtitre">${c.t('accueil.manifesteSurtitre')}</p>
    <p class="manifeste-citation"><span>${c.t('accueil.manifesteCitation1')}</span> <span>${c.t('accueil.manifesteCitation2')}</span><svg class="manifeste-points" data-effet="surpiqure" viewBox="0 0 600 20" preserveAspectRatio="none" aria-hidden="true"><path d="M4 10 H596" pathLength="100"/></svg></p>
    <p class="manifeste-corps" data-anime="mots">${c.t('accueil.manifeste')}</p>
    <p>${c.lien('atelier', { classe: 'lien-fleche', texte: c.t('accueil.manifesteLien') })}</p>
  </div>
  <div class="manifeste-bande">
    ${img(c, 'naida-mouvement', { classe: 'manifeste-photo', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <a class="manifeste-etiquette" href="${c.url('boutique', 'naida')}" data-libelle="${c.libelle('boutique')}"><span class="etiquette-oeillet" aria-hidden="true"></span><span>Naïda</span> <strong data-prix>85 €</strong></a>
  </div>
</section>

<section class="moment" id="piece-par-piece" data-moment data-scene data-entete-cache>
  <div class="moment-collant" data-collant>
    <div class="moment-tete">
      <p class="surtitre">${c.t('accueil.momentSurtitre')}</p>
      <h2 class="moment-titre">${c.t('accueil.momentTitre')}</h2>
      <p class="moment-intro">${c.t('accueil.momentTexte')}</p>
      <div class="moment-onglets" role="group" aria-label="${c.s('accueil.momentOnglets')}">${ETAPES.map((k, i) => html`<button type="button" class="moment-onglet" data-onglet="${i}">${P(k).nom}</button>`)}</div>
    </div>
    <div class="moment-fiche">
      <div class="moment-etapes">
        ${ETAPES.map((k, i) => { const p = P(k); return html`<article class="moment-etape" data-etape="${i}">
          <p class="moment-type">${p.type} · ${p.genre === 'elle' ? c.t('accueil.filtreElle') : c.t('accueil.filtreLui')}</p>
          <h3>${p.nom} <span class="moment-prix" data-prix>${prix(p.prix)}</span></h3>
          <p class="moment-resume">${p.resume}</p>
          <p class="moment-matiere">${p.matiere}</p>
          <ul class="visuellement-cache">${p.details.map((d) => html`<li>${d}</li>`)}</ul>
          <p class="moment-actions"><button type="button" class="bouton" data-ajout="${p.id}">${c.t('commun.ajouter')}</button>${c.lien('boutique', { ancre: p.id, classe: 'lien-fleche', texte: c.t('accueil.momentVoir') })}</p>
        </article>`; })}
      </div>
    </div>
    <div class="moment-table">
      <div class="moment-planche" data-survol="incline" data-survol-force="3">
        ${ETAPES.map((k, i) => html`<div class="moment-photo" data-photo="${i}"${i === 0 ? brut(' data-effet="patron"') : ''}>
          <div class="moment-flip">
            <div class="moment-face moment-face--avant">${img(c, PHOTO[k], { ratio: '2 / 3', alt: '', sizes: '(max-width: 760px) 70vw, 40vw' })}</div>
            <div class="moment-face moment-face--dos" data-face="dos">${img(c, DOS[k][0], { ratio: '2 / 3', alt: '', sizes: '(max-width: 760px) 70vw, 40vw' })}</div>
          </div>
        </div>`)}
        <span class="moment-indice">${c.t('accueil.momentIndice')}<span aria-hidden="true">↓</span></span>
        <svg class="moment-patron" viewBox="0 0 600 800" aria-hidden="true">
          ${ETAPES.map((k, i) => html`<g class="patron" data-patron="${i}">${PATRONS[k].map((pc, j) => { const s = disperse(i + 1, j); return html`<g class="piece-patron" data-dx="${s.dx}" data-dy="${s.dy}" data-r="${s.r}"><path class="piece-fond" d="${pc.d}"/><path class="piece-couture" d="${pc.d}"/><path class="piece-fil" d="${pc.d}" pathLength="100"/></g>`; })}</g>`)}
        </svg>
        ${ETAPES.map((k, i) => html`<div class="moment-etiquettes" data-etiquettes="${i}">${ETIQUETTES[k].map(([cote, x, y, t]) => html`<span class="pastille-pos pastille-pos--${cote}" style="--x:${x}%;--y:${y}%"><button type="button" class="moment-etiquette" data-x="${x}" data-y="${y}" aria-pressed="false" aria-label="${t} : ${c.s('accueil.momentLoupe')}"><span class="pastille-point" aria-hidden="true"></span><span class="pastille-texte">${t}</span></button></span>`)}
          <button type="button" class="moment-tourner" data-tourner aria-pressed="false" data-libelle-avant="${c.s(`accueil.${DOS[k][1]}`)}" data-libelle-dos="${c.s('accueil.momentRevenir')}"><span aria-hidden="true">↻</span> <span data-tourner-texte>${c.t(`accueil.${DOS[k][1]}`)}</span></button>
        </div>`)}
      </div>
    </div>
  </div>
</section>

<section class="collection" id="collection">
  <div class="conteneur">
    <div class="collection-tete">
      <div>
        <p class="surtitre">${c.t('accueil.collectionSurtitre')}</p>
        <h2 data-anime="lignes">${c.t('accueil.collectionTitre')}</h2>
        <p>${c.t('accueil.collectionTexte')}</p>
      </div>
      <div class="filtres" role="group" aria-label="${c.s('boutique.filtres')}">
        <button type="button" class="filtre" data-filtre="tout" aria-pressed="true">${c.t('accueil.filtreTout')}</button>
        <button type="button" class="filtre" data-filtre="elle" aria-pressed="false">${c.t('accueil.filtreElle')}</button>
        <button type="button" class="filtre" data-filtre="lui" aria-pressed="false">${c.t('accueil.filtreLui')}</button>
      </div>
    </div>
    <div class="grille-pieces" data-anime="cascade" data-grille>
      ${pieces.map((p, i) => carte(c, p, { i }))}
    </div>
    <p class="collection-pied">${c.lien('boutique', { classe: 'bouton bouton--contour', texte: c.t('accueil.collectionLien') })}</p>
  </div>
</section>

<section class="dehors" id="dehors">
  <div class="conteneur dehors-tete">
    <p class="surtitre">${c.t('accueil.dehorsSurtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.dehorsTitre')}</h2>
    <p>${c.t('accueil.dehorsTexte')}</p>
  </div>
  <div class="dehors-rangee" data-effet="tirages" data-galerie>
    ${[['dehors-ciara-champ', 'ciara'], ['dehors-creme-mur', 'e-quality'], ['dehors-cuban-champ', 'cuban'], ['dehors-sabrina-portrait', 'sabrina'], ['dehors-ciara-porte', 'ciara'], ['dehors-cuban-ponton', 'cuban'], ['dehors-dos-logo', 'e-quality'], ['dehors-eliann-drap', 'eliann']].map(([n, id], i) => { const p = P(id); return html`<figure class="tirage" style="--i:${i}">${img(c, n, { ratio: i % 3 === 1 ? '4 / 5' : '3 / 4', sizes: '(max-width: 760px) 60vw, 22vw' })}<figcaption class="tirage-legende">${p.nom} <span>${prix(p.prix)}</span></figcaption></figure>`; })}
  </div>
</section>

<section class="encart-retouche" id="retouche">
  <div class="encart-media">
    ${img(c, 'grok/retouche', { sizes: '(max-width: 760px) 100vw, 55vw', ratio: '16 / 10' })}
  </div>
  <div class="encart-texte">
    <p class="surtitre">${c.t('accueil.retoucheSurtitre')}</p>
    <h2 data-anime="lignes">${c.t('accueil.retoucheTitre')}</h2>
    <div class="coupe" aria-hidden="true"><span class="coupe-ligne"></span><svg class="coupe-ciseaux" data-effet="ciseaux" viewBox="0 0 64 40"><g class="lame lame-haut"><path d="M30 20 L62 12 L62 16 Z"/><circle cx="14" cy="10" r="8"/></g><g class="lame lame-bas"><path d="M30 20 L62 28 L62 24 Z"/><circle cx="14" cy="30" r="8"/></g></svg></div>
    <p>${c.t('accueil.retoucheTexte')}</p>
    <p class="encart-info"><strong>${c.t('accueil.retoucheInfo')}</strong></p>
    <p>${c.lien('retouches', { classe: 'bouton', texte: c.t('accueil.retoucheAction') })}</p>
  </div>
</section>

<section class="appel" id="suivre">
  <div class="conteneur appel-grille">
    <svg class="lacet" viewBox="0 0 120 300" aria-hidden="true">
      ${[0, 1, 2, 3, 4].map((i) => html`<circle class="oeillet" cx="30" cy="${40 + i * 55}" r="13"/><circle class="oeillet" cx="90" cy="${40 + i * 55}" r="13"/>`)}
      <path class="lacet-trait" data-effet="lacet" pathLength="100" d="M30 40 L90 95 L30 150 L90 205 L30 260 M90 40 L30 95 L90 150 L30 205 L90 260"/>
    </svg>
    <div>
      <p class="surtitre">${c.t('accueil.appelSurtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.appelTitre')}</h2>
      <p>${c.t('accueil.appelTexte')}</p>
      <p class="appel-actions">${c.site.contact.instagram.map((i, n) => html`<a class="bouton${n ? ' bouton--contour' : ''}" href="${i.url}" target="_blank" rel="noopener">Instagram ${i.nom}</a>`)}</p>
    </div>
  </div>
</section>
`;
};
