/* =========================================================
 * Page 01Fidélité (fidelite.html) : textes en 3 langues et rendu.
 * Prix et formules : assets/js/solutions.js (bloc « fidelite »).
 * La langue suit le bouton FR / ع / EN du site (attribut lang de <html>).
 * ========================================================= */
(function () {
  "use strict";

  var L = {
    fr: {
      title: "01Fidélité · Carte de fidélité digitale en Algérie",
      kicker: "Carte de fidélité digitale · Algérie",
      h1a: "Vos clients reviennent.",
      h1b: "Même quand vous n'y pensez pas.",
      sub: "La carte à tampons sur le téléphone de vos clients : sans application à télécharger, installée sur l'écran d'accueil, avec des rappels automatiques qui les font revenir… et un parrainage qui leur fait amener leurs amis.",
      cta_try: "Essayer gratuitement",
      cta_prices: "Voir les prix",
      chips: ["Gratuit à vie jusqu'à 30 clients", "14 jours Pro offerts", "Vos clients vous amènent leurs amis", "Sans engagement"],
      notif_app: "maintenant",
      notif_title: "Café El Bahdja",
      notif_body: "Plus que 2 tampons pour votre café offert. On vous attend !",
      pass_label: "TAMPONS",
      pass_reward: "Cadeau",
      pass_reward_v: "Un café offert",

      pain_kicker: "Le problème",
      pain_title: "La carte en carton vous fait perdre des clients",
      pains: [
        ["Elle se perd", "Oubliée dans un portefeuille, abîmée, jetée : le client recommence à zéro… ou ne revient pas."],
        ["Vous ne savez pas qui revient", "Ni nom, ni numéro : impossible de connaître vos habitués et de les remercier."],
        ["Vous ne pouvez pas les rappeler", "Un client qui ne revient plus disparaît sans que vous le sachiez."]
      ],

      how_kicker: "Comment ça marche",
      how_title: "Prêt en 10 minutes. Vos clients, en 10 secondes.",
      steps: [
        ["Posez l'affiche", "Imprimez votre affiche QR (A4, A5 ou A6) et posez-la à la caisse."],
        ["Le client scanne", "Il tape son prénom (et son numéro, s'il le veut) : sa carte est sur son téléphone. Rien à installer."],
        ["Un tampon par visite", "Vous tapez votre code à 4 chiffres sur son téléphone, ou vous scannez sa carte. Carte à points : vous saisissez aussi le montant de l'achat."],
        ["Le cadeau le fait revenir", "Carte pleine, cadeau offert. La carte repart à zéro, et lui revient."]
      ],

      feat_kicker: "Fonctions",
      feat_title: "Tout pour faire revenir vos clients",
      feat_sub: "Les fonctions des offres les plus complètes du marché, réunies dans une seule carte.",
      feats: [
        ["wallet", "Sur l'écran d'accueil", "Android ou iPhone : la carte s'installe comme une application, sans Play Store ni App Store. Toujours là, jamais perdue."],
        ["invite", "Parrainage : vos clients amènent leurs amis", "Chaque client invite ses amis depuis sa carte, sur WhatsApp. À la première visite de l'ami, il gagne un tampon."],
        ["coupon", "Points et bons d'achat", "Pharmacie, supérette, parfumerie : vous saisissez le montant de l'achat, le client cumule des points. Exemple : un bon de 500 DA tous les 20 000 DA d'achats."],
        ["phone", "Carte retrouvée en un instant", "Téléphone changé ou lien perdu ? Le client retrouve sa carte et ses tampons avec son numéro."],
        ["bell", "Rappels automatiques", "Cadeau qui attend, dernier tampon, client absent : le bon message part tout seul, avec vos propres mots si vous le voulez."],
        ["megaphone", "Un message à tous… ou à un client", "Une promo, un nouveau produit, un horaire spécial : directement sur le téléphone de vos clients."],
        ["gift", "Premier tampon offert", "En option, le client reçoit un tampon dès qu'il crée sa carte : il a déjà une bonne raison de revenir."],
        ["whatsapp", "Relance WhatsApp en un clic", "La liste des clients à relancer, avec un message déjà prêt."],
        ["shield", "Anti-triche", "Code commerçant à 4 chiffres, modifiable à tout moment, ou scan de la carte, et délai minimum entre deux passages."],
        ["palette", "À votre image", "Votre logo, vos couleurs, 7 thèmes et 13 images de tampons : café, ciseaux, pizza…"],
        ["lang", "Français, arabe, anglais", "Chaque client voit sa carte dans sa langue, l'arabe de droite à gauche compris."],
        ["chart", "Statistiques", "Visites, clients actifs, cadeaux remis : voyez ce que la fidélité vous rapporte."],
        ["star", "Avis Google et réseaux", "Un bouton « Laisser un avis » et vos réseaux sociaux sur chaque carte."],
        ["poster", "Affiche prête à imprimer", "Votre QR code sur une affiche soignée, en A4, A5 ou A6."],
        ["users", "Votre fichier clients", "Prénom, numéro, visites, montant des achats : vos habitués enfin réunis, et ils sont à vous."]
      ],

      ref_kicker: "Parrainage inclus dès l'Essentiel",
      ref_title: "Vos clients font votre publicité.",
      ref_text: "Le bouche-à-oreille est la meilleure publicité d'un commerce de quartier. Avec 01Fidélité, il devient automatique : chaque client invite ses amis depuis sa carte, et il est récompensé quand ils viennent.",
      ref_steps: [
        ["Il invite ses amis", "Depuis sa carte, il envoie son lien sur WhatsApp en un geste."],
        ["L'ami crée sa carte", "Il ouvre le lien et tape son prénom : sa carte est prête, et il sait où venir."],
        ["Il gagne un tampon", "À la première vraie visite de l'ami, le client gagne un tampon et reçoit une notification."]
      ],
      ref_points: ["Récompensé seulement si l'ami vient vraiment chez vous", "Une seule fois par ami : pas de triche", "Vous voyez qui a invité qui, dans votre liste de clients", "Activable ou désactivable à tout moment"],
      ref_from: "Amine",
      ref_msg: "Je te conseille le Café El Bahdja ☕ Crée ta carte de fidélité avec mon lien 👇",
      ref_link: "Ma carte de fidélité · Café El Bahdja",
      ref_btn: "Inviter mes amis sur WhatsApp",
      ref_notif: "Sara est venue grâce à vous : +1 tampon offert 🎁",
      spot_kicker: "Comme une vraie application",
      spot_title: "Votre commerce sur leur écran d'accueil.",
      spot_text: "En trois gestes, vos clients installent leur carte sur leur téléphone, Android comme iPhone, avec le logo de votre commerce. Vos messages et vos rappels leur arrivent en notification, même téléphone verrouillé.",
      spot_points: ["Sans Play Store ni App Store", "Mise à jour à chaque tampon", "Vos messages arrivent en notification"],
      lock_time: "18:42",
      lock_date: "jeudi 8 janvier",

      cmp_kicker: "Comparatif",
      cmp_title: "Pourquoi 01Fidélité ?",
      cmp_sub: "Comparé à la carte en carton et à ce que proposent habituellement les autres cartes digitales.",
      cmp_cols: ["01Fidélité", "Autres cartes digitales", "Carte en carton"],
      cmp_rows: [
        ["Impossible à perdre", 1, 1, 0],
        ["Sans application à installer", 1, "Selon l'offre", "—"],
        ["Installée sur l'écran d'accueil (Android et iPhone)", 1, "Selon l'offre", 0],
        ["Rappels automatiques (cadeau, dernier tampon, absence)", 1, "Selon l'offre", 0],
        ["Relance WhatsApp en un clic", 1, "Selon l'offre", 0],
        ["Parrainage : un tampon par ami venu", 1, "Selon l'offre", 0],
        ["Points selon le montant dépensé (bons d'achat)", 1, "Selon l'offre", 0],
        ["Carte en arabe, français et anglais", 1, "Selon l'offre", "—"],
        ["Formule gratuite, sans limite de durée", 1, "Selon l'offre", "—"],
        ["Même compte que votre menu QR et votre caisse", 1, "Rare", 0],
        ["Accompagnement local sur WhatsApp", 1, "Selon l'offre", 0]
      ],
      cmp_note: "« Selon l'offre » : la fonction existe chez certains fournisseurs, souvent dans leurs formules les plus chères.",

      price_kicker: "Prix",
      price_title: "Des prix simples, en dinars",
      price_sub: "Commencez gratuitement. Passez à l'Essentiel quand vos clients en redemandent.",
      offer_tag: "Offre spéciale jusqu'au 31 janvier",
      offer_text: "1 an de Pro pour {price} DA au lieu de {regular} DA : clients illimités et relance WhatsApp en un clic, au prix de l'Essentiel.",
      offer_cta: "J'en profite",
      wa_offer: "Bonjour, je veux profiter de l'offre spéciale : 1 an de Pro à {price} DA.",
      monthly: "Mensuel",
      yearly: "Annuel",
      save: "2 mois offerts et plus",
      per_month: "/ mois",
      per_year: "/ an",
      forever: "pour toujours",
      equiv: "soit {n} DA par mois",
      popular: "Le plus choisi",
      choose: "Choisir {plan}",
      start_free: "Commencer gratuitement",
      trial: "14 jours de formule Pro offerts à l'inscription. Ensuite, la formule Gratuite reste à vie : vos cartes ne s'arrêtent jamais.",

      roi_kicker: "Rentabilité",
      roi_title: "Combien vous rapporte un client qui revient ?",
      roi_clients: "Clients fidèles",
      roi_basket: "Panier moyen",
      roi_extra: "Visites en plus par client et par mois",
      roi_result: "Chiffre d'affaires en plus chaque mois",
      roi_cost: "Formule Essentiel : {price} DA par mois. Rentabilisée dès {n} visites en plus dans le mois.",
      roi_note: "Simulation indicative, à adapter à votre commerce.",

      sec_title: "Pour tous les commerces de quartier",
      sectors: ["Cafés et salons de thé", "Pharmacies et parapharmacies", "Boulangeries et pâtisseries", "Pizzerias et fast-foods", "Coiffeurs et barbiers", "Instituts de beauté", "Pressings", "Supérettes", "Parfumeries", "Lavages auto", "Librairies"],

      faq_kicker: "Questions fréquentes",
      faq_title: "Vous vous demandez peut-être…",
      faqs: [
        ["Mes clients doivent-ils installer une application ?", "Non. Ils scannent l'affiche et leur carte s'ouvre sur leur téléphone. En trois gestes, ils l'ajoutent à leur écran d'accueil, sur Android comme sur iPhone, pour la retrouver et recevoir vos notifications."],
        ["Comment éviter la triche ?", "Chaque tampon (ou chaque achat, pour une carte à points) demande votre code à 4 chiffres ou le scan de la carte par vous. Vous changez ce code quand vous voulez, par exemple quand un employé part, et vous fixez un délai minimum entre deux passages (par exemple 3 heures)."],
        ["Que se passe-t-il après les 14 jours d'essai ?", "Votre commerce passe sur la formule Gratuite : vos cartes continuent de fonctionner et rien n'est perdu. Vous passez à l'Essentiel ou au Pro quand vous le voulez."],
        ["Puis-je changer le nombre de tampons ou le cadeau ?", "Oui, à tout moment, depuis votre espace : nombre de tampons, cadeau, couleurs, logo, thème et image des tampons."],
        ["Et si le client change de téléphone ?", "Il scanne votre affiche QR et tape son prénom et son numéro : il retrouve sa carte avec tous ses tampons."],
        ["Comment marche le parrainage ?", "Sur sa carte, chaque client a un bouton pour inviter ses amis sur WhatsApp. L'ami crée sa carte avec ce lien ; dès qu'il vient chez vous et reçoit son premier tampon, le client qui l'a invité gagne un tampon. Une seule fois par ami, et vous pouvez couper le parrainage quand vous voulez. Il est inclus dans les formules Essentiel et Pro."],
        ["Mes paniers varient beaucoup (pharmacie, supérette). Est-ce adapté ?", "Oui. Choisissez la carte à points : vous saisissez le montant de chaque achat et le client gagne des points par tranche, par exemple 1 point par 100 DA. Au seuil que vous fixez, il reçoit son cadeau, par exemple un bon d'achat de 500 DA, et le surplus est gardé pour la carte suivante."],
        ["J'utilise déjà MenuQR ou 01Resto.", "Tous vos produits 01Consulting se gèrent depuis un seul espace client, avec un seul mot de passe."],
        ["Comment payer ?", "Au mois ou à l'année, sans engagement. Écrivez-nous sur WhatsApp : on vous explique tout et on vous aide à démarrer."]
      ],

      end_title: "Votre prochain client fidèle passe peut-être devant chez vous en ce moment.",
      end_text: "Créez votre carte aujourd'hui : c'est gratuit jusqu'à 30 clients, sans engagement.",
      demo_kicker: "Essai gratuit",
      demo_title: "Créez votre carte en 2 minutes",
      demo_sub: "Tapez le nom de votre commerce : votre carte se dessine en direct. Elle vous plaît ? Créez votre compte, c'est gratuit jusqu'à 30 clients.",
      f_shop: "Nom de votre commerce", f_shop_ph: "Ex. Café El Bahdja",
      f_activity: "Activité", f_color: "Couleur", f_stamps: "Tampons avant le cadeau",
      f_reward: "Cadeau", f_reward_ph: "Ex. Un café offert",
      demo_hello: "Bonjour Amine", demo_left: "Plus que {n} tampons avant votre cadeau",
      demo_cta: "Créer mon compte gratuit",
      demo_note: ["Gratuit jusqu'à 30 clients", "Sans carte bancaire", "Sans engagement"],
      demo_default_shop: "Votre commerce", demo_default_reward: "Un cadeau offert",
      wa_demo: "Bonjour, je veux créer ma carte 01Fidélité :\nCommerce : {shop}\nActivité : {activity}\nTampons : {n}\nCadeau : {reward}",
      acts: { cafe: "Café / salon de thé", restaurant: "Restaurant / fast-food", patisserie: "Pâtisserie / boulangerie", coiffeur: "Coiffeur / barbier", beaute: "Institut de beauté", parfumerie: "Parfumerie / cosmétiques", boucherie: "Boucherie", epicerie: "Épicerie / supérette", pressing: "Pressing / laverie", sport: "Salle de sport", hammam: "Hammam / spa", telephonie: "Téléphonie", autre: "Autre" },
      wa_try: "Bonjour, je veux essayer 01Fidélité pour mon commerce.",
      promo_tag: "Promo jusqu'au 1er janvier",
      promo_text: "1 an de formule Essentiel pour {price} DA au lieu de {regular} DA. Carte, rappels automatiques, parrainage et points : tout est inclus.",
      promo_left: "Plus que {n} jour(s) pour en profiter.",
      promo_last: "Dernier jour aujourd'hui !",
      promo_cta: "Je commande à {price} DA",
      ord_kicker: "Commander",
      ord_title: "Commandez votre carte de fidélité",
      ord_sub: "Remplissez le formulaire : nous vous appelons pour activer votre carte et vous expliquer le paiement.",
      ord_steps: ["Vous envoyez votre commande", "Nous vous appelons pour confirmer", "Votre carte est prête, vous payez et c'est parti"],
      ord_total: "Votre formule",
      o_plan: "Formule", o_name: "Votre nom", o_name_ph: "Ex. Karim",
      o_phone: "Téléphone (WhatsApp de préférence)", o_phone_ph: "05 / 06 / 07…",
      o_city: "Wilaya / ville", o_city_ph: "Ex. Alger",
      o_msg: "Message (facultatif)", o_msg_ph: "Une question, une heure pour vous appeler…",
      o_submit: "Envoyer ma commande", o_sending: "Envoi…",
      o_err: "Remplissez les champs en rouge.",
      o_ok_title: "Commande reçue, merci !",
      o_ok_text: "Nous vous appelons très vite au {phone} pour activer votre carte.",
      o_fail: "L'envoi n'a pas marché. Envoyez-nous votre commande sur WhatsApp, c'est aussi rapide :",
      o_wa_title: "Dernière étape sur WhatsApp",
      o_wa_text: "Votre commande est prête dans WhatsApp : appuyez sur « Envoyer » pour nous la transmettre.",
      o_again: "Passer une autre commande",
      per_month_s: "par mois", per_year_s: "pour 1 an",
      tag_promo: "PROMO", tag_offer: "OFFRE",
      wa_order: "Bonjour, je commande 01Fidélité : {plan} à {price} DA.\nCommerce : {shop}\nActivité : {activity}\nNom : {name}\nTéléphone : {phone}\nVille : {city}{msg}",
      wa_plan: "Bonjour, je suis intéressé par la formule {plan} de 01Fidélité."
    },

    ar: {
      title: "01Fidélité · بطاقة الوفاء الرقمية في الجزائر",
      kicker: "بطاقة وفاء رقمية · الجزائر",
      h1a: "زبائنك يعودون.",
      h1b: "حتى عندما لا تفكر في ذلك.",
      sub: "بطاقة الطوابع على هاتف زبائنك: دون تطبيق للتحميل، مثبّتة على الشاشة الرئيسية، مع تذكيرات تلقائية تعيدهم إليك… وإحالة تجعلهم يجلبون أصدقاءهم.",
      cta_try: "جرّب مجاناً",
      cta_prices: "اطّلع على الأسعار",
      chips: ["مجاني مدى الحياة حتى 30 زبوناً", "14 يوماً من الصيغة الاحترافية مجاناً", "زبائنك يجلبون أصدقاءهم", "دون التزام"],
      notif_app: "الآن",
      notif_title: "Café El Bahdja",
      notif_body: "بقي طابعان لقهوتك المجانية. ننتظرك!",
      pass_label: "الطوابع",
      pass_reward: "الهدية",
      pass_reward_v: "قهوة مجانية",

      pain_kicker: "المشكلة",
      pain_title: "البطاقة الورقية تُفقدك زبائن",
      pains: [
        ["تضيع", "تُنسى في المحفظة، تتلف، تُرمى: يبدأ الزبون من الصفر… أو لا يعود."],
        ["لا تعرف من يعود", "لا اسم ولا رقم: يستحيل أن تعرف زبائنك الأوفياء وتشكرهم."],
        ["لا تستطيع تذكيرهم", "الزبون الذي ينقطع يختفي دون أن تعلم."]
      ],

      how_kicker: "كيف تعمل",
      how_title: "بطاقتك جاهزة في 10 دقائق، وبطاقة زبونك في 10 ثوانٍ.",
      steps: [
        ["ضع الملصق", "اطبع ملصق QR الخاص بك (A4 أو A5 أو A6) وضعه عند الصندوق."],
        ["الزبون يمسح الرمز", "يكتب اسمه (ورقمه إن شاء): بطاقته على هاتفه. لا شيء للتثبيت."],
        ["طابع في كل زيارة", "تكتب رمزك المكوّن من 4 أرقام على هاتفه، أو تمسح بطاقته. في بطاقة النقاط: تكتب أيضاً مبلغ الشراء."],
        ["الهدية تعيده إليك", "بطاقة ممتلئة، هدية مجانية. تبدأ البطاقة من جديد، ويعود هو."]
      ],

      feat_kicker: "المزايا",
      feat_title: "كل ما يلزم لعودة زبائنك",
      feat_sub: "مزايا أكمل العروض في السوق، مجتمعة في بطاقة واحدة.",
      feats: [
        ["wallet", "على الشاشة الرئيسية", "أندرويد أو آيفون: تُثبَّت البطاقة مثل التطبيق، دون Play Store أو App Store. دائماً موجودة، لا تضيع أبداً."],
        ["invite", "الإحالة: زبائنك يجلبون أصدقاءهم", "كل زبون يدعو أصدقاءه من بطاقته عبر واتساب. وعند أول زيارة للصديق يربح طابعاً."],
        ["coupon", "نقاط وقسائم شراء", "صيدلية، محل مواد غذائية، عطور: تكتب مبلغ الشراء ويجمع الزبون نقاطاً. مثال: قسيمة بـ500 دج عن كل 20 000 دج من المشتريات."],
        ["phone", "بطاقة تُسترجع في لحظة", "غيّر هاتفه أو أضاع الرابط؟ يسترجع الزبون بطاقته وطوابعه باسمه ورقم هاتفه."],
        ["bell", "تذكيرات تلقائية", "هدية بانتظاره، آخر طابع، زبون غائب: الرسالة المناسبة تُرسل وحدها، وبكلماتك إن أردت."],
        ["megaphone", "رسالة للجميع… أو لزبون واحد", "تخفيض، منتج جديد، توقيت خاص: مباشرة على هاتف زبائنك."],
        ["gift", "أول طابع هدية", "اختيارياً، يحصل الزبون على طابع بمجرد إنشاء بطاقته: لديه من الآن سبب للعودة."],
        ["whatsapp", "تذكير عبر واتساب بنقرة", "قائمة الزبائن الواجب تذكيرهم، مع رسالة جاهزة."],
        ["shield", "حماية من الغش", "رمز التاجر من 4 أرقام، يمكنك تغييره متى شئت، أو مسح البطاقة، ومهلة دنيا بين زيارتين."],
        ["palette", "بهويتك البصرية", "شعارك، ألوانك، 7 تصاميم و13 صورة للطوابع: قهوة، مقص، بيتزا…"],
        ["lang", "العربية والفرنسية والإنجليزية", "كل زبون يرى بطاقته بلغته، والعربية من اليمين إلى اليسار."],
        ["chart", "إحصائيات", "الزيارات، الزبائن النشطون، الهدايا الممنوحة: اعرف ما يجلبه لك الوفاء."],
        ["star", "تقييمات Google والشبكات", "زر «اترك تقييماً» وشبكاتك الاجتماعية على كل بطاقة."],
        ["poster", "ملصق جاهز للطباعة", "رمز QR الخاص بك على ملصق أنيق، بحجم A4 أو A5 أو A6."],
        ["users", "ملف زبائنك", "الاسم، الرقم، الزيارات، مبلغ المشتريات: زبائنك الأوفياء مجتمعون أخيراً، وهم ملكك."]
      ],

      ref_kicker: "الإحالة مشمولة ابتداءً من الصيغة الأساسية",
      ref_title: "زبائنك يصنعون إشهارك.",
      ref_text: "كلام الناس هو أحسن إشهار لمحل الحي. مع 01Fidélité يصبح تلقائياً: كل زبون يدعو أصدقاءه من بطاقته، ويُكافأ عندما يزورونك.",
      ref_steps: [
        ["يدعو أصدقاءه", "من بطاقته، يرسل رابطه عبر واتساب بلمسة واحدة."],
        ["الصديق ينشئ بطاقته", "يفتح الرابط ويكتب اسمه: بطاقته جاهزة، ويعرف إلى أين يأتي."],
        ["يربح طابعاً", "عند أول زيارة حقيقية للصديق، يربح الزبون طابعاً ويصله إشعار."]
      ],
      ref_points: ["المكافأة فقط إذا زارك الصديق فعلاً", "مرة واحدة عن كل صديق: لا غش", "ترى من دعا من في قائمة زبائنك", "تفعّلها أو توقفها متى شئت"],
      ref_from: "أمين",
      ref_msg: "أنصحك بمقهى البهجة ☕ أنشئ بطاقة الوفاء من رابطي 👇",
      ref_link: "بطاقة الوفاء · Café El Bahdja",
      ref_btn: "ادعُ أصدقاءك عبر واتساب",
      ref_notif: "سارة جاءت بفضلك: طابع مجاني 🎁",
      spot_kicker: "مثل التطبيق تماماً",
      spot_title: "محلك على الشاشة الرئيسية لهواتفهم.",
      spot_text: "بثلاث لمسات، يثبّت زبائنك بطاقتهم على هواتفهم، أندرويد أو آيفون، بشعار محلك. وتصلهم رسائلك وتذكيراتك كإشعارات، حتى والهاتف مقفل.",
      spot_points: ["دون Play Store أو App Store", "تحديث مع كل طابع", "رسائلك تصل كإشعارات"],
      lock_time: "18:42",
      lock_date: "الخميس 8 جانفي",

      cmp_kicker: "مقارنة",
      cmp_title: "لماذا 01Fidélité؟",
      cmp_sub: "مقارنة بالبطاقة الورقية وبما تقدمه عادةً بطاقات الوفاء الرقمية الأخرى.",
      cmp_cols: ["01Fidélité", "بطاقات رقمية أخرى", "بطاقة ورقية"],
      cmp_rows: [
        ["لا تضيع أبداً", 1, 1, 0],
        ["دون تطبيق للتثبيت", 1, "حسب العرض", "—"],
        ["مثبّتة على الشاشة الرئيسية (أندرويد وآيفون)", 1, "حسب العرض", 0],
        ["تذكيرات تلقائية (هدية، آخر طابع، غياب)", 1, "حسب العرض", 0],
        ["تذكير عبر واتساب بنقرة", 1, "حسب العرض", 0],
        ["الإحالة: طابع عن كل صديق يزورك", 1, "حسب العرض", 0],
        ["نقاط حسب مبلغ المشتريات (قسائم شراء)", 1, "حسب العرض", 0],
        ["بطاقة بالعربية والفرنسية والإنجليزية", 1, "حسب العرض", "—"],
        ["صيغة مجانية دون حدود زمنية", 1, "حسب العرض", "—"],
        ["نفس الحساب لقائمة QR وصندوق الدفع", 1, "نادر", 0],
        ["مرافقة محلية عبر واتساب", 1, "حسب العرض", 0]
      ],
      cmp_note: "«حسب العرض»: الميزة موجودة لدى بعض المزودين، غالباً في صيغهم الأغلى.",

      price_kicker: "الأسعار",
      price_title: "أسعار بسيطة، بالدينار",
      price_sub: "ابدأ مجاناً. انتقل إلى الصيغة الأساسية عندما يطلبها زبائنك.",
      offer_tag: "عرض خاص حتى 31 جانفي",
      offer_text: "عام كامل من Pro بـ {price} دج بدل {regular} دج: زبائن بلا حدود وتذكير عبر واتساب بضغطة، بسعر الصيغة الأساسية.",
      offer_cta: "نستفيد من العرض",
      wa_offer: "السلام عليكم، حاب نستفيد من العرض الخاص: عام Pro بـ {price} دج.",
      monthly: "شهري",
      yearly: "سنوي",
      save: "أكثر من شهرين مجاناً",
      per_month: "/ شهر",
      per_year: "/ سنة",
      forever: "مدى الحياة",
      equiv: "أي {n} دج شهرياً",
      popular: "الأكثر اختياراً",
      choose: "اختر {plan}",
      start_free: "ابدأ مجاناً",
      trial: "14 يوماً من الصيغة الاحترافية مجاناً عند التسجيل. بعدها تبقى الصيغة المجانية مدى الحياة: بطاقاتك لا تتوقف أبداً.",

      roi_kicker: "المردودية",
      roi_title: "كم يجلب لك زبون يعود؟",
      roi_clients: "الزبائن الأوفياء",
      roi_basket: "متوسط السلة",
      roi_extra: "زيارات إضافية لكل زبون شهرياً",
      roi_result: "رقم أعمال إضافي كل شهر",
      roi_cost: "الصيغة الأساسية: {price} دج شهرياً. عدد الزيارات الإضافية اللازمة لتغطية ثمنها: {n} في الشهر.",
      roi_note: "محاكاة تقريبية، تُكيَّف حسب محلك.",

      sec_title: "لكل محلات الحي",
      sectors: ["المقاهي وقاعات الشاي", "الصيدليات وشبه الصيدليات", "المخابز ومحلات الحلويات", "البيتزا والوجبات السريعة", "الحلاقون", "مراكز التجميل", "المصبغات", "محلات المواد الغذائية", "محلات العطور", "غسل السيارات", "المكتبات"],

      faq_kicker: "أسئلة شائعة",
      faq_title: "ربما تتساءل…",
      faqs: [
        ["هل يجب على زبائني تثبيت تطبيق؟", "لا. يمسحون الملصق فتُفتح بطاقتهم على هاتفهم. وبثلاث لمسات يضيفونها إلى الشاشة الرئيسية، في أندرويد أو آيفون، ليجدوها بسهولة ويتلقوا إشعاراتك."],
        ["كيف أتجنب الغش؟", "كل طابع (أو كل عملية شراء في بطاقة النقاط) يتطلب رمزك المكوّن من 4 أرقام أو مسحك أنت للبطاقة. تغيّر هذا الرمز متى شئت، مثلاً عند مغادرة موظف، وتحدد مهلة دنيا بين زيارتين (مثلاً 3 ساعات)."],
        ["ماذا يحدث بعد 14 يوماً من التجربة؟", "ينتقل محلك إلى الصيغة المجانية: بطاقاتك تواصل العمل ولا يضيع شيء. وتنتقل إلى الأساسية أو الاحترافية متى شئت."],
        ["هل يمكنني تغيير عدد الطوابع أو الهدية؟", "نعم، في أي وقت، من فضائك: عدد الطوابع، الهدية، الألوان، الشعار، التصميم وصورة الطوابع."],
        ["وإذا غيّر الزبون هاتفه؟", "يمسح ملصق QR الخاص بك ويكتب اسمه ورقمه: يسترجع بطاقته بكل طوابعها."],
        ["كيف تعمل الإحالة؟", "في بطاقته، لكل زبون زر لدعوة أصدقائه عبر واتساب. ينشئ الصديق بطاقته من هذا الرابط، وعندما يزورك ويحصل على أول طابع، يربح الزبون الذي دعاه طابعاً. مرة واحدة عن كل صديق، ويمكنك إيقاف الإحالة متى شئت. وهي مشمولة في الصيغتين الأساسية والاحترافية."],
        ["مبالغ مشتريات زبائني تختلف كثيراً (صيدلية، محل مواد غذائية). هل يناسبني؟", "نعم. اختر بطاقة النقاط: تكتب مبلغ كل عملية شراء ويربح الزبون نقاطاً عن كل شريحة، مثلاً نقطة عن كل 100 دج. وعند الحد الذي تحدده يحصل على هديته، مثل قسيمة شراء بـ500 دج، ويُحتفظ بالفائض للبطاقة التالية."],
        ["أستعمل MenuQR أو 01Resto بالفعل.", "كل منتجات 01Consulting تُدار من فضاء زبون واحد، بكلمة سر واحدة."],
        ["كيف أدفع؟", "شهرياً أو سنوياً، دون التزام. راسلنا عبر واتساب: نشرح لك كل شيء ونساعدك على الانطلاق."]
      ],

      end_title: "ربما يمر زبونك الوفي القادم أمام محلك الآن.",
      end_text: "أنشئ بطاقتك اليوم: مجانية حتى 30 زبوناً، دون التزام.",
      demo_kicker: "تجربة مجانية",
      demo_title: "أنشئ بطاقتك في دقيقتين",
      demo_sub: "اكتب اسم محلك: تُرسم بطاقتك مباشرة. أعجبتك؟ أنشئ حسابك، مجاناً حتى 30 زبوناً.",
      f_shop: "اسم محلك", f_shop_ph: "مثلاً: Café El Bahdja",
      f_activity: "النشاط", f_color: "اللون", f_stamps: "عدد الطوابع قبل الهدية",
      f_reward: "الهدية", f_reward_ph: "مثلاً: قهوة مجانية",
      demo_hello: "مرحباً أمين", demo_left: "عدد الطوابع المتبقية قبل هديتك: {n}",
      demo_cta: "أنشئ حسابي مجاناً",
      demo_note: ["مجاني حتى 30 زبوناً", "دون بطاقة بنكية", "دون التزام"],
      demo_default_shop: "محلك", demo_default_reward: "هدية مجانية",
      wa_demo: "السلام عليكم، أريد إنشاء بطاقة 01Fidélité:\nالمحل: {shop}\nالنشاط: {activity}\nالطوابع: {n}\nالهدية: {reward}",
      acts: { cafe: "مقهى / قاعة شاي", restaurant: "مطعم / وجبات سريعة", patisserie: "حلويات / مخبزة", coiffeur: "حلاق", beaute: "مركز تجميل", parfumerie: "عطور / مستحضرات تجميل", boucherie: "جزارة", epicerie: "مواد غذائية / خضر وفواكه", pressing: "مصبغة", sport: "قاعة رياضة", hammam: "حمام / سبا", telephonie: "هواتف", autre: "آخر" },
      wa_try: "السلام عليكم، أريد تجربة 01Fidélité لمحلي.",
      promo_tag: "تخفيض حتى 1 جانفي",
      promo_text: "عام كامل من الصيغة الأساسية بـ {price} دج بدل {regular} دج. البطاقة، التذكير التلقائي، دعوة الأصدقاء والنقاط: كلها مشمولة.",
      promo_left: "باقي {n} يوم للاستفادة.",
      promo_last: "اليوم آخر يوم!",
      promo_cta: "نطلب بـ {price} دج",
      ord_kicker: "اطلب الآن",
      ord_title: "اطلب بطاقة الوفاء تاعك",
      ord_sub: "املأ الاستمارة: نتصلو بيك باش نفعّلو البطاقة ونشرحولك طريقة الدفع.",
      ord_steps: ["تبعث الطلب تاعك", "نتصلو بيك للتأكيد", "البطاقة واجدة، تخلص ونبداو"],
      ord_total: "الصيغة تاعك",
      o_plan: "الصيغة", o_name: "اسمك", o_name_ph: "مثلاً: كريم",
      o_phone: "الهاتف (واتساب من الأفضل)", o_phone_ph: "05 / 06 / 07…",
      o_city: "الولاية / المدينة", o_city_ph: "مثلاً: الجزائر",
      o_msg: "رسالة (اختياري)", o_msg_ph: "سؤال، وقت مناسب للاتصال…",
      o_submit: "ابعث الطلب", o_sending: "جاري الإرسال…",
      o_err: "املأ الخانات باللون الأحمر.",
      o_ok_title: "وصلنا طلبك، شكراً!",
      o_ok_text: "نتصلو بيك قريب على {phone} باش نفعّلو البطاقة.",
      o_fail: "ما تبعثش الطلب. ابعثهولنا على واتساب، نفس السرعة:",
      o_wa_title: "آخر خطوة على واتساب",
      o_wa_text: "الطلب تاعك واجد في واتساب: اضغط « إرسال » باش يوصلنا.",
      o_again: "طلب آخر",
      per_month_s: "في الشهر", per_year_s: "لمدة عام",
      tag_promo: "تخفيض", tag_offer: "عرض",
      wa_order: "السلام عليكم، نطلب 01Fidélité: {plan} بـ {price} دج.\nالمحل: {shop}\nالنشاط: {activity}\nالاسم: {name}\nالهاتف: {phone}\nالمدينة: {city}{msg}",
      wa_plan: "السلام عليكم، أنا مهتم بصيغة {plan} من 01Fidélité."
    },

    en: {
      title: "01Fidélité · Digital loyalty card in Algeria",
      kicker: "Digital loyalty card · Algeria",
      h1a: "Your customers come back.",
      h1b: "Even when you're not thinking about it.",
      sub: "The stamp card on your customers' phones: no app to download, installed on the home screen, with automatic reminders that bring them back… and referrals that get them to bring their friends.",
      cta_try: "Try it free",
      cta_prices: "See pricing",
      chips: ["Free forever up to 30 customers", "14 days of Pro free", "Your customers bring their friends", "No commitment"],
      notif_app: "now",
      notif_title: "Café El Bahdja",
      notif_body: "Just 2 stamps left for your free coffee. See you soon!",
      pass_label: "STAMPS",
      pass_reward: "Reward",
      pass_reward_v: "A free coffee",

      pain_kicker: "The problem",
      pain_title: "Paper cards are costing you customers",
      pains: [
        ["They get lost", "Forgotten in a wallet, damaged, thrown away: the customer starts over… or doesn't come back."],
        ["You don't know who comes back", "No name, no number: no way to know your regulars and thank them."],
        ["You can't remind them", "A customer who stops coming disappears without you knowing."]
      ],

      how_kicker: "How it works",
      how_title: "Ready in 10 minutes. Your customers, in 10 seconds.",
      steps: [
        ["Put up the poster", "Print your QR poster (A4, A5 or A6) and place it at the till."],
        ["The customer scans", "They type their name (and number, if they wish): the card is on their phone. Nothing to install."],
        ["One stamp per visit", "You type your 4-digit code on their phone, or scan their card. Points card: you also enter the purchase amount."],
        ["The reward brings them back", "Full card, free reward. The card starts over, and so do they."]
      ],

      feat_kicker: "Features",
      feat_title: "Everything to bring your customers back",
      feat_sub: "The features of the most complete offers on the market, in a single card.",
      feats: [
        ["wallet", "On the home screen", "Android or iPhone: the card installs like an app, no Play Store or App Store. Always there, never lost."],
        ["invite", "Referrals: your customers bring their friends", "Each customer invites friends from their card, on WhatsApp. On the friend's first visit, they earn a stamp."],
        ["coupon", "Points and purchase vouchers", "Pharmacy, grocery, perfume shop: you enter the purchase amount and customers collect points. Example: a 500 DA voucher for every 20,000 DA spent."],
        ["phone", "Card recovered in seconds", "New phone or lost link? The customer gets their card and stamps back with their name and number."],
        ["bell", "Automatic reminders", "Reward waiting, last stamp, absent customer: the right message goes out by itself, in your own words if you like."],
        ["megaphone", "One message to all… or to one customer", "A promotion, a new product, special hours: straight to your customers' phones."],
        ["gift", "First stamp free", "Optionally, customers get a stamp as soon as they create their card: they already have a reason to come back."],
        ["whatsapp", "WhatsApp follow-up in one click", "The list of customers to win back, with a ready-made message."],
        ["shield", "Anti-cheat", "4-digit merchant code, which you can change anytime, or card scan, plus a minimum delay between two visits."],
        ["palette", "Your brand", "Your logo, your colours, 7 themes and 13 stamp images: coffee, scissors, pizza…"],
        ["lang", "French, Arabic, English", "Each customer sees their card in their language, right-to-left Arabic included."],
        ["chart", "Statistics", "Visits, active customers, rewards given: see what loyalty brings you."],
        ["star", "Google reviews and socials", "A \"Leave a review\" button and your social links on every card."],
        ["poster", "Print-ready poster", "Your QR code on a polished poster, in A4, A5 or A6."],
        ["users", "Your customer list", "Name, number, visits, amount spent: your regulars finally in one place, and they're yours."]
      ],

      ref_kicker: "Referrals included from Essential up",
      ref_title: "Your customers do your advertising.",
      ref_text: "Word of mouth is the best advertising for a neighbourhood shop. With 01Fidélité it becomes automatic: every customer invites friends from their card, and is rewarded when they come.",
      ref_steps: [
        ["They invite friends", "From their card, they send their link on WhatsApp in one tap."],
        ["The friend gets a card", "They open the link and type their name: the card is ready, and they know where to come."],
        ["They earn a stamp", "On the friend's first real visit, the customer earns a stamp and gets a notification."]
      ],
      ref_points: ["Rewarded only if the friend really visits", "Once per friend: no cheating", "See who invited whom in your customer list", "Turn it on or off anytime"],
      ref_from: "Amine",
      ref_msg: "You should try Café El Bahdja ☕ Get your loyalty card with my link 👇",
      ref_link: "My loyalty card · Café El Bahdja",
      ref_btn: "Invite my friends on WhatsApp",
      ref_notif: "Sara came thanks to you: +1 free stamp 🎁",
      spot_kicker: "Just like a real app",
      spot_title: "Your shop on their home screen.",
      spot_text: "In three taps, your customers install their card on their phone, Android or iPhone, with your shop's logo. Your messages and reminders reach them as notifications, even with the phone locked.",
      spot_points: ["No Play Store or App Store", "Updated with every stamp", "Your messages arrive as notifications"],
      lock_time: "18:42",
      lock_date: "Thursday, January 8",

      cmp_kicker: "Comparison",
      cmp_title: "Why 01Fidélité?",
      cmp_sub: "Compared with paper cards and with what other digital loyalty cards usually offer.",
      cmp_cols: ["01Fidélité", "Other digital cards", "Paper card"],
      cmp_rows: [
        ["Can't be lost", 1, 1, 0],
        ["No app to install", 1, "Depends on plan", "—"],
        ["Installed on the home screen (Android and iPhone)", 1, "Depends on plan", 0],
        ["Automatic reminders (reward, last stamp, absence)", 1, "Depends on plan", 0],
        ["WhatsApp follow-up in one click", 1, "Depends on plan", 0],
        ["Referrals: a stamp for each friend who visits", 1, "Depends on plan", 0],
        ["Points based on amount spent (vouchers)", 1, "Depends on plan", 0],
        ["Card in Arabic, French and English", 1, "Depends on plan", "—"],
        ["Free plan with no time limit", 1, "Depends on plan", "—"],
        ["Same account as your QR menu and your POS", 1, "Rare", 0],
        ["Local support on WhatsApp", 1, "Depends on plan", 0]
      ],
      cmp_note: "\"Depends on plan\": some providers offer it, often in their most expensive plans.",

      price_kicker: "Pricing",
      price_title: "Simple pricing, in dinars",
      price_sub: "Start for free. Move to Essential when your customers ask for more.",
      offer_tag: "Special offer until January 31",
      offer_text: "1 year of Pro for {price} DZD instead of {regular} DZD: unlimited customers and one-tap WhatsApp follow-ups, at the Essential price.",
      offer_cta: "Claim the offer",
      wa_offer: "Hello, I would like the special offer: 1 year of Pro for {price} DZD.",
      monthly: "Monthly",
      yearly: "Yearly",
      save: "2+ months free",
      per_month: "/ month",
      per_year: "/ year",
      forever: "forever",
      equiv: "i.e. {n} DZD per month",
      popular: "Most popular",
      choose: "Choose {plan}",
      start_free: "Start for free",
      trial: "14 days of the Pro plan free at sign-up. After that, the Free plan stays for life: your cards never stop.",

      roi_kicker: "Return",
      roi_title: "How much is a returning customer worth?",
      roi_clients: "Loyal customers",
      roi_basket: "Average basket",
      roi_extra: "Extra visits per customer per month",
      roi_result: "Extra revenue every month",
      roi_cost: "Essential plan: {price} DZD per month. Paid back from {n} extra visits in the month.",
      roi_note: "Indicative simulation, adapt it to your shop.",

      sec_title: "For every neighbourhood shop",
      sectors: ["Cafés and tea rooms", "Pharmacies and drugstores", "Bakeries and pastry shops", "Pizzerias and fast food", "Hairdressers and barbers", "Beauty salons", "Dry cleaners", "Convenience stores", "Perfume shops", "Car washes", "Bookshops"],

      faq_kicker: "FAQ",
      faq_title: "You may be wondering…",
      faqs: [
        ["Do my customers need to install an app?", "No. They scan the poster and their card opens on their phone. In three taps they add it to their home screen, on Android or iPhone, to find it easily and get your notifications."],
        ["How do I prevent cheating?", "Each stamp (or each purchase, on a points card) needs your 4-digit code or your scan of the card. You can change the code anytime, for example when an employee leaves, and you set a minimum delay between two visits (for example 3 hours)."],
        ["What happens after the 14-day trial?", "Your shop moves to the Free plan: your cards keep working and nothing is lost. Upgrade to Essential or Pro whenever you like."],
        ["Can I change the number of stamps or the reward?", "Yes, anytime, from your space: number of stamps, reward, colours, logo, theme and stamp image."],
        ["What if the customer changes phone?", "They scan your QR poster and type their name and number: they get their card back with all its stamps."],
        ["How do referrals work?", "On their card, each customer has a button to invite friends on WhatsApp. The friend creates a card with that link; as soon as they visit you and get their first stamp, the customer who invited them earns a stamp. Once per friend, and you can turn referrals off anytime. Included in the Essential and Pro plans."],
        ["My baskets vary a lot (pharmacy, grocery). Does it fit?", "Yes. Choose the points card: you enter the amount of each purchase and customers earn points per bracket, for example 1 point per 100 DA. At the threshold you set, they get their reward, for example a 500 DA voucher, and any surplus carries over to the next card."],
        ["I already use MenuQR or 01Resto.", "All your 01Consulting products are managed from a single customer space, with one password."],
        ["How do I pay?", "Monthly or yearly, no commitment. Message us on WhatsApp: we'll explain everything and help you get started."]
      ],

      end_title: "Your next loyal customer may be walking past your shop right now.",
      end_text: "Create your card today: free up to 30 customers, no commitment.",
      demo_kicker: "Free trial",
      demo_title: "Create your card in 2 minutes",
      demo_sub: "Type your shop's name: your card draws itself live. Like it? Create your account, it's free up to 30 customers.",
      f_shop: "Your shop's name", f_shop_ph: "E.g. Café El Bahdja",
      f_activity: "Business type", f_color: "Colour", f_stamps: "Stamps before the reward",
      f_reward: "Reward", f_reward_ph: "E.g. A free coffee",
      demo_hello: "Hello Amine", demo_left: "{n} more stamps until your reward",
      demo_cta: "Create my free account",
      demo_note: ["Free up to 30 customers", "No credit card", "No commitment"],
      demo_default_shop: "Your shop", demo_default_reward: "A free gift",
      wa_demo: "Hello, I'd like to create my 01Fidélité card:\nShop: {shop}\nBusiness: {activity}\nStamps: {n}\nReward: {reward}",
      acts: { cafe: "Café / tea room", restaurant: "Restaurant / fast food", patisserie: "Pastry / bakery", coiffeur: "Hairdresser / barber", beaute: "Beauty salon", parfumerie: "Perfume / cosmetics", boucherie: "Butcher", epicerie: "Grocery / convenience", pressing: "Dry cleaner / laundry", sport: "Gym", hammam: "Hammam / spa", telephonie: "Phones", autre: "Other" },
      wa_try: "Hello, I'd like to try 01Fidélité for my shop.",
      promo_tag: "Promo until January 1",
      promo_text: "1 year of the Essential plan for {price} DZD instead of {regular} DZD. Card, automatic reminders, referrals and points: all included.",
      promo_left: "Only {n} day(s) left.",
      promo_last: "Last day today!",
      promo_cta: "Order for {price} DZD",
      ord_kicker: "Order",
      ord_title: "Order your loyalty card",
      ord_sub: "Fill in the form: we call you to activate your card and explain how to pay.",
      ord_steps: ["You send your order", "We call you to confirm", "Your card is ready, you pay and you're live"],
      ord_total: "Your plan",
      o_plan: "Plan", o_name: "Your name", o_name_ph: "E.g. Karim",
      o_phone: "Phone (WhatsApp preferred)", o_phone_ph: "05 / 06 / 07…",
      o_city: "Province / city", o_city_ph: "E.g. Algiers",
      o_msg: "Message (optional)", o_msg_ph: "A question, a good time to call you…",
      o_submit: "Send my order", o_sending: "Sending…",
      o_err: "Please fill in the fields in red.",
      o_ok_title: "Order received, thank you!",
      o_ok_text: "We will call you shortly on {phone} to activate your card.",
      o_fail: "Sending failed. Send us your order on WhatsApp, it's just as fast:",
      o_wa_title: "Last step on WhatsApp",
      o_wa_text: "Your order is ready in WhatsApp: tap \u201cSend\u201d to pass it on to us.",
      o_again: "Place another order",
      per_month_s: "per month", per_year_s: "for 1 year",
      tag_promo: "PROMO", tag_offer: "OFFER",
      wa_order: "Hello, I'm ordering 01Fidélité: {plan} for {price} DZD.\nShop: {shop}\nActivity: {activity}\nName: {name}\nPhone: {phone}\nCity: {city}{msg}",
      wa_plan: "Hello, I'm interested in the 01Fidélité {plan} plan."
    }
  };

  var ICON = {
    phone: '<rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/><path d="M9.5 10.5l2 2 3.5-3.5"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M3 10h18M16 14.5h2"/><path d="M6 6l9-3 1.5 3"/>',
    pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.94 1.94 0 0 0 3.4 0"/>',
    megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1zM15 9a3 3 0 0 1 0 6M18 6a7 7 0 0 1 0 12"/>',
    whatsapp: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 18.8L4 20z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-1.8-1.8l.8-1-1-2L9 9.5z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    palette: '<path d="M12 3a9 9 0 0 0 0 18c1.2 0 1.6-.9 1.2-1.8-.5-1.1.2-2.2 1.4-2.2H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10" cy="7" r="1.2"/><circle cx="14.5" cy="7" r="1.2"/>',
    lang: '<path d="M4 5h8M8 3v2M6 5c0 4 3 7 6 8M10 5c0 4-3 7-6 8"/><path d="M13 21l4-10 4 10M14.5 17.5h5"/>',
    chart: '<path d="M3 20h18M6 16v-5M11 16V7M16 16v-8M20 16v-3"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
    poster: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h3v3H8zM13 7h3v3h-3zM8 12h3v3H8zM13.5 13.5h2v2h-2zM8 18h8"/>',
    invite: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M19 8v6M16 11h6"/>',
    gift: '<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0"/>',
    coupon: '<path d="M3 8a2 2 0 0 0 2-2h14a2 2 0 0 0 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 0-2 2H5a2 2 0 0 0-2-2v-2a2 2 0 0 0 0-4z"/><path d="M9.5 15l5-6M9.5 9.5h.01M14.5 14.5h.01"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    cross: '<path d="M6 6l12 12M18 6L6 18"/>',
    lose: '<path d="M4 7h16v11H4z"/><path d="M4 7l3-3h10l3 3M9 12h6"/><path d="M3 3l18 18"/>',
    question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17.5v.01"/>',
    ghost: '<path d="M6 20V10a6 6 0 0 1 12 0v10l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5z"/><circle cx="10" cy="10" r="1"/><circle cx="14" cy="10" r="1"/>'
  };
  function ico(name, cls) {
    return '<svg class="' + (cls || "fx-ico") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICON[name] || "") + "</svg>";
  }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function lang() { var l = document.documentElement.lang; return L[l] ? l : "fr"; }
  // nombre isolé de gauche à droite (U+2066…U+2069) : sinon, en arabe, « 1 900 » s'affiche « 900 1 »
  function fmt(n) { return "\u2066" + Math.round(n).toLocaleString(lang() === "en" ? "en-US" : "fr-FR").replace(/[\u202f\u00a0 ]/g, "\u00a0") + "\u2069"; }
  // espace insécable entre les milliers : en arabe, une espace normale coupe « 5 900 » en deux et l'affiche « 900 5 »
  function cur() { return (SITE.currency && SITE.currency[lang()]) || "DA"; }
  function wa(text) { return "https://wa.me/" + SITE.whatsapp + "?text=" + encodeURIComponent(text); }
  function tryUrl() { return "#essai"; }
  function signupUrl() { return (SITE.signup && SITE.signup.fidelite) || ""; }
  function tr(o) { return o ? (o[lang()] || o.fr || "") : ""; }

  var SOL = (window.SOLUTIONS || []).filter(function (s) { return s.id === "fidelite"; })[0] || { plans: [] };
  var billing = "month";

  /* ---------- Morceaux d'illustration ---------- */
  function passCard(T, stamps, total) {
    var dots = "";
    for (var i = 1; i <= total; i++) dots += '<i class="' + (i <= stamps ? "on" : "") + '">' + (i <= stamps ? ico("check", "") : "") + "</i>";
    return '<div class="fx-pass" dir="ltr">' +
      '<div class="fx-pass-top"><span class="fx-pass-logo">B</span><b>Café El Bahdja</b><span class="fx-pass-n"><small>' + esc(T.pass_label) + "</small>" + stamps + " / " + total + "</span></div>" +
      '<div class="fx-pass-strip">' + dots + "</div>" +
      '<div class="fx-pass-row"><div><small>' + esc(T.pass_reward) + "</small><b>" + esc(T.pass_reward_v) + '</b></div><div class="fx-pass-qr">' + (window.MOCKS ? MOCKS.qr() : "") + "</div></div>" +
    "</div>";
  }
  function notif(T, cls) {
    return '<div class="fx-notif ' + (cls || "") + '"><span class="fx-notif-ic">B</span><div><small>' + esc(T.notif_app) + "</small><b>" + esc(T.notif_title) + "</b><span>" + esc(T.notif_body) + "</span></div></div>";
  }

  /* ---------- Sections ---------- */
  function hero(T) {
    return '<section class="fx-hero"><div class="wrap fx-hero-in">' +
      '<div class="fx-hero-txt">' +
        '<p class="fx-kicker fx-kicker-inv">' + ico("star", "fx-ico-sm") + esc(T.kicker) + "</p>" +
        '<h1><span>' + esc(T.h1a) + "</span> <em>" + esc(T.h1b) + "</em></h1>" +
        '<p class="fx-sub">' + esc(T.sub) + "</p>" +
        '<div class="fx-ctas"><a class="btn fx-btn-gold" href="#essai">' + esc(T.cta_try) + '</a><a class="btn btn-ghost-light" href="#fx-prix">' + esc(T.cta_prices) + "</a></div>" +
        '<ul class="fx-chips">' + T.chips.map(function (c) { return "<li>" + ico("check", "fx-ico-sm") + esc(c) + "</li>"; }).join("") + "</ul>" +
      "</div>" +
      '<div class="fx-hero-art" aria-hidden="true">' +
        '<div class="fx-glow"></div>' +
        '<div class="fx-phone-wrap">' + (window.MOCKS ? MOCKS.card() : "") + "</div>" +
        passCard(T, 7, 10) +
        notif(T, "fx-float") +
      "</div>" +
    "</div></section>";
  }

  function pains(T) {
    var icons = ["lose", "question", "ghost"];
    return '<section class="band"><div class="wrap">' +
      '<div class="fx-head"><p class="fx-kicker">' + esc(T.pain_kicker) + "</p><h2>" + esc(T.pain_title) + "</h2></div>" +
      '<div class="fx-pains">' + T.pains.map(function (p, i) {
        return '<article class="fx-pain">' + ico(icons[i]) + "<h3>" + esc(p[0]) + "</h3><p>" + esc(p[1]) + "</p></article>";
      }).join("") + "</div>" +
    "</div></section>";
  }

  function how(T) {
    return '<section class="band soft"><div class="wrap">' +
      '<div class="fx-head"><p class="fx-kicker">' + esc(T.how_kicker) + "</p><h2>" + esc(T.how_title) + "</h2></div>" +
      '<ol class="fx-steps">' + T.steps.map(function (s, i) {
        return '<li class="fx-step"><span class="fx-step-n">' + (i + 1) + "</span><h3>" + esc(s[0]) + "</h3><p>" + esc(s[1]) + "</p></li>";
      }).join("") + "</ol>" +
    "</div></section>";
  }

  function features(T) {
    return '<section class="band" id="fx-fonctions"><div class="wrap">' +
      '<div class="fx-head"><p class="fx-kicker">' + esc(T.feat_kicker) + "</p><h2>" + esc(T.feat_title) + "</h2><p>" + esc(T.feat_sub) + "</p></div>" +
      '<div class="fx-feats">' + T.feats.map(function (f, i) {
        return '<article class="fx-feat' + (i < 3 ? " fx-feat-new" : "") + '"><span class="fx-feat-ic">' + ico(f[0]) + "</span><h3>" + esc(f[1]) + "</h3><p>" + esc(f[2]) + "</p></article>";
      }).join("") + "</div>" +
    "</div></section>";
  }

  function referral(T) {
    return '<section class="band fx-ref" id="fx-parrainage"><div class="wrap fx-ref-in">' +
      '<div class="fx-ref-art" aria-hidden="true">' +
        '<div class="fx-ref-card"><div class="fx-ref-card-top"><span class="fx-pass-logo">B</span><b>' + esc(T.notif_title) + '</b></div>' +
          '<span class="fx-ref-btn">' + ico("whatsapp", "fx-ico-sm") + esc(T.ref_btn) + "</span></div>" +
        '<div class="fx-ref-chat"><small>' + esc(T.ref_from) + "</small><p>" + esc(T.ref_msg) + '</p><span class="fx-ref-link">' + ico("invite", "fx-ico-sm") + esc(T.ref_link) + "</span></div>" +
        '<div class="fx-notif fx-ref-notif"><span class="fx-notif-ic">B</span><div><small>' + esc(T.notif_app) + "</small><b>" + esc(T.notif_title) + "</b><span>" + esc(T.ref_notif) + "</span></div></div>" +
      "</div>" +
      '<div class="fx-ref-txt">' +
        '<p class="fx-kicker">' + ico("invite", "fx-ico-sm") + esc(T.ref_kicker) + "</p>" +
        "<h2>" + esc(T.ref_title) + "</h2><p>" + esc(T.ref_text) + "</p>" +
        '<ol class="fx-ref-steps">' + T.ref_steps.map(function (st, i) {
          return '<li><span class="fx-step-n">' + (i + 1) + "</span><div><b>" + esc(st[0]) + "</b><span>" + esc(st[1]) + "</span></div></li>";
        }).join("") + "</ol>" +
        '<ul class="fx-ticks fx-ref-ticks">' + T.ref_points.map(function (p) { return "<li>" + ico("check", "fx-ico-sm") + esc(p) + "</li>"; }).join("") + "</ul>" +
      "</div>" +
    "</div></section>";
  }

  function spotlight(T) {
    return '<section class="fx-spot"><div class="wrap fx-spot-in">' +
      '<div class="fx-lock" aria-hidden="true"><div class="fx-lock-scr">' +
        '<p class="fx-lock-date">' + esc(T.lock_date) + '</p><p class="fx-lock-time">' + esc(T.lock_time) + "</p>" +
        notif(T, "fx-notif-lock") +
        '<div class="fx-home">' + ["#34c759", "#ff9500", "B", "#5856d6", "#ff2d55", "#007aff", "#af52de", "#ffcc00"].map(function (c) {
          return c === "B" ? '<span class="fx-home-app fx-home-us"><i>B</i><small>' + esc(T.notif_title) + "</small></span>"
            : '<span class="fx-home-app"><i style="background:' + c + '"></i><small></small></span>';
        }).join("") + "</div>" +
      "</div></div>" +
      '<div class="fx-spot-txt">' +
        '<p class="fx-kicker fx-kicker-inv">' + esc(T.spot_kicker) + "</p>" +
        "<h2>" + esc(T.spot_title) + "</h2><p>" + esc(T.spot_text) + "</p>" +
        '<ul class="fx-ticks">' + T.spot_points.map(function (p) { return "<li>" + ico("check", "fx-ico-sm") + esc(p) + "</li>"; }).join("") + "</ul>" +
      "</div>" +
    "</div></section>";
  }

  function compare(T) {
    function cell(v, us) {
      if (v === 1) return '<span class="fx-yes">' + ico("check", "fx-ico-sm") + '<span class="sr">✓</span></span>';
      if (v === 0) return '<span class="fx-no">' + ico("cross", "fx-ico-sm") + '<span class="sr">✗</span></span>';
      return '<span class="fx-partial">' + esc(v) + "</span>";
    }
    return '<section class="band soft" id="fx-comparatif"><div class="wrap">' +
      '<div class="fx-head"><p class="fx-kicker">' + esc(T.cmp_kicker) + "</p><h2>" + esc(T.cmp_title) + "</h2><p>" + esc(T.cmp_sub) + "</p></div>" +
      '<div class="fx-table-wrap"><table class="fx-table">' +
        '<thead><tr><th scope="col"><span class="sr">—</span></th>' + T.cmp_cols.map(function (c, i) { return '<th scope="col"' + (i === 0 ? ' class="fx-us"' : "") + ">" + esc(c) + "</th>"; }).join("") + "</tr></thead>" +
        "<tbody>" + T.cmp_rows.map(function (r) {
          return '<tr><th scope="row">' + esc(r[0]) + '</th><td class="fx-us">' + cell(r[1]) + "</td><td>" + cell(r[2]) + "</td><td>" + cell(r[3]) + "</td></tr>";
        }).join("") + "</tbody>" +
      "</table></div>" +
      '<p class="fx-note">' + esc(T.cmp_note) + "</p>" +
    "</div></section>";
  }

  // Formules commandables (mêmes clés que l'admin, config/orders.php ; le prix réel est recalculé par l'admin).
  // until = premier instant où l'offre n'est plus valable (heure du visiteur).
  var ORDER_PLANS = [
    { key: "essentiel_promo", plan: 1, period: "year", price: 5900, regular: 12000, until: new Date(2027, 0, 2), tag: "tag_promo" },
    { key: "pro_offre", plan: 2, period: "year", price: 12000, regular: 20000, from: new Date(2027, 0, 2), until: new Date(2027, 1, 1), tag: "tag_offer" },
    { key: "essentiel_mois", plan: 1, period: "month", price: 1500 },
    { key: "essentiel_an", plan: 1, period: "year", price: 12000 },
    { key: "pro_mois", plan: 2, period: "month", price: 2500 },
    { key: "pro_an", plan: 2, period: "year", price: 20000 }
  ];
  function orderPlans() {
    var now = new Date();
    return ORDER_PLANS.filter(function (p) { return (!p.from || now >= p.from) && (!p.until || now < p.until); });
  }
  function planName(p) { var pl = (SOL.plans || [])[p.plan]; return pl ? tr(pl.name) : ""; }
  function planLabel(T, p) {
    return planName(p) + " · " + (p.period === "year" ? T.yearly : T.monthly) + (p.tag ? " (" + T[p.tag] + ")" : "");
  }
  var orderState = { plan: "", shop: "", activity: "", name: "", phone: "", city: "", message: "", done: null };

  // Encadré : la promo Essentiel jusqu'au 1er janvier inclus, puis l'offre Pro jusqu'au 31 janvier
  function offer(T) {
    var p = orderPlans().filter(function (x) { return x.regular; })[0];
    if (!p) return "";
    var promo = p.key === "essentiel_promo";
    var fill = function (t) { return t.replace("{price}", fmt(p.price)).replace("{regular}", fmt(p.regular)); };
    var days = Math.ceil((p.until - new Date()) / 864e5);
    var left = promo ? (days <= 1 ? T.promo_last : T.promo_left.replace("{n}", "\u2066" + days + "\u2069")) : "";
    return '<div class="fx-offer"><span class="fx-plan-tag">' + esc(promo ? T.promo_tag : T.offer_tag) + "</span>" +
      "<p>" + esc(fill(promo ? T.promo_text : T.offer_text)) + "</p>" +
      (left ? '<p class="fx-offer-left">' + esc(left) + "</p>" : "") +
      '<a class="btn fx-btn-gold" href="#fx-commande" data-order="' + p.key + '">' + esc(promo ? fill(T.promo_cta) : T.offer_cta) + "</a></div>";
  }

  function pricing(T) {
    var plans = SOL.plans || [];
    var cards = plans.map(function (p) {
      var name = tr(p.name);
      var free = !p.price;
      var amount, per, equiv = "";
      if (free) { amount = "0"; per = T.forever; }
      else if (billing === "year" && p.yearly) { amount = fmt(p.yearly); per = T.per_year; equiv = T.equiv.replace("{n}", fmt(p.yearly / 12)); }
      else { amount = fmt(p.price); per = T.per_month; }
      var idx = plans.indexOf(p), okey = (idx === 1 ? "essentiel" : "pro") + (billing === "year" ? "_an" : "_mois");
      var href = free ? "#essai" : "#fx-commande";
      return '<article class="fx-plan' + (p.featured ? " fx-plan-hl" : "") + '">' +
        (p.featured ? '<span class="fx-plan-tag">' + esc(T.popular) + "</span>" : "") +
        "<h3>" + esc(name) + '</h3><p class="fx-plan-tl">' + esc(tr(p.tagline)) + "</p>" +
        '<p class="fx-price"><b>' + esc(amount) + "</b> <span>" + esc(cur()) + " " + esc(per) + "</span></p>" +
        '<p class="fx-equiv">' + esc(equiv) + "&nbsp;</p>" +
        '<a class="btn ' + (p.featured ? "fx-btn-gold" : free ? "btn-line" : "") + '" href="' + esc(href) + '"' + (free ? "" : ' data-order="' + okey + '"') + ">" + esc(free ? T.start_free : T.choose.replace("{plan}", name)) + "</a>" +
        '<ul class="fx-plan-items">' + (p.items || []).map(function (it) {
          return '<li class="' + (it.no ? "no" : "") + '">' + ico(it.no ? "cross" : "check", "fx-ico-sm") + esc(tr(it)) + "</li>";
        }).join("") + "</ul>" +
      "</article>";
    }).join("");

    return '<section class="band" id="fx-prix"><div class="wrap">' +
      '<div class="fx-head"><p class="fx-kicker">' + esc(T.price_kicker) + "</p><h2>" + esc(T.price_title) + "</h2><p>" + esc(T.price_sub) + "</p></div>" +
      '<div class="fx-billing" role="group">' +
        '<button type="button" data-billing="month" class="' + (billing === "month" ? "on" : "") + '">' + esc(T.monthly) + "</button>" +
        '<button type="button" data-billing="year" class="' + (billing === "year" ? "on" : "") + '">' + esc(T.yearly) + " <small>" + esc(T.save) + "</small></button>" +
      "</div>" +
      offer(T) +
      '<div class="fx-plans">' + cards + "</div>" +
      '<p class="fx-trial">' + ico("star", "fx-ico-sm") + esc(T.trial) + "</p>" +
    "</div></section>";
  }

  function order(T) {
    var plans = orderPlans();
    if (!plans.some(function (p) { return p.key === orderState.plan; })) orderState.plan = plans[0].key;
    var st = orderState;
    var acts = '<option value="">—</option>' + Object.keys(T.acts).map(function (k) { return '<option value="' + k + '"' + (k === st.activity ? " selected" : "") + ">" + esc(T.acts[k]) + "</option>"; }).join("");
    var body;
    if (st.done) {
      var wa_ = st.done === "wa";
      body = '<div class="fx-order-done">' + ico("check", "fx-ico-lg") +
        "<h3>" + esc(wa_ ? T.o_wa_title : T.o_ok_title) + "</h3><p>" + esc(wa_ ? T.o_wa_text : T.o_ok_text.replace("{phone}", "\u2066" + st.phone + "\u2069")) + "</p>" +
        '<button type="button" class="btn btn-line" data-order-again>' + esc(T.o_again) + "</button></div>";
    } else {
      var field = function (name, label, ph, attrs) {
        return '<label><span>' + esc(label) + '</span><input name="' + name + '" value="' + esc(st[name]) + '" placeholder="' + esc(ph) + '" ' + attrs + "></label>";
      };
      body = '<form class="fx-demo-form fx-order-form" id="fx-order-form" novalidate>' +
        '<label><span>' + esc(T.o_plan) + '</span><select name="plan">' + plans.map(function (p) {
          return '<option value="' + p.key + '"' + (p.key === st.plan ? " selected" : "") + ">" + esc(planLabel(T, p) + " — " + fmt(p.price).replace(/[\u2066\u2069]/g, "") + " " + cur()) + "</option>";
        }).join("") + "</select></label>" +
        field("shop", T.f_shop, T.f_shop_ph, 'maxlength="120" autocomplete="organization" required') +
        '<label><span>' + esc(T.f_activity) + '</span><select name="activity">' + acts + "</select></label>" +
        '<div class="fx-order-row">' + field("name", T.o_name, T.o_name_ph, 'maxlength="120" autocomplete="name" required') +
        field("phone", T.o_phone, T.o_phone_ph, 'maxlength="20" inputmode="tel" autocomplete="tel" dir="ltr" required') + "</div>" +
        field("city", T.o_city, T.o_city_ph, 'maxlength="80" autocomplete="address-level2" required') +
        '<label><span>' + esc(T.o_msg) + '</span><textarea name="message" rows="2" maxlength="2000" placeholder="' + esc(T.o_msg_ph) + '">' + esc(st.message) + "</textarea></label>" +
        '<input class="fx-hp" name="website" tabindex="-1" autocomplete="off" aria-hidden="true">' +
        '<p class="fx-order-msg" role="alert" hidden></p>' +
        '<button class="btn fx-btn-gold fx-demo-cta" type="submit">' + esc(T.o_submit) + "</button>" +
      "</form>";
    }
    var cur_ = plans.filter(function (p) { return p.key === st.plan; })[0];
    return '<section class="band soft" id="fx-commande"><div class="wrap">' +
      '<div class="fx-head"><p class="fx-kicker">' + esc(T.ord_kicker) + "</p><h2>" + esc(T.ord_title) + "</h2><p>" + esc(T.ord_sub) + "</p></div>" +
      '<div class="fx-order-in">' +
        '<aside class="fx-order-sum"><small>' + esc(T.ord_total) + '</small><p class="fx-order-plan" data-order-plan>' + esc(planLabel(T, cur_)) + "</p>" +
          '<p class="fx-price"><b data-order-price>' + fmt(cur_.price) + "</b> <span>" + esc(cur()) + ' <span data-order-per>' + esc(cur_.period === "year" ? T.per_year_s : T.per_month_s) + "</span></span></p>" +
          '<p class="fx-order-was" data-order-was>' + (cur_.regular ? "<s>" + fmt(cur_.regular) + " " + esc(cur()) + "</s>" : "") + "</p>" +
          '<ol class="fx-order-steps">' + T.ord_steps.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>" +
        "</aside>" + body +
      "</div>" +
    "</div></section>";
  }

  function bindOrder(T) {
    document.querySelectorAll("[data-order]").forEach(function (a) {
      a.addEventListener("click", function () {
        orderState.plan = a.getAttribute("data-order");
        orderState.done = null;
        var sec = document.getElementById("fx-commande");
        if (sec) sec.outerHTML = order(T);
        bindOrderForm(T);
      });
    });
    bindOrderForm(T);
  }

  function bindOrderForm(T) {
    var again = document.querySelector("[data-order-again]");
    if (again) again.addEventListener("click", function () {
      orderState.done = null;
      document.getElementById("fx-commande").outerHTML = order(T);
      bindOrderForm(T);
    });
    var form = document.getElementById("fx-order-form");
    if (!form) return;
    var msg = form.querySelector(".fx-order-msg");
    function read() {
      ["plan", "shop", "activity", "name", "phone", "city", "message"].forEach(function (k) { orderState[k] = form.elements[k].value; });
      var p = orderPlans().filter(function (x) { return x.key === orderState.plan; })[0];
      if (!p) return;
      document.querySelector("[data-order-plan]").textContent = planLabel(T, p);
      document.querySelector("[data-order-price]").textContent = fmt(p.price);
      document.querySelector("[data-order-per]").textContent = p.period === "year" ? T.per_year_s : T.per_month_s;
      document.querySelector("[data-order-was]").innerHTML = p.regular ? "<s>" + fmt(p.regular) + " " + esc(cur()) + "</s>" : "";
    }
    function show(text) { msg.textContent = text; msg.hidden = !text; }
    function waText() {
      var st = orderState, p = orderPlans().filter(function (x) { return x.key === st.plan; })[0];
      return T.wa_order.replace("{plan}", planLabel(T, p)).replace("{price}", fmt(p.price).replace(/[\u2066\u2069]/g, ""))
        .replace("{shop}", st.shop.trim()).replace("{activity}", T.acts[st.activity] || "—").replace("{name}", st.name.trim())
        .replace("{phone}", st.phone.trim()).replace("{city}", st.city.trim()).replace("{msg}", st.message.trim() ? "\n" + st.message.trim() : "");
    }
    function finish(kind) { orderState.done = kind; document.getElementById("fx-commande").outerHTML = order(T); bindOrderForm(T); document.getElementById("fx-commande").scrollIntoView({ block: "start" }); }
    form.addEventListener("input", function (e) { read(); if (e.target.value.trim()) e.target.classList.remove("fx-err"); });
    form.addEventListener("change", read);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      read();
      var bad = ["shop", "name", "phone", "city"].filter(function (k) {
        var v = orderState[k].trim(), ok = k === "phone" ? /^[\d\s+().-]{8,20}$/.test(v) : !!v;
        form.elements[k].classList.toggle("fx-err", !ok);
        return !ok;
      });
      if (bad.length) { show(T.o_err); form.elements[bad[0]].focus(); return; }
      show("");
      var url = (SITE.orders || "").trim();
      if (!url) { window.open(wa(waText()), "_blank", "noopener"); finish("wa"); return; }
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true; btn.textContent = T.o_sending;
      var fd = new FormData(form);
      fd.set("lang", lang());
      fd.set("activity", orderState.activity ? (L.fr.acts[orderState.activity] || orderState.activity) : "");
      fetch(url, { method: "POST", body: fd, headers: { Accept: "application/json" } })
        .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, j: j }; }); })
        .then(function (res) {
          if (res.ok) return finish("ok");
          if (res.status === 422 && res.j && res.j.message) { btn.disabled = false; btn.textContent = T.o_submit; return show(res.j.message); }
          throw new Error("http " + res.status);
        })
        .catch(function () {
          btn.disabled = false; btn.textContent = T.o_submit;
          msg.innerHTML = esc(T.o_fail) + ' <a target="_blank" rel="noopener" href="' + esc(wa(waText())) + '">WhatsApp</a>';
          msg.hidden = false;
        });
    });
  }

  function roi(T) {
    var ess = (SOL.plans || []).filter(function (p) { return p.price; })[0] || { price: 1500 };
    return '<section class="band soft"><div class="wrap fx-roi">' +
      '<div><p class="fx-kicker">' + esc(T.roi_kicker) + "</p><h2>" + esc(T.roi_title) + "</h2>" +
        '<label class="fx-range"><span>' + esc(T.roi_clients) + ' <b data-out="clients"></b></span><input type="range" min="10" max="300" step="10" value="60" data-roi="clients"></label>' +
        '<label class="fx-range"><span>' + esc(T.roi_basket) + ' <b data-out="basket"></b></span><input type="range" min="100" max="3000" step="50" value="400" data-roi="basket"></label>' +
        '<label class="fx-range"><span>' + esc(T.roi_extra) + ' <b data-out="extra"></b></span><input type="range" min="1" max="4" step="1" value="1" data-roi="extra"></label>' +
      "</div>" +
      '<div class="fx-roi-out" data-price="' + ess.price + '"><small>' + esc(T.roi_result) + '</small><p class="fx-roi-big"><b data-out="gain"></b> ' + esc(cur()) + '</p><p data-out="cost"></p><p class="fx-note">' + esc(T.roi_note) + "</p></div>" +
    "</div></section>";
  }

  function sectors(T) {
    return '<section class="band"><div class="wrap"><div class="fx-head"><h2>' + esc(T.sec_title) + '</h2></div><ul class="fx-sectors">' +
      T.sectors.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ul></div></section>";
  }

  function faq(T) {
    return '<section class="band soft"><div class="wrap fx-faq-in">' +
      '<div class="fx-head"><p class="fx-kicker">' + esc(T.faq_kicker) + "</p><h2>" + esc(T.faq_title) + "</h2></div>" +
      '<div class="fx-faq">' + T.faqs.map(function (q, i) {
        return "<details" + (i === 0 ? " open" : "") + "><summary>" + esc(q[0]) + "</summary><p>" + esc(q[1]) + "</p></details>";
      }).join("") + "</div>" +
    "</div></section>";
  }

  function ending(T) {
    return '<section class="fx-end"><div class="wrap fx-end-in"><h2>' + esc(T.end_title) + "</h2><p>" + esc(T.end_text) + "</p>" +
      '<div class="fx-ctas"><a class="btn fx-btn-gold" href="#essai">' + esc(T.cta_try) + '</a><a class="btn fx-btn-wa" href="' + esc(wa(T.wa_try)) + '" target="_blank" rel="noopener">WhatsApp</a></div>' +
    "</div></section>";
  }


  /* ---------- Démo : le commerçant dessine sa carte, puis crée son compte ---------- */
  // Images de tampons de l'application (config/fidelite.php › stamp_icons)
  var STAMP = {
    check: "M5 12.5l4.5 4.5L19 7.5",
    coffee: "M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8zM6 2v3M10 2v3M14 2v3",
    burger: "M4 11c0-4 3.6-7 8-7s8 3 8 7H4zM3 14.5h18M5 18h14a2 2 0 0 1-2 2.5H7A2 2 0 0 1 5 18z",
    cake: "M20 21v-8a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8M4 16s.5-1 2-1 2.5 2 4 2 2.5-2 4-2 2.5 2 4 2 2-1 2-1M2 21h20M7 8v3M12 8v3M17 8v3",
    scissors: "M9 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12",
    sparkle: "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3zM19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z",
    bag: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4H6zM3 6h18M16 10a4 4 0 0 1-8 0",
    dumbbell: "M6.5 6.5v11M17.5 6.5v11M3 9.5v5M21 9.5v5M6.5 12h11",
    shirt: "M20.4 3.5 16 2a4 4 0 0 1-8 0L3.6 3.5a2 2 0 0 0-1.3 2.2l.6 3.5a1 1 0 0 0 1 .8H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.1a1 1 0 0 0 1-.8l.6-3.5a2 2 0 0 0-1.3-2.2z",
    gift: "M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7c-2-4-6-3-5 0M12 7c2-4 6-3 5 0"
  };
  var ACT_ICON = { cafe: "coffee", restaurant: "burger", patisserie: "cake", coiffeur: "scissors", beaute: "sparkle", parfumerie: "sparkle", hammam: "sparkle", epicerie: "bag", boucherie: "bag", telephonie: "bag", sport: "dumbbell", pressing: "shirt" };
  var COLORS = ["#008cd9", "#001643", "#16a34a", "#dc2626", "#ea580c", "#7a4a2a", "#9333ea", "#db2777"];
  var STAMPS = [6, 8, 10, 12];
  var demoState = { shop: "", activity: "cafe", color: "#008cd9", stamps: 10, reward: "" };

  function svgPath(d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + d + '"/></svg>'; }
  function shade(hex, k) { // k > 0 éclaircit, k < 0 assombrit
    var n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    function f(c) { return Math.round(k > 0 ? c + (255 - c) * k : c * (1 + k)); }
    return "rgb(" + f(r) + "," + f(g) + "," + f(b) + ")";
  }

  function demo(T) {
    var acts = Object.keys(T.acts).map(function (k) { return '<option value="' + k + '"' + (k === demoState.activity ? " selected" : "") + ">" + esc(T.acts[k]) + "</option>"; }).join("");
    return '<section class="band fx-demo" id="essai"><div class="wrap">' +
      '<div class="fx-head"><p class="fx-kicker">' + esc(T.demo_kicker) + "</p><h2>" + esc(T.demo_title) + "</h2><p>" + esc(T.demo_sub) + "</p></div>" +
      '<div class="fx-demo-in">' +
        '<form class="fx-demo-form" id="fx-demo-form" novalidate>' +
          '<label><span>' + esc(T.f_shop) + '</span><input name="shop" maxlength="60" autocomplete="organization" placeholder="' + esc(T.f_shop_ph) + '" value="' + esc(demoState.shop) + '"></label>' +
          '<label><span>' + esc(T.f_activity) + '</span><select name="activity">' + acts + "</select></label>" +
          '<fieldset><legend>' + esc(T.f_color) + '</legend><div class="fx-swatches">' + COLORS.map(function (c) {
            return '<label class="fx-swatch" style="--c:' + c + '"><input type="radio" name="color" value="' + c + '"' + (c === demoState.color ? " checked" : "") + '><span class="sr">' + c + "</span></label>";
          }).join("") + "</div></fieldset>" +
          '<fieldset><legend>' + esc(T.f_stamps) + '</legend><div class="fx-seg">' + STAMPS.map(function (n) {
            return '<label><input type="radio" name="stamps" value="' + n + '"' + (n === demoState.stamps ? " checked" : "") + "><span>" + n + "</span></label>";
          }).join("") + "</div></fieldset>" +
          '<label><span>' + esc(T.f_reward) + '</span><input name="reward" maxlength="60" placeholder="' + esc(T.f_reward_ph) + '" value="' + esc(demoState.reward) + '"></label>' +
          '<button class="btn fx-btn-gold fx-demo-cta" type="submit">' + esc(T.demo_cta) + ' <span aria-hidden="true">→</span></button>' +
          '<ul class="fx-demo-note">' + T.demo_note.map(function (n) { return "<li>" + ico("check", "fx-ico-sm") + esc(n) + "</li>"; }).join("") + "</ul>" +
        "</form>" +
        '<div class="fx-demo-phone" aria-live="polite"><div class="fx-demo-scr" id="fx-demo-preview"></div></div>' +
      "</div>" +
    "</div></section>";
  }

  function demoPreview(T) {
    var st = demoState, done = Math.max(1, Math.round(st.stamps * 0.6)), icon = STAMP[ACT_ICON[st.activity]] || STAMP.check;
    var name = st.shop.trim() || T.demo_default_shop, reward = st.reward.trim() || T.demo_default_reward;
    var dots = "";
    for (var i = 1; i <= st.stamps; i++) {
      dots += i === st.stamps ? '<i class="gift">' + svgPath(STAMP.gift) + "</i>" : i <= done ? '<i class="on">' + svgPath(icon) + "</i>" : "<i></i>";
    }
    var cols = st.stamps <= 6 ? 3 : st.stamps / 2;
    return '<div class="fx-demo-top"><b style="background:' + st.color + '">' + esc(name.charAt(0).toUpperCase()) + "</b><span>" + esc(name) + "</span></div>" +
      '<div class="fx-demo-card" style="background:linear-gradient(150deg,' + shade(st.color, .18) + "," + shade(st.color, -.25) + ')">' +
        '<div class="fx-demo-head"><span>' + esc(T.demo_hello) + "</span><strong>\u2066" + done + " / " + st.stamps + "\u2069</strong></div>" +
        '<div class="fx-demo-dots" style="grid-template-columns:repeat(' + cols + ',1fr);--on:' + shade(st.color, -.3) + '">' + dots + "</div>" +
        '<div class="fx-demo-gift"><small>' + esc(T.pass_reward) + "</small>" + esc(reward) + "</div>" +
      "</div>" +
      '<p class="fx-demo-left">' + esc(T.demo_left.replace("{n}", "\u2066" + (st.stamps - done) + "\u2069")) + "</p>" +
      '<div class="fx-demo-qr">' + (window.MOCKS ? MOCKS.qr() : "") + "</div>";
  }

  function bindDemo(T) {
    var form = document.getElementById("fx-demo-form");
    if (!form) return;
    var prev = document.getElementById("fx-demo-preview");
    function read() {
      var f = new FormData(form);
      demoState.shop = String(f.get("shop") || "");
      if (demoState.shop.trim()) form.elements.shop.classList.remove("fx-err");
      demoState.activity = String(f.get("activity") || "autre");
      demoState.color = String(f.get("color") || COLORS[0]);
      demoState.stamps = Number(f.get("stamps")) || 10;
      demoState.reward = String(f.get("reward") || "");
      prev.innerHTML = demoPreview(T);
    }
    form.addEventListener("input", read);
    form.addEventListener("change", read);
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      read();
      var st = demoState, base = signupUrl();
      if (!st.shop.trim()) { form.elements.shop.focus(); form.elements.shop.classList.add("fx-err"); return; }
      form.elements.shop.classList.remove("fx-err");
      if (base) {
        var q = new URLSearchParams({ shop: st.shop.trim(), activity: st.activity, color: st.color, stamps: String(st.stamps), lang: document.documentElement.lang });
        if (st.reward.trim()) q.set("reward", st.reward.trim());
        window.open(base + (base.indexOf("?") < 0 ? "?" : "&") + q.toString(), "_blank", "noopener");
      } else {
        window.open(wa(T.wa_demo.replace("{shop}", st.shop.trim()).replace("{activity}", T.acts[st.activity] || "").replace("{n}", st.stamps).replace("{reward}", st.reward.trim() || T.demo_default_reward)), "_blank", "noopener");
      }
    });
    prev.innerHTML = demoPreview(T);
  }

  /* ---------- Interactions ---------- */
  function bindRoi(T) {
    var box = document.querySelector(".fx-roi");
    if (!box) return;
    function v(k) { return Number(box.querySelector('[data-roi="' + k + '"]').value); }
    function upd() {
      var c = v("clients"), b = v("basket"), e = v("extra");
      var price = Number(box.querySelector(".fx-roi-out").dataset.price) || 1500;
      box.querySelector('[data-out="clients"]').textContent = c;
      box.querySelector('[data-out="basket"]').textContent = fmt(b) + " " + cur();
      box.querySelector('[data-out="extra"]').textContent = "\u2066+" + e + "\u2069";
      box.querySelector('[data-out="gain"]').textContent = "\u2066+" + fmt(c * b * e) + "\u2069";
      box.querySelector('[data-out="cost"]').textContent = T.roi_cost.replace("{price}", fmt(price)).replace("{n}", Math.max(1, Math.ceil(price / b)));
    }
    box.querySelectorAll("input").forEach(function (i) { i.addEventListener("input", upd); });
    upd();
  }

  function bindBilling() {
    document.querySelectorAll("[data-billing]").forEach(function (b) {
      b.addEventListener("click", function () { billing = b.getAttribute("data-billing"); render(true); });
    });
  }

  function reveal() {
    var els = document.querySelectorAll(".fx-pain, .fx-step, .fx-feat, .fx-plan, .fx-table tr");
    if (!("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("fx-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el, i) { el.classList.add("fx-rv"); el.style.transitionDelay = (i % 6) * 60 + "ms"; io.observe(el); });
  }

  /* ---------- Rendu ---------- */
  function render(keepScroll) {
    var root = document.getElementById("fx");
    if (!root) return;
    var T = L[lang()];
    document.title = T.title;
    var y = window.scrollY;
    root.innerHTML = hero(T) + demo(T) + pains(T) + how(T) + referral(T) + features(T) + spotlight(T) + compare(T) + pricing(T) + order(T) + roi(T) + sectors(T) + faq(T) + ending(T);
    bindRoi(T);
    bindDemo(T);
    bindBilling();
    bindOrder(T);
    reveal();
    if (keepScroll) window.scrollTo(0, y);
  }

  document.addEventListener("DOMContentLoaded", function () {
    render();
    // le bouton de langue du site change l'attribut lang de <html> : on refait la page
    new MutationObserver(function () { render(true); }).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    if (location.hash) { var el = document.querySelector(location.hash); if (el) el.scrollIntoView(); }
  });
})();
