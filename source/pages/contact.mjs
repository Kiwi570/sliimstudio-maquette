/* Contact : ouverture « carte postale » (la photo de Ciara devant la porte verte, un cachet qui se pose),
   l'e-mail en grand, les deux Instagram, formulaire simulé, Lille. */
import { html, img } from '../gabarits/outils.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'dehors-ciara-porte-900.webp' };

export default (c) => html`
<section class="c-ouv ecran" id="debut">
  <div class="c-ouv-texte">
    <p class="surtitre">${c.t('contact.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('contact.titre')}</h1>
    <p class="masque-ecran-bas">${c.t('contact.texte')}</p>
    <p class="c-email" data-info-cle><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
    <p class="c-actions"><a class="bouton" href="#message" data-action-principale>${c.t('contact.action')}</a>${c.site.contact.instagram.map((i) => html`<a class="lien-fleche" href="${i.url}" target="_blank" rel="noopener">Instagram ${i.nom}</a>`)}</p>
  </div>
  <div class="carte-postale" data-iris-centre>
    ${img(c, 'dehors-ciara-porte', { ratio: '3 / 4', priorite: true, sizes: '(max-width: 760px) 70vw, 30vw' })}
    <span class="cachet" data-effet="tampon" aria-hidden="true"><span>Sliim<br>Lille</span></span>
    <span class="timbre" aria-hidden="true"><img src="/assets/images/logo-encre.png" alt="" width="360" height="188" loading="lazy"></span>
  </div>
</section>

<section class="c-form kraft" id="message">
  <div class="conteneur c-form-grille">
    <div>
      <h2 data-anime="lignes">${c.t('contact.formTitre')}</h2>
      <div class="c-lieu">
        <svg class="c-bouton-cousu" viewBox="0 0 80 80" aria-hidden="true"><circle cx="40" cy="40" r="34"/><circle class="trou" cx="30" cy="30" r="5"/><circle class="trou" cx="50" cy="30" r="5"/><circle class="trou" cx="30" cy="50" r="5"/><circle class="trou" cx="50" cy="50" r="5"/><path class="fil-croise" data-effet="bouton-cousu" pathLength="100" d="M30 30 L50 50 M50 30 L30 50"/></svg>
        <div><h3>${c.t('contact.lieuTitre')}</h3><p>${c.t('contact.lieuTexte')}</p></div>
      </div>
    </div>
    <form class="c-formulaire" data-formulaire novalidate>
      <div class="champ"><label for="c-nom">${c.t('contact.nom')}</label><input id="c-nom" name="nom" type="text" autocomplete="name" required></div>
      <div class="champ"><label for="c-email">${c.t('contact.email')}</label><input id="c-email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="c-sujet">${c.t('contact.sujet')}</label><select id="c-sujet" name="sujet"><option value="piece">${c.t('contact.sujetPiece')}</option><option value="retouche">${c.t('contact.sujetRetouche')}</option><option value="autre">${c.t('contact.sujetAutre')}</option></select></div>
      <div class="champ"><label for="c-message">${c.t('contact.message')}</label><textarea id="c-message" name="message" rows="5" required></textarea></div>
      <p class="mention">${c.t('retouches.donnees')} ${c.t('retouches.confidentialite')}</p>
      <p><button type="submit" class="bouton">${c.t('contact.envoyer')}</button></p>
      <p class="c-message" data-message-envoi aria-live="polite" tabindex="-1"></p>
    </form>
  </div>
</section>
`;
