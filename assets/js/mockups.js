/* =========================================================
 * Visuels des produits (écrans d'illustration en HTML/SVG).
 * Données d'exemple uniquement.
 * ========================================================= */
(function () {
  "use strict";

  function plate(c1, c2) {
    return '<svg class="plate" viewBox="0 0 40 40" aria-hidden="true">' +
      '<circle cx="20" cy="21" r="18" fill="#000" opacity=".08"/>' +
      '<circle cx="20" cy="20" r="18" fill="#fff"/><circle cx="20" cy="20" r="13.5" fill="#f1f1ee"/>' +
      '<ellipse cx="20" cy="20" rx="10" ry="8.5" fill="' + c1 + '"/>' +
      '<circle cx="16" cy="18" r="2.6" fill="' + c2 + '"/><circle cx="23" cy="22" r="2.2" fill="' + c2 + '"/>' +
      '<circle cx="22" cy="16" r="1.6" fill="#5c8a3a"/></svg>';
  }

  /* QR code décoratif (motif stable) */
  function qr() {
    var n = 25, cells = "", seed = 7;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    function finder(x, y) {
      return '<rect x="' + x + '" y="' + y + '" width="7" height="7" fill="#001643"/>' +
        '<rect x="' + (x + 1) + '" y="' + (y + 1) + '" width="5" height="5" fill="#fff"/>' +
        '<rect x="' + (x + 2) + '" y="' + (y + 2) + '" width="3" height="3" fill="#001643"/>';
    }
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) {
      var inF = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
      if (!inF && rnd() > 0.52) cells += '<rect x="' + x + '" y="' + y + '" width="1" height="1"/>';
    }
    return '<svg class="qr" viewBox="-2 -2 ' + (n + 4) + ' ' + (n + 4) + '" shape-rendering="crispEdges" aria-hidden="true">' +
      '<rect x="-2" y="-2" width="' + (n + 4) + '" height="' + (n + 4) + '" fill="#fff"/>' +
      '<g fill="#001643">' + cells + "</g>" + finder(0, 0) + finder(n - 7, 0) + finder(0, n - 7) + "</svg>";
  }

  function menu() {
    var items = [
      ["Chorba frik", "Soupe de blé vert, agneau, coriandre", "450", "#c2552d", "#e9a23b"],
      ["Couscous royal", "Semoule, légumes, merguez, poulet", "1 600", "#e3b75a", "#b5472b"],
      ["Tajine zitoune", "Poulet, olives, champignons", "1 200", "#a86a2c", "#7a9a3a"],
      ["Bourek", "Feuille croustillante, viande hachée", "300", "#d99a3e", "#8c3b1f"],
      ["Salade méchouia", "Poivrons et tomates grillés", "400", "#b8432a", "#e0a03a"],
      ["Kalb el louz", "Semoule, amandes, sirop de fleur d'oranger", "250", "#e2b470", "#f4e3c1"]
    ];
    return '<div class="mk phone"><div class="scr menu">' +
      '<div class="m-hero"><svg viewBox="0 0 200 110" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        '<defs><linearGradient id="mh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a2e12"/><stop offset="1" stop-color="#d9772b"/></linearGradient></defs>' +
        '<rect width="200" height="110" fill="url(#mh)"/>' +
        '<ellipse cx="120" cy="96" rx="80" ry="22" fill="#5a2310" opacity=".55"/>' +
        '<circle cx="126" cy="70" r="40" fill="#fff"/><circle cx="126" cy="70" r="31" fill="#efe9df"/>' +
        '<ellipse cx="126" cy="70" rx="24" ry="20" fill="#e6bf63"/>' +
        '<circle cx="117" cy="64" r="6" fill="#b5472b"/><circle cx="134" cy="75" r="5" fill="#b5472b"/><circle cx="131" cy="60" r="4" fill="#5c8a3a"/><circle cx="119" cy="78" r="3.5" fill="#5c8a3a"/>' +
      '</svg><div class="m-name">Dar El Yasmine<small>Cuisine traditionnelle · Table 7</small></div></div>' +
      '<div class="m-tabs"><b>Plats</b><span>Entrées</span><span>Desserts</span><span>Boissons</span></div>' +
      items.map(function (i) {
        return '<div class="m-item">' + plate(i[3], i[4]) + '<div><strong>' + i[0] + '</strong><small>' + i[1] + '</small></div><em>' + i[2] + ' DA</em></div>';
      }).join("") +
      '<div class="m-cta">Commander · 3 articles</div>' +
    "</div></div>";
  }

  function erp() {
    var bars = [38, 45, 41, 52, 48, 60, 57, 63, 58, 70, 74, 82];
    var rows = [
      ["FA2612-0142", "SARL El Baraka", "154 700", "Payée", "ok"],
      ["FA2612-0141", "Eurl Nour Distribution", "86 200", "En retard", "late"],
      ["FA2612-0140", "Pharmacie Ibn Sina", "42 950", "Payée", "ok"],
      ["FA2612-0139", "Boulangerie Amine", "18 400", "Brouillon", "draft"]
    ];
    var nav = ["Accueil", "Tiers", "Produits", "Commercial", "Facturation", "Stock", "Banque"];
    return '<div class="mk browser"><div class="b-bar"><i></i><i></i><i></i><span>Dolibarr · Tableau de bord</span></div>' +
      '<div class="scr erp"><aside>' + nav.map(function (n, k) { return '<span' + (k === 0 ? ' class="on"' : "") + ">" + n + "</span>"; }).join("") + "</aside>" +
      "<main>" +
        '<div class="e-kpis">' +
          '<div><small>Chiffre d\'affaires · déc.</small><b>4 862 300 DA</b><em class="up">+12 % sur novembre</em></div>' +
          '<div><small>Factures impayées</small><b>7</b><em>318 400 DA</em></div>' +
          '<div><small>Commandes à livrer</small><b>14</b><em>dont 3 aujourd\'hui</em></div>' +
        "</div>" +
        '<div class="e-chart"><small>Ventes 2026</small><div class="e-bars">' +
          bars.map(function (h, k) { return '<i style="height:' + h + '%"' + (k === 11 ? ' class="on"' : "") + "></i>"; }).join("") +
        "</div></div>" +
        '<div class="e-table">' + rows.map(function (r) {
          return "<div><span>" + r[0] + "</span><span>" + r[1] + "</span><span>" + r[2] + ' DA</span><span class="pill ' + r[4] + '">' + r[3] + "</span></div>";
        }).join("") + "</div>" +
      "</main></div></div>";
  }

  function pos() {
    var lines = [["2", "Café crème", "320"], ["1", "Msemen au miel", "80"], ["1", "Jus d'orange pressé", "200"], ["3", "Eau minérale 0,5 L", "90"]];
    var tiles = [
      ["Café", "120", "#6f4e37"], ["Café crème", "160", "#a47551"], ["Thé à la menthe", "100", "#3f8f5b"],
      ["Croissant", "70", "#d9a24a"], ["Msemen", "80", "#c98b3a"], ["Mahjouba", "120", "#c0582c"],
      ["Jus d'orange", "200", "#f08c1a"], ["Eau 0,5 L", "30", "#3b8fd1"], ["Limonade", "90", "#c9b92c"]
    ];
    return '<div class="mk tablet"><div class="scr pos">' +
      '<div class="p-ticket"><b>Table 4</b>' +
        lines.map(function (l) { return "<div><span>" + l[0] + " ×</span><span>" + l[1] + "</span><span>" + l[2] + "</span></div>"; }).join("") +
        '<div class="p-total"><span>Total</span><strong>690 DA</strong></div>' +
        '<div class="p-pay"><span>Espèces</span><span>Carte CIB</span></div>' +
      "</div>" +
      '<div class="p-grid"><div class="p-cats"><b>Boissons</b><span>Viennoiserie</span><span>Snacks</span></div><div class="p-tiles">' +
        tiles.map(function (t) { return '<div style="--c:' + t[2] + '"><span>' + t[0] + "</span><small>" + t[1] + " DA</small></div>"; }).join("") +
      "</div></div>" +
    "</div></div>";
  }

  /* Carte de fidélité sur téléphone (01Fidélité) */
  function card() {
    var dots = "";
    for (var i = 1; i <= 10; i++) {
      dots += i <= 7 ? '<span class="on"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>'
        : i === 10 ? '<span class="gift"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0"/></svg></span>'
        : "<span>" + i + "</span>";
    }
    return '<div class="mk phone"><div class="scr loyal">' +
      '<div class="l-top"><b>C</b><span>Café Les Oliviers</span></div>' +
      '<div class="l-card"><div class="l-head"><span>Bonjour Amel</span><strong>7 / 10</strong></div>' +
        '<div class="l-dots">' + dots + "</div>" +
        '<div class="l-gift"><small>Votre cadeau</small>Un café offert</div></div>' +
      '<p class="l-left">Encore 3 tampons avant votre cadeau.</p>' +
      '<div class="l-btn">Tamponner ma carte</div>' +
      '<div class="l-code"><span>0</span><span>8</span><span>1</span><span>·</span></div>' +
      '<p class="l-note">Sans application · FR · ع · EN</p>' +
    "</div></div>";
  }

  /* Ticket de file d'attente sur téléphone (01Salon) */
  function queue() {
    return '<div class="mk phone"><div class="scr loyal qx">' +
      '<div class="l-top"><b>B</b><span>Barber Yacine</span></div>' +
      '<div class="l-card q-ticket"><small>Votre ticket</small><strong>14</strong><span>Amine</span></div>' +
      '<div class="q-ahead"><div><small>Personnes avant vous</small><b>2</b></div><div><small>Attente estimée</small><b>≈ 40 min</b></div></div>' +
      '<p class="l-left">On vous prévient sur ce téléphone quand c\'est bientôt à vous.</p>' +
      '<div class="l-btn">Réserver un rendez-vous</div>' +
      '<p class="l-note">Sans application · ع · FR</p>' +
    "</div></div>";
  }

  function tent(label) {
    return '<div class="mk tent">' + qr() + "<span>Scannez pour voir le menu</span></div>";
  }

  window.MOCKS = { menu: menu, erp: erp, pos: pos, card: card, queue: queue, qr: qr, tent: tent };
})();
