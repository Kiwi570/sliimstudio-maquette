/* Effets et outils des pages intérieures de Sliim Studio.
   Boutique : le portant (les cintres se posent et se balancent), filtres et tri gardés dans l'adresse, fiche en tiroir.
   L'atelier : l'aiguille qui coud les trois valeurs, les échantillons coupés aux ciseaux cranteurs, la bobine qui se dévide.
   Retouches : le mètre ruban qui se déroule, la couture qui relie les étapes, la demande en trois étapes.
   Contact : le cachet qui se pose sur la carte postale, le bouton qui se coud. 404 : le bouton qui saute. */
import { suivre, lacher } from './socle/index.js?v=2';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

/* Animations d'ouverture des pages intérieures : jouées à la fin de l'intro ou pendant le retrait du voile. */
const ouvertures = [];
function surOuverture(fn) { ouvertures.push(fn); }
document.addEventListener('sliim:arrivee', () => ouvertures.forEach((f) => f()));

/* ---------- Boutique ---------- */
function boutique(o) {
  const portant = $('.portant');
  if (!portant) return;
  const cintres = $$('.cintre', portant);
  if (!o.retour()) {
    gsap.set(cintres, { y: -70, rotation: (i) => (i % 2 ? 9 : -9), opacity: 0, transformOrigin: '50% 12px' });
    surOuverture(() => gsap.to(cintres, { y: 0, opacity: 1, rotation: 0, duration: 1.4, stagger: 0.08, ease: 'elastic.out(1, .45)' }));
  }
  /* Le portant oscille légèrement quand on fait défiler (vitesse lue par ScrollTrigger). */
  if (window.ScrollTrigger) {
    const balance = cintres.map((c) => gsap.quickTo(c, 'rotation', { duration: 0.8, ease: 'power3.out' }));
    window.ScrollTrigger.create({ trigger: portant, start: 'top bottom', end: 'bottom top', onUpdate: (s) => { const v = Math.max(-6, Math.min(6, s.getVelocity() / 260)); balance.forEach((f, i) => f(v * (i % 2 ? 1 : 0.7))); clearTimeout(boutique.t); boutique.t = setTimeout(() => balance.forEach((f) => f(0)), 140); } });
  }

  /* Filtres Elle / Lui et tri, gardés dans l'adresse (?genre=elle&tri=prix-croissant). */
  const liste = $('.boutique-liste'), grille = $('[data-grille]', liste), compte = $('[data-compte]', liste), tri = $('[data-tri]', liste);
  const cartes = $$('.carte-piece', grille);
  const appliquer = (anime) => {
    const p = new URLSearchParams(location.search), g = p.get('genre') || 'tout', t = p.get('tri') || 'defaut';
    $$('button[data-genre]', liste).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.genre === g)));
    tri.value = t;
    const ordre = [...cartes];
    if (t !== 'defaut') ordre.sort((a, b) => (+a.dataset.prixValeur - +b.dataset.prixValeur) * (t === 'prix-croissant' ? 1 : -1));
    ordre.forEach((c) => { c.hidden = g !== 'tout' && c.dataset.genre !== g; grille.appendChild(c); });
    const n = ordre.filter((c) => !c.hidden).length;
    compte.textContent = n === 1 ? compte.dataset.un : compte.dataset.plusieurs.replace('{n}', n);
    if (anime && gsap) gsap.fromTo(ordre.filter((c) => !c.hidden), { y: 18, opacity: 0.3 }, { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, clearProps: 'transform,opacity' });
  };
  const changer = (cle, val) => { const p = new URLSearchParams(location.search); if (!val || val === 'tout' || val === 'defaut') p.delete(cle); else p.set(cle, val); history.replaceState(history.state, '', `${location.pathname}${p.toString() ? `?${p}` : ''}${location.hash}`); appliquer(true); };
  $$('button[data-genre]', liste).forEach((b) => b.addEventListener('click', () => changer('genre', b.dataset.genre)));
  tri.addEventListener('change', () => changer('tri', tri.value));
  appliquer(false);

  /* Fiche en tiroir : ouverte par l'ancre (#sabrina), depuis une carte, le portant ou un lien d'une autre page. */
  let ouverte = null, retourFocus = null;
  const montrer = (f, j) => {
    const ph = $$('.fiche-photo', f), n = ph.length; if (!n) return;
    const k = ((j % n) + n) % n; f.dataset.photo = k;
    ph.forEach((p, i) => p.classList.toggle('active', i === k));
    const num = $('[data-photo-num]', f); if (num) num.textContent = `${k + 1} / ${n}`;
  };
  const ouvrir = (id, depuis) => {
    const f = document.getElementById(id);
    if (!f || !f.matches('[data-fiche]')) return false;
    if (ouverte && ouverte !== f) fermer(true);
    retourFocus = depuis || document.activeElement; ouverte = f;
    f.classList.add('ouverte'); suivre(f); document.documentElement.classList.remove('entete-cache'); document.documentElement.classList.add('defilement-bloque', 'fiche-ouverte');
    montrer(f, 0);
    if (gsap) gsap.fromTo($('.fiche-volet', f), { xPercent: 100 }, { xPercent: 0, duration: 0.5, ease: 'power3.out' });
    $('.fiche-x', f).focus({ preventScroll: true });
    if (location.hash !== `#${id}`) history.replaceState(history.state, '', `${location.pathname}${location.search}#${id}`);
    return true;
  };
  function fermer(sans) {
    if (!ouverte) return;
    const f = ouverte; ouverte = null;
    f.classList.remove('ouverte'); lacher(f); document.documentElement.classList.remove('defilement-bloque', 'fiche-ouverte');
    history.replaceState(history.state, '', `${location.pathname}${location.search}`);
    if (!sans && retourFocus && retourFocus.focus) retourFocus.focus({ preventScroll: true });
  }
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (a) {
      const u = new URL(a.href, location.href);
      if (u.pathname.replace(/\.html$/, '') === location.pathname.replace(/\.html$/, '') && u.hash && document.getElementById(u.hash.slice(1))?.matches('[data-fiche]')) {
        e.preventDefault(); e.stopPropagation(); ouvrir(u.hash.slice(1), a);
      }
    }
    if (e.target.closest('[data-fiche-fermer]')) fermer();
    const f = e.target.closest('[data-fiche]');
    if (f && e.target.closest('[data-photo-prec]')) montrer(f, +f.dataset.photo - 1);
    if (f && e.target.closest('[data-photo-suiv]')) montrer(f, +f.dataset.photo + 1);
  }, true);
  document.addEventListener('keydown', (e) => {
    if (!ouverte) return;
    if (e.key === 'Escape') fermer();
    if (e.key === 'ArrowRight' && !e.target.matches('input')) montrer(ouverte, +ouverte.dataset.photo + 1);
    if (e.key === 'ArrowLeft' && !e.target.matches('input')) montrer(ouverte, +ouverte.dataset.photo - 1);
    if (e.key === 'Tab') {
      const fx = $$('button, a[href], input', ouverte).filter((x) => x.offsetParent);
      if (e.shiftKey && document.activeElement === fx[0]) { e.preventDefault(); fx[fx.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === fx[fx.length - 1]) { e.preventDefault(); fx[0].focus(); }
    }
  });
  /* Glisser pour changer de photo, sur téléphone. */
  $$('[data-photos]').forEach((zone) => {
    let x0 = null;
    zone.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    zone.addEventListener('pointerup', (e) => { if (x0 === null) return; const d = e.clientX - x0; x0 = null; if (Math.abs(d) > 40) { const f = zone.closest('[data-fiche]'); montrer(f, +f.dataset.photo + (d < 0 ? 1 : -1)); } });
  });
  const depuisAdresse = () => { const id = location.hash.slice(1); if (id && document.getElementById(id)?.matches('[data-fiche]')) ouvrir(id); };
  window.addEventListener('hashchange', depuisAdresse);
  setTimeout(depuisAdresse, 50);

  /* Le mètre de l'encart retouche se déroule. */
  const mm = $('[data-effet="metre-mini"]');
  if (mm && !o.retour()) { gsap.set(mm, { clipPath: 'inset(0 100% 0 0)' }); o.auEcran($('.b-retouche'), () => gsap.to(mm, { clipPath: 'inset(0 0% 0 0)', duration: 1.1, ease: 'power2.out' }), 'top 85%'); }
}

/* ---------- L'atelier ---------- */
function atelier(o) {
  if (!$('.valeurs')) return;
  /* L'aiguille coud les trois valeurs : les points apparaissent derrière elle. */
  const pts = $('[data-effet="aiguille"]'), aig = $('.aiguille');
  if (pts) {
    const fil = pts.closest('.valeurs-fil');
    if (!o.retour()) {
      gsap.set(pts, { strokeDasharray: '1.2 1.2', clipPath: 'inset(0 100% 0 0)' });
      gsap.set(aig, { x: 0 });
      o.auEcran($('.valeurs'), () => {
        const l = fil.clientWidth - aig.clientWidth;
        const tl = gsap.timeline();
        tl.to(pts, { clipPath: 'inset(0 0% 0 0)', duration: 2, ease: 'steps(40)' }, 0)
          .to(aig, { x: l, duration: 2, ease: 'none' }, 0)
          .to(aig, { y: -6, duration: 0.05, repeat: 39, yoyo: true, ease: 'none' }, 0);
      }, 'top 70%');
    } else gsap.set(aig, { x: () => fil.clientWidth - aig.clientWidth });
  }
  /* Échantillons : chacun est découpé aux ciseaux cranteurs et tombe sur la table. */
  const tissus = $$('.echantillon-tissu');
  if (tissus.length && !o.retour()) {
    gsap.set(tissus, { clipPath: 'inset(0 100% 0 0)', rotation: -8 });
    o.auEcran($('.echantillons'), () => gsap.to(tissus, { clipPath: 'inset(0 0% 0 0)', rotation: 0, duration: 0.7, stagger: 0.12, ease: 'steps(12)' }), 'top 75%');
  }
  /* La bobine se dévide pendant qu'on lit. */
  const bob = $('[data-effet="bobine"]');
  if (bob && window.ScrollTrigger) gsap.fromTo(bob, { rotation: 0 }, { rotation: 540, svgOrigin: '60 60', ease: 'none', scrollTrigger: { trigger: '.fait', start: 'top bottom', end: 'bottom top', scrub: 0.5 } });
}

/* ---------- Retouches ---------- */
function retouches(o) {
  const metre = $('[data-effet="metre-ruban"]');
  if (metre) {
    if (!o.retour()) { gsap.set(metre, { clipPath: 'inset(0 100% 0 0)' }); surOuverture(() => gsap.to(metre, { clipPath: 'inset(0 0% 0 0)', duration: 1.2, ease: 'power3.out' })); }
    if (window.ScrollTrigger) gsap.to(metre, { x: -120, ease: 'none', scrollTrigger: { trigger: '.r-ouv', start: 'top top', end: 'bottom top', scrub: 0.4 } });
  }
  const pt = $('[data-effet="couture-etapes"]');
  if (pt && !o.retour()) { gsap.set(pt, { scaleX: 0 }); o.auEcran($('.r-etapes'), () => gsap.to(pt, { scaleX: 1, duration: 1.6, ease: 'steps(30)' }), 'top 70%'); }

  /* Demande en trois étapes, récapitulatif en direct. Simulée : rien n'est envoyé. */
  const f = $('[data-demande]');
  if (!f) return;
  let T = {}; try { T = JSON.parse($('#textes-demande').textContent); } catch { /* textes absents */ }
  const etapes = $$('[data-d-etape]', f), lib = $('[data-etape-libelle]'), prog = $('[data-progres]'), recap = $('[data-recap]');
  let n = 1;
  const erreur = (champ, msg) => {
    const zone = champ.closest('.champ, fieldset'); let p = $('.champ-erreur', zone);
    if (!msg) { if (p) p.remove(); champ.removeAttribute('aria-invalid'); return; }
    if (!p) { p = document.createElement('p'); p.className = 'champ-erreur'; p.id = `err-${champ.name}`; p.setAttribute('aria-live', 'polite'); (champ.closest('.champ') || champ.closest('.puces') || zone).after(p); }
    p.textContent = msg; champ.setAttribute('aria-invalid', 'true'); champ.setAttribute('aria-describedby', p.id);
  };
  const valide = (fs) => {
    let ok = true, premier = null;
    const radios = $$('input[type="radio"][required]', fs);
    if (radios.length && !radios.some((r) => r.checked)) { erreur(radios[0], T.requis); ok = false; premier = premier || radios[0]; } else if (radios.length) erreur(radios[0], '');
    $$('input:not([type="radio"]):not([type="checkbox"]), textarea', fs).forEach((c) => {
      const v = c.value.trim(); let m = '';
      if (c.required && !v) m = T.requis; else if (v && c.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) m = T.email;
      erreur(c, m); if (m) { ok = false; premier = premier || c; }
    });
    if (premier) premier.focus();
    return ok;
  };
  const aller = (k) => {
    const avant = f.offsetHeight;
    etapes.forEach((e) => { e.hidden = +e.dataset.dEtape !== k; });
    n = k; lib.textContent = lib.dataset.modele.replace('{n}', k); prog.style.width = `${(k / 3) * 100}%`;
    if (gsap) gsap.fromTo(f, { height: avant }, { height: f.scrollHeight, duration: 0.4, ease: 'power2.out', clearProps: 'height' });
    const premier = $('input, textarea', etapes[k - 1]); if (premier) premier.focus({ preventScroll: true });
  };
  const majRecap = () => {
    const d = new FormData(f), l = [];
    if (d.get('vetement')) l.push(d.get('vetement') + (d.get('sliim') ? ` (${T.sliim.toLowerCase()})` : ''));
    if (d.get('retouche')) l.push(String(d.get('retouche')).trim());
    if (d.get('dispo')) l.push(String(d.get('dispo')).trim());
    if (d.get('nom') || d.get('email')) l.push([d.get('nom'), d.get('email')].filter(Boolean).join(' · '));
    recap.textContent = l.filter(Boolean).join('\n') || recap.dataset.vide;
  };
  /* L'étiquette du récapitulatif se balance à chaque choix. */
  const carte = $('.recap-carte');
  const balancer = () => { if (carte) gsap.fromTo(carte, { rotation: 2.5 }, { rotation: 0, duration: 1.1, ease: 'elastic.out(1, .35)', transformOrigin: '50% 0' }); };
  f.addEventListener('input', majRecap); f.addEventListener('change', () => { majRecap(); balancer(); });
  $$('[data-d-suivant]', f).forEach((b) => b.addEventListener('click', () => { if (valide(etapes[n - 1])) aller(n + 1); }));
  $$('[data-d-precedent]', f).forEach((b) => b.addEventListener('click', () => aller(n - 1)));
  /* Choix déjà fait depuis l'adresse (?vetement=Robe). */
  const pv = new URLSearchParams(location.search).get('vetement');
  if (pv) { const r = $$('input[name="vetement"]', f).find((x) => x.value === pv); if (r) r.checked = true; majRecap(); }
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!valide(etapes[2])) return;
    const b = $('[type="submit"]', f); b.disabled = true; b.setAttribute('aria-disabled', 'true');
    const m = $('[data-message-envoi]', f); m.textContent = T.merci; m.focus();
  });
}

/* ---------- Contact ---------- */
function contact(o) {
  const cachet = $('[data-effet="tampon"]');
  if (cachet && !o.retour()) { gsap.set(cachet, { scale: 2.2, opacity: 0 }); surOuverture(() => gsap.to(cachet, { scale: 1, opacity: 1, duration: 0.45, delay: 0.35, ease: 'back.out(1.4)' })); }
  const fil = $('[data-effet="bouton-cousu"]');
  if (fil && !o.retour()) { gsap.set(fil, { strokeDasharray: 100, strokeDashoffset: 100 }); o.auEcran($('.c-lieu'), () => gsap.to(fil, { strokeDashoffset: 0, duration: 1.2, ease: 'steps(10)' }), 'top 85%'); }
}

/* ---------- 404 ---------- */
function introuvable(o) {
  const b = $('[data-effet="point-saute"]');
  if (!b) return;
  const sauter = () => gsap.fromTo(b, { y: 0, rotation: 0 }, { keyframes: [{ y: -70, rotation: 140, duration: 0.45, ease: 'power2.out' }, { y: 0, rotation: 300, duration: 0.55, ease: 'bounce.out' }] });
  if (!o.retour()) surOuverture(sauter);
  b.parentElement.addEventListener('click', sauter);
}

export function initPages(o) {
  if (!gsap) return;
  [boutique, atelier, retouches, contact, introuvable].forEach((f) => { try { f(o); } catch (err) { console.error('[sliim]', f.name, err); } });
}
