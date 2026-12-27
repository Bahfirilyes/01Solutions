/* =========================================================
 * CONFIGURATION GÉNÉRALE DU SITE
 * Modifiez ici le nom, les coordonnées et les réseaux.
 * ========================================================= */
window.SITE = {
  brand: "01Consulting",            // Nom de la marque (affiché partout)
  phone: "+213 699 08 23 86",       // Téléphone affiché
  whatsapp: "213699082386",         // Numéro WhatsApp, format international sans + ni espaces
  email: "contact@01consulting.eu",
  city: { fr: "Alger, Algérie", ar: "الجزائر العاصمة، الجزائر", en: "Algiers, Algeria" },
  defaultLang: "fr",                // fr | ar | en
  currency: { fr: "DA", ar: "دج", en: "DZD" },
  // Inscription en ligne des produits (laisser vide : le bouton ouvre WhatsApp)
  signup: {
    fidelite: ""                    // ex. https://fidelite.01consulting.eu/register
  },
  // Adresse où le formulaire « Commander » envoie les commandes (admin01) ; vide : la commande part sur WhatsApp
  orders: "https://01consulting.eu/dz/admin01/api/commandes",                       // ex. https://admin.01consulting.eu/api/commandes
  social: {
    facebook: "",                   // URL complète, laisser vide pour masquer
    instagram: "",
    linkedin: ""
  }
};
