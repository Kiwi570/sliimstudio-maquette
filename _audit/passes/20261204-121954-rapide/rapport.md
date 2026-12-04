# Rapport d’audit

Projet : `sliimstudio-maquette` · 04/12/2026 13:24:43 · 5 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **12 échec(s)**
- Passe : `20261204-121954-rapide` · version ?v=1
- Échecs : **12**
- À regarder : **4**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (10), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (18), souris immobile (1), vitesse (1), captures (1)

## Échecs

### photo faible affichée en grand (6)

- **photo faible affichée en grand** — `/` — div.moment-photo.courante:nth-of-type(1) > figure.media > picture > img — sabrina-face (4/5, faible, 45 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — div.moment-photo:nth-of-type(2) > figure.media > picture > img — ciara-face (4/5, faible, 45 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — div.moment-photo:nth-of-type(3) > figure.media > picture > img — cuban-face (4/5, faible, 45 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — div.moment-photo.courante:nth-of-type(1) > figure.media > picture > img — sabrina-face (4/5, faible, 33 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/` — div.moment-photo:nth-of-type(2) > figure.media > picture > img — ciara-face (4/5, faible, 33 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/` — div.moment-photo:nth-of-type(3) > figure.media > picture > img — cuban-face (4/5, faible, 33 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### lien profond (6)

- **lien profond** — `/ → /boutique#sabrina` — section cachée sous l'en-tête (65 px) _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /boutique#ciara` — section cachée sous l'en-tête (65 px) _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /boutique#cuban` — section cachée sous l'en-tête (65 px) _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /boutique#naida` — section cachée sous l'en-tête (65 px) _(1366×768 lien profond, 390×844 lien profond)_
- **lien profond** — `/ → /boutique#eliann` — section cachée sous l'en-tête (65 px) _(1366×768 lien profond)_
- **lien profond** — `/ → /boutique#e-quality` — section cachée sous l'en-tête (65 px) _(1366×768 lien profond)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `retouches.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### texte de contenu sous 13 px (ordinateur) (1)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#retouche > div.encart-media:nth-of-type(1) > figure.media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (1)

- **section sans visuel** — `/` — section#dehors « Dehors Portées en ville, et loin d'elle. Des porte » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_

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
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2660 ms depuis le premier octet
- Ouverture / (390×844) : 2649 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 99 images d’intro, 0 de voile et 22 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 489, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1378, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.51 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,parcours
```
