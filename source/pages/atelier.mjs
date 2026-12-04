/* L'atelier ($liim) : ouverture plein cadre sur la table de coupe, trois valeurs reliées par une aiguille,
   les matières en échantillons crantés, « pièce par pièce » avec la bobine qui se dévide, ancré dans la rue, bande finale. */
import { html, img } from '../gabarits/outils.mjs';

export const page = { cle: 'atelier', fichier: 'atelier', imagePartage: 'grok/atelier-table-1280.webp' };

/* Teintes des échantillons : relevées sur les photos des pièces (pas une information du site). */
const TEINTES = { sabrina: '#F6F3EE', naida: '#A9BEE8', eliann: '#6E6E70', ciara: '#E0A21E', cuban: '#E4DACB', 'e-quality': '#EFE6D3' };

export default (c) => {
  const pieces = c.donnees.boutique.pieces;
  return html`
<section class="a-ouv ecran" id="debut">
  ${img(c, 'grok/atelier-table', { priorite: true, sizes: '100vw', classe: 'a-ouv-photo', attrs: 'data-fx="zoom" data-fx-force="10"' })}
  <div class="a-ouv-carte" data-iris-centre>
    <p class="surtitre">${c.t('atelier.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('atelier.titre')}</h1>
    <p class="masque-ecran-bas">${c.t('atelier.texte')}</p>
    <p class="a-ouv-actions">${c.lien('boutique', { classe: 'bouton', texte: c.t('atelier.action'), attrs: 'data-action-principale' })}</p>
    <p class="a-ouv-info" data-info-cle>${c.t('atelier.info')}</p>
  </div>
</section>

<section class="valeurs" id="valeurs">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('atelier.valeursTitre')}</h2>
    <div class="valeurs-fil" aria-hidden="true" data-visuel><svg viewBox="0 0 1200 40" preserveAspectRatio="none"><path class="valeurs-points" data-effet="aiguille" d="M0 20 H1200" pathLength="100"/></svg><span class="aiguille"></span></div>
    <ol class="valeurs-liste" data-anime="cascade">
      ${[1, 2, 3].map((k) => html`<li><h3>${c.t(`atelier.valeur${k}`)}</h3><p>${c.t(`atelier.valeur${k}Texte`)}</p></li>`)}
    </ol>
  </div>
</section>

<section class="matieres kraft" id="matieres">
  <div class="conteneur matieres-grille">
    ${img(c, 'grok/tissus', { ratio: '4 / 5', sizes: '(max-width: 760px) 100vw, 40vw', classe: 'matieres-photo', attrs: 'data-anime="rideau"' })}
    <div class="matieres-droite">
    <div class="matieres-tete">
      <p class="surtitre">${c.t('atelier.matieresSurtitre')}</p>
      <h2 data-anime="lignes">${c.t('atelier.matieresTitre')}</h2>
      <p>${c.t('atelier.matieresTexte')}</p>
    </div>
    <ul class="echantillons">
      ${pieces.map((p, i) => html`<li class="echantillon" style="--i:${i};--teinte:${TEINTES[p.id]}">
        <span class="echantillon-tissu" data-effet="${i === 0 ? 'cranteurs' : 'cranteurs-suite'}" aria-hidden="true"></span>
        <div><h3>${p.nom}</h3><p>${p.matiere}</p></div>
      </li>`)}
    </ul>
    </div>
  </div>
</section>

<section class="fait" id="pieces">
  <div class="conteneur fait-grille">
    ${img(c, 'grok/atelier-lieu', { ratio: '4 / 5', sizes: '(max-width: 760px) 100vw, 42vw', classe: 'fait-photo', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <div class="fait-texte">
      <svg class="bobine" viewBox="0 0 120 120" aria-hidden="true"><g class="bobine-tour" data-effet="bobine"><circle cx="60" cy="60" r="46"/><circle cx="60" cy="60" r="34"/><circle cx="60" cy="60" r="10"/><path d="M60 14 V26 M60 94 V106 M14 60 H26 M94 60 H106"/></g></svg>
      <p class="surtitre">${c.t('atelier.faitSurtitre')}</p>
      <h2 data-anime="lignes">${c.t('atelier.faitTitre')}</h2>
      <p>${c.t('atelier.faitTexte1')}</p>
      <p>${c.t('atelier.faitTexte2')}</p>
    </div>
  </div>
</section>

<section class="rue sombre" id="rue">
  <div class="conteneur">
    <p class="surtitre">${c.t('atelier.rueSurtitre')}</p>
    <h2 data-anime="lignes">${c.t('atelier.rueTitre')}</h2>
    <p class="rue-texte">${c.t('atelier.rueTexte')}</p>
    <div class="rue-portes" tabindex="0" role="region" aria-label="${c.s('atelier.rueSurtitre')}">
      ${['dehors-ciara-porte', 'dehors-noir-porte', 'dehors-creme-mur'].map((n, i) => html`<div class="rue-porte" style="--i:${i}">${img(c, n, { ratio: '3 / 4', sizes: '(max-width: 760px) 80vw, 30vw', attrs: `data-fx="parallaxe" data-fx-force="${6 + i * 3}"` })}</div>`)}
    </div>
  </div>
</section>

<section class="bande kraft" id="fin" data-sans-visuel>
  <div class="conteneur bande-grille">
    <h2 data-anime="lignes">${c.t('atelier.appelTitre')}</h2>
    <p>${c.lien('boutique', { classe: 'bouton', texte: c.t('atelier.appelAction') })}</p>
  </div>
</section>
`;
};
