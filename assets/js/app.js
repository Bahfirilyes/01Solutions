/* =========================================================
 * Moteur du site : langue, rendu des solutions, formulaire.
 * Normalement rien à modifier ici pour ajouter une solution.
 * ========================================================= */
(function () {
  "use strict";

  var ICONS = {
    qr: '<path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3z"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2M20 14v2"/>',
    cloud: '<path d="M7 18h10a4 4 0 0 0 .6-7.96A6 6 0 0 0 6.1 9.2 4.5 4.5 0 0 0 7 18z"/>',
    pos: '<rect x="4" y="3" width="16" height="11" rx="2"/><path d="M8 7h8M8 10h5M2 21h20l-2-5H4z"/>',
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>',
    local: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    doc: '<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
    tag: '<path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    grow: '<path d="M3 17l6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    scissors: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M8.1 8.1 20 20M8.1 15.9 20 4"/>',
    stamp: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8" cy="10" r="1.6"/><circle cx="12" cy="10" r="1.6"/><circle cx="16" cy="10" r="1.6"/><circle cx="8" cy="14.5" r="1.6"/><path d="M14.5 14.5h3"/>'
  };
  var WA = '<path fill="currentColor" stroke="none" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/>';

  function icon(name, cls) {
    var body = name === "whatsapp" ? WA : (ICONS[name] || ICONS.spark);
    return '<svg class="' + (cls || "ico") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + body + "</svg>";
  }
  // Logo de la solution (si fourni), sinon son icône. dark = fond sombre.
  function mark(s, dark) {
    if (!s.logo) return icon(s.icon);
    return '<img class="sol-logo" src="' + esc(dark ? s.logo.white : s.logo.color) + '" alt="" width="53" height="32">';
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  /* ---------- Langue ---------- */
  var LANGS = ["fr", "ar", "en"];
  var params = new URLSearchParams(location.search);
  var lang = params.get("lang");
  if (LANGS.indexOf(lang) < 0) lang = localStorage.getItem("lang");
  if (LANGS.indexOf(lang) < 0) lang = SITE.defaultLang || "fr";

  function t(key) { return (I18N[lang] && I18N[lang][key]) || I18N.fr[key] || key; }
  function tr(obj) { return obj ? (obj[lang] || obj.fr || "") : ""; }
  function waLink(text) { return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text); }
  // page d'une solution : page dédiée si elle existe (ex. fidelite.html), sinon la page générée
  function pageOf(s) { return s.page || "solution.html?id=" + encodeURIComponent(s.id); }
  function find(id) { return SOLUTIONS.filter(function (x) { return x.id === id; })[0]; }
  function mock(s) { return s.mock && MOCKS[s.mock] ? MOCKS[s.mock]() : ""; }
  // Chevalet QR à côté du téléphone (menu, carte de fidélité)
  function extra(s) {
    if (s.mock === "menu") return MOCKS.tent();
    if (s.mock === "card") return MOCKS.tent(t("tent_card"));
    return "";
  }
  var arrow = '<span class="arr" aria-hidden="true">→</span>';

  function setLang(l) { lang = l; localStorage.setItem("lang", l); render(); }

  /* ---------- Commun ---------- */
  function renderCommon() {
    var root = document.documentElement;
    root.lang = lang;
    root.dir = lang === "ar" ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-brand]").forEach(function (el) { el.textContent = SITE.brand; });
    document.querySelectorAll("[data-phone]").forEach(function (el) { el.textContent = SITE.phone; el.href = "tel:" + SITE.phone.replace(/\s+/g, ""); });
    document.querySelectorAll("[data-email]").forEach(function (el) { el.textContent = SITE.email; el.href = "mailto:" + SITE.email; });
    document.querySelectorAll("[data-city]").forEach(function (el) { el.textContent = tr(SITE.city); });
    document.querySelectorAll("[data-wa]").forEach(function (el) { el.href = "https://wa.me/" + SITE.whatsapp; });
    document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
    document.querySelectorAll(".lang button").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on);
    });

    var fs = document.getElementById("ft-sol");
    if (fs) fs.innerHTML = SOLUTIONS.map(function (s) {
      return '<li><a href="' + esc(pageOf(s)) + '">' + esc(tr(s.name)) + "</a></li>";
    }).join("");

    var social = document.getElementById("social");
    if (social) social.innerHTML = Object.keys(SITE.social || {}).filter(function (k) { return SITE.social[k]; })
      .map(function (k) { return '<li><a href="' + esc(SITE.social[k]) + '" target="_blank" rel="noopener">' + esc(k.charAt(0).toUpperCase() + k.slice(1)) + "</a></li>"; }).join("");
  }

  /* ---------- Accueil ---------- */
  function renderHome() {
    var stage = document.getElementById("stage");
    if (!stage) return;
    stage.innerHTML = '<div class="st-erp">' + MOCKS.erp() + '</div><div class="st-pos">' + MOCKS.pos() + '</div><div class="st-menu">' + MOCKS.menu() + "</div>";

    var avail = SOLUTIONS.filter(function (s) { return s.status !== "soon"; });
    var soon = SOLUTIONS.filter(function (s) { return s.status === "soon"; });

    document.getElementById("products").innerHTML = avail.map(function (s) {
      var href = pageOf(s);
      return '<article class="prod" style="--acc:' + esc(s.color) + '">' +
        '<div class="prod-txt">' +
          '<p class="prod-name">' + mark(s) + esc(tr(s.name)) + "</p>" +
          "<h3>" + esc(tr(s.tagline)) + "</h3>" +
          "<p>" + esc(tr(s.description)) + "</p>" +
          '<ul class="dots">' + (s.features || []).slice(0, 4).map(function (f) { return "<li>" + esc(tr(f)) + "</li>"; }).join("") + "</ul>" +
          '<div class="acts"><a class="btn" href="' + href + '">' + t("sol_more") + "</a>" +
          '<a class="link" href="index.html?solution=' + encodeURIComponent(s.id) + '#contact">' + t("cta_demo") + " " + arrow + "</a></div>" +
        "</div>" +
        '<div class="prod-vis vis-' + esc(s.mock || "none") + '">' + mock(s) + extra(s) + "</div>" +
      "</article>";
    }).join("");

    document.getElementById("soon").innerHTML =
      "<div><h3>" + t("sol_soon_title") + "</h3><p>" + t("sol_soon_text") + "</p></div>" +
      (soon.length ? '<ul class="soon-list">' + soon.map(function (s) {
        return "<li>" + icon(s.icon) + "<span><b>" + esc(tr(s.name)) + "</b>" + esc(tr(s.tagline)) + "</span></li>";
      }).join("") + "</ul>" : "") +
      '<a class="btn btn-line" href="#contact">' + t("nav_contact") + "</a>";

    document.getElementById("steps").innerHTML = [1, 2, 3, 4].map(function (n) {
      return "<li><h3>" + t("s" + n + "_t") + "</h3><p>" + t("s" + n + "_d") + "</p></li>";
    }).join("");

    document.getElementById("why-grid").innerHTML = [["local", 1], ["doc", 2], ["tag", 3], ["grow", 4]].map(function (w) {
      return '<div class="why">' + icon(w[0]) + "<h3>" + t("why" + w[1] + "_t") + "</h3><p>" + t("why" + w[1] + "_d") + "</p></div>";
    }).join("");

    var sel = document.getElementById("f-solution");
    var cur = sel.value || params.get("solution") || "";
    sel.innerHTML = '<option value="">' + t("f_any") + "</option>" + SOLUTIONS.map(function (s) {
      return '<option value="' + esc(s.id) + '">' + esc(tr(s.name)) + (s.status === "soon" ? " — " + t("soon") : "") + "</option>";
    }).join("");
    sel.value = cur;
  }

  /* ---------- Détail ---------- */
  function fmtPrice(n) { return Number(n).toLocaleString("fr-FR").replace(/[\s\u202f]/g, "\u00a0") + " " + tr(SITE.currency); }

  function priceLabel(p) {
    if (p.price == null) return '<span class="price">' + t("d_quote") + "</span>";
    if (Number(p.price) === 0) return '<span class="price">0 ' + esc(tr(SITE.currency)) + '</span><span class="period">' + t("per_" + (p.period || "forever")) + "</span>";
    var amount = Number(p.price).toLocaleString("fr-FR").replace(/[\s\u202f]/g, "\u00a0"); // espace insécable : le nombre reste entier en arabe
    return '<span class="price">' + amount + " " + esc(tr(SITE.currency)) + '</span><span class="period">' + t("per_" + (p.period || "month")) + "</span>";
  }

  function compareTable(s) {
    if (!s.compare || !s.compare.length) return "";
    function cell(v) {
      if (v === true) return '<span class="yes" aria-hidden="true"></span><span class="sr">' + t("d_included") + "</span>";
      if (v === false) return '<span class="nope" aria-hidden="true">–</span><span class="sr">' + t("d_excluded") + "</span>";
      return esc(tr(v));
    }
    return '<div class="compare"><h3>' + t("d_compare") + '</h3><div class="compare-scroll"><table>' +
      '<thead><tr><th scope="col"><span class="sr">' + t("d_features") + "</span></th>" +
        s.plans.map(function (p) { return '<th scope="col"' + (p.featured ? ' class="hl"' : "") + ">" + esc(tr(p.name)) + "</th>"; }).join("") +
      "</tr></thead><tbody>" +
      s.compare.map(function (row) {
        return '<tr><th scope="row">' + esc(tr(row.label)) + "</th>" +
          row.values.map(function (v, i) { return "<td" + (s.plans[i] && s.plans[i].featured ? ' class="hl"' : "") + ">" + cell(v) + "</td>"; }).join("") + "</tr>";
      }).join("") +
      "</tbody></table></div></div>";
  }

  function renderDetail() {
    var root = document.getElementById("detail");
    if (!root) return;
    var s = find(params.get("id"));
    if (!s) {
      root.innerHTML = '<section class="band"><div class="wrap"><p>' + t("not_found") + '</p><a class="btn" href="index.html">' + t("d_back") + "</a></div></section>";
      return;
    }
    document.title = tr(s.name) + " · " + SITE.brand;
    var soon = s.status === "soon";
    var demo = "index.html?solution=" + encodeURIComponent(s.id) + "#contact";
    var hasPrice = (s.plans || []).some(function (p) { return p.price != null && Number(p.price) > 0; });

    root.innerHTML =
      '<section class="band d-hero" style="--acc:' + esc(s.color) + '"><div class="wrap d-hero-in">' +
        '<div class="d-txt">' +
          '<a class="back" href="index.html#solutions"><span class="arr back-arr" aria-hidden="true">←</span> ' + t("d_back") + "</a>" +
          '<p class="prod-name">' + mark(s, true) + esc(tr(s.name)) + (soon ? ' <span class="tag-soon">' + t("soon") + "</span>" : "") + "</p>" +
          "<h1>" + esc(tr(s.tagline)) + "</h1>" +
          '<p class="lead">' + esc(tr(s.description)) + "</p>" +
          (soon ? '<p class="note">' + t("d_soon_text") + "</p>" : "") +
          '<div class="acts"><a class="btn btn-light" href="' + demo + '">' + t("cta_demo") + "</a>" +
          '<a class="btn btn-ghost-light" target="_blank" rel="noopener" href="' + waLink(t("msg_hello") + " " + tr(s.name)) + '">' + icon("whatsapp") + t("cta_whatsapp") + "</a></div>" +
        "</div>" +
        '<div class="d-vis vis-' + esc(s.mock || "none") + '">' + mock(s) + extra(s) + "</div>" +
      "</div></section>" +

      '<section class="band"><div class="wrap d-cols">' +
        '<div><h2>' + t("d_for") + '</h2><p class="audience">' + esc(tr(s.audience)) + "</p></div>" +
        "<div><h2>" + t("d_features") + '</h2><ul class="feat">' +
          (s.features || []).map(function (f) { return "<li>" + esc(tr(f)) + "</li>"; }).join("") +
        "</ul></div>" +
      "</div></section>" +

      ((s.plans && s.plans.length) ?
        '<section class="band soft" id="plans"><div class="wrap">' +
          '<div class="head"><h2>' + t("d_plans") + "</h2>" + (hasPrice ? "" : '<p class="muted">' + t("d_plans_note") + "</p>") + "</div>" +
          '<div class="plans">' + s.plans.map(function (p) {
            return '<div class="plan' + (p.featured ? " top" : "") + '">' +
              (p.featured ? '<span class="flag">' + t("d_featured") + "</span>" : "") +
              "<h3>" + esc(tr(p.name)) + "</h3>" +
              (p.tagline ? '<p class="plan-tag">' + esc(tr(p.tagline)) + "</p>" : "") +
              '<div class="plan-price">' + priceLabel(p) + "</div>" +
              '<ul class="feat">' + (p.items || []).map(function (i) {
                return i.no
                  ? '<li class="no"><span class="sr">' + t("d_excluded") + " : </span>" + esc(tr(i)) + "</li>"
                  : "<li>" + esc(tr(i)) + "</li>";
              }).join("") + "</ul>" +
              '<a class="btn' + (p.featured ? "" : " btn-line") + '" target="_blank" rel="noopener" href="' +
                waLink(t("msg_hello") + " " + tr(s.name) + " · " + tr(p.name)) + '">' + t("d_choose") + "</a>" +
            "</div>";
          }).join("") + "</div>" +
          (s.trial ? '<p class="trial">' + esc(tr(s.trial)) + ' <a class="link" href="' + demo + '">' + t("d_trial_cta") + ' <span class="arr" aria-hidden="true">→</span></a></p>' : "") +
          compareTable(s) +
          bundles(s) +
        "</div></section>" : "") +

      '<section class="band cta"><div class="wrap cta-in"><div><h2>' + t("d_cta_title") + "</h2><p>" + t("d_cta_text") + "</p></div>" +
        '<a class="btn btn-light" href="' + demo + '">' + t("cta_demo") + "</a></div></section>";
  }

  /* Packs 01Salon + 01Fidélité (window.BUNDLES, solutions.js) */
  function bundles(s) {
    var B = window.BUNDLES;
    if (!s.bundles || !B) return "";
    return '<div class="bundles"><div class="head"><h2>' + esc(tr(B.title)) + '</h2><p class="muted">' + esc(tr(B.sub)) + "</p></div>" +
      '<div class="plans">' + B.packs.map(function (p) {
        return '<div class="plan' + (p.featured ? " top" : "") + '">' +
          "<h3>" + esc(tr(p.name)) + "</h3>" +
          '<div class="plan-price">' + priceLabel(p) + ' <s class="was">' + fmtPrice(p.was) + "</s></div>" +
          '<p class="save">' + esc(tr(B.save).replace("{n}", fmtPrice(p.was - p.price).replace(/\s*\S+$/, ""))) + "</p>" +
          '<ul class="feat">' + p.items.map(function (i) { return "<li>" + esc(tr(i)) + "</li>"; }).join("") + "</ul>" +
          '<a class="btn' + (p.featured ? "" : " btn-line") + '" href="fidelite.html?commande=' + p.key + '#fx-commande">' + t("d_choose") + "</a>" +
        "</div>";
      }).join("") + "</div></div>";
  }

  /* ---------- Formulaire ---------- */
  function bindForm() {
    var form = document.getElementById("contact-form");
    if (!form || form.dataset.bound) return;
    form.dataset.bound = "1";
    function v(id) { return (document.getElementById(id).value || "").trim(); }
    function message() {
      var sol = find(v("f-solution"));
      var lines = [
        t("msg_hello") + " " + (sol ? tr(sol.name) : SITE.brand), "",
        t("f_name") + " : " + v("f-name"),
        t("f_company") + " : " + v("f-company"),
        t("f_phone") + " : " + v("f-phone"),
        t("f_wilaya") + " : " + v("f-wilaya")
      ];
      if (v("f-message")) lines.push("", v("f-message"));
      return lines.join("\n");
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.reportValidity()) window.open(waLink(message()), "_blank", "noopener");
    });
    document.getElementById("send-mail").addEventListener("click", function (e) {
      e.preventDefault();
      if (!form.reportValidity()) return;
      location.href = "mailto:" + SITE.email + "?subject=" + encodeURIComponent(t("cta_demo") + " · " + SITE.brand) + "&body=" + encodeURIComponent(message());
    });
  }

  function bindNav() {
    var toggle = document.querySelector(".burger");
    var nav = document.getElementById("nav");
    if (toggle && !toggle.dataset.bound) {
      toggle.dataset.bound = "1";
      toggle.addEventListener("click", function () {
        var open = nav.classList.toggle("open");
        toggle.setAttribute("aria-expanded", open);
      });
      nav.addEventListener("click", function (e) { if (e.target.closest("a")) nav.classList.remove("open"); });
    }
    document.querySelectorAll(".lang button").forEach(function (b) {
      if (b.dataset.bound) return;
      b.dataset.bound = "1";
      b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
    });
  }

  function render() { renderCommon(); renderHome(); renderDetail(); bindForm(); bindNav(); }

  document.addEventListener("DOMContentLoaded", function () {
    render();
    if (location.hash) { var el = document.querySelector(location.hash); if (el) el.scrollIntoView(); }
  });
})();
