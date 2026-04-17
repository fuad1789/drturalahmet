/* ==========================================================================
   DR. SƏBİNƏ AĞAYEVA — MODERN BEAUTY CLINIC CONFIG
   Instagram: https://www.instagram.com/dr.cosmetolog.sabi/
   Hər müştəri üçün yalnız bu fayl dəyişir.
   ========================================================================== */

window.KOSMETOLOQ_CONFIG = {

  meta: {
    title:       "Dr. Səbinə Ağayeva — Estetik Kosmetologiya · Bakı",
    description: "Dr. Səbinə Ağayeva — Bakıda estetik kosmetologiya. Hialuron filler, botulinum terapiyası, biorevitalizasiya, peeling. 10+ illik təcrübə, sertifikatlı məhsullar.",
    themeColor:  "#1F1410",
  },

  brand: {
    mark:   "S",
    name:   "Dr. Səbinə",
    fullName: "Dr. Səbinə Ağayeva",
  },

  contact: {
    // [TODO] Dr. Səbinə Ağayeva-dan real nömrə alınsın və bura yazılsın:
    phoneDisplay:    "+994 __ ___ __ __",
    phoneTel:        "+994500000000",
    whatsappNumber:  "994500000000",
    whatsappMessage: "Salam Dr. Səbinə! Saytınızdan yazıram, randevu almaq istərdim.",
    addressLine1:    "28 May metrosu, 2-ci çıxış",
    addressLine2:    "28 Residence · Bakı",
    addressShort:    "28 May · Bakı",
    workHours: [
      { day: "Bazar ertəsi",     time: "09:00 — 18:00" },
      { day: "Çərşənbə axşamı",  time: "09:00 — 18:00" },
      { day: "Çərşənbə",         time: "09:00 — 18:00" },
      { day: "Cümə axşamı",      time: "09:00 — 18:00" },
      { day: "Cümə",             time: "09:00 — 18:00" },
      { day: "Şənbə",            time: "09:00 — 18:00" },
      { day: "Bazar",            time: "Bağlı" },
    ],
    socials: {
      instagram: "https://www.instagram.com/dr.cosmetolog.sabi/",
      tiktok:    "",
      googleMaps:"",
    },
  },

  nav: {
    links: [
      { label: "Xidmətlər", href: "#services" },
      { label: "Nəticələr", href: "#results"  },
      { label: "Haqqımda",  href: "#about"    },
      { label: "FAQ",       href: "#faq"      },
    ],
    cta: "Randevu al",
  },

  hero: {
    eyebrow:   "Dr. Səbinə Ağayeva · Estetik Kosmetologiya · Bakı",
    title:     "Süni cizgilər yox.\nSadəcə ən yaxşı versiyan.",
    titleAccent: "ən yaxşı versiyan",
    lede:      "Estetikada əsas sirr — <em>təbiiliyi qorumaqdır.</em> Dr. Səbinə Ağayeva 10 ildən artıq təcrübəsi ilə üz estetikası, çənə konturu və dodaq dolğusu prosedurlarına fərdi yanaşır. Sizin anatomiyanıza ən uyğun planı hazırlayaraq, təbii gözəlliyinizi vurğulayır. Təfərrüatları müzakirə etmək üçün ilk pulsuz konsultasiyaya yazılın.",
    ctaPrimary: "Pulsuz konsultasiya",
    ctaGhost:   "Xidmətləri gör",
    stats: [
      { n: "10+",      label: "il təcrübə" },
      { n: "Çənə",     label: "xüsusi uzmanlıq" },
      { n: "Orijinal", label: "sertifikatlı məhsul" },
    ],
    image: "images/sabine.jpg",
    imageAlt: "Dr. Səbinə Ağayeva — estetik kosmetoloq, Bakı",
  },

  trust: {
    label: "Sertifikatlı brendlər",
    brands: ["Juvéderm", "Restylane", "Teoxane", "Dysport", "Xeomin", "Profhilo", "Neauvia"],
  },

  manifesto: {
    kicker: "Fəlsəfə",
    body:   "Gözəllik <em>yaradılmır</em> — o artıq sizdə var. Mənim işim onu doğru toxunuşlarla ortaya çıxarmaq və təbii harmoniyanı bərpa etməkdir. Ən uğurlu estetika kənardan fərq edilməyən, lakin sizi hər kəsdən fərqləndirən qüsursuzluqdur.",
  },

  services: {
    kicker:   "Xidmətlər",
    title:    "Hər xidmət — fərdi plan.",
    lede:     "Konsultasiyada üz diaqnostikası və foto-analizdən sonra fərdi plan hazırlanır. Hər xidmətin dəqiq qiyməti yazılı şəkildə təqdim olunur — heç bir gizli əlavə yoxdur. Nəticə nümunələrini aşağıda qalereyada görə bilərsiniz.",
    items: [
      {
        name:   "Signature konsultasiya",
        tag:    "Pulsuz",
        body:   "30 dəqiqəlik ilkin görüş. Üz diaqnostikası, foto-analiz, yazılı plan.",
        price:  "0 AZN",
        unit:   "30 dəqiqə",
        image:  "images/sabine.jpg",
        accent: "blush",
      },
      {
        name:   "Çənə & alt üz konturu",
        tag:    "Spesialitə",
        body:   "Dr. Səbinənin əsas uzmanlıq sahəsi. Çənə xətti, marionette xətləri və dodaq-çənə kontur. Hialuron filler ilə.",
        price:  "Konsultasiya ilə",
        unit:   "",
        image:  "images/ba-01-cene.jpg",
        accent: "terra",
      },
      {
        name:   "Dodaq filleri",
        tag:    "Çox seçilən",
        body:   "Təbii forma və həcm. Juvéderm · Teoxane. Şəkil — Dr. Səbinənin işindən.",
        price:  "Konsultasiya ilə",
        unit:   "",
        image:  "images/lip-after.jpg",
        accent: "sage",
      },
      {
        name:   "Burun konturu",
        body:   "Non-surgical rinoplastika. Hialuron filler ilə burun xəttinin zərif korreksiyası.",
        price:  "Konsultasiya ilə",
        unit:   "",
        image:  "images/ba-02-burun.jpg",
        accent: "blush",
      },
      {
        name:   "Alın botulinum",
        body:   "Dysport · Xeomin. Alın mimik xətləri. 14 gün sonra pulsuz korreksiya.",
        price:  "Konsultasiya ilə",
        unit:   "",
        image:  "images/ba-03-alin.jpg",
        accent: "terra",
      },
    ],
  },

  gallery: {
    kicker:   "Nəticələr",
    title:    "Zərif toxunuş, gözlə görünən fərq.",
    lede:     "Fotolar 14 gün sonra çəkilib — ilkin şişkinlik keçdikdən sonra. Müştəri icazəsi ilə paylaşılır. Tərpətmək üçün slideri sürüşdür.",
    labels:   { before: "Əvvəl", after: "Sonra" },
    featured: {
      name:   "Dodaq konturu",
      meta:   "Hialuron filler · 1 ml · 1 sessiya",
      before: "images/lip-before.jpg",
      after:  "images/lip-after.jpg",
    },
    items: [
      {
        name:  "Çənə & alt üz konturu",
        meta:  "Hialuron filler · fərdi plan",
        image: "images/ba-01-cene.jpg",
      },
      {
        name:  "Burun konturu",
        meta:  "Non-surgical filler · 1 ml",
        image: "images/ba-02-burun.jpg",
      },
      {
        name:  "Alın botulinum",
        meta:  "Dysport · 1 zona",
        image: "images/ba-03-alin.jpg",
      },
    ],
  },

  about: {
    kicker: "Haqqımda",
    title:  '<em>Dr. Səbinə.</em>',
    paragraphs: [
      "10 ildən artıqdır ki, Bakıda estetik kosmetologiya sahəsində çalışıram. Tibbi təhsil üzərinə estetik prosedurların dəqiq anatomik tətbiqini əlavə etmişəm — hər müdaxilə fərdi üz strukturuna uyğun planlanır.",
      "Hər müştəri üçün kifayət qədər vaxt ayırıram — konsultasiya 30 dəqiqə, əsas proseduralar isə 60–90 dəqiqə çəkir. Çünki gözəllik düsturu tələsiklə yaranmır.",
    ],
    quote:  "Hər dəfə müştəri otaqdan çıxanda özünü tanımalıdır — daha yaxşı versiyasında, amma hələ də özü.",
    image:  "images/sabine.jpg",
    imageAlt: "Dr. Səbinə Ağayeva",
    facts: [
      { label: "Təcrübə", value: "10+ il" },
      { label: "İxtisas", value: "Estetik Kosmetologiya" },
      { label: "Dillər",  value: "AZ · TR · EN · RU" },
    ],
  },

  cta: {
    kicker:  "Növbəti addım",
    title:   "Hazırsansa, başlayaq.",
    lede:    "İlk konsultasiya 30 dəqiqə çəkir və pulsuzdur. Diaqnostika, plan və qiymət — heç bir öhdəlik olmadan.",
    button:  "WhatsApp-da yaz",
    message: "Salam Dr. Səbinə! Pulsuz konsultasiya üçün randevu almaq istərdim.",
    sidenote: "və ya zəng et: ",
  },

  faq: {
    kicker: "FAQ",
    title:  "Tez-tez verilən suallar.",
    items: [
      {
        q: "İlk konsultasiya niyə pulsuzdur?",
        a: "Çünki qərar emosional halda yox, sakit başla verilməlidir. Konsultasiyada dəri diaqnostikası edirəm, plan yazıram və qiyməti deyirəm — seansı başqa gündə planlayırıq ki, evdə düşünə biləsiniz.",
      },
      {
        q: "Filler və botoxdan sonra necə görünəcəyəm?",
        a: "İlk 24-48 saat yüngül şişkinlik və qızartı ola bilər. 14 gündən sonra son nəticə görünür. Mənim istiqamətim «hiss olunmayan» nəticədir — əvvəl-sonra fotoların arasında fərqi yalnız yaxın adamlarınız fərq edir.",
      },
      {
        q: "Hansı brendlərlə işləyirsiniz?",
        a: "Yalnız sertifikatlı brendlər: Juvéderm (Allergan), Teoxane RHA, Restylane (Galderma), Dysport, Xeomin (Merz). Hər ampula müştərinin yanında açılır — qutu və seriya nömrəsi göstərilir.",
      },
      {
        q: "Nəticə nə qədər davam edir?",
        a: "Alın botulinum: 4–6 ay. Dodaq və çənə fillerləri: 9–12 ay (sahəsinə görə). Burun konturu: 12–18 ay. Dəqiq müddət konsultasiyada fərdi olaraq hesablanır.",
      },
      {
        q: "Ağrılıdır?",
        a: "Bütün prosedurlarda topikal anesteziya istifadə olunur. Filler iynələri kanyula ilə — minimum travma. Əksər müştərilər bunu «dişçidə iynədən rahat» adlandırır.",
      },
      {
        q: "Çənə konturu nədir, kim üçündür?",
        a: "Çənə konturu — alt üz və çənə xəttini hialuron filler ilə zərif vurğulama prosedurudur. Çənəsi incə olan, marionette xətləri yaranmış və ya yaşla əlaqədar ovalın itdiyi müştərilər üçün uyğundur. Cərrahiyyəsiz, 15-20 dəqiqəlik seans.",
      },
    ],
  },

  footer: {
    tagline:    "Təbii, təmiz, özünə bənzəyən.",
    copyright:  "© 2025 Dr. Səbinə Ağayeva",
    credits:    "Bakı · 28 Residence",
  },

  theme: {
    // bone:  "#FAF6F1",
    // terra: "#C65D3C",
    // sage:  "#7C8B71",
  },
};
