# Rapport d’audit

Projet : `sliimstudio-maquette` · 04/12/2026 13:42:10 · 15 min · 6 page(s) · audit standard

## Résumé

- Statut : **14 échec(s)**
- Passe : `20261204-122733-standard` · version ?v=1
- Échecs : **14**
- À regarder : **10**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (66), balayage (5), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (10), liens vers la page en cours (5), changements de hauteur (4), parcours du projet (1), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (18), souris immobile (1), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261204-121954-rapide | rapide | toutes | toutes | 12 | 4 | 1 | échecs |
| **20261204-122733-standard** (celle-ci) | standard | toutes | toutes | 14 | 10 | 1 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.introuvable-texte:nth-of-type(1) > p.visuellement-cache:nth-of-type(4) « La page que vous cherchez n'existe pas, ou plus. L » _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_

### accessibilité (axe) : scrollable-region-focusable (1)

- **accessibilité (axe) : scrollable-region-focusable** — `/atelier` — .rue-portes — Scrollable region must have keyboard access _(390×844 normal)_

### titres dans l’ordre (2)

- **titres dans l’ordre** — `/boutique` — div.grille-pieces.fx-fini:nth-of-type(2) > article.carte-piece:nth-of-type(1) > div.carte-texte > h3 « Sabrina » — h1 suivi de h3 _(390×844 normal, 1366×768 normal)_
- **titres dans l’ordre** — `/boutique` — div.grille-pieces:nth-of-type(2) > article.carte-piece:nth-of-type(1) > div.carte-texte > h3 « Sabrina » — h1 suivi de h3 _(390×844 sansJs, 1366×768 sansJs)_

### contraste insuffisant (6)

- **contraste insuffisant** — `/boutique` — div#sabrina > div.fiche-volet:nth-of-type(2) > div.fiche-texte:nth-of-type(2) > p.moment-type:nth-of-type(1) « Robe · Pour elle » — 1.76:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/boutique` — div#naida > div.fiche-volet:nth-of-type(2) > div.fiche-texte:nth-of-type(2) > p.moment-type:nth-of-type(1) « Ensemble top et pantalon · Pour elle » — 1.76:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/boutique` — div#eliann > div.fiche-volet:nth-of-type(2) > div.fiche-texte:nth-of-type(2) > p.moment-type:nth-of-type(1) « Jupe mi-longue · Pour elle » — 1.76:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/boutique` — div#ciara > div.fiche-volet:nth-of-type(2) > div.fiche-texte:nth-of-type(2) > p.moment-type:nth-of-type(1) « Jupe courte · Pour elle » — 1.76:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/boutique` — div#cuban > div.fiche-volet:nth-of-type(2) > div.fiche-texte:nth-of-type(2) > p.moment-type:nth-of-type(1) « Ensemble chemise et pantalon · Pour lui » — 1.76:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/boutique` — div#e-quality > div.fiche-volet:nth-of-type(2) > div.fiche-texte:nth-of-type(2) > p.moment-type:nth-of-type(1) « T-shirt oversize · Pour lui » — 1.76:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/contact` — section#debut > div.carte-postale:nth-of-type(2) > span.cachet:nth-of-type(1) > span:nth-of-type(1) « Sliim » — avec section#debut > div.carte-postale:nth-of-type(2) > span.cachet:nth-of-type(1) > span:nth-of-type(2) « Lille » _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte coupé (1)

- **texte coupé** — `/retouches` — div.r-ouv-texte:nth-of-type(1) > div.metre > svg.metre-ruban > text:nth-of-type(3) — coupé par section#debut > div.r-ouv-texte:nth-of-type(1) > div.metre > svg.metre-ruban _(768×1024 normal)_

### section sans effet au défilement (2)

- **section sans effet au défilement** — `/atelier` — section#fin.bande.kraft — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_
- **section sans effet au défilement** — `/retouches` — section#demande.demande.kraft — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `retouches.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (7)

- **section sans visuel** — `/` — section#dehors « Dehors Portées en ville, et loin d'elle. Des porte » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/atelier` — section#valeurs « Trois choses qu'on respecte. Les personnes Une mod » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/atelier` — section#fin « Les pièces sont en boutique. Voir la boutique » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/boutique` — section#fiches « Coupe et finitions » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/boutique` — section#retouche « Pas tout à fait votre taille ? Sliim retouche auss » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/retouches` — section#etapes « Comment ça se passe 1 Vous décrivez Le vêtement et » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/retouches` — section#demande « Votre demande de retouche Trois étapes : le vêteme » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/retouches` — section#debut > div.r-ouv-texte:nth-of-type(1) > p.r-ouv-info:nth-of-type(4) « 1 h · prix selon la retouche · réponse par e-mail » _(844×390 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 8 étape(s) notée(s), 34 min de travail pour 95 min de budget, 5 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /atelier, /boutique, /retouches.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2623 ms depuis le premier octet
- Ouverture /atelier (1366×768) : 2486 ms depuis le premier octet
- film de l'ouverture /atelier 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /boutique (1366×768) : 2488 ms depuis le premier octet
- Ouverture /retouches (1366×768) : 2460 ms depuis le premier octet
- Ouverture / (390×844) : 2643 ms depuis le premier octet
- Ouverture /atelier (390×844) : 2479 ms depuis le premier octet
- Ouverture /boutique (390×844) : 2490 ms depuis le premier octet
- Ouverture /retouches (390×844) : 2455 ms depuis le premier octet
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /atelier 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 401 images d’intro, 10 de voile et 110 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /boutique : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /retouches : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 487, tâche la plus longue 0 ms
- Fluidité /atelier 1366×768 (molette) : 0 % d'images lentes sur 275, tâche la plus longue 0 ms
- Fluidité /boutique 1366×768 (molette) : 0 % d'images lentes sur 185, tâche la plus longue 0 ms
- Fluidité /retouches 1366×768 (molette) : 0 % d'images lentes sur 172, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1360, tâche la plus longue 0 ms
- Fluidité /atelier 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /boutique 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Fluidité /retouches 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /atelier 1366×768 : 5 section(s) sur 6 bougent au défilement
- mouvement /boutique 1366×768 : 3 section(s) sur 3 bougent au défilement
- mouvement /retouches 1366×768 : 2 section(s) sur 3 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /atelier 390×844 : 5 section(s) sur 6 bougent au défilement
- mouvement /boutique 390×844 : 3 section(s) sur 3 bougent au défilement
- mouvement /retouches 390×844 : 2 section(s) sur 3 bougent au défilement
- Vitesse / : 0.50 s de calcul au chargement (téléphone ralenti).
- Vitesse /atelier : 0.26 s de calcul au chargement (téléphone ralenti).
- Vitesse /boutique : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.24 s de calcul au chargement (téléphone ralenti).
- Vitesse /retouches : 0.28 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/atelier,/boutique,/contact,/retouches --seulement=fichiers,mesures,mouvement
```
