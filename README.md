# Site vitrine — solutions informatiques (Algérie)

Site statique (HTML/CSS/JS, aucun serveur requis), en français, arabe (RTL) et anglais.

## Fichiers à modifier

| Fichier | Contenu |
|---|---|
| `assets/js/config.js` | Nom de la marque, téléphone, WhatsApp, e-mail, ville, réseaux sociaux |
| `assets/js/solutions.js` | Catalogue des solutions : textes, fonctionnalités, offres et prix |
| `assets/js/i18n.js` | Textes de l'interface dans les 3 langues |
| `assets/js/mockups.js` | Écrans d'illustration des produits (menu QR, ERP, caisse) |
| `assets/css/style.css` | Couleurs (`--navy`, `--blue`…) et mise en page |

## Ajouter une solution

Dans `assets/js/solutions.js`, copiez un bloc `{ ... }`, donnez-lui un `id` unique, et remplissez-le.
- `status: "soon"` l'affiche comme « Bientôt disponible ».
- Sa page est générée automatiquement : `solution.html?id=<id>`.
- Elle apparaît aussi dans la liste du formulaire de contact.

## Prix

Dans `plans`, `price: null` affiche « Sur devis ». Mettez un nombre (en DA) pour afficher un prix,
et `period` = `month`, `year` ou `once`.

## Contact

Le formulaire ouvre WhatsApp avec un message pré-rempli (ou le client de messagerie via le lien e-mail).
Aucune donnée n'est stockée par le site.

## Langue

Bouton FR / ع / EN dans l'en-tête ; choix mémorisé. On peut forcer une langue avec `?lang=ar` dans l'URL.

## Après une modification

Augmentez le numéro `?v=` des fichiers CSS/JS dans `index.html` et `solution.html` pour que les visiteurs ne gardent pas l'ancienne version en cache.
