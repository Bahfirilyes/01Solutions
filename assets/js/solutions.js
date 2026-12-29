/* =========================================================
 * CATALOGUE DES SOLUTIONS
 * Pour ajouter une solution : copiez un bloc { ... } et adaptez-le.
 *  - id      : identifiant unique (utilisé dans l'URL solution.html?id=...)
 *  - status  : "available" (disponible) ou "soon" (bientôt disponible)
 *  - icon    : un nom parmi ceux définis dans ICONS (app.js)
 *  - logo    : (facultatif) { color, white } images du logo, remplacent l'icône
 *  - mock    : visuel affiché ("menu", "erp", "pos", "card") ; omettre pour aucun
 *  - color   : couleur d'accent de la solution
 *  - plans   : offres ; price = nombre (en DA), 0 pour "Gratuit", ou null pour "Sur devis"
 *              period = "month" | "year" | "once" | "forever" ; tagline (facultatif)
 *              items : { fr, ar, en, no: true } pour une option non incluse
 *  - trial   : (facultatif) phrase sur l'essai gratuit, sous les formules
 *  - compare : (facultatif) tableau comparatif, une valeur par formule
 * Chaque texte existe en fr / ar / en.
 * ========================================================= */
window.SOLUTIONS = [
  {
    id: "menuqr",
    status: "available",
    icon: "qr",
    logo: { color: "assets/img/logo-menuqr.png?v=3", white: "assets/img/logo-menuqr-white.png?v=3" },
    mock: "menu",
    color: "#e8590c",
    name: { fr: "MenuQR", ar: "MenuQR", en: "MenuQR" },
    tagline: {
      fr: "Le menu digital par QR code pour restaurants et cafés",
      ar: "قائمة طعام رقمية عبر رمز QR للمطاعم والمقاهي",
      en: "QR code digital menu for restaurants and cafés"
    },
    description: {
      fr: "Vos clients scannent le QR code posé sur la table et consultent votre carte sur leur téléphone, sans application. Vous modifiez plats, photos et prix en temps réel depuis votre espace en ligne.",
      ar: "يمسح زبائنك رمز QR الموضوع على الطاولة ويطّلعون على قائمتك من هواتفهم دون أي تطبيق. وتعدّل الأطباق والصور والأسعار فورياً من حسابك على الإنترنت.",
      en: "Customers scan the QR code on the table and browse your menu on their phone, no app needed. You update dishes, photos and prices in real time from your online account."
    },
    audience: {
      fr: "Restaurants, cafés, fast-foods, pizzerias, salons de thé, hôtels",
      ar: "المطاعم، المقاهي، الوجبات السريعة، البيتزيريا، قاعات الشاي، الفنادق",
      en: "Restaurants, cafés, fast food, pizzerias, tea rooms, hotels"
    },
    features: [
      { fr: "Menu en français, arabe et anglais", ar: "قائمة بالعربية والفرنسية والإنجليزية", en: "Menu in French, Arabic and English" },
      { fr: "Modification des prix et plats en temps réel", ar: "تعديل الأسعار والأطباق في الوقت الحقيقي", en: "Real-time price and dish updates" },
      { fr: "Photos, catégories et plats du jour", ar: "صور، أصناف وأطباق اليوم", en: "Photos, categories and daily specials" },
      { fr: "Un QR code par table, chevalets prêts à imprimer", ar: "رمز QR لكل طاولة، حوامل جاهزة للطباعة", en: "One QR code per table, print-ready table tents" },
      { fr: "Commande envoyée sur votre WhatsApp, avec le numéro de table", ar: "طلبات تصلك على واتساب مع رقم الطاولة", en: "Orders sent to your WhatsApp, with the table number" },
      { fr: "Numéro de commande qui repart chaque jour", ar: "ترقيم الطلبات يبدأ من جديد كل يوم", en: "Order numbers that restart every day" },
      { fr: "7 thèmes aux couleurs de votre restaurant", ar: "7 تصاميم بألوان مطعمك", en: "7 themes in your restaurant's colours" },
      { fr: "Statistiques de visites et plats les plus commandés", ar: "إحصائيات الزيارات والأطباق الأكثر طلباً", en: "Visit statistics and best-selling dishes" }
    ],
    trial: {
      fr: "14 jours d'essai gratuit de la formule Pro, sans engagement et sans carte bancaire.",
      ar: "14 يوماً تجربة مجانية للصيغة الاحترافية، دون التزام ودون بطاقة بنكية.",
      en: "14-day free trial of the Pro plan, no commitment and no bank card."
    },
    plans: [
      { name: { fr: "Essentiel", ar: "أساسي", en: "Essential" }, price: null, period: "month",
        tagline: { fr: "Le menu papier, en mieux.", ar: "القائمة الورقية، بشكل أفضل.", en: "Your paper menu, only better." },
        items: [
          { fr: "Menu digital jusqu'à 40 plats", ar: "قائمة رقمية حتى 40 طبقاً", en: "Digital menu up to 40 dishes" },
          { fr: "Jusqu'à 10 tables avec QR code", ar: "حتى 10 طاولات برمز QR", en: "Up to 10 tables with QR codes" },
          { fr: "Français et arabe", ar: "العربية والفرنسية", en: "French and Arabic" },
          { fr: "Photos et plats du jour", ar: "صور وأطباق اليوم", en: "Photos and daily specials" },
          { fr: "2 thèmes", ar: "تصميمان", en: "2 themes" },
          { fr: "Commande WhatsApp", ar: "الطلب عبر واتساب", en: "WhatsApp ordering", no: true },
          { fr: "Statistiques détaillées", ar: "إحصائيات مفصّلة", en: "Detailed statistics", no: true }
        ] },
      { name: { fr: "Pro", ar: "احترافي", en: "Pro" }, price: null, period: "month", featured: true,
        tagline: { fr: "Le menu qui fait commander.", ar: "القائمة التي تجلب الطلبات.", en: "The menu that brings in orders." },
        items: [
          { fr: "Plats et tables illimités", ar: "أطباق وطاولات بلا حدود", en: "Unlimited dishes and tables" },
          { fr: "Commande WhatsApp avec numéro de table", ar: "الطلب عبر واتساب مع رقم الطاولة", en: "WhatsApp ordering with table number" },
          { fr: "Numérotation des commandes", ar: "ترقيم الطلبات", en: "Order numbering" },
          { fr: "Français, arabe et anglais", ar: "العربية والفرنسية والإنجليزية", en: "French, Arabic and English" },
          { fr: "Les 7 thèmes", ar: "التصاميم السبعة", en: "All 7 themes" },
          { fr: "Statistiques détaillées", ar: "إحصائيات مفصّلة", en: "Detailed statistics" },
          { fr: "Sans mention de marque sur votre menu", ar: "دون أي علامة تجارية على قائمتك", en: "No branding on your menu" }
        ] }
    ],
    // tableau comparatif : une valeur par formule (texte, true = inclus, false = non inclus)
    compare: [
      { label: { fr: "Plats au menu", ar: "الأطباق في القائمة", en: "Dishes on the menu" },
        values: [{ fr: "40", ar: "40", en: "40" }, { fr: "Illimité", ar: "بلا حدود", en: "Unlimited" }] },
      { label: { fr: "Tables avec QR code", ar: "طاولات برمز QR", en: "Tables with QR code" },
        values: [{ fr: "10", ar: "10", en: "10" }, { fr: "Illimité", ar: "بلا حدود", en: "Unlimited" }] },
      { label: { fr: "Langues du menu", ar: "لغات القائمة", en: "Menu languages" },
        values: [{ fr: "FR, AR", ar: "العربية، الفرنسية", en: "FR, AR" }, { fr: "FR, AR, EN", ar: "العربية، الفرنسية، الإنجليزية", en: "FR, AR, EN" }] },
      { label: { fr: "Thèmes", ar: "التصاميم", en: "Themes" },
        values: [{ fr: "2", ar: "2", en: "2" }, { fr: "7", ar: "7", en: "7" }] },
      { label: { fr: "Photos, catégories, plats du jour", ar: "صور، أصناف، أطباق اليوم", en: "Photos, categories, daily specials" }, values: [true, true] },
      { label: { fr: "QR codes et chevalets à imprimer", ar: "رموز QR وحوامل للطباعة", en: "QR codes and printable table tents" }, values: [true, true] },
      { label: { fr: "Commande WhatsApp avec numéro de table", ar: "الطلب عبر واتساب مع رقم الطاولة", en: "WhatsApp ordering with table number" }, values: [false, true] },
      { label: { fr: "Numérotation des commandes", ar: "ترقيم الطلبات", en: "Order numbering" }, values: [false, true] },
      { label: { fr: "Statistiques", ar: "الإحصائيات", en: "Statistics" },
        values: [{ fr: "Visites du jour", ar: "زيارات اليوم", en: "Today's visits" }, { fr: "Visites et ventes", ar: "الزيارات والمبيعات", en: "Visits and sales" }] },
      { label: { fr: "Mention « MenuQR » sur le menu", ar: "علامة « MenuQR » على القائمة", en: "\"MenuQR\" mention on the menu" },
        values: [{ fr: "Affichée", ar: "ظاهرة", en: "Shown" }, { fr: "Retirée", ar: "محذوفة", en: "Removed" }] }
    ]
  },

  {
    id: "fidelite",
    page: "fidelite.html",
    status: "available",
    icon: "stamp",
    mock: "card",
    color: "#7a4a2a",
    name: { fr: "01Fidélité", ar: "01Fidélité", en: "01Fidélité" },
    tagline: {
      fr: "La carte de fidélité à tampons, directement sur le téléphone de vos clients",
      ar: "بطاقة الوفاء بالطوابع، مباشرة على هاتف زبائنك",
      en: "The stamp loyalty card, right on your customers' phones"
    },
    description: {
      fr: "Fini les cartes en carton perdues. Vos clients scannent l'affiche à la caisse et reçoivent leur carte en dix secondes, sans application. À chaque passage, un tampon ; carte pleine, un cadeau. Vous voyez qui revient, et qui ne revient plus. Et vos clients vous amènent leurs amis : chaque ami venu leur rapporte un tampon.",
      ar: "وداعاً للبطاقات الورقية الضائعة. يمسح زبائنك الملصق عند الصندوق ويحصلون على بطاقتهم في عشر ثوانٍ، دون تطبيق. طابع عند كل زيارة، وهدية عند امتلاء البطاقة. وترى من يعود ومن انقطع. وزبائنك يجلبون أصدقاءهم: كل صديق يزورك يربحهم طابعاً.",
      en: "No more lost paper cards. Customers scan the poster at the till and get their card in ten seconds, no app needed. A stamp at every visit, a gift when the card is full. You see who comes back, and who stopped coming. And your customers bring their friends: every friend who visits earns them a stamp."
    },
    audience: {
      fr: "Cafés, pharmacies, supérettes, salons de thé, boulangeries, pâtisseries, coiffeurs, instituts de beauté, fast-foods, pressings",
      ar: "المقاهي، الصيدليات، محلات المواد الغذائية، قاعات الشاي، المخابز، محلات الحلويات، الحلاقون، مراكز التجميل، الوجبات السريعة، المصبغات",
      en: "Cafés, pharmacies, groceries, tea rooms, bakeries, pastry shops, hairdressers, beauty salons, fast food, dry cleaners"
    },
    features: [
      { fr: "Carte créée en 10 secondes, sans application", ar: "بطاقة جاهزة في 10 ثوانٍ، دون تطبيق", en: "Card ready in 10 seconds, no app" },
      { fr: "Tampon par code commerçant ou par scan", ar: "الختم برمز التاجر أو بالمسح", en: "Stamp with a merchant code or by scanning" },
      { fr: "Nombre de tampons et cadeau au choix", ar: "عدد الطوابع والهدية حسب اختيارك", en: "Choose the number of stamps and the gift" },
      { fr: "Protection anti-triche : délai entre deux tampons", ar: "حماية من الغش: مهلة بين طابعين", en: "Anti-cheat: minimum delay between stamps" },
      { fr: "Affiche QR prête à imprimer (A4, A5, A6)", ar: "ملصق QR جاهز للطباعة (A4، A5، A6)", en: "Print-ready QR poster (A4, A5, A6)" },
      { fr: "Carte en français, arabe et anglais", ar: "بطاقة بالعربية والفرنسية والإنجليزية", en: "Card in French, Arabic and English" },
      { fr: "Carte installée sur l'écran d'accueil, sur Android et iPhone", ar: "البطاقة مثبّتة على الشاشة الرئيسية، في أندرويد والآيفون", en: "Card installed on the home screen, on Android and iPhone" },
      { fr: "Notifications sur le téléphone : message à tous ou à un client, rappels automatiques aux textes modifiables", ar: "إشعارات على الهاتف: رسالة للجميع أو لزبون واحد، وتذكيرات تلقائية بنصوص قابلة للتعديل", en: "Phone notifications: message everyone or one customer, automatic reminders with editable texts" },
      { fr: "Parrainage : vos clients font votre pub, un tampon par ami venu", ar: "الإحالة: زبائنك يصنعون إشهارك، طابع عن كل صديق يزورك", en: "Referrals: your customers advertise for you, a stamp per friend who visits" },
      { fr: "Premier tampon offert à la création de la carte (option)", ar: "أول طابع هدية عند إنشاء البطاقة (اختياري)", en: "First stamp free when the card is created (optional)" },
      { fr: "Carte à tampons, ou à points selon le montant dépensé (bons d'achat)", ar: "بطاقة طوابع، أو نقاط حسب مبلغ المشتريات (قسائم شراء)", en: "Stamp card, or points based on amount spent (vouchers)" },
      { fr: "Clients à relancer sur WhatsApp", ar: "زبائن للتذكير عبر واتساب", en: "Customers to win back on WhatsApp" },
      { fr: "Statistiques : visites, clients actifs, cadeaux remis", ar: "إحصائيات: الزيارات، الزبائن النشطون، الهدايا", en: "Statistics: visits, active customers, gifts given" },
      { fr: "Coiffeurs : liée à 01Salon (file d'attente et rendez-vous), un seul QR code pour tout", ar: "للحلاقين: مرتبطة بـ 01Salon (طابور ومواعيد)، رمز QR واحد لكل شيء", en: "Hairdressers: linked to 01Salon (queue and appointments), one QR code for everything" }
    ],
    bundles: true,
    trial: {
      fr: "14 jours de formule Pro offerts à l'inscription, sans carte bancaire. Ensuite, l'Essentiel ou le Pro pour continuer : vos clients et leurs tampons sont conservés.",
      ar: "14 يوماً من الصيغة الاحترافية مجاناً عند التسجيل، دون بطاقة بنكية. بعدها الأساسية أو الاحترافية للمواصلة: زبائنك وطوابعهم محفوظة.",
      en: "14 days of the Pro plan free at sign-up, no credit card. After that, Essential or Pro to continue: your customers and their stamps are kept."
    },
    plans: [
      { name: { fr: "Essentiel", ar: "أساسي", en: "Essential" }, price: 3500, period: "year",
        tagline: { fr: "La carte à tampons, en mieux.", ar: "بطاقة الطوابع، بشكل أفضل.", en: "The stamp card, only better." },
        items: [
          { fr: "Jusqu'à 300 clients", ar: "حتى 300 زبون", en: "Up to 300 customers" },
          { fr: "Français, arabe et anglais", ar: "العربية والفرنسية والإنجليزية", en: "French, Arabic and English" },
          { fr: "Parrainage entre clients", ar: "الإحالة بين الزبائن", en: "Customer referrals" },
          { fr: "Notifications : un message par jour à tous ou à un client, rappels automatiques", ar: "إشعارات: رسالة يومية للجميع أو لزبون واحد، وتذكيرات تلقائية", en: "Notifications: one message a day to all or to one customer, automatic reminders" },
          { fr: "4 thèmes de carte", ar: "4 تصاميم للبطاقة", en: "4 card themes" },
          { fr: "Statistiques détaillées", ar: "إحصائيات مفصّلة", en: "Detailed statistics" },
          { fr: "Avis Google et réseaux sociaux sur la carte", ar: "تقييمات Google وشبكات التواصل على البطاقة", en: "Google reviews and social links on the card" },
          { fr: "Clients à relancer", ar: "زبائن للتذكير", en: "Customers to win back", no: true },
          { fr: "Sans mention « 01Fidélité » sur la carte", ar: "دون علامة « 01Fidélité » على البطاقة", en: "No \"01Fidélité\" mention on the card", no: true }
        ] },
      { name: { fr: "Pro", ar: "احترافي", en: "Pro" }, price: 5900, period: "year", featured: true,
        tagline: { fr: "Des clients qui reviennent.", ar: "زبائن يعودون.", en: "Customers who come back." },
        items: [
          { fr: "Clients illimités", ar: "زبائن بلا حدود", en: "Unlimited customers" },
          { fr: "Tout l'Essentiel", ar: "كل مزايا الصيغة الأساسية", en: "Everything in Essential" },
          { fr: "Les 7 thèmes de carte", ar: "التصاميم السبعة للبطاقة", en: "All 7 card themes" },
          { fr: "Clients absents ou au cadeau oublié, à relancer sur WhatsApp en un clic", ar: "ذكّر الزبائن الغائبين ومن نسوا هديتهم عبر واتساب بنقرة واحدة", en: "Absent customers or forgotten gifts, won back on WhatsApp in one click" },
          { fr: "Sans mention « 01Fidélité » : votre carte, à votre seul nom", ar: "دون علامة « 01Fidélité »: بطاقتك باسمك فقط", en: "No \"01Fidélité\" mention: your card, under your name only" },
          { fr: "Idéal pour les commerces très fréquentés", ar: "مثالية للمحلات كثيرة الإقبال", en: "Ideal for busy shops" }
        ] }
    ],
    compare: [
      { label: { fr: "Clients", ar: "الزبائن", en: "Customers" },
        values: [{ fr: "300", ar: "300", en: "300" }, { fr: "Illimité", ar: "بلا حدود", en: "Unlimited" }] },
      { label: { fr: "Tampon par code ou par scan", ar: "الختم بالرمز أو بالمسح", en: "Stamp by code or by scan" }, values: [true, true] },
      { label: { fr: "Affiche QR à imprimer", ar: "ملصق QR للطباعة", en: "Printable QR poster" }, values: [true, true] },
      { label: { fr: "Langues de la carte", ar: "لغات البطاقة", en: "Card languages" },
        values: [{ fr: "FR, AR, EN", ar: "العربية، الفرنسية، الإنجليزية", en: "FR, AR, EN" }, { fr: "FR, AR, EN", ar: "العربية، الفرنسية، الإنجليزية", en: "FR, AR, EN" }] },
      { label: { fr: "Carte à points selon le montant (bons d'achat)", ar: "بطاقة نقاط حسب المبلغ (قسائم شراء)", en: "Points card based on amount spent (vouchers)" }, values: [true, true] },
      { label: { fr: "Thèmes de la carte", ar: "تصاميم البطاقة", en: "Card themes" },
        values: [{ fr: "4", ar: "4", en: "4" }, { fr: "7", ar: "7", en: "7" }] },
      { label: { fr: "Statistiques détaillées", ar: "إحصائيات مفصّلة", en: "Detailed statistics" }, values: [true, true] },
      { label: { fr: "Avis Google et réseaux sociaux", ar: "تقييمات Google وشبكات التواصل", en: "Google reviews and social links" }, values: [true, true] },
      { label: { fr: "Carte sur l'écran d'accueil (Android et iPhone)", ar: "البطاقة على الشاشة الرئيسية (أندرويد وآيفون)", en: "Card on the home screen (Android and iPhone)" }, values: [true, true] },
      { label: { fr: "Parrainage entre clients (un tampon par ami venu)", ar: "الإحالة بين الزبائن (طابع عن كل صديق يزورك)", en: "Customer referrals (a stamp per friend who visits)" }, values: [true, true] },
      { label: { fr: "Notifications sur le téléphone des clients", ar: "إشعارات على هاتف الزبائن", en: "Notifications on customers' phones" }, values: [true, true] },
      { label: { fr: "Rappels automatiques (cadeau prêt, dernier tampon, client absent)", ar: "تذكيرات تلقائية (هدية جاهزة، آخر طابع، زبون غائب)", en: "Automatic reminders (gift ready, last stamp, absent customer)" }, values: [true, true] },
      { label: { fr: "Clients à relancer sur WhatsApp", ar: "زبائن للتذكير عبر واتساب", en: "Customers to win back on WhatsApp" }, values: [false, true] },
      { label: { fr: "Mention « 01Fidélité » sur la carte", ar: "علامة « 01Fidélité » على البطاقة", en: "\"01Fidélité\" mention on the card" },
        values: [{ fr: "Affichée", ar: "ظاهرة", en: "Shown" }, { fr: "Retirée", ar: "محذوفة", en: "Removed" }] }
    ]
  },

  {
    id: "salon",
    status: "available",
    icon: "scissors",
    mock: "queue",
    color: "#0b1f3a",
    name: { fr: "01Salon", ar: "01Salon", en: "01Salon" },
    tagline: {
      fr: "File d'attente et rendez-vous en ligne pour salons de coiffure",
      ar: "طابور الانتظار والمواعيد عبر الإنترنت لصالونات الحلاقة",
      en: "Online queue and appointments for hair salons"
    },
    description: {
      fr: "Fini la foule qui attend dans votre salon. Vos clients scannent le QR code ou ouvrent votre lien : ils prennent leur tour à distance ou réservent un créneau, sans application. Ils voient en direct combien de personnes sont devant eux et sont prévenus sur leur téléphone quand c'est bientôt à eux. Vous appelez le suivant en un clic.",
      ar: "وداعاً للازدحام داخل صالونك. يمسح زبائنك رمز QR أو يفتحون رابطك: يأخذون دورهم عن بعد أو يحجزون موعداً، دون تطبيق. يرون مباشرة عدد الأشخاص قبلهم ويصلهم تنبيه على هاتفهم عندما يقترب دورهم. وأنت تنادي التالي بنقرة واحدة.",
      en: "No more crowds waiting in your salon. Customers scan the QR code or open your link: they join the queue remotely or book a slot, no app needed. They see live how many people are ahead and get a phone alert when their turn is near. You call the next one in one click."
    },
    audience: {
      fr: "Barbiers, salons de coiffure hommes et femmes, instituts de beauté, onglerie, hammams",
      ar: "الحلاقون، صالونات الحلاقة للرجال والنساء، مراكز التجميل، العناية بالأظافر، الحمّامات",
      en: "Barbers, men's and women's hair salons, beauty institutes, nail bars, hammams"
    },
    features: [
      { fr: "File d'attente en ligne : le client prend son tour depuis chez lui", ar: "طابور عبر الإنترنت: الزبون يأخذ دوره من بيته", en: "Online queue: customers join from home" },
      { fr: "Position et attente estimée en direct, sans application", ar: "الترتيب ومدة الانتظار مباشرة، دون تطبيق", en: "Live position and estimated wait, no app" },
      { fr: "Alerte sur le téléphone quand c'est bientôt son tour", ar: "تنبيه على الهاتف عندما يقترب الدور", en: "Phone alert when their turn is near" },
      { fr: "Réservation en ligne : prestation, coiffeur et créneau au choix", ar: "حجز عبر الإنترنت: الخدمة والحلاق والوقت حسب الاختيار", en: "Online booking: choose the service, stylist and time" },
      { fr: "Rappel automatique avant le rendez-vous", ar: "تذكير تلقائي قبل الموعد", en: "Automatic reminder before the appointment" },
      { fr: "Un agenda par coiffeur, rendez-vous pris par téléphone ajoutés en un clic", ar: "أجندة لكل حلاق، وإضافة المواعيد الهاتفية بنقرة", en: "One diary per stylist, phone bookings added in one click" },
      { fr: "Clients présents au salon ajoutés à la file", ar: "إضافة الزبائن الحاضرين في الصالون إلى الطابور", en: "Walk-in customers added to the queue" },
      { fr: "Horaires, pauses et jours de fermeture", ar: "أوقات العمل والاستراحات وأيام الغلق", en: "Opening hours, breaks and closing days" },
      { fr: "Affiche QR prête à imprimer et lien à partager sur Facebook et Instagram", ar: "ملصق QR جاهز للطباعة ورابط للمشاركة على فيسبوك وإنستغرام", en: "Print-ready QR poster and a link to share on Facebook and Instagram" },
      { fr: "Pages clients en arabe et en français", ar: "صفحات الزبائن بالعربية والفرنسية", en: "Customer pages in Arabic and French" },
      { fr: "Liée à 01Fidélité : un seul QR code, un tampon automatique à chaque client servi", ar: "مرتبط بـ 01Fidélité: رمز QR واحد، وختم تلقائي لكل زبون تمّت خدمته", en: "Linked to 01Fidélité: one QR code, an automatic stamp for every customer served" }
    ],
    bundles: true,
    trial: {
      fr: "14 jours de formule Pro offerts à l'inscription, sans carte bancaire.",
      ar: "14 يوماً من الصيغة الاحترافية مجاناً عند التسجيل، دون بطاقة بنكية.",
      en: "14 days of the Pro plan free at sign-up, no credit card."
    },
    plans: [
      { name: { fr: "Essentiel", ar: "أساسي", en: "Essential" }, price: 5900, period: "year",
        tagline: { fr: "Votre salon, sans la foule.", ar: "صالونك، بدون ازدحام.", en: "Your salon, without the crowd." },
        items: [
          { fr: "File d'attente et rendez-vous en ligne", ar: "طابور ومواعيد عبر الإنترنت", en: "Online queue and appointments" },
          { fr: "Jusqu'à 2 coiffeurs", ar: "حتى حلاقَين", en: "Up to 2 stylists" },
          { fr: "Alertes et rappels sur le téléphone des clients", ar: "تنبيهات وتذكيرات على هاتف الزبائن", en: "Alerts and reminders on customers' phones" },
          { fr: "Affiche QR à imprimer", ar: "ملصق QR للطباعة", en: "Printable QR poster" },
          { fr: "Avec 01Fidélité : un seul QR code, tampon automatique", ar: "مع 01Fidélité: رمز QR واحد وختم تلقائي", en: "With 01Fidélité: one QR code, automatic stamp" },
          { fr: "Sans mention « 01Salon » sur vos pages", ar: "دون علامة « 01Salon » على صفحاتك", en: "No \"01Salon\" mention on your pages", no: true }
        ] },
      { name: { fr: "Pro", ar: "احترافي", en: "Pro" }, price: 7500, period: "year", featured: true,
        tagline: { fr: "Toute l'équipe, et des clients qui reviennent.", ar: "كل الفريق، وزبائن يعودون.", en: "The whole team, and customers who come back." },
        items: [
          { fr: "Coiffeurs illimités", ar: "حلاقون بلا حدود", en: "Unlimited stylists" },
          { fr: "Tout l'Essentiel", ar: "كل مزايا الصيغة الأساسية", en: "Everything in Essential" },
          { fr: "Avec 01Fidélité : un seul QR code, tampon automatique", ar: "مع 01Fidélité: رمز QR واحد وختم تلقائي", en: "With 01Fidélité: one QR code, automatic stamp" },
          { fr: "Sans mention « 01Salon » sur vos pages", ar: "دون علامة « 01Salon » على صفحاتك", en: "No \"01Salon\" mention on your pages" }
        ] }
    ]
  },

  {
    id: "dolibarr-saas",
    status: "available",
    icon: "cloud",
    mock: "erp",
    color: "#008cd9",
    name: { fr: "Dolibarr SaaS", ar: "Dolibarr SaaS", en: "Dolibarr SaaS" },
    tagline: {
      fr: "ERP & CRM en ligne, adapté aux entreprises algériennes",
      ar: "نظام تسيير المؤسسات وإدارة العملاء عبر الإنترنت، مكيّف مع المؤسسات الجزائرية",
      en: "Online ERP & CRM, tailored for Algerian businesses"
    },
    description: {
      fr: "Gérez devis, factures, stock, achats, clients et fournisseurs depuis votre navigateur. Nous hébergeons, sauvegardons et mettons à jour Dolibarr pour vous : vous n'avez rien à installer.",
      ar: "سيّر عروض الأسعار والفواتير والمخزون والمشتريات والزبائن والموردين من متصفحك. نحن نتكفل باستضافة دوليبار ونسخه الاحتياطي وتحديثه: لا شيء لتثبيته.",
      en: "Manage quotes, invoices, stock, purchases, customers and suppliers from your browser. We host, back up and update Dolibarr for you: nothing to install."
    },
    audience: {
      fr: "PME, commerces, distributeurs, prestataires de services",
      ar: "المؤسسات الصغيرة والمتوسطة، المحلات، الموزعون، مقدمو الخدمات",
      en: "SMEs, shops, distributors, service providers"
    },
    features: [
      { fr: "Devis, commandes, factures et avoirs", ar: "عروض الأسعار، الطلبيات، الفواتير والفواتير التصحيحية", en: "Quotes, orders, invoices and credit notes" },
      { fr: "Mentions légales algériennes (NIF, NIS, RC, AI), TVA et timbre fiscal", ar: "البيانات القانونية الجزائرية (NIF، NIS، RC، AI)، الرسم على القيمة المضافة وحقوق الطابع", en: "Algerian legal fields (NIF, NIS, RC, AI), VAT and stamp duty" },
      { fr: "Gestion de stock multi-entrepôts", ar: "تسيير المخزون متعدد المستودعات", en: "Multi-warehouse stock management" },
      { fr: "CRM : clients, prospects, relances", ar: "إدارة العملاء: الزبائن، الزبائن المحتملون، التذكيرات", en: "CRM: customers, leads, follow-ups" },
      { fr: "Hébergement, sauvegardes quotidiennes et mises à jour", ar: "استضافة، نسخ احتياطي يومي وتحديثات", en: "Hosting, daily backups and updates" },
      { fr: "Formation et support en français et en arabe", ar: "تكوين ودعم بالعربية والفرنسية", en: "Training and support in French and Arabic" }
    ],
    plans: [
      { name: { fr: "Starter", ar: "مبتدئ", en: "Starter" }, price: null, period: "month",
        items: [
          { fr: "1 à 2 utilisateurs", ar: "مستخدم أو مستخدمان", en: "1 to 2 users" },
          { fr: "Ventes, factures, clients", ar: "المبيعات، الفواتير، الزبائن", en: "Sales, invoices, customers" }
        ] },
      { name: { fr: "Business", ar: "أعمال", en: "Business" }, price: null, period: "month", featured: true,
        items: [
          { fr: "Jusqu'à 5 utilisateurs", ar: "حتى 5 مستخدمين", en: "Up to 5 users" },
          { fr: "Stock, achats, CRM", ar: "المخزون، المشتريات، إدارة العملاء", en: "Stock, purchases, CRM" },
          { fr: "Formation incluse", ar: "التكوين مشمول", en: "Training included" }
        ] },
      { name: { fr: "Entreprise", ar: "مؤسسة", en: "Enterprise" }, price: null, period: "month",
        items: [
          { fr: "Utilisateurs illimités", ar: "عدد غير محدود من المستخدمين", en: "Unlimited users" },
          { fr: "Modules sur mesure", ar: "وحدات حسب الطلب", en: "Custom modules" }
        ] }
    ]
  },

  {
    id: "takepos",
    status: "available",
    icon: "pos",
    mock: "pos",
    color: "#0f9d8a",
    name: { fr: "TakePOS", ar: "TakePOS", en: "TakePOS" },
    tagline: {
      fr: "Logiciel de caisse tactile pour commerces et restaurants",
      ar: "برنامج صندوق دفع باللمس للمحلات والمطاعم",
      en: "Touchscreen point of sale for shops and restaurants"
    },
    description: {
      fr: "Une caisse simple et rapide sur PC ou tablette : tickets, encaissements, gestion des tables et clôture de caisse. Livrée seule, prête à l'emploi, avec installation et formation.",
      ar: "صندوق دفع بسيط وسريع على الحاسوب أو اللوحة: التذاكر، التحصيل، تسيير الطاولات وإقفال الصندوق. يُسلَّم بمفرده وجاهزاً للاستعمال مع التثبيت والتكوين.",
      en: "A simple, fast checkout on PC or tablet: receipts, payments, table management and end-of-day closing. Delivered standalone and ready to use, with setup and training."
    },
    audience: {
      fr: "Superettes, boutiques, boulangeries, restaurants, cafés",
      ar: "المحلات الصغيرة، المتاجر، المخابز، المطاعم، المقاهي",
      en: "Mini-markets, shops, bakeries, restaurants, cafés"
    },
    features: [
      { fr: "Interface tactile rapide", ar: "واجهة لمس سريعة", en: "Fast touch interface" },
      { fr: "Espèces, carte CIB / Edahabia, paiement mixte", ar: "نقداً، بطاقة CIB أو البطاقة الذهبية، دفع مختلط", en: "Cash, CIB / Edahabia card, split payment" },
      { fr: "Imprimante ticket, tiroir-caisse, lecteur code-barres", ar: "طابعة التذاكر، درج النقود، قارئ الباركود", en: "Receipt printer, cash drawer, barcode scanner" },
      { fr: "Gestion des tables pour la restauration", ar: "تسيير الطاولات للمطاعم", en: "Table management for restaurants" },
      { fr: "Clôture de caisse et rapports journaliers", ar: "إقفال الصندوق وتقارير يومية", en: "Cash closing and daily reports" },
      { fr: "Évolutif vers Dolibarr complet (stock, factures)", ar: "قابل للتطوير نحو دوليبار الكامل (المخزون، الفواتير)", en: "Upgradable to full Dolibarr (stock, invoicing)" }
    ],
    plans: [
      { name: { fr: "Caisse seule", ar: "الصندوق فقط", en: "POS only" }, price: null, period: "once",
        items: [
          { fr: "Licence + installation", ar: "الترخيص + التثبيت", en: "License + setup" },
          { fr: "Formation sur site", ar: "تكوين في عين المكان", en: "On-site training" }
        ] },
      { name: { fr: "Caisse + matériel", ar: "الصندوق + العتاد", en: "POS + hardware" }, price: null, period: "once", featured: true,
        items: [
          { fr: "PC ou tablette tactile", ar: "حاسوب أو لوحة لمس", en: "Touch PC or tablet" },
          { fr: "Imprimante ticket et tiroir", ar: "طابعة التذاكر والدرج", en: "Receipt printer and drawer" },
          { fr: "Installation et formation", ar: "التثبيت والتكوين", en: "Setup and training" }
        ] }
    ]
  }

  /* Exemple de solution à venir — décommentez et adaptez :
  ,{
    id: "ma-solution",
    status: "soon",
    icon: "spark",
    color: "#7048e8",
    name: { fr: "Nouvelle solution", ar: "حل جديد", en: "New solution" },
    tagline: { fr: "...", ar: "...", en: "..." },
    description: { fr: "...", ar: "...", en: "..." },
    audience: { fr: "...", ar: "...", en: "..." },
    features: [],
    plans: []
  }
  */
];

/* =========================================================
 * PACKS : 01Salon + 01Fidélité ensemble (prix par an, décision du 29/12/2026)
 * Affichés sur les pages des deux solutions (bundles: true) et proposés dans « Commander ».
 * key = clé de commande (admin01 config/orders.php) ; was = prix des deux formules séparées.
 * ========================================================= */
window.BUNDLES = {
  title: { fr: "01Salon + 01Fidélité ensemble", ar: "01Salon + 01Fidélité معاً", en: "01Salon + 01Fidélité together" },
  sub: {
    fr: "File d'attente, rendez-vous et carte de fidélité avec un seul QR code. Chaque client servi gagne son tampon automatiquement.",
    ar: "طابور الانتظار والمواعيد وبطاقة الوفاء برمز QR واحد. كل زبون تمّت خدمته يربح طابعه تلقائياً.",
    en: "Queue, appointments and loyalty card with a single QR code. Every customer served earns their stamp automatically."
  },
  save: { fr: "Économisez {n} DA", ar: "وفّر {n} دج", en: "Save {n} DZD" },
  packs: [
    { key: "pack_essentiel_an", price: 7500, was: 9400, period: "year",
      name: { fr: "Pack Essentiel", ar: "الباقة الأساسية", en: "Essential pack" },
      items: [
        { fr: "01Salon Essentiel : file d'attente et rendez-vous, 2 coiffeurs", ar: "01Salon الأساسية: طابور ومواعيد، حلاقان", en: "01Salon Essential: queue and appointments, 2 stylists" },
        { fr: "01Fidélité Essentiel : carte à tampons, jusqu'à 300 clients", ar: "01Fidélité الأساسية: بطاقة طوابع، حتى 300 زبون", en: "01Fidélité Essential: stamp card, up to 300 customers" },
        { fr: "Un seul QR code, tampon automatique à chaque client servi", ar: "رمز QR واحد، وختم تلقائي لكل زبون تمّت خدمته", en: "One QR code, automatic stamp for every customer served" }
      ] },
    { key: "pack_pro_an", price: 9900, was: 13400, period: "year", featured: true,
      name: { fr: "Pack Pro", ar: "الباقة الاحترافية", en: "Pro pack" },
      items: [
        { fr: "01Salon Pro : coiffeurs illimités", ar: "01Salon الاحترافية: حلاقون بلا حدود", en: "01Salon Pro: unlimited stylists" },
        { fr: "01Fidélité Pro : clients illimités, relances WhatsApp", ar: "01Fidélité الاحترافية: زبائن بلا حدود، تذكير عبر واتساب", en: "01Fidélité Pro: unlimited customers, WhatsApp win-back" },
        { fr: "Un seul QR code, tampon automatique à chaque client servi", ar: "رمز QR واحد، وختم تلقائي لكل زبون تمّت خدمته", en: "One QR code, automatic stamp for every customer served" },
        { fr: "Sans mention de marque, à votre seul nom", ar: "دون أي علامة، باسمك فقط", en: "No branding, under your name only" }
      ] }
  ]
};
