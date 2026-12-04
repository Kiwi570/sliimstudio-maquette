/* 404 : « Ce point a sauté ». La couture interrompue (image générée) et un bouton qui saute. */
import { html, img } from '../gabarits/outils.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable ecran" id="debut">
  <div class="introuvable-texte">
    <p class="surtitre">404</p>
    <h1 data-anime="lignes">${c.t('p404.titre')}</h1>
    <p data-info-cle>${c.t('p404.texte')}</p>
    <p class="introuvable-actions">${c.lien('accueil', { classe: 'bouton', texte: c.t('p404.action'), attrs: 'data-action-principale' })}${c.lien('boutique', { classe: 'lien-fleche', texte: c.t('p404.action2') })}</p>
  </div>
  <div class="introuvable-media" data-iris-centre>
    ${img(c, 'grok/404', { priorite: true, sizes: '(max-width: 760px) 100vw, 50vw', ratio: '16 / 10' })}
    <span class="bouton-saute" data-effet="point-saute" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
  </div>
</section>
`;
