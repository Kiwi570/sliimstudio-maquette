/* Boutique : ouverture « le portant » (les six pièces sur leurs cintres), filtres Elle / Lui et tri gardés dans l'adresse,
   cartes à étiquette, fiche en tiroir (photos, matière, coupe, taille, ajout au panier), encart retouche. */
import { html, brut, img, carte, prix } from '../gabarits/outils.mjs';

export const page = { cle: 'boutique', fichier: 'boutique', imagePartage: 'sabrina-face-960.webp' };

const PORTANT = { sabrina: 'sabrina-pose', naida: 'naida-profil', eliann: 'eliann-sac', ciara: 'ciara-dos', cuban: 'dehors-cuban-canal', 'e-quality': 'equality-dos' };

export default (c) => {
  const pieces = c.donnees.boutique.pieces;
  return html`
<section class="b-ouv" id="debut">
  <div class="conteneur b-ouv-texte">
    <p class="surtitre">${c.t('boutique.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('boutique.titre')}</h1>
    <p class="b-ouv-intro">${c.t('boutique.texte')}</p>
    <p class="b-ouv-actions"><a class="bouton" href="#pieces" data-action-principale>${c.t('boutique.action')}</a><span class="b-ouv-info" data-info-cle>${c.t('boutique.info')}</span></p>
  </div>
  <div class="portant" data-iris-centre>
    <span class="portant-tringle" aria-hidden="true"></span>
    <ul class="portant-liste">
      ${pieces.map((p, i) => html`<li class="cintre" style="--i:${i}" data-effet="${i === 0 ? 'portant' : 'portant-cintre'}">
        <svg class="cintre-crochet" viewBox="0 0 80 40" aria-hidden="true"><path d="M40 2 q8 0 8 7 q0 6 -8 8 L4 36 H76 L40 17"/></svg>
        <a href="#${p.id}" class="cintre-lien" aria-label="${p.nom}, ${prix(p.prix)}">${img(c, PORTANT[p.id] || p.images[0], { ratio: '2 / 3', sizes: '(max-width: 760px) 30vw, 12vw', alt: '', priorite: i < 3 })}<span class="cintre-nom">${p.nom}</span></a>
      </li>`)}
    </ul>
  </div>
</section>

<section class="boutique-liste" id="pieces">
  <div class="conteneur">
    <div class="b-barre">
      <div class="filtres" role="group" aria-label="${c.s('boutique.filtres')}">
        <button type="button" class="filtre" data-genre="tout" aria-pressed="true">${c.t('accueil.filtreTout')}</button>
        <button type="button" class="filtre" data-genre="elle" aria-pressed="false">${c.t('accueil.filtreElle')}</button>
        <button type="button" class="filtre" data-genre="lui" aria-pressed="false">${c.t('accueil.filtreLui')}</button>
      </div>
      <label class="b-tri"><span>${c.t('boutique.trier')}</span>
        <select data-tri><option value="defaut">${c.t('boutique.triDefaut')}</option><option value="prix-croissant">${c.t('boutique.triPrixCroissant')}</option><option value="prix-decroissant">${c.t('boutique.triPrixDecroissant')}</option></select>
      </label>
      <p class="b-compte" aria-live="polite" data-compte data-un="${c.s('boutique.compteUne')}" data-plusieurs="${c.s('boutique.compte')}">${c.s('boutique.compte', { n: pieces.length })}</p>
    </div>
    <h2 class="visuellement-cache">${c.t('boutique.titre')}</h2>
    <div class="grille-pieces" data-anime="cascade" data-grille>
      ${pieces.map((p, i) => carte(c, p, { i }))}
    </div>
  </div>
</section>

<section class="fiches" id="fiches" data-sans-visuel aria-label="${c.s('boutique.details')}">
  ${pieces.map((p) => html`<div class="fiche" id="${p.id}" data-fiche="${p.id}" role="dialog" aria-modal="true" aria-labelledby="fiche-titre-${p.id}" data-recouvrement>
    <div class="fiche-fond" data-fiche-fermer></div>
    <div class="fiche-volet">
      <button type="button" class="fiche-x" data-fiche-fermer>${c.t('boutique.fermer')}</button>
      <div class="fiche-photos" data-photos>
        ${p.images.map((n, j) => html`<div class="fiche-photo${j === 0 ? ' active' : ''}" data-photo="${j}">${img(c, n, { ratio: '2 / 3', sizes: '(max-width: 760px) 100vw, 40vw', alt: j === 0 ? undefined : '' })}</div>`)}
        ${p.images.length > 1 ? html`<div class="fiche-nav"><button type="button" data-photo-prec aria-label="${c.s('boutique.precedente')}">←</button><span data-photo-num>1 / ${p.images.length}</span><button type="button" data-photo-suiv aria-label="${c.s('boutique.suivante')}">→</button></div>` : ''}
      </div>
      <div class="fiche-texte">
        <p class="moment-type">${p.type} · ${p.genre === 'elle' ? c.t('accueil.filtreElle') : c.t('accueil.filtreLui')}</p>
        <h2 id="fiche-titre-${p.id}">${p.nom}</h2>
        <p class="fiche-prix" data-prix>${prix(p.prix)}</p>
        <p>${p.resume}</p>
        <dl class="fiche-dl"><dt>${c.t('boutique.matiere')}</dt><dd>${p.matiere}</dd>${p.coloris ? html`<dt>${c.t('boutique.coloris')}</dt><dd>${p.coloris}</dd>` : ''}</dl>
        <p class="fiche-sous">${c.t('boutique.details')}</p>
        <ul class="fiche-details">${p.details.map((d) => html`<li>${d}</li>`)}</ul>
        <fieldset class="fiche-tailles"><legend>${c.t('commun.taille')}</legend>
          ${c.donnees.boutique.tailles.map((t, k) => html`<label><input type="radio" name="taille-${p.id}" value="${t}"${k === 1 ? brut(' checked') : ''}><span>${t}</span></label>`)}
        </fieldset>
        <p class="fiche-note">${c.t('commun.tailleNote')}</p>
        <button type="button" class="bouton" data-ajout="${p.id}">${c.t('commun.ajouter')} · ${prix(p.prix)}</button>
      </div>
    </div>
  </div>`)}
</section>

<section class="b-retouche kraft" id="retouche">
  <div class="conteneur b-retouche-grille">
    <svg class="metre-mini" data-visuel viewBox="0 0 240 40" data-effet="metre-mini" aria-hidden="true"><rect x="0" y="6" width="240" height="28" rx="3"/>${Array.from({ length: 24 }, (_, k) => html`<line x1="${k * 10 + 5}" y1="6" x2="${k * 10 + 5}" y2="${k % 5 === 0 ? 22 : 14}"/>`)}</svg>
    <div>
      <h2>${c.t('boutique.retoucheTitre')}</h2>
      <p>${c.t('boutique.retoucheTexte')}</p>
    </div>
    <p>${c.lien('retouches', { classe: 'bouton', texte: c.t('boutique.retoucheAction') })}</p>
  </div>
</section>
`;
};
