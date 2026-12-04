/* Petits outils communs aux pages de Sliim : image du plan (alt et cadrage repris de donnees/images.json),
   carte de pièce avec son étiquette de prix, prix au format français. */
import { html, brut } from '../../outils/gabarit.mjs';

export const prix = (n) => `${n} €`;

export function img(c, nom, o = {}) {
  const i = (c.donnees.images || {})[nom] || {};
  return c.media({ nom, alt: o.alt ?? i.alt ?? '', cadrage: o.cadrage || i.cadrage || '50% 40%', cadrageMobile: o.cadrageMobile || (i.mobile && i.mobile.cadrage) || undefined, sizes: o.sizes || '(max-width: 760px) 100vw, 50vw', priorite: !!o.priorite, classe: o.classe || '', ratio: o.ratio, legende: o.legende, attrs: o.attrs || '' });
}

const genre = (c, p) => (p.genre === 'elle' ? c.s('accueil.filtreElle') : c.s('accueil.filtreLui'));

/* Carte de pièce : photo, étiquette de prix suspendue à son fil, nom, type, ajout au panier. */
export function carte(c, p, { lien = true, i = 0 } = {}) {
  return html`<article class="carte-piece" data-piece="${p.id}" data-genre="${p.genre}" data-prix-valeur="${p.prix}" style="--i:${i}">
  <a class="carte-lien" href="${c.url('boutique', p.id)}" data-libelle="${c.libelle('boutique')}" aria-label="${p.nom}, ${p.type}, ${prix(p.prix)}"${p.images[1] ? brut(` data-autre="/assets/images/${p.images[1]}-480.webp" data-autre-grand="/assets/images/${p.images[1]}-960.webp"`) : ''}>
    ${img(c, p.images[0], { ratio: '2 / 3', sizes: '(max-width: 760px) 50vw, 30vw', classe: 'carte-photo' })}
  </a>
  ${p.nouveau ? html`<span class="carte-badge" aria-hidden="true">${c.t('boutique.nouveau')}</span>` : ''}
  <span class="etiquette" data-effet="etiquettes" aria-hidden="true"><span class="etiquette-fil"></span><span class="etiquette-carton" data-prix><span class="etiquette-oeillet"></span>${prix(p.prix)}</span></span>
  <div class="carte-texte">
    <h3>${p.nom}</h3>
    <p class="carte-type">${p.type}</p>
    <button type="button" class="bouton bouton--petit" data-ajout="${p.id}" aria-label="${c.s('accueil.ajouterAria', { nom: p.nom })}">${c.t('accueil.ajouterCourt')}</button>
  </div>
</article>`;
}

export { html, brut };
