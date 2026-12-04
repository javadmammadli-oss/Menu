/* ===========================================================
   MENYU MƏLUMATLARI — yalnız bu faylı dəyişmək kifayətdir.
   Qiymətlər NÜMUNƏDİR, öz real qiymətlərinlə əvəz et.
   Hər mətn 3 dildə: az / ru / en
   =========================================================== */
window.MENU_DATA = {
  brand: "megaSun",
  version: "v19 · 04.12 12:51",                   // hər push-da avtomatik artır (bump.ps1), ekranın sağ aşağısında kiçik görünür
  /* DİZAYN: "classic" = köhnə menyu (Solarium / Bar / Kremlər), "boutique" = yeni butik dizaynı. Dəyişib push etmək kifayətdir. Linkdə ?design=boutique ilə də sınaya bilərsən */
  design: "classic",
  currency: "₼",
  idleSeconds: 45,                 // toxunulmasa neçə saniyədən sonra reklam başlasın
  reloadAt: "04:00",               // hər gün bu saatda səhifə özünü yeniləyir
  testButton: true,                // MÜVƏQQƏTİ: sol altda "▶ Reklam" düyməsi (reklamı dərhal test etmək üçün). Söndürmək: false
  night: null, // gecə qaralması söndürülüb. Yandırmaq üçün: { from: "00:00", to: "09:00", dim: 0.85 }

  /* TEST LÖVHƏSİ: yenilənmə vaxtını ölçmək üçün. Silmək üçün: banner: null */
  banner: null,

  /* Sol paneldəki şəkil (media qovluğunda). Şəkil istəmirsənsə: cover: { image: "" } */
  cover: { image: "media/cover.webp" },
  /* ---------- BUTİK DİZAYNI (tək səhifə, 3:4). Qiymətləri/mətnləri burada dəyiş. Bu blok silinsə köhnə menyu qayıdır ---------- */
  boutique: {
    /* Mətn: ya sadə sətir (bütün dillərdə eyni), ya da { az: "...", ru: "...", en: "..." } */
    sessions: {
      title: { az: "Solarium Sessions", ru: "Сеансы солярия", en: "Solarium Sessions" },
      unit: { az: "dəqiqə", ru: "минут", en: "minutes" },
      rows: [[5, "10 AZN"], [10, "18 AZN"], [15, "25 AZN"], [20, "32 AZN"]],     // [dəqiqə, qiymət]
      notes: [
        ["chat",  { az: "İlk seans üçün konsultasiya — pulsuz və məcburidir.", ru: "Консультация перед первым сеансом — бесплатно и обязательно.", en: "Consultation before the first session — free and mandatory." }],
        ["clock", { az: "Seanslar arasında minimum 24 saat fasilə.", ru: "Минимальный перерыв между сеансами — 24 часа.", en: "Minimum 24 hours between sessions." }]
      ]
    },
    packages: [
      { name: { az: "Abonement №1", ru: "Абонемент №1", en: "Membership №1" }, price: "100 AZN", bonus: { az: "+ 40 AZN bonus", ru: "+ 40 AZN бонус", en: "+ 40 AZN bonus" } },
      { name: { az: "Abonement №2", ru: "Абонемент №2", en: "Membership №2" }, price: "200 AZN", bonus: { az: "+ 100 AZN bonus", ru: "+ 100 AZN бонус", en: "+ 100 AZN bonus" } },
      { name: { az: "VIP Abonement", ru: "VIP абонемент", en: "VIP Membership" }, icon: "crown", price: "200 AZN",
        sub: { az: "(məhdud sayda)", ru: "(ограниченно)", en: "(limited)" }, bonus: { az: "+ 150 AZN bonus", ru: "+ 150 AZN бонус", en: "+ 150 AZN bonus" } }
    ],
    creams: {
      left:  [["Ride or Tide", "115 AZN"], ["Going Tropik", "115 AZN"], ["Caribbean Cool", "115 AZN"], ["Game Over", "115 AZN"], ["Sunshine Superstar", "125 AZN"]],
      right: [["Somewhere on a Beach", "125 AZN"], ["Bali Beach", "125 AZN"], ["Bahama Bronzer", "125 AZN"], ["Neon Rose", "125 AZN"], ["Color Karma", "135 AZN"], ["Sunset Strip", "135 AZN"]],
      samples: ["15 ml — 10 AZN", "6 ml — 6 AZN"]
    },
    /* bracelets: istənilən sayda şəkil; 4-dən çox olanda ox düyməsi növbəti 4-lüyü göstərir (dövrə vurur). Şəkil yerləri: fayl yolunu yaz (məs. "media/boutique/solarium.jpg"). Boş qalsa rəngli boş sahə görünür. */
    images: { solarium: "media/card/solarium.webp", packages: "media/card/packages.webp", creams: "media/card/creams.webp", lovers: "media/card/lovers.webp", bracelets: ["media/qolbaq/qolbaq_1.webp", "media/qolbaq/qolbaq_2.webp", "media/qolbaq/qolbaq_3.webp", "media/qolbaq/qolbaq_4.webp", "media/qolbaq/qolbaq_5.webp", "media/qolbaq/qolbaq_6.webp"] },
    /* Başlıq altı, blok yazıları və qalan sabit mətnlər (3 dildə). Sətir massivləri = ayrı sətirlər */
    back: { az: "Geri", ru: "Назад", en: "Back" },
    studio: { az: "SOLARİUM STUDİYASI &amp; BUTİK", ru: "СОЛЯРИЙ-СТУДИЯ И БУТИК", en: "SOLARIUM STUDIO &amp; BOUTIQUE" },
    tiles: {
      solarium: { az: "Solarium", ru: "Солярий", en: "Solarium" },
      packages: { az: ["Paketlər", "və abonementlər"], ru: ["Пакеты", "и абонементы"], en: ["Packages", "&amp; Memberships"] },
      creams: { az: ["Bronzlaşdırıcı", "kremlər"], ru: ["Кремы", "для загара"], en: ["Tanning", "Creams"] },
      brand: "Devoted Creations",
      lovers: ["MegaSun", "Lovers"],
      loversSub: { az: "Qolbaq kolleksiyası", ru: "Коллекция браслетов", en: "Bracelet Collection" }
    },
    ml: { az: "ml", ru: "мл", en: "ml" },
    script: { az: "Ürəyini daşı", ru: "Носи своё сердце", en: "Wear your heart" },
    services: [
      ["bag", { az: "Butik", ru: "Бутик", en: "Boutique" }, { az: "(Alo Yoga, Lululemon, On Cloud və s.)", ru: "(Alo Yoga, Lululemon, On Cloud и др.)", en: "(Alo Yoga, Lululemon, On Cloud, etc.)" }],
      ["drink", { az: "Təravət", ru: "Освежись", en: "Refresh" }, { az: "(Təzə şirələr)", ru: "(Свежевыжатые соки)", en: "(Fresh juice)" }],
      ["icecream", { az: "Dondurma", ru: "Мороженое", en: "Ice Cream" }, { az: "MegaSun-dan", ru: "от MegaSun", en: "by MegaSun" }],
      ["cake", "Tiramisu Bar", { az: "(Catering)", ru: "(Кейтеринг)", en: "(Catering)" }],
      ["caviar", { az: "Kürü Atelyesi", ru: "Икорное ателье", en: "Caviar Atelier" }, { az: "(Catering)", ru: "(Кейтеринг)", en: "(Catering)" }],
      ["calendar", { az: "Tədbirlər", ru: "Мероприятия", en: "Events" }, { az: "& Özəl catering", ru: "& частный кейтеринг", en: "& Private Catering" }]
    ]
  },
  /* Siyahının altındakı əlaqə sətri. Doldurmaq üçün: contact: { address: "...", phone: "...", instagram: "@..." } */
  contact: null,

  ui: {
    title:    { az: "Qiymətlər", ru: "Цены",     en: "Price list" },
    packages: { az: "Əlavə",     ru: "Дополнительно", en: "Extra" },
    solarium: { az: "Solarium",  ru: "Солярий",  en: "Solarium" },
    drinks:   { az: "Bar",       ru: "Бар",      en: "Bar" },
    creams:   { az: "Kremlər",   ru: "Кремы",    en: "Creams" },
    subs:     { az: "Abunəliklər", ru: "Абонементы", en: "Memberships" },
    min:      { az: "dəq",       ru: "мин",      en: "min" },
    free:     { az: "Pulsuz",    ru: "Бесплатно", en: "Free" },
    preview:  { az: "Bax",       ru: "Вид",       en: "View" },
    info:     { az: "Info",      ru: "Инфо",      en: "Info" },
    touch:    { az: "Menyu üçün toxunun", ru: "Коснитесь для меню", en: "Touch for menu" },
    note:     { az: "Qiymətlər manatla göstərilib", ru: "Цены указаны в манатах", en: "Prices are in AZN" }
  },

  /* ---------- SOLARİUM (çap olunmuş qiymət vərəqindən) ---------- */
  solarium: [
    {
      id: "vertical",
      name: { az: "Ayaqüstə", ru: "Вертикальный", en: "Standing" },
      prices: [
        { minutes: 5,  price: 10 },
        { minutes: 8,  price: 14 },
        { minutes: 10, price: 16 },
        { minutes: 12, price: 17 },
        { minutes: 15, price: 22 },
        { minutes: 18, price: 23 },
        { minutes: 20, price: 24 },
        { minutes: 22, price: 25 },
        { minutes: 25, price: 27 }
      ]
    },
    {
      id: "horizontal",
      name: { az: "Uzanan", ru: "Горизонтальный", en: "Lying" },
      prices: [
        { minutes: 5,  price: 11 },
        { minutes: 8,  price: 16 },
        { minutes: 10, price: 18 },
        { minutes: 12, price: 19 },
        { minutes: 15, price: 24 },
        { minutes: 18, price: 25 },
        { minutes: 20, price: 26 },
        { minutes: 22, price: 27 },
        { minutes: 25, price: 29 }
      ]
    }
  ],
  /* əlavə xidmətlər (istəməsən boş burax: []) — prefix: qiymətin qarşısındakı işarə */
  packages: [
    { name: { az: "Vibra-nano", ru: "Вибра-нано", en: "Vibra-nano" }, price: 3, prefix: "+", info: "media/ads/Ad10.webp" }
  ],
  /* ---------- ABUNƏLİKLƏR (kart şəkli + abonement növləri) ----------
     card.number: kartın üzərindəki nömrə. price/bonus: manatla (rəqəm).
     vip: true → tac işarəsi və qızılı vurğu. sub: adın altında kiçik yazı.
     notes: kartın altındakı qısa qeydlər (istəməsən boş burax: [])          */
  subscriptions: {
    card: { number: "000000" },   // kart indi hazır şəkildir (media/abone/card.webp), nömrə şəklin üzərindədir
    plans: [
      { name: "Gold",    price: 100, bonus: 40 },
      { name: "Diamond", price: 200, bonus: 100 }
    ],
    bonus: { az: "bonus", ru: "бонус", en: "bonus" },
    notes: []
  },
  /* ---------- BAR (tək sütun, bu sırayla) ----------
     free: true  → qiymət əvəzinə "Pulsuz" yazılır
     preview: "media/X.png" → adın yanında "Bax" düyməsi çıxır, basanda afişa tam ekran açılır
     (Əlavə xidmətlərdə info: "media/X.png" → adın yanında "Info" düyməsi)
     price: null → qiymət hələ bilinmir, "—" göstərilir (real qiyməti yaz)    */
  drinks: [
    { name: { az: "Çay",       ru: "Чай",       en: "Tea" },       free: true },
    { name: { az: "Nescafe",   ru: "Нескафе",   en: "Nescafe" },   free: true },
    { name: { az: "Red Bull",  ru: "Red Bull",  en: "Red Bull" },  price: 6 },
    { name: "MegaSun Special", price: 5, preview: "media/ads/Ad8.webp" },
    { name: { az: "Kök şirəsi", ru: "Морковный сок", en: "Carrot juice" }, price: 6, preview: "media/ads/Ad11.webp" }
  ],
  /* ---------- KREMLƏR (dairədə şəkil + ad; basanda məlumat). img: afişa, pos: dairədə şəklin şaquli yeri (%).
     fit: "photo" → şüşənin fotosu dairəyə tam sığdırılır (kənarları fotonun bulanıq fonu). feats istəyə bağlıdır ---------- */
  creams: [
    { img: "media/Ad1.png", pos: 50, name: "Game Over", brand: "Devoted Creations", vol: "251 ml",
      type: { az: "Ultra-tünd qara bronzlaşdırıcı losyon", ru: "Ультра-тёмный чёрный лосьон для загара", en: "Ultra-dark black tanning lotion" },
      desc: { az: "Ultra-tünd XXX qara bronzlaşdırıcı formula. Döymələri və rəngi solmadan qoruyur, həssas dəri üçün uyğundur.", ru: "Ультра-тёмная формула XXX с чёрным бронзатором. Защищает татуировки и цвет от выцветания, подходит для чувствительной кожи.", en: "Ultra-dark XXX black bronzing formula. Protects tattoos and colour from fading and suits sensitive skin." },
      feats: { az: ["Ultra-tünd qara bronzer", "Döymə və rəngi solmadan qoruyur", "Həssas dəri üçün formula"], ru: ["Ультра-тёмный чёрный бронзатор", "Защита татуировок и цвета от выцветания", "Формула для чувствительной кожи"], en: ["Ultra-dark black bronzer", "Tattoo and colour fade protection", "Sensitive skin formula"] } },
    { img: "media/Ad5.png", pos: 64, name: "Bahama Bronzer", brand: "Tanovations", vol: "330 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "Ananas və hibiskus ekstraktları ilə zənginləşdirilmiş, izsiz qalan tünd bronzer.", ru: "Тёмный бронзатор, не оставляющий следов, с экстрактами ананаса и гибискуса.", en: "Transfer-resistant dark bronzer blended with pineapple and hibiscus extracts." },
      feats: { az: ["Daha dərin və bərabər qaralma", "Dərini nəmləndirir və qidalandırır", "Ananas və hibiskus ekstraktları"], ru: ["Более глубокий и ровный загар", "Увлажняет и питает кожу", "Экстракты ананаса и гибискуса"], en: ["Deeper, more even tan", "Moisturises and nourishes the skin", "Pineapple and hibiscus extracts"] } },
    { img: "media/Ad6.png", pos: 67, name: "Color Karma", brand: "Devoted Creations", vol: "362 ml",
      type: { az: "Tünd bronzlaşdırıcı bronzer", ru: "Бронзатор для тёмного загара", en: "Dark tanning bronzer" },
      desc: { az: "Dərini bərpa edən, parıltılı ani bronzer. Gözəllik aktivləri ilə daha tez və dərin qaralma verir.", ru: "Восстанавливающий мерцающий бронзатор мгновенного действия с бьюти-активами для быстрого и глубокого загара.", en: "Repair-infused, ultra-glittering instant bronzer with beauty boosters for a faster, deeper tan." },
      feats: { az: ["Daha tez və dərin qaralma", "Parlaq və bərabər bəronz", "Dərini bərpa edir və nəmləndirir", "Dərinin elastikliyini artırır"], ru: ["Более быстрый и глубокий загар", "Сияющий и ровный бронзовый цвет", "Восстанавливает и увлажняет кожу", "Повышает эластичность кожи"], en: ["Faster, deeper tan", "Radiant, even bronze", "Repairs and moisturises the skin", "Improves skin elasticity"] } },
    { img: "media/Ad7.png", pos: 67, name: "Somewhere on a Beach", brand: "Devoted Creations", vol: "360 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "Hindistan cevizi yağı və dəniz itburnu giləmeyvəsi ilə zənginləşdirilmiş ani tünd bronzlaşdırıcı losyon (solarium və açıq havada).", ru: "Лосьон мгновенного тёмного загара с кокосовым маслом и облепихой (для солярия и улицы).", en: "Indoor/outdoor instant dark tanning lotion infused with coconut oil and sea buckthorn berry." },
      feats: { az: ["Dərin, uzunmüddətli qaralma", "Qidalandırır və nəmləndirir", "Dərini yumşaldır və bərpa edir", "Təbii və bərabər bronzluq"], ru: ["Глубокий, стойкий загар", "Питает и увлажняет", "Смягчает и восстанавливает кожу", "Естественный и ровный бронзовый тон"], en: ["Deep, long-lasting tan", "Nourishes and moisturises", "Softens and restores the skin", "Natural, even bronze"] } },
    /* --- dükandakı kremlər (foto). Şəkli yeniləmək üçün media/kremler/ qovluğunda eyni adlı faylı dəyiş (3:4 şaquli, şüşə ortada) --- */
    { img: "media/kremler/salty-lime-slushie.webp", fit: "photo", name: "Salty Lime Slushie", brand: "Devoted Creations", vol: "540 ml",
      type: { az: "Günəşdən sonra nəmləndirici", ru: "Увлажняющий крем после загара", en: "After-sun moisturizer" },
      desc: { az: "Şirin aqava və kaktus suyu ilə. Manqo yağı, seramidlər və kalendula ekstraktı dərini yumşaldır və sakitləşdirir.", ru: "Со сладкой агавой и кактусовой водой. Масло манго, церамиды и экстракт календулы смягчают и успокаивают кожу.", en: "With sweet agave and cactus water. Mango butter, ceramides and calendula extract soften and soothe the skin." } },
    { img: "media/kremler/sun-lotion-shimmer.webp", fit: "photo", name: "Sun Lotion with Shimmer", brand: "Devoted Creations", vol: "200 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "Ultra parıltılı formula — dəriyə ani bronz parıltı verir.", ru: "Ультра-мерцающая формула — мгновенное бронзовое сияние кожи.", en: "Ultra-glittering formula for an instant bronze glow." } },
    { img: "media/kremler/reef-havoc.webp", fit: "photo", name: "Reef Havoc", brand: "Devoted Creations", vol: "251 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "Solarium və açıq hava üçün təbii bronzer. Dəniz mamırı, mavi yosun və dəniz itburnu ilə; iz və ləkə qoymur, döymə və rəngi solmadan qoruyur.", ru: "Натуральный бронзатор для солярия и улицы. С морским мхом, голубыми водорослями и облепихой; без разводов и пятен, защищает тату и цвет.", en: "Indoor/outdoor natural bronzer with sea moss, blue algae and sea buckthorn. Streak- and stain-free, with tattoo and colour fade protection." } },
    { img: "media/kremler/ride-or-tide.webp", fit: "photo", name: "Ride or Tide", brand: "Devoted Creations", vol: "251 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "Ulduz meyvəsi, C vitamini və elektrolitli kokos suyu ilə bronzlaşdırıcı losyon.", ru: "Бронзирующий лосьон с карамболой, витамином C и кокосовой водой с электролитами.", en: "Bronzing lotion with starfruit, vitamin C and electrolyte-enhanced coconut water." } },
    { img: "media/kremler/caribbean-cool.webp", fit: "photo", name: "Caribbean Cool", brand: "Tanovations", vol: "330 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "Tropik tünd təbii bronzer, Yamayka qara gənəgərçək yağı ilə.", ru: "Тропический натуральный бронзатор с ямайским чёрным касторовым маслом.", en: "Tropical dark natural bronzer with Jamaican black castor oil." } },
    { img: "media/kremler/bel-air-bronzed.webp", fit: "photo", name: "Bel-Air Bronzed", brand: "Devoted Creations", vol: "360 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "Parıltını artıran bronzer. Çiyələk, avokado, dəniz mamırı, hialuron turşusu və kokos yağı ilə.", ru: "Бронзатор, усиливающий сияние. С клубникой, авокадо, морским мхом, гиалуроновой кислотой и кокосовым маслом.", en: "Glow-boosting bronzer with strawberry, avocado, sea moss, hyaluronic acid and coconut oil." } },
    { img: "media/kremler/honeymoon.webp", fit: "photo", name: "Honeymoon", brand: "Devoted Creations", vol: "360 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "Solarium və açıq hava üçün ekzotik bronzer. Almaz peptidləri, C vitamini, kokos, hibiskus, manqo və ananas ilə.", ru: "Экзотический бронзатор для солярия и улицы. С алмазными пептидами, витамином C, кокосом, гибискусом, манго и ананасом.", en: "Indoor/outdoor exotic bronzer with diamond peptides, vitamin C, coconut, hibiscus, mango and pineapple." } },
    { img: "media/kremler/bali-beach.webp", fit: "photo", name: "Bali Beach", brand: "Tanovations", vol: "325 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "Kokoslu qara bronzer. Makadamiya yağı, cekfrut və quava ekstraktları ilə.", ru: "Чёрный бронзатор с кокосом, маслом макадамии, экстрактами джекфрута и гуавы.", en: "Coconut-infused black bronzer with macadamia nut oil, jackfruit and guava extracts." } },
    { img: "media/kremler/black-velvet.webp", fit: "photo", name: "Black Velvet", brand: "Devoted Creations", vol: "362 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "Ani aktivləşən, narıncı çalar verməyən matlaşdırıcı qara bronzer. Döyməni qoruyur — 2 saata 6 ton tünd.", ru: "Матирующий чёрный бронзатор мгновенного действия без оранжевого оттенка. Защищает тату — на 6 тонов темнее за 2 часа.", en: "Instant-activation, anti-orange mattifying black bronzer with tattoo protection — 6 shades darker in 2 hours." } },
    { img: "media/kremler/made-in-miami.webp", fit: "photo", name: "Made in Miami", brand: "Ed Hardy Tanning", vol: "300 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "Ekzotik qara bronzlaşdırıcı losyon. Qəhvə ekstraktı və C vitamini ilə sürətli nəticə.", ru: "Экзотический чёрный бронзирующий лосьон с экстрактом кофе и витамином C для быстрого результата.", en: "Exotic black bronzing lotion with coffee extracts and vitamin C for fast results." } },
    { img: "media/kremler/hard-feelings.webp", fit: "photo", name: "Hard Feelings", brand: "Devoted Creations", vol: "360 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "Ultra-tünd, kapsullaşdırılmış DHA bronzer. Moruq ketonları ilə tədricən tündləşən, parlaq nəticə.", ru: "Ультра-тёмный инкапсулированный DHA-бронзатор с малиновыми кетонами — постепенно темнеющий, сияющий результат.", en: "Ultra-dark encapsulated DHA bronzer with raspberry ketones for a gradually deepening, dewy result." } },
    { img: "media/kremler/coconut-kisses.webp", fit: "photo", name: "Coconut Kisses Natural Glow", brand: "Tanovations", vol: "400 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "İz və ləkə qoymayan bronzer. Kokos seramidləri və hialuron turşusu ilə; narıncı çalara və döymənin solmasına qarşı.", ru: "Бронзатор без разводов и пятен с кокосовыми церамидами и гиалуроновой кислотой; против оранжевого оттенка и выцветания тату.", en: "Streak- and stain-free bronzer with coconut ceramides and hyaluronic acid; anti-orange with tattoo fade protection." } },
    { img: "media/kremler/vault.webp", fit: "photo", name: "Vault", brand: "Devoted Creations", vol: "400 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "Super kapsullaşdırılmış DHA bronzer. Moruq ketonu və rəngi saxlayan nəmləndirmə ilə uzunmüddətli nəticə.", ru: "Супер-инкапсулированный DHA-бронзатор с малиновым кетоном и увлажнением, фиксирующим цвет, для стойкого результата.", en: "Super encapsulated DHA bronzer with raspberry ketone and colour-lock hydration for extended results." } },
    { img: "media/kremler/sun-honey.webp", fit: "photo", name: "Sun Honey", brand: "Devoted Creations", vol: "360 ml",
      type: { az: "Tünd bronzlaşdırıcı losyon", ru: "Лосьон для тёмного загара", en: "Dark tanning lotion" },
      desc: { az: "Parıltını artıran dəri ritualı. ATP kompleksi, qızıl dəniz yosunu, mis və almaz peptidləri ilə.", ru: "Ритуал для сияния кожи с ATP-комплексом, золотыми водорослями, медными и алмазными пептидами.", en: "Glow-enhancing skin ritual with ATP complex, golden seaweed, copper and diamond peptides." } },
    { img: "media/kremler/west-coast-watermelon.webp", fit: "photo", name: "West Coast Watermelon", brand: "Devoted Creations", vol: "540 ml",
      type: { az: "Nəmləndirici krem", ru: "Увлажняющий крем", en: "Moisturizer" },
      desc: { az: "Qarpız ekstraktı, elektrolitlər və peptidlərlə yüngül, bütün günlük nəmləndirmə; qaralmanın rəngini canlandırır.", ru: "Лёгкое увлажнение на весь день с экстрактом арбуза, электролитами и пептидами; усиливает цвет загара.", en: "Weightless all-day hydration with watermelon extract, electrolytes and peptides; enhances tan colour." } },
    { img: "media/kremler/collagenetics-spa.webp", fit: "photo", name: "Collagenetics Spa", brand: "Devoted Creations", vol: "540 ml",
      type: { az: "Bərpaedici nəmləndirici", ru: "Восстанавливающий увлажняющий крем", en: "Restorative moisturizer" },
      desc: { az: "Sakitləşdirici spa nəmləndiricisi. Kollagen itkisi əlamətlərinə qarşı, dərinin gənc görünüşünü dəstəkləyir.", ru: "Успокаивающее спа-увлажнение. Помогает бороться с признаками потери коллагена и поддерживает молодой вид кожи.", en: "Calming spa hydrator that helps address signs of collagen loss for a youthful appearance." } },
    { img: "media/kremler/velvet-and-santal.webp", fit: "photo", name: "Velvet and Santal", brand: "Devoted Creations", vol: "540 ml",
      type: { az: "Nəmləndirici krem", ru: "Увлажняющий крем", en: "Moisturizer" },
      desc: { az: "Kəşmir yumşaqlığında nəmləndirmə. Kupuasu yağı və seramid kompleksi ilə.", ru: "Кашемировая мягкость и увлажнение с маслом купуасу и комплексом церамидов.", en: "Cashmere-soft hydration with cupuaçu butter and a ceramide complex." } }
  ],
  /* ---------- REKLAM SLAYDLARI ----------
     type: "html"  → aşağıdakı animasiyalı HTML/CSS slayd (class: "a-sun", "a-promo", "a-vit")
           "image" → src: "media/foto.jpg"
           "video" → src: "media/video.mp4" (səssiz, avtomatik)
     seconds: slaydın qalma müddəti                                      */
  ads: [
    /* media/ads/ qovluğundakı Ad1–Ad11 hazır afişalardır, hamısı 3:4 (1620×2160, iPad), heç nə kəsilməyib. Üstünə yazı əlavə edilmir. */
    { type: "poster", src: "media/ads/Ad1.webp", ratio: 0.75, seconds: 8 }   /* Game Over (Devoted Creations) */,
    { type: "poster", src: "media/ads/Ad2.webp", ratio: 0.75, seconds: 8 }   /* Space 3000 */,
    { type: "poster", src: "media/ads/Ad3.webp", ratio: 0.75, seconds: 8 }   /* Extrasun+ 5600 */,
    { type: "poster", src: "media/ads/Ad4.webp", ratio: 0.75, seconds: 8 }   /* megaSun T200 */,
    { type: "poster", src: "media/ads/Ad5.webp", ratio: 0.75, seconds: 8 }   /* Bahama Bronzer (Tanovations) */,
    { type: "poster", src: "media/ads/Ad6.webp", ratio: 0.75, seconds: 8 }   /* Color Karma (Devoted Creations) */,
    { type: "poster", src: "media/ads/Ad7.webp", ratio: 0.75, seconds: 8 }   /* Somewhere on a Beach (Devoted Creations) */,
    { type: "poster", src: "media/ads/Ad8.webp", ratio: 0.75, seconds: 8 }   /* MegaSun Special çay seti (fincan) */,
    { type: "poster", src: "media/ads/Ad9.webp", ratio: 0.75, seconds: 8 }   /* MegaSun çay seti (armudu stəkan) */,
    { type: "poster", src: "media/ads/Ad10.webp", ratio: 0.75, seconds: 8 }   /* Vibra-nano */,
    { type: "poster", src: "media/ads/Ad11.webp", ratio: 0.75, seconds: 8 }   /* Carrot Glow (kök şirəsi) */
    /* başqa növlər (nümunə):
    { type: "photo", src: "media/foto.webp", kb: "a", seconds: 10, eyebrow: {...}, title: {...}, text: {...} },
    { type: "image", src: "media/reklam1.jpg", seconds: 8 },
    { type: "video", src: "media/reklam2.mp4", seconds: 15 },
    */
  ]
};
