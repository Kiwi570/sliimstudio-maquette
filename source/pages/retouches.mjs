/* Retouches : ouverture scindée (texte et mètre ruban qui se déroule / photo de l'ourlet), trois étapes reliées
   par une couture, demande en trois étapes avec récapitulatif en direct (simulée). Sans horaires fournis par le site
   actuel, aucun créneau n'est proposé : Sliim répond par e-mail. */
import { html, brut, img } from '../gabarits/outils.mjs';

export const page = { cle: 'retouches', fichier: 'retouches', imagePartage: 'grok/retouche-1280.webp' };

const VETEMENTS = ['Robe', 'Jupe', 'Pantalon', 'Haut', 'Veste', 'Autre'];

export default (c) => html`
<section class="r-ouv" id="debut">
  <div class="r-ouv-texte">
    <p class="surtitre">${c.t('retouches.surtitre')}</p>
    <h1 data-anime="lignes">${c.t('retouches.titre')}</h1>
    <div class="metre" aria-hidden="true">
      <svg class="metre-ruban" data-effet="metre-ruban" viewBox="0 0 600 46" preserveAspectRatio="xMinYMid slice">
        <rect x="0" y="4" width="600" height="38" rx="3"/>
        ${Array.from({ length: 60 }, (_, k) => html`<line x1="${k * 10 + 5}" y1="4" x2="${k * 10 + 5}" y2="${k % 5 === 0 ? (k % 10 === 0 ? 26 : 20) : 13}"/>`)}
      </svg>
    </div>
    <p class="r-ouv-intro masque-ecran-bas">${c.t('retouches.texte')}</p>
    <p class="r-ouv-actions"><a class="bouton" href="#demande" data-action-principale>${c.t('retouches.action')}</a></p>
    <p class="r-ouv-info" data-info-cle>${c.t('retouches.info')}</p>
  </div>
  <div class="r-ouv-media" data-iris-centre>
    ${img(c, 'grok/retouche', { priorite: true, sizes: '(max-width: 760px) 100vw, 50vw', classe: 'r-ouv-photo' })}
  </div>
</section>

<section class="r-etapes" id="etapes">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('retouches.etapesTitre')}</h2>
    <div class="r-etapes-fil" aria-hidden="true" data-visuel><span class="r-point" data-effet="couture-etapes"></span></div>
    <ol class="r-etapes-liste" data-anime="cascade">
      ${[1, 2, 3].map((k) => html`<li><span class="r-num" aria-hidden="true">${k}</span><h3>${c.t(`retouches.etape${k}`)}</h3><p>${c.t(`retouches.etape${k}Texte`)}</p></li>`)}
    </ol>
  </div>
</section>

<section class="demande kraft" id="demande">
  <div class="conteneur demande-grille">
    <div class="demande-forme">
      <h2 data-anime="lignes">${c.t('retouches.formTitre')}</h2>
      <p>${c.t('retouches.formIntro')}</p>
      <p class="demande-etape" aria-live="polite" data-etape-libelle data-modele="${c.s('retouches.formEtape')}">${c.s('retouches.formEtape', { n: 1 })}</p>
      <div class="demande-progres" aria-hidden="true"><span data-progres></span></div>
      <form class="demande-form" data-demande novalidate>
        <fieldset class="d-etape" data-d-etape="1">
          <legend>${c.t('retouches.vetement')}</legend>
          <div class="puces">${VETEMENTS.map((v, k) => html`<label class="puce"><input type="radio" name="vetement" value="${c.s(`retouches.vetement${v}`)}" required><span>${c.t(`retouches.vetement${v}`)}</span></label>`)}</div>
          <label class="case"><input type="checkbox" name="sliim" value="oui"><span>${c.t('retouches.pieceSliim')}</span></label>
          <p class="d-actions"><button type="button" class="bouton" data-d-suivant>${c.t('retouches.suivant')}</button></p>
        </fieldset>
        <fieldset class="d-etape" data-d-etape="2" hidden>
          <legend>${c.t('retouches.retouche')}</legend>
          <div class="champ"><label for="d-retouche" class="visuellement-cache">${c.t('retouches.retouche')}</label><textarea id="d-retouche" name="retouche" rows="4" required aria-describedby="d-retouche-aide"></textarea><p class="aide" id="d-retouche-aide">${c.t('retouches.retoucheAide')}</p></div>
          <p class="d-actions"><button type="button" class="bouton bouton--contour" data-d-precedent>${c.t('retouches.precedent')}</button><button type="button" class="bouton" data-d-suivant>${c.t('retouches.suivant')}</button></p>
        </fieldset>
        <fieldset class="d-etape" data-d-etape="3" hidden>
          <legend>${c.t('retouches.dispo')}</legend>
          <div class="champ"><label for="d-dispo">${c.t('retouches.dispo')}</label><textarea id="d-dispo" name="dispo" rows="2" aria-describedby="d-dispo-aide"></textarea><p class="aide" id="d-dispo-aide">${c.t('retouches.dispoAide')}</p></div>
          <div class="champ"><label for="d-nom">${c.t('retouches.nom')}</label><input id="d-nom" name="nom" type="text" autocomplete="name" required></div>
          <div class="champ"><label for="d-email">${c.t('retouches.email')}</label><input id="d-email" name="email" type="email" autocomplete="email" required></div>
          <p class="mention">${c.t('retouches.donnees')} ${c.t('retouches.confidentialite')}</p>
          <p class="d-actions"><button type="button" class="bouton bouton--contour" data-d-precedent>${c.t('retouches.precedent')}</button><button type="submit" class="bouton">${c.t('retouches.envoyer')}</button></p>
        </fieldset>
        <p class="d-message" data-message-envoi aria-live="polite" tabindex="-1"></p>
      </form>
    </div>
    <aside class="recap" aria-live="polite">
      <p class="recap-titre">${c.t('retouches.recap')}</p>
      <div class="recap-carte" data-visuel><span class="recap-oeillet" aria-hidden="true"></span><p data-recap data-vide="${c.s('retouches.recapVide')}">${c.t('retouches.recapVide')}</p></div>
    </aside>
  </div>
</section>
<script type="application/json" id="textes-demande">${brut(JSON.stringify({ requis: c.s('retouches.erreurRequis'), email: c.s('retouches.erreurEmail'), merci: c.s('retouches.merci'), sliim: c.s('retouches.pieceSliim') }))}</script>
`;
