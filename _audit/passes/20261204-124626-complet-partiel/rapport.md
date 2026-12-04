# Rapport d’audit

Projet : `sliimstudio-maquette` · 04/12/2026 13:51:55 · 5 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261204-124626-complet-partiel` · version ?v=1
- Échecs : **2**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261204-121954-rapide | rapide | toutes | toutes | 12 | 4 | 1 | échecs |
| 20261204-122733-standard | standard | toutes | toutes | 14 | 10 | 1 | échecs |
| 20261204-124242-standard-cible-partiel | standard | /,/404,/atelier,/boutique,/contact,/retouches | fichiers, mesures, mouvement | 0 | 6 | 0 | complet |
| **20261204-124626-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 2 | 4 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > p.ouv-info:nth-of-type(4) « 6 pièces · de 45 à 120 € · retouches à Lille » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > p.ouv-actions:nth-of-type(3) > a.bouton:nth-of-type(1) « Voir la boutique » _(1000×560 sansJs)_

## À regarder

### section sans visuel (4)

- **section sans visuel** — `/` — section#dehors « Dehors Portées en ville, et loin d'elle. Des porte » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs, 768×1024 sansJs)_
- **section sans visuel** — `/atelier` — section#valeurs « Trois choses qu'on respecte. Les personnes Une mod » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/boutique` — section#retouche « Pas tout à fait votre taille ? Sliim retouche auss » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/retouches` — section#etapes « Comment ça se passe 1 Vous décrivez Le vêtement et » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /atelier : aucune section épinglée ou plein écran.
- Tient dans l'écran /boutique : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /retouches : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/ --seulement=fichiers,mesures
```
