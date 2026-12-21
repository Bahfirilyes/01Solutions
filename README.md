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

## Page dédiée 01Fidélité

`fidelite.html` est une page de vente complète (comparatif, prix mensuels/annuels, calcul de rentabilité, FAQ) :
textes dans `assets/js/fidelite.js` (objet `L`, une section par langue), styles dans `assets/css/fidelite.css`.
Les formules et prix viennent du bloc « fidelite » de `solutions.js`. Une solution qui a `page: "..."` pointe vers
sa page dédiée au lieu de `solution.html?id=...`. Les boutons « Essayer gratuitement » mènent à la démo (`#essai`) : le commerçant dessine sa carte (nom, activité,
couleur, tampons, cadeau) puis « Créer mon compte gratuit » ouvre l'inscription de 01Fidélité avec ces choix
(`/register?shop=&activity=&color=&stamps=&reward=&lang=`). Adresse de l'inscription : `SITE.signup.fidelite` dans
`config.js` (vide = le bouton ouvre WhatsApp avec la carte décrite).

## Prix

Dans `plans`, `price: null` affiche « Sur devis ». Mettez un nombre (en DA) pour afficher un prix,
et `period` = `month`, `year` ou `once`. `yearly` (en DA) ajoute le prix annuel sur la page 01Fidélité.

## Contact

Le formulaire ouvre WhatsApp avec un message pré-rempli (ou le client de messagerie via le lien e-mail).
Aucune donnée n'est stockée par le site.

## Langue

Bouton FR / ع / EN dans l'en-tête ; choix mémorisé. On peut forcer une langue avec `?lang=ar` dans l'URL.

## Après une modification

Augmentez le numéro `?v=` des fichiers CSS/JS dans `index.html` et `solution.html` pour que les visiteurs ne gardent pas l'ancienne version en cache.
