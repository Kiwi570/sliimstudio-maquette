/* Effets propres à Sliim Studio. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et la bibliothèque d'effets. Ici : l'intro, le moment « Pièce par pièce », les petites animations
   tirées de la couture (chaque élément animé porte data-effet="nom-du-plan"), le panier simulé, les filtres,
   la fiche de la boutique et la demande de retouche en étapes. */
import { demarrer, boucle, etat, versObjet, suivre, lacher, quand, aller } from './socle/index.js?v=3';
import { initPages } from './pages.js?v=3';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const retour = () => etat.arrivee === 'retour' || document.documentElement.classList.contains('secours');
const auEcran = (el, fn, start = 'top 78%') => {
  if (!window.ScrollTrigger) { fn(); return; }
  let fait = false;
  window.ScrollTrigger.create({ trigger: el, start, onEnter: () => { if (!fait) { fait = true; fn(); } } });
};

/* ---------- Panier simulé : une seule source (localStorage), identique dans tous les onglets. ---------- */
const CLE = 'sliim-panier';
let PIECES = [], T = {};
try { PIECES = JSON.parse($('#donnees-pieces').textContent); T = JSON.parse($('#textes-panier').textContent); } catch { /* page sans panier */ }
const parId = (id) => PIECES.find((p) => p.id === id);
function lirePanier() {
  let l = [];
  try { l = JSON.parse(localStorage.getItem(CLE) || '[]'); } catch { l = []; }
  if (!Array.isArray(l)) l = [];
  const propre = l.filter((x) => x && typeof x === 'object' && parId(x.id) && Number.isInteger(x.q) && x.q > 0 && x.q < 100);
  if (propre.length !== l.length) { try { localStorage.setItem(CLE, JSON.stringify(propre)); } catch { /* stockage indisponible */ } }
  return propre;
}
function ecrirePanier(l) { try { localStorage.setItem(CLE, JSON.stringify(l)); } catch { /* stockage indisponible */ } rendrePanier(); }
const euros = (n) => `${n} €`;
function rendrePanier() {
  const l = lirePanier();
  const n = l.reduce((s, x) => s + x.q, 0);
  $$('[data-panier-compte]').forEach((e) => { e.textContent = String(n); });
  const liste = $('[data-panier-liste]');
  if (!liste) return;
  liste.replaceChildren(...l.map((x, i) => {
    const p = parId(x.id), li = document.createElement('li');
    li.className = 'panier-ligne';
    const im = document.createElement('img'); im.src = p.image; im.alt = ''; im.width = 64; im.height = 96;
    const d = document.createElement('div');
    const nom = document.createElement('p'); nom.className = 'nom'; nom.textContent = p.nom;
    const det = document.createElement('p'); det.textContent = `${p.type}${x.taille ? ` · ${T.taille} ${x.taille}` : ''} · ${x.q} × ${euros(p.prix)}`;
    const b = document.createElement('button'); b.type = 'button'; b.textContent = T.retirer; b.setAttribute('aria-label', `${T.retirer} ${p.nom}`);
    b.addEventListener('click', () => { const m = lirePanier(); m.splice(i, 1); ecrirePanier(m); });
    d.append(nom, det); li.append(im, d, b); return li;
  }));
  $('[data-panier-vide]').hidden = l.length > 0;
  $('[data-panier-total]').textContent = euros(l.reduce((s, x) => s + x.q * parId(x.id).prix, 0));
  $('[data-panier-commander]').hidden = l.length === 0;
}
export function ajouter(id, taille, source) {
  const l = lirePanier();
  const ligne = l.find((x) => x.id === id && x.taille === (taille || null));
  if (ligne) ligne.q += 1; else l.push({ id, taille: taille || null, q: 1 });
  ecrirePanier(l);
  const a = $('[data-panier-annonce]');
  if (a) a.textContent = `${parId(id).nom} ${T.ajoute}`;
  envol(source);
}
/* L'image de la pièce s'envole jusqu'au bouton du panier visible (en-tête ou barre du téléphone). */
function envol(source) {
  const im = source && source.querySelector('img');
  if (!gsap || !im) return;
  document.documentElement.classList.remove('entete-cache');
  const cibles = $$('[data-panier-ouvrir]').filter((b) => b.offsetParent && b.getBoundingClientRect().width > 0);
  const cible = cibles.find((b) => b.closest('[data-barre-fixe]')) || cibles[0];
  if (!cible) return;
  const a = im.getBoundingClientRect(), b = cible.getBoundingClientRect();
  const c = document.createElement('img');
  c.src = im.currentSrc || im.src; c.alt = ''; c.className = 'envol'; c.setAttribute('aria-hidden', 'true'); c.setAttribute('data-audit-ignorer', '');
  Object.assign(c.style, { left: `${a.left}px`, top: `${a.top}px`, width: `${a.width}px`, height: `${a.height}px` });
  document.body.appendChild(c);
  gsap.to(c, { x: b.left + b.width / 2 - a.left - a.width / 2, y: b.top + b.height / 2 - a.top - a.height / 2, scale: Math.max(0.06, 40 / a.width), rotation: 12, duration: 0.75, ease: 'power2.in', onComplete: () => { c.remove(); gsap.fromTo(cible, { scale: 1.12 }, { scale: 1, duration: 0.4, ease: 'back.out(3)', clearProps: 'transform' }); } });
}
function initPanier() {
  const panneau = $('[data-panier]');
  if (!panneau) return;
  let retourFocus = null;
  const boutons = () => $$('[data-panier-ouvrir]');
  const ouvrir = (e) => {
    retourFocus = e && e.currentTarget; panneau.hidden = false; suivre(panneau);
    document.documentElement.classList.add('defilement-bloque');
    boutons().forEach((b) => b.setAttribute('aria-expanded', 'true'));
    $('.panier-x', panneau).focus();
    if (gsap) gsap.fromTo('.panier-volet', { xPercent: 100 }, { xPercent: 0, duration: 0.45, ease: 'power3.out' });
  };
  const fermer = () => {
    panneau.hidden = true; lacher(panneau);
    document.documentElement.classList.remove('defilement-bloque');
    boutons().forEach((b) => b.setAttribute('aria-expanded', 'false'));
    if (retourFocus) retourFocus.focus();
  };
  boutons().forEach((b) => b.addEventListener('click', ouvrir));
  $$('[data-panier-fermer]', panneau).forEach((b) => b.addEventListener('click', fermer));
  panneau.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fermer();
    if (e.key === 'Tab') {
      const f = $$('button, a[href], input', panneau).filter((x) => !x.hidden && x.offsetParent);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    }
  });
  $('[data-panier-commander]').addEventListener('click', () => {
    if (!lirePanier().length) return;
    ecrirePanier([]);
    $('[data-panier-message]').textContent = T.merci;
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ajout]');
    if (!b) return;
    const fiche = b.closest('[data-fiche]');
    const taille = fiche ? (($('input[name^="taille"]:checked', fiche) || {}).value || null) : null;
    ajouter(b.dataset.ajout, taille, b.closest('[data-piece], .moment-collant, [data-fiche]') && (b.closest('[data-fiche]') || b.closest('[data-piece]') || $('.moment-photo.courante')));
  });
  window.addEventListener('storage', (e) => { if (e.key === CLE) rendrePanier(); });
  rendrePanier();
}

/* ---------- Filtres Elle / Lui de l'accueil. ---------- */
function initFiltresAccueil() {
  const sec = $('.collection');
  if (!sec) return;
  $$('[data-filtre]', sec).forEach((b) => b.addEventListener('click', () => {
    $$('[data-filtre]', sec).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const g = b.dataset.filtre;
    $$('.carte-piece', sec).forEach((c) => { c.hidden = g !== 'tout' && c.dataset.genre !== g; });
    if (gsap) gsap.fromTo($$('.carte-piece:not([hidden])', sec), { y: 16, opacity: 0.4 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, clearProps: 'transform,opacity' });
  }));
}

/* ---------- Le moment « Pièce par pièce » : le patron se pose, le fil le coud, la pièce portée tombe comme un tissu.
   Ses détails sont des points posés sur la photo : les toucher ouvre une loupe ; le bouton retourne la pièce. ---------- */
function initMoment() {
  const sec = $('.moment');
  if (!sec || !gsap || !window.ScrollTrigger) return;
  const planche = $('.moment-planche', sec);
  const patrons = $$('.patron', sec), photos = $$('.moment-photo', sec), etapes = $$('.moment-etape', sec);
  const onglets = $$('[data-onglet]', sec), lots = $$('.moment-etiquettes', sec);
  const FERME = 'inset(0% 0% 100% 0%)', OUVERT = 'inset(0% 0% 0% 0%)', PARTI = 'inset(100% 0% 0% 0%)';
  patrons.forEach((g, i) => {
    gsap.set(g, { opacity: i === 0 ? 1 : 0 });
    $$('.piece-patron', g).forEach((pc) => gsap.set(pc, { x: +pc.dataset.dx, y: +pc.dataset.dy, rotation: +pc.dataset.r, transformOrigin: '50% 50%' }));
    gsap.set($$('.piece-fil', g), { strokeDashoffset: 100 });
  });
  gsap.set(photos, { clipPath: FERME });

  /* Loupe et retournement : un seul état à la fois, remis à zéro dès qu'on change de pièce. */
  let loupe = null;
  const fermerLoupe = () => {
    if (!loupe) return;
    const { bouton, image } = loupe; loupe = null;
    bouton.setAttribute('aria-pressed', 'false'); planche.classList.remove('loupe');
    gsap.to(image, { scale: 1, duration: 0.6, ease: 'power3.inOut', overwrite: true });
  };
  const ouvrirLoupe = (bouton) => {
    const i = +bouton.closest('[data-etiquettes]').dataset.etiquettes;
    const image = $('.moment-face--avant img', photos[i]);
    if (loupe && loupe.bouton === bouton) { fermerLoupe(); return; }
    if (loupe) { loupe.bouton.setAttribute('aria-pressed', 'false'); }
    remettreFace(i);
    loupe = { bouton, image };
    bouton.setAttribute('aria-pressed', 'true'); planche.classList.add('loupe');
    gsap.to(image, { scale: 2.3, transformOrigin: `${bouton.dataset.x}% ${bouton.dataset.y}%`, duration: 0.8, ease: 'power3.inOut', overwrite: true });
  };
  const remettreFace = (i) => {
    const flip = $('.moment-flip', photos[i]), b = $('[data-tourner]', lots[i]);
    if (!flip.classList.contains('retourne')) return;
    flip.classList.remove('retourne'); planche.classList.remove('retournee');
    b.setAttribute('aria-pressed', 'false'); $('[data-tourner-texte]', b).textContent = b.dataset.libelleAvant;
  };
  const tourner = (b) => {
    const i = +b.closest('[data-etiquettes]').dataset.etiquettes, flip = $('.moment-flip', photos[i]);
    fermerLoupe();
    const dos = !flip.classList.contains('retourne');
    flip.classList.toggle('retourne', dos); planche.classList.toggle('retournee', dos);
    b.setAttribute('aria-pressed', String(dos)); $('[data-tourner-texte]', b).textContent = dos ? b.dataset.libelleDos : b.dataset.libelleAvant;
  };
  sec.addEventListener('click', (e) => {
    const l = e.target.closest('.moment-etiquette'); if (l) { ouvrirLoupe(l); return; }
    const t = e.target.closest('[data-tourner]'); if (t) tourner(t);
  });
  sec.addEventListener('keydown', (e) => { if (e.key === 'Escape' && loupe) { const b = loupe.bouton; fermerLoupe(); b.focus(); } });

  let courant = -1, etiq = '';
  const maj = (self) => {
    const t = self.progress * tl.duration();
    const n = Math.min(2, Math.floor(t));
    sec.classList.toggle('indice-cache', self.progress > 0.02);
    if (n !== courant) {
      if (courant >= 0) { fermerLoupe(); remettreFace(courant); }
      courant = n;
      etapes.forEach((e, i) => e.classList.toggle('actif', i === n));
      onglets.forEach((e, i) => { e.classList.toggle('actif', i <= n); e.setAttribute('aria-current', i === n ? 'step' : 'false'); });
      photos.forEach((e, i) => e.classList.toggle('courante', i === n));
    }
    const r = t - n, montrer = r >= 0.64 && (n === 2 || r < 0.86);
    const cle = `${n}-${montrer}`;
    if (cle !== etiq) {
      etiq = cle;
      if (!montrer) { fermerLoupe(); remettreFace(n); }
      lots.forEach((l, i) => {
        const v = montrer && i === n;
        $$('.moment-etiquette', l).forEach((e, j) => {
          if (v && !e.classList.contains('vue')) gsap.fromTo(e, { scale: 0.4 }, { scale: 1, duration: 0.45, delay: j * 0.07, ease: 'back.out(2.2)', clearProps: 'transform' });
          e.classList.toggle('vue', v);
        });
        $('[data-tourner]', l).classList.toggle('vue', v);
      });
    }
  };
  const tl = gsap.timeline({ defaults: { ease: 'power2.out' }, scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true, onUpdate: maj, onRefresh: maj } });
  patrons.forEach((g, i) => {
    const b = i;
    if (i > 0) tl.set(g, { opacity: 1 }, b + 0.01);
    tl.to($$('.piece-patron', g), { x: 0, y: 0, rotation: 0, duration: 0.3, stagger: 0.02 }, b + 0.03)
      .to($$('.piece-fil', g), { strokeDashoffset: 0, duration: 0.16, stagger: 0.012, ease: 'none' }, b + 0.3)
      .to(photos[i], { clipPath: OUVERT, duration: 0.17, ease: 'power2.inOut' }, b + 0.47)
      .to(g, { opacity: 0, duration: 0.06 }, b + 0.64);
    if (i < patrons.length - 1) tl.to(photos[i], { clipPath: PARTI, duration: 0.12, ease: 'power2.in' }, b + 0.87);
  });
  tl.to({}, { duration: 0.12 }, 2.88);
  etapes[0].classList.add('actif'); onglets[0].classList.add('actif');

  /* Onglets : aller directement à une pièce, sa photo et ses détails à l'écran. */
  onglets.forEach((o, i) => o.addEventListener('click', () => {
    const st = tl.scrollTrigger;
    aller(st.start + (st.end - st.start) * ((i + 0.74) / tl.duration()));
  }));
}

/* Deuxième pose au survol d'une carte : l'image se crée au premier survol (jamais de balise img vide). */
function initPoses() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  $$('.carte-lien[data-autre]').forEach((a) => {
    const creer = () => {
      if (a.querySelector('.carte-autre')) return;
      const im = document.createElement('img');
      im.className = 'carte-autre'; im.alt = ''; im.decoding = 'async';
      im.srcset = `${a.dataset.autre} 480w, ${a.dataset.autreGrand} 960w`; im.sizes = '30vw'; im.src = a.dataset.autreGrand;
      im.onload = () => im.classList.add('prete');
      a.querySelector('.media').appendChild(im);
    };
    a.addEventListener('mouseenter', creer, { once: true });
    a.addEventListener('focus', creer, { once: true });
  });
}

/* ---------- Petites animations tirées de la couture. ---------- */
function initPetites() {
  if (!gsap) return;
  const r = retour();
  /* Profondeur de l'ouverture : la petite photo monte plus vite que la grande quand on quitte le premier écran. */
  if (window.ScrollTrigger && $('.ouv')) {
    gsap.to('.ouv-piece--petite', { y: -90, ease: 'none', scrollTrigger: { trigger: '.ouv', start: 'top top', end: 'bottom top', scrub: 0.5 } });
    gsap.to('.ouv-piece--grande', { y: 40, ease: 'none', scrollTrigger: { trigger: '.ouv', start: 'top top', end: 'bottom top', scrub: 0.5 } });
  }
  /* Ciara pend à son épingle et se balance doucement (boucle arrêtée hors écran). */
  const pend = $('[data-effet="balancier"]');
  if (pend) boucle(pend, (dt, t) => { pend.style.rotate = `${(Math.sin(t * 1.1) * 1.8).toFixed(2)}deg`; });
  /* La citation se coud point par point sous « mieux ». */
  const pts = $('[data-effet="surpiqure"]');
  if (pts && !r) { gsap.set(pts, { clipPath: 'inset(0 100% 0 0)' }); auEcran($('.manifeste'), () => gsap.to(pts, { clipPath: 'inset(0 0% 0 0)', duration: 1.4, ease: 'steps(28)' }), 'top 60%'); }
  /* Les étiquettes de prix se balancent au bout de leur fil quand la grille arrive, et au survol. */
  const grille = $('.collection, .boutique-liste');
  if (grille) {
    const etiq = $$('.etiquette', grille);
    if (!r) { gsap.set(etiq, { rotation: -22, transformOrigin: '50% 0' }); auEcran(grille, () => gsap.to(etiq, { rotation: 0, duration: 1.8, stagger: 0.09, ease: 'elastic.out(1, .3)' }), 'top 70%'); }
    $$('.carte-piece', grille).forEach((c) => c.addEventListener('mouseenter', () => gsap.fromTo($('.etiquette', c), { rotation: 9 }, { rotation: 0, duration: 1.2, ease: 'elastic.out(1, .3)', transformOrigin: '50% 0' })));
  }
  /* Dehors : les tirages glissent pendant que la section passe, et se posent en arrivant. */
  const rangee = $('[data-effet="tirages"]');
  if (rangee && window.ScrollTrigger) {
    gsap.to(rangee, { x: () => -Math.max(0, rangee.scrollWidth - document.documentElement.clientWidth), ease: 'none', scrollTrigger: { trigger: '.dehors', start: 'top bottom', end: 'bottom top', scrub: 0.4, invalidateOnRefresh: true } });
    if (!r) { const ts = $$('.tirage', rangee); gsap.set(ts, { y: -60, rotation: 6 }); auEcran($('.dehors'), () => gsap.to(ts, { y: 0, rotation: 0, duration: 0.9, stagger: 0.07, ease: 'back.out(1.6)' }), 'top 75%'); }
  }
  /* Les ciseaux coupent le pointillé. */
  const cis = $('[data-effet="ciseaux"]');
  if (cis) {
    const coupe = cis.parentElement;
    const jouer = () => {
      const l = coupe.clientWidth - cis.clientWidth;
      const tl = gsap.timeline();
      tl.fromTo(cis, { x: 0 }, { x: l, duration: 1.8, ease: 'none' }, 0)
        .fromTo($('.coupe-ligne', coupe), { clipPath: 'inset(0 0 0 0%)' }, { clipPath: 'inset(0 0 0 100%)', duration: 1.8, ease: 'none' }, 0)
        .fromTo($('.lame-haut', cis), { rotation: 0 }, { rotation: -16, duration: 0.15, repeat: 11, yoyo: true, svgOrigin: '30 20' }, 0)
        .fromTo($('.lame-bas', cis), { rotation: 0 }, { rotation: 16, duration: 0.15, repeat: 11, yoyo: true, svgOrigin: '30 20' }, 0);
    };
    if (r) gsap.set(cis, { x: () => coupe.clientWidth - cis.clientWidth }); else auEcran(coupe, jouer, 'top 80%');
  }
  /* Le lacet passe dans les œillets du logo. */
  const lacet = $('[data-effet="lacet"]');
  if (lacet && !r) {
    const oe = $$('.oeillet', lacet.closest('svg'));
    gsap.set(lacet, { strokeDasharray: 100, strokeDashoffset: 100 });
    gsap.set(oe, { scale: 0, transformOrigin: '50% 50%' });
    auEcran($('.appel'), () => { gsap.to(oe, { scale: 1, duration: 0.4, stagger: 0.05, ease: 'back.out(2.5)' }); gsap.to(lacet, { strokeDashoffset: 0, duration: 1.6, ease: 'power1.inOut', delay: 0.3 }); }, 'top 70%');
  }
}

/* Épingles : elles se plantent dans les photos juste après l'intro (lancées à part, hors de la ligne de temps). */
function planterEpingles() {
  if (!gsap) return;
  gsap.fromTo('.epingle', { y: -46, scale: 1.5, opacity: 0 }, { y: 0, scale: 1, opacity: 1, duration: 0.5, stagger: 0.14, ease: 'back.out(2.6)' });
}

const OUV = '.ouv .surtitre, .ouv-titre, .ouv-intro, .ouv-actions, .ouv-info';
function arriveeOuverture(tl, t0) {
  tl.fromTo('.ouv-ligne', { yPercent: 60, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.75, stagger: 0.1 }, t0)
    .fromTo('.ouv-titre', { opacity: 1 }, { opacity: 1, duration: 0.01 }, t0)
    .fromTo('.ouv .surtitre, .ouv-intro, .ouv-actions, .ouv-info', { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.08 }, t0 + 0.12)
    .fromTo('.ouv-surpiqure', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.5, ease: 'steps(16)' }, t0 + 0.45);
}

demarrer({
  preparer() {
    initPanier();
    initFiltresAccueil();
    initPoses();
    initMoment();
    initPetites();
    initPages({ ajouter, auEcran, retour });
  },
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-couture', { clipPath: 'inset(0 100% 0 0)' }, { clipPath: 'inset(0 0% 0 0)', duration: 0.6, ease: 'steps(20)' }, 0)
      .fromTo('.ouverture-logo', { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 0.5 }, 0.05)
      .fromTo('.ouverture-ligne', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4 }, 0.3)
      .to('.ouverture-couture, .ouverture-ligne', { opacity: 0, duration: 0.25 }, 0.85);
    versObjet(tl, { a: 1.0 });
    if ($('.ouv')) { arriveeOuverture(tl, 1.5); tl.call(planterEpingles, null, 1.7); }
    else tl.call(() => document.dispatchEvent(new CustomEvent('sliim:arrivee')), null, 1.45);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set(`${OUV}, .ouv-ligne, .ouv-surpiqure, .epingle`, { clearProps: 'transform,opacity,clipPath' });
    document.dispatchEvent(new CustomEvent('sliim:final'));
  },
  arrivee() {
    if (!gsap) return;
    if ($('.ouv')) { const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: 0.15 }); arriveeOuverture(tl, 0); tl.call(planterEpingles, null, 0.3); }
    else document.dispatchEvent(new CustomEvent('sliim:arrivee'));
  },
});
quand('pret', () => {});
