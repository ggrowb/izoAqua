export interface ProductSpec {
  id: '202' | '101' | '303';
  code: string;
  name: string;
  shortTitle: string;
  tagline: string;
  category: string;
  summary: string;
  highlights: string[];
  specs: {
    label: string;
    value: string;
  }[];
  usageNotes: string[];
  caution?: string;
  calculator: {
    unit: 'm²' | 'm³';
    unitLabel: string;
    minRateLabel: string;
    formulaHint: string;
  };
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  recommendedProduct: string;
  tags: string[];
  span?: 'wide' | 'normal';
}

export interface CaseStudy {
  id: string;
  title: string;
  location: string;
  category: 'teras' | 'otopark' | 'villa';
  categoryLabel: string;
  scope: string;
  productUsed: string;
  highlight: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const COMPANY = {
  name: 'İzoAqua',
  fullName: 'İzoAqua — Su Yalıtımı ve İzolasyon Çözümleri',
  mapsName: 'İzoAqua - Su Yalıtım',
  officialWebsite: 'https://www.izoaqua.com/',
  officeAddress: 'Emniyet Mahallesi, Yeni Çiftlik Caddesi No: 9, Yenimahalle / Ankara',
  mapsPinAddress: 'AOÇ, Cumhurbaşkanlığı Bulvarı, 06170 Yenimahalle / Ankara',
  mapsDirectionsUrl: 'https://maps.app.goo.gl/2PVxZqALrgVEWxZq5',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=%C4%B0zoAqua+Su+Yal%C4%B1t%C4%B1m+Cumhurba%C5%9Fkanl%C4%B1%C4%9F%C4%B1+Bulvar%C4%B1+Yenimahalle+Ankara&hl=tr&z=15&output=embed',
  primaryPhoneDisplay: '+90 534 886 09 63',
  primaryPhoneShort: '0534 886 09 63',
  primaryPhoneHref: 'tel:+905348860963',
  secondaryPhoneDisplay: '+90 532 206 23 10',
  secondaryPhoneShort: '0532 206 23 10',
  secondaryPhoneHref: 'tel:+905322062310',
  whatsappUrl:
    'https://wa.me/905348860963?text=Merhaba%2C%20su%20yal%C4%B1t%C4%B1m%C4%B1%20hakk%C4%B1nda%20bilgi%20almak%20istiyorum.',
  email: 'info@izoaqua.com',
  emailHref: 'mailto:info@izoaqua.com',
  hoursWeekday: 'Pazartesi – Cumartesi: 09:00 – 18:00',
  hoursWeekend: 'Pazar: Kapalı',
  googleRating: '5.0',
  googleReviewCount: 6,
  socials: [
    {
      name: 'Instagram',
      handle: '@izoaqua',
      href: 'https://www.instagram.com/izoaqua/',
    },
    {
      name: 'YouTube',
      handle: '@izoaqua',
      href: 'https://www.youtube.com/@izoaqua',
    },
    {
      name: 'TikTok',
      handle: '@izoaquatr',
      href: 'https://www.tiktok.com/@izoaquatr',
    },
    {
      name: 'Facebook',
      handle: 'İzoAqua',
      href: 'https://www.facebook.com/profile.php?id=61576609481375',
    },
  ],
} as const;

export const TELEMETRY_METRICS = [
  {
    value: '150+',
    label: 'Tamamlanan Proje',
    sub: 'Ankara ve Türkiye geneli',
  },
  {
    value: '30+',
    label: 'Malzeme & Ürün Çeşidi',
    sub: 'Yerli Ar-Ge formülasyon',
  },
  {
    value: '5.0 / 5',
    label: 'Google Değerlendirmesi',
    sub: '6 doğrulanmış yorum',
  },
  {
    value: '%100',
    label: 'Yerli Ar-Ge & Üretim',
    sub: 'Ücretsiz keşif — Ankara',
  },
] as const;

export const MECHANISM_STEPS = [
  {
    step: '01',
    title: 'Kılcal Gözeneklere Nüfuz',
    metric: '≤ 5 bar püskürtme',
    description:
      'Yüzeyde soyulan film tabakası oluşturmak yerine betonun ve mineral yüzeylerin mikro kılcal gözeneklerine doğrudan işler.',
  },
  {
    step: '02',
    title: 'Katalitik Kristalleşme',
    metric: 'İlk etki birkaç saat · Tam kür 72s',
    description:
      'Su ve beton içindeki serbest minerallerle tepkimeye girerek gözenek ağında çözünmeyen kalıcı nano-kristal yapılar oluşturur.',
  },
  {
    step: '03',
    title: 'Nefes Alan Kalıcı Bariyer',
    metric: 'UV · Donma-Çözülme · Kimyasal Direnç',
    description:
      'Sıvı suyun geçişini durdururken su buharı geçirgenliğini korur; betonun nefes almasını engellemeden yapıyı uzun yıllar korur.',
  },
] as const;

export const PRODUCTS: ProductSpec[] = [
  {
    id: '202',
    code: 'İZOAQUA 202',
    name: 'İzoAqua 202',
    shortTitle: 'Kristalize Beton Yüzey Su Yalıtım Malzemesi',
    tagline: 'Yüzeyde film oluşturmayan, betonun içinde kalıcı kristal bariyer kuran ana yalıtım ürünü.',
    category: 'Yüzey Uygulaması · Beton & Mineral',
    summary:
      'Beton ve mineral yüzeylerin kılcal gözeneklerine nüfuz ederek içeride kalıcı kristal yapı oluşturur. Yüzeyde kabaran veya soyulan bir katman bırakmaz, betonun nefes almasını engellemez.',
    highlights: [
      'Yüzeyde film tabakası oluşturmaz, estetik dokuyu değiştirmez',
      'UV ışınlarına, donma-çözülme döngülerine, tuz, klorür ve kimyasallara yüksek dayanım',
      'Kuruduktan sonra yanıcı değildir; betonun su buharı geçirgenliğini korur',
      'Kullanıma hazır formül — seyreltilmeden tek kat uygulama',
    ],
    specs: [
      { label: 'Sarfiyat', value: '1 L ≈ 3–4 m² (yüzey emiciliğine bağlı)' },
      { label: 'Uygulama Basıncı', value: 'Maks. 5 bar püskürtme ile tek kat' },
      { label: 'Uygulama Sıcaklığı', value: '> +5 °C ortam sıcaklığı' },
      { label: 'İlk Etki / Tam Kürlenme', value: 'Birkaç saat / Min. 72 saat' },
      { label: 'Seyreltme', value: 'Kullanıma hazır (seyreltilmez)' },
      { label: 'Yüzey Tipi', value: 'Beton, şap, teras, perde, mineral yüzeyler' },
    ],
    usageNotes: [
      'Uygulama öncesi gözle görülür yapısal çatlaklar uygun tamir harcı ile onarılmalıdır.',
      'Yüzey toz, yağ ve gevşek parçalardan arındırılmış olmalıdır.',
    ],
    caution: 'İçme suyu depolarında kullanılmaz; yapısal çatlaklar uygulama öncesi tamir harcı gerektirir.',
    calculator: {
      unit: 'm²',
      unitLabel: 'Uygulanacak Beton Yüzey Alanı (m²)',
      minRateLabel: '1 L ≈ 3–4 m²',
      formulaHint: 'Yüzey emiciliğine göre m² başına 0,25 – 0,33 L arası sarfiyat öngörülür.',
    },
  },
  {
    id: '101',
    code: 'İZOAQUA 101',
    name: 'İzoAqua 101',
    shortTitle: 'Doğal Taş ve Tarihi Yapılar İçin Şeffaf Hidrofobik Su İtici',
    tagline: 'Mermer, traverten, granit ve tarihi cephelerde dokuyu bozmadan görünmez hidrofobik kalkan.',
    category: 'Şeffaf Hidrofobik · Doğal Taş & Cephe',
    summary:
      'Mermer, traverten, granit, kumtaşı, blok tuğla, Ytong (gazbeton), kiremit, dış cephe ve tarihi eser restorasyonları için geliştirilen şeffaf hidrofobik solüsyon. Su bazlı dış cephe boyalarına da katılabilir.',
    highlights: [
      'Yüzey rengini ve doğal taş dokusunu bozmayan tamamen şeffaf yapı',
      'Yosun tutma, renk solması, asit yağmuru ve hava kirliliğine karşı etkin koruma',
      'Mermer, traverten, granit, kumtaşı, tuğla, gazbeton (Ytong) ve kiremit ile uyumlu',
      'Su bazlı boyalara eklenerek dış cephe su iticiliğini güçlendirme imkânı',
    ],
    specs: [
      { label: 'Sarfiyat', value: '1 L ≈ 5–10 m² (yüzey emiciliğine bağlı)' },
      { label: 'Yoğunluk (20 °C)', value: '1,00 g/cm³' },
      { label: 'Ambalaj Seçenekleri', value: '5 L / 20 L bidon' },
      { label: 'Raf Ömrü', value: '12 ay (orijinal açılmamış ambalajda)' },
      { label: 'Görünüm', value: 'Şeffaf hidrofobik solüsyon' },
      { label: 'Uygun Yüzeyler', value: 'Mermer, traverten, granit, kumtaşı, tuğla, Ytong, kiremit' },
    ],
    usageNotes: [
      'Doğal taş kaplamalarda yüzeyde parlaklık veya film tabakası oluşturmadan su iticilik sağlar.',
      'Tarihi yapı restorasyonlarında nefes alan koruyucu tabaka olarak tercih edilir.',
    ],
    calculator: {
      unit: 'm²',
      unitLabel: 'Doğal Taş / Cephe Alanı (m²)',
      minRateLabel: '1 L ≈ 5–10 m²',
      formulaHint: 'Taş gözenekliliğine bağlı olarak 5–10 m² için 1 L sarfiyat oluşur (5 L ve 20 L ambalaj).',
    },
  },
  {
    id: '303',
    code: 'İZOAQUA 303',
    name: 'İzoAqua 303',
    shortTitle: 'Beton İçi Sıvı Kristalize Su Yalıtım Katkısı',
    tagline: 'Beton karışımına katılan, hem negatif hem pozitif yüksek hidrostatik basınca dayanıklı sıvı katkı.',
    category: 'Beton Katkısı · Kütlesel Yalıtım',
    summary:
      'Taze beton karışımı sırasında ilave edilen kütlesel su yalıtım katkısıdır. Sıvı formu sayesinde topaklanma yapmadan homojen dağılır, betonun mekanik dayanımını artırır ve donatı korozyonunu önler.',
    highlights: [
      'Hem negatif hem pozitif yüksek hidrostatik su basıncına dayanıklı kütlesel koruma',
      'Sıvı formülasyonu sayesinde beton içinde topaklanma yapmaz, homojen karışır',
      'Betonun mekanik dayanımını destekler ve çelik donatı korozyonunu önler',
      'Temel, perde beton, su yapıları ve otopark döşemelerinde döküm aşamasında kesin çözüm',
    ],
    specs: [
      { label: 'Dozaj', value: 'Çimento ağırlığının %1’i (min. 3 kg/m³)' },
      { label: 'Yoğunluk (20 °C)', value: '1,10 g/cm³' },
      { label: 'Ambalaj Seçenekleri', value: '5 kg / 20 kg bidon' },
      { label: 'Su Basıncı Dayanımı', value: 'Pozitif ve negatif yüksek hidrostatik basınç' },
      { label: 'Form', value: 'Topaklanma yapmayan homojen sıvı katkı' },
      { label: 'Yapısal Etki', value: 'Donatı korozyon koruması + mekanik dayanım artışı' },
    ],
    usageNotes: [
      'Hazır beton santralinde veya şantiyede transmikser içine belirlenen dozajda eklenir.',
      'Standart minimum dozaj metreküp beton başına 3 kg (çimento ağırlığının %1’i) olarak hesaplanır.',
    ],
    calculator: {
      unit: 'm³',
      unitLabel: 'Dökülecek Beton Hacmi (m³)',
      minRateLabel: 'Min. 3 kg / m³ (Çimento ağırlığının %1’i)',
      formulaHint: 'Minimum 3 kg/m³ baz alınarak tahmini katkı ağırlığı hesaplanır (5 kg ve 20 kg ambalaj).',
    },
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'teras-cati',
    index: '01',
    title: 'Teras ve Çatılar Su Yalıtımı',
    subtitle: 'Sıfır projeler ve mevcut yapılarda komple teras yenileme',
    description:
      'Mevcut yapılarda kırım, eğim betonu düzeltmesi, pah hatları ve İzoAqua püskürtme, membran veya sürme yalıtım sistemleriyle anahtar teslim sızdırmazlık.',
    recommendedProduct: 'İzoAqua 202 + Sistem Katmanları',
    tags: ['Açık Teras', 'Eğim Betonu', 'Püskürtme / Membran'],
    span: 'wide',
  },
  {
    id: 'perde-temel',
    index: '02',
    title: 'Perde ve Temel Betonlar Su Yalıtımı',
    subtitle: 'Yeraltı suyu ve donatı korozyonuna karşı şantiye taşeronluğu',
    description:
      'İnşaat aşamasında temel ve bodrum perde betonlarında kristalize beton katkısı, yüzey püskürtme, membran ve sürme sistemlerle kütlesel koruma.',
    recommendedProduct: 'İzoAqua 303 & 202',
    tags: ['Temel Altı', 'Perde Beton', 'Negatif & Pozitif Basınç'],
  },
  {
    id: 'otopark-ustu',
    index: '03',
    title: 'Otopark Üstü Su Yalıtımı',
    subtitle: 'Araç trafiği ve mevsimsel ısı farklarına dayanıklı çözümler',
    description:
      'Peyzaj ve araç trafiği altındaki kapalı otopark üstü betonlarda yüksek mekanik yük ve ısı genleşmelerine dayanıklı püskürtme ve poliüretan elastik sistemler.',
    recommendedProduct: 'İzoAqua 202 + Poliüretan Elastik',
    tags: ['Peyzaj Altı', 'Mekanik Yük', 'Katman Yenileme'],
  },
  {
    id: 'havuz-depo',
    index: '04',
    title: 'Havuzlar ve Su Depoları Yalıtımı',
    subtitle: 'Yüksek su basıncına özel sızdırmazlık uygulamaları',
    description:
      'Yüzme havuzları, süs havuzları ve su depolarında hidrostatik basınca dayanıklı profesyonel enjeksiyon, kristalize katkı ve sürme yalıtım sistemleri.',
    recommendedProduct: 'İzoAqua 303 + Enjeksiyon & Sürme',
    tags: ['Yüzme Havuzu', 'Süs Havuzu', 'Su Deposu'],
  },
  {
    id: 'islak-zemin',
    index: '05',
    title: 'Islak Zeminler Su Yalıtımı',
    subtitle: 'Banyo ve balkonlarda fayans kırmadan veya komple yenileme',
    description:
      'Seramik ve mermer kaplı banyo, balkon ve teraslarda kırım gerektirmeden derz üstü doğrudan su yalıtımı ya da kapsamlı zemin yenileme uygulaması.',
    recommendedProduct: 'İzoAqua 202 / 101',
    tags: ['Kırmadan Uygulama', 'Banyo & Balkon', 'Hızlı Teslim'],
  },
  {
    id: 'dogal-tas-cephe',
    index: '06',
    title: 'Doğal Taş Kaplamaları ve Dış Cephe Koruma',
    subtitle: 'Yüzey dokusunu değiştirmeden şeffaf hidrofobik kalkan',
    description:
      'Mermer, traverten, granit, kumtaşı, tuğla ve gazbeton dış cephelerde asit yağmuru, yosunlaşma ve renk solmasına karşı nefes alan şeffaf koruma.',
    recommendedProduct: 'İzoAqua 101',
    tags: ['Mermer & Traverten', 'Tarihi Yapılar', 'Şeffaf Koruma'],
    span: 'wide',
  },
];

export const VERIFIED_REFERENCES: string[] = [
  'Metafor Çatı Yalıtımları',
  'X Yapı',
  'Kızılcahamam Belediyesi',
  'Sakarya Belediyesi Olimpik Havuzları',
  'Sakarya Kaymakamlığı Çatıları',
  'Aura Meydan (Yapracık)',
  'Koltek Mimarlık',
  'Boyacıoğlu Grup',
  'T-Bank',
  'Massey Ferguson (Şanlıurfa)',
  'Bey Konakları Sitesi (Bağlıca)',
  'Tekinoğlu Grup (Alanya)',
  'Sehaş Arena',
  'CW Enerji',
  'Ankara Graser Fabrikası',
  'Mayra Park AVM',
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'altinbasak',
    title: 'SS Yeni Altınbaşak Konut Yapı Kooperatifi',
    location: 'Malıköy, Ankara',
    category: 'teras',
    categoryLabel: 'Teras & Çatı',
    scope: '3 blok açık terasta eski katman kırımı, eğim betonu yenilemesi ve kristalize su yalıtımı.',
    productUsed: 'İzoAqua 202',
    highlight: '2 haftada anahtar teslim tamamlama',
  },
  {
    id: 'aura-meydan',
    title: 'Aura Meydan Projesi',
    location: 'Yapracık, Ankara',
    category: 'otopark',
    categoryLabel: 'Otopark & Temel',
    scope: 'Temelden çatıya: otopark üstü, bodrum perde beton ve açık teraslarda bütüncül su yalıtımı.',
    productUsed: 'İzoAqua 202 & 303 Sistem',
    highlight: 'Temelden çatıya kapsamlı çözüm',
  },
  {
    id: 'tulumtas-villa',
    title: 'İncek Tulumtaş 3 Villa Projesi',
    location: 'İncek, Ankara',
    category: 'villa',
    categoryLabel: 'Villa & Komple Yapı',
    scope: 'Çatı terasları, peyzaj altı otopark döşemesi ve asansör kuyusu komple su yalıtımı.',
    productUsed: 'İzoAqua Kristalize & Elastik Sistem',
    highlight: '3 villa · Teras, otopark ve asansör kuyusu',
  },
  {
    id: 'bey-konaklari',
    title: 'Bey Konakları Sitesi',
    location: 'Bağlıca, Ankara',
    category: 'otopark',
    categoryLabel: 'Otopark & Temel',
    scope: 'Kapalı otopark üstü su sızıntılarının giderilmesi, katman yenileme ve koruyucu yalıtım.',
    productUsed: 'İzoAqua Püskürtme & Elastik Sistem',
    highlight: 'Site otopark üstü kesin sızdırmazlık',
  },
  {
    id: 'bordo-insaat',
    title: 'Bordo İnşaat İş Merkezi',
    location: 'İncek, Ankara',
    category: 'teras',
    categoryLabel: 'Teras & Çatı',
    scope: 'İnşaat aşamasında açık teras zemin betonu ve parapet pah hatlarında kristalize koruma.',
    productUsed: 'İzoAqua 202',
    highlight: 'Şantiye aşamasında erken koruma',
  },
  {
    id: 'cankaya-konut',
    title: 'Çankaya Konut Projesi',
    location: 'Çankaya, Ankara',
    category: 'villa',
    categoryLabel: 'Mermer & Kırmadan',
    scope: 'Mevcut teras mermerlerini kırmadan derz üstü su yalıtımı ile sızıntı probleminin çözümü.',
    productUsed: 'İzoAqua 202 / 101',
    highlight: 'Mermer kırmadan temiz uygulama',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Nano-kristalize su yalıtımı geleneksel kaplamalardan nasıl ayrılır?',
    answer:
      'Geleneksel yüzey kaplamaları betonun üstünde bir film tabakası oluşturur; güneş, donma-çözülme veya mekanik hareketle zamanla çatlayıp soyulabilir. İzoAqua 202 ise betonun kılcal gözeneklerine nüfuz ederek içeride kalıcı kristal yapı kurar; yüzeyde film oluşturmaz, betonun nefes almasını engellemez ve UV, tuz, klorür ile donma-çözülme döngülerine karşı uzun ömürlü koruma sağlar.',
  },
  {
    question: 'Ankara içinde ücretsiz keşif ve fiyat teklifi süreci nasıl işler?',
    answer:
      'Ankara genelinde ücretsiz yerinde keşif hizmeti sunuyoruz. Teknik ekibimiz yüzey durumunu, sızıntı kaynağını, eğim ve çatlak yapısını yerinde analiz ederek projenize en uygun İzoAqua ürün ve anahtar teslim uygulama teklifini şeffaf biçimde paylaşır. +90 534 886 09 63 numaralı telefondan veya WhatsApp hattımızdan hemen randevu oluşturabilirsiniz.',
  },
  {
    question: 'Banyo, balkon veya teraslarda fayans/mermer kırmadan su yalıtımı mümkün mü?',
    answer:
      'Evet. Yapısal zemin sağlamlığı uygunsa ve eğim/derz analizi olumlu sonuç verirse, mevcut mermer veya seramik kaplamaları kırmadan doğrudan derz ve yüzey üstü su yalıtımı uygulanabilir. Çankaya Konut Projesi gibi birçok uygulamada kırım maliyeti ve moloz çıkmadan kalıcı çözüm sağlanmıştır.',
  },
  {
    question: 'İzoAqua 202, İzoAqua 101 ve İzoAqua 303 arasındaki temel fark nedir?',
    answer:
      'İzoAqua 202 mevcut beton ve mineral yüzeylere püskürtme ile tek kat uygulanan kristalize su yalıtım malzemesidir (1 L ≈ 3–4 m²). İzoAqua 101 mermer, traverten, granit, tuğla, Ytong ve tarihi yapılar için şeffaf hidrofobik su iticidir (1 L ≈ 5–10 m²). İzoAqua 303 ise yeni dökülecek betonun karışımına çimento ağırlığının %1’i (min. 3 kg/m³) oranında katılan sıvı kristalize beton katkısıdır.',
  },
  {
    question: 'İzoAqua 202 uygulamasında hava sıcaklığı ve kürlenme süresi ne olmalıdır?',
    answer:
      'İzoAqua 202 kullanıma hazırdır, seyreltilmez ve ortam sıcaklığı +5 °C üzerindeyken maks. 5 bar püskürtme ile tek kat uygulanır. İlk su itici etki birkaç saat içinde başlar, tam kristal kürlenme minimum 72 saatte tamamlanır. Gözle görülür yapısal çatlaklar uygulama öncesi tamir harcı ile kapatılmalıdır.',
  },
  {
    question: 'İzoAqua 202 içme suyu depolarında kullanılabilir mi?',
    answer:
      'Hayır. İzoAqua 202 içme suyu depolarında kullanılmaz. Havuz ve su deposu projelerinizde keşif sonrasında yapıya ve kullanım amacına uygun İzoAqua 303 beton katkısı veya özel enjeksiyon/sürme yalıtım sistemleri belirlenir.',
  },
];
