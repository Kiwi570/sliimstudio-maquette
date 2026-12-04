# Sliim Studio : maquette v1

Maquette du futur site de Sliim Studio (vêtements faits main, pièce par pièce, et retouches à Lille), réalisée à partir du site actuel www.sliimstudio.com.

- En ligne : https://sliimstudio-maquette.vercel.app
- Pages : accueil, Boutique, L'atelier, Retouches, Contact, 404.
- Direction « Pièce par pièce » : écru (le fond des photos studio), kraft (le papier du patron), encre, moutarde (la jupe Ciara). Titres Bricolage Grotesque, texte DM Sans, polices hébergées avec le site.
- Moment de l'accueil : en défilant, les pièces du patron se rassemblent puis deviennent Sabrina, Ciara et Cuban portées, avec leurs détails réels et leur prix.

## Ce que le client doit fournir (à compléter)

- Mentions légales : raison sociale, nom du ou de la responsable, statut, SIRET, adresse du siège.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse à vérifier au moment de la mise en ligne).
- Politique de confidentialité (formulaires de contact, de retouche et lettre d'information).
- Tailles disponibles pour chaque pièce : le site actuel propose XS, S, M, L et Taille unique dans ses filtres sans dire quelle pièce existe dans quelle taille. La maquette affiche XS à L avec la mention « Disponibilité par taille confirmée à la commande ».
- Composition d'Éliann : le site actuel affiche 70 % coton, 27 % polyamide, 3 % élasthanne (la même que Naïda) alors que la pièce est décrite « en coton ». À confirmer.
- Coloris d'Éliann, de Ciara et de Cuban (non indiqués sur les fiches actuelles).
- Retouches : adresse de l'atelier à Lille, horaires, fourchette de prix si elle existe. Sans horaires fournis, la maquette n'affiche aucun créneau : la demande se fait en ligne et Sliim répond par e-mail.
- Lieu de fabrication exact (le site parle d'une production « locale »).
- Quel compte Instagram mettre en avant : le site actuel renvoie à la fois vers @sliimstudio et @sliimvenom.
- Crédits des photos (photographe, modèles) si le client souhaite les afficher.

### Retiré ou remplacé faute d'information
- Aucun téléphone ni adresse postale n'apparaît (absents du site actuel) : contact par e-mail et Instagram.
- Aucun avis, aucun chiffre de vente ni nombre d'exemplaires par série : rien n'a été inventé.
- Page « Connexion » du site actuel : non reprise (sans lien sur le site actuel).

## Incohérences relevées sur le site actuel
- La fiche de Ciara a l'adresse « jupe-éliann » ; Éliann s'appelle « Éliann longue » sur l'accueil.
- La fiche d'E-quality a l'adresse « sweat-à-capuche » alors que c'est un T-shirt.
- Le message « Merci pour votre envoi ! » de la lettre d'information est visible avant tout envoi.
- La page mentions légales renvoie au site sans donner les informations.

## Images
- Vraies photos du site actuel pour toutes les pièces et tous les portraits.
- Images générées (Grok), marquées « Illustration générée » sur le site : table de coupe (L'atelier), atelier, pile de tissus, ourlet épinglé (Retouches et accueil), couture interrompue (404). Aucun vêtement n'a été généré. **La mention « Illustration générée » doit rester sur le site final.**
- Teintes des échantillons de la page L'atelier : relevées sur les photos des pièces.

## À la mise en ligne définitive
- Retirer `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`).
- Remplacer le panier, le paiement, la demande de retouche, le formulaire de contact et la lettre d'information simulés par les vrais services (boutique Wix ou autre, e-mail).
- Remplacer « Mentions légales et politique de confidentialité : à compléter » du pied de page par les vraies pages.
- Garder la mention « Illustration générée ».

## Modifier la maquette
Textes : `donnees/textes/fr.json`. Pièces de la boutique : `donnees/boutique.json`. Pages : `source/pages/*.mjs`. Après une modification : `node outils/generer.mjs`.
