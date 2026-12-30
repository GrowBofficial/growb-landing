import http from "node:http";

const PORT = Number(process.env.DEMO_MOCK_PORT || 4010);
const HOST = "127.0.0.1";

const in47Hours = () => new Date(Date.now() + 47 * 3600 * 1000 + 18 * 60 * 1000).toISOString();

const FULL_CONFIG = {
  schemaVersion: 1,
  sector: "tasimacilik",
  businessName: "Kızılırmak Evden Eve Nakliyat",
  tagline:
    "Nevşehir ve İç Anadolu genelinde planlı, özenli evden eve nakliyat, ofis taşıma ve güvenli eşya depolama çözümleri.",
  city: "Nevşehir",
  district: "Merkez",
  phone: "0542 480 50 50",
  whatsappPhone: "0542 480 50 50",
  email: "bilgi@kizilirmaknakliyat-ornek.com.tr",
  address: "Yeni Mahalle Lojistik Caddesi No: 18, Merkez / Nevşehir",
  workingHours: "Pazartesi – Pazar · 08:00 – 21:00",
  primaryColor: "#1B4332",
  accentColor: "#D97706",
  aboutText:
    "Kızılırmak Evden Eve Nakliyat olarak Nevşehir Merkez ve çevre illerde bireysel ve kurumsal taşımacılık ihtiyaçlarına düzenli planlama ile yanıt veriyoruz.\nHer taşınma öncesinde eşya yoğunluğu, bina erişimi ve güzergâh koşullarını birlikte değerlendirerek gününüzü sürprizlerden uzak biçimde organize ediyoruz.",
  trustBadges: [
    "Sigortalı Taşıma Seçeneği",
    "Dış Cephe Asansör Desteği",
    "Özenli Ambalajlama",
    "Planlı Teslimat Takibi",
  ],
  serviceModes: [
    "Evden Eve Nakliyat",
    "Şehirlerarası Taşımacılık",
    "Eşya Depolama",
    "Ofis ve İş Yeri Taşıma",
    "Asansörlü Taşıma",
    "Parça Eşya Taşıma",
  ],
  routes: [
    "Nevşehir - Ankara",
    "Nevşehir - İstanbul",
    "Nevşehir - Kayseri",
    "Nevşehir - İzmir",
    "Nevşehir - Konya",
    "Nevşehir - Antalya",
    "Ürgüp - Ankara",
    "Avanos - İstanbul",
    "Aksaray - Nevşehir",
  ],
  hasInsuredShipping: true,
  hasElevatorService: true,
  hasPackagingService: true,
  fleetSummary:
    "Farklı hacimlerdeki ev, ofis ve parça eşya taşımalarına uygun kapalı kasa kamyon ve kamyonet seçenekleri ile dış cephe taşıma asansörü.",
};

const MINIMAL_CONFIG = {
  schemaVersion: 1,
  sector: "tasimacilik",
  businessName: "Yalın Nakliyat",
  tagline: "Konya içi düzenli ev ve iş yeri taşımacılığı.",
  city: "Konya",
  phone: "0532 500 42 42",
  primaryColor: "#1E3A8A",
  accentColor: "#F59E0B",
  serviceModes: ["Evden Eve Nakliyat"],
  routes: [],
  hasInsuredShipping: false,
  hasElevatorService: false,
  hasPackagingService: false,
};

const LONG_NAME_CONFIG = {
  schemaVersion: 1,
  sector: "tasimacilik",
  businessName:
    "Kapadokya İç Anadolu Uluslararası Asansörlü Sigortalı Evden Eve Nakliyat Lojistik ve Modern Eşya Depolama Hizmetleri Ltd. Şti.",
  tagline:
    "Uzun ve kurumsal unvanlarda bile okunaklı, düzenli ve taşma yapmayan şehir içi ve şehirlerarası taşımacılık ile eşya depolama planlaması.",
  city: "Kayseri",
  district: "Melikgazi",
  phone: "+90 533 380 38 38",
  whatsappPhone: "+90 533 380 38 38",
  email: "kurumsal.teklif.planlama@kapadokya-ornek-lojistik.com.tr",
  address:
    "Organize Sanayi Bölgesi 14. Cadde Lojistik Merkezi Blok B No: 42/A, Melikgazi / Kayseri",
  workingHours: "Haftanın 7 Günü · 07:30 – 22:00",
  primaryColor: "#7C2D12",
  accentColor: "#EAB308",
  aboutText:
    "Kayseri ve çevre illerden Türkiye'nin pek çok noktasına evden eve nakliyat, ofis taşıma ve depolama planlaması sunuyoruz.",
  trustBadges: ["Planlı Taşınma", "Özenli Paketleme", "Asansörlü Kurulum", "Doğrudan İletişim"],
  serviceModes: [
    "Evden Eve Nakliyat",
    "Şehirlerarası Nakliyat",
    "Eşya Depolama",
    "Ofis ve Kurumsal Taşıma",
    "Asansörlü Yüksek Kat Taşıma",
    "Parça Eşya Taşımacılığı",
    "Fuar ve Stand Taşımacılığı",
    "Piyano ve Hassas Eşya Taşıma",
    "Arşiv ve Evrak Depolama",
    "Villa ve Yazlık Taşıma",
  ],
  routes: [
    "Kayseri - İstanbul",
    "Kayseri - Ankara",
    "Kayseri - İzmir",
    "Kayseri - Antalya",
    "Kayseri - Bursa",
    "Kayseri - Adana",
    "Kayseri - Mersin",
    "Kayseri - Gaziantep",
    "Kayseri - Konya",
    "Kayseri - Nevşehir",
    "Kayseri - Sivas",
    "Kayseri - Eskişehir",
    "Kayseri - Samsun",
    "Kayseri - Trabzon",
    "Kayseri - Muğla",
    "Kayseri - Kocaeli",
  ],
  hasInsuredShipping: true,
  hasElevatorService: true,
  hasPackagingService: true,
  fleetSummary:
    "Şehir içi dar sokaklara uygun kompakt araçlardan uzun mesafe kapalı çelik kasa kamyonlara kadar ihtiyaca göre planlanan filo.",
};

const LIGHT_BRAND_CONFIG = {
  ...FULL_CONFIG,
  businessName: "Güneş Işığı Nakliyat & Depolama",
  tagline:
    "Antalya ve Akdeniz genelinde planlı evden eve nakliyat, yazlık taşıma ve düzenli eşya depolama çözümleri.",
  city: "Antalya",
  district: "Muratpaşa",
  address: "Fener Mahallesi Lara Caddesi No: 24, Muratpaşa / Antalya",
  email: "bilgi@gunesisiginakliyat-ornek.com.tr",
  aboutText:
    "Güneş Işığı Nakliyat & Depolama olarak Antalya Merkez ve çevre ilçelerde bireysel ve kurumsal taşımacılık ihtiyaçlarına düzenli planlama ile yanıt veriyoruz.",
  routes: ["Antalya - İstanbul", "Antalya - Ankara", "Antalya - İzmir", "Antalya - Muğla"],
  primaryColor: "#FEF08A",
  accentColor: "#BAE6FD",
};

const DARK_BRAND_CONFIG = {
  ...FULL_CONFIG,
  businessName: "Kuzey Hattı Taşımacılık",
  tagline:
    "Ankara merkezli şehir içi ve şehirlerarası planlı evden eve nakliyat ve kurumsal ofis taşımacılığı.",
  city: "Ankara",
  district: "Çankaya",
  address: "Yıldız Mahallesi Turan Güneş Bulvarı No: 64, Çankaya / Ankara",
  email: "teklif@kuzeyhatti-ornek.com.tr",
  aboutText:
    "Kuzey Hattı Taşımacılık olarak Ankara içi ve Türkiye genelinde düzenli planlama ve doğrudan iletişim ile taşımacılık hizmeti sunuyoruz.",
  routes: ["Ankara - İstanbul", "Ankara - İzmir", "Ankara - Bursa", "Ankara - Eskişehir"],
  primaryColor: "#0A0A0A",
  accentColor: "#111827",
};

const YOL_YARDIM_FULL_CONFIG = {
  schemaVersion: 1,
  sector: "yol_yardim",
  businessName: "Kapadokya Oto Kurtarma",
  tagline:
    "Nevşehir ve çevresinde binek ve ticari araçlar için doğrudan çekici ve yol yardım hattı.",
  city: "Nevşehir",
  district: "Ürgüp",
  phone: "0532 111 22 33",
  whatsappPhone: "0532 111 22 33",
  email: "destek@kapadokyaotokurtarma-ornek.com.tr",
  address: "Ürgüp Sanayi Sitesi B Blok No: 12, Ürgüp / Nevşehir",
  workingHours: "7 Gün 24 Saat Açık",
  primaryColor: "#1E3A8A",
  accentColor: "#F59E0B",
  aboutText:
    "Kapadokya Oto Kurtarma olarak Ürgüp, Nevşehir Merkez ve çevre ilçelerde arıza, lastik, akü ve çekici ihtiyaçlarına günün her saati doğrudan yanıt veriyoruz.\nBulunduğunuz konumu paylaştığınızda rota ve işlem detaylarını yola çıkmadan önce birlikte netleştiriyoruz.",
  trustBadges: [
    "Doğrudan Operatör İletişimi",
    "Kayar Kasa Çekici",
    "Şehir İçi & Çevre Yolu",
    "Konum ile Hızlı Yönlendirme",
  ],
  is24Hours: true,
  avgArrivalMinutes: 18,
  coverageAreas: [
    "Nevşehir Merkez",
    "Ürgüp",
    "Avanos",
    "Göreme",
    "Uçhisar",
    "Ortahisar",
    "Gülşehir",
    "Derinkuyu",
    "Acıgöl",
    "Aksaray Yolu",
    "Kayseri Yolu",
    "Kozaklı",
  ],
  services: [
    "Çekici / Oto Kurtarma",
    "Akü Takviye",
    "Lastik Değişimi",
    "Yakıt İkmali",
    "Kaza Sonrası Kurtarma",
    "Şehirlerarası Araç Transferi",
  ],
  vehicleTypes: ["Otomobil", "SUV / 4x4", "Hafif Ticari", "Motosiklet"],
};

const YOL_YARDIM_MINIMAL_CONFIG = {
  schemaVersion: 1,
  sector: "yol_yardim",
  businessName: "Yalın Oto Çekici",
  tagline: "Konya içi araç arızalarında doğrudan çekici yönlendirmesi.",
  city: "Konya",
  phone: "0535 420 42 42",
  primaryColor: "#0F766E",
  accentColor: "#D97706",
  is24Hours: false,
  coverageAreas: [],
  services: ["Oto Çekici"],
};

const YOL_YARDIM_LONG_NAME_CONFIG = {
  schemaVersion: 1,
  sector: "yol_yardim",
  businessName:
    "Anadolu Marmara 7/24 Kayar Kasa Oto Kurtarma Çekici Akü Lastik ve Otoyol Yol Yardım Hizmetleri Tic. Ltd. Şti.",
  tagline:
    "Bursa ve çevre otoyol koridorlarında binek, hafif ticari ve ağır vasıta araçlar için doğrudan çekici ve kurtarma desteği.",
  city: "Bursa",
  district: "Nilüfer",
  phone: "+90 536 256 56 44",
  whatsappPhone: "+90 536 256 56 44",
  email: "operasyon@anadolumarmara-ornek.com.tr",
  address: "Üçevler Mahallesi Küçük Sanayi Sitesi 42. Blok No: 18, Nilüfer / Bursa",
  primaryColor: "#0A0A0A",
  accentColor: "#111827",
  aboutText:
    "Nilüfer Küçük Sanayi çıkışlı ekibimizle Bursa merkez ilçeleri ve ana otoyol bağlantı noktalarında çekici ve yol yardım desteği sağlıyoruz.",
  trustBadges: ["Doğrudan Telefon", "Otoyol Bağlantı Noktaları"],
  is24Hours: true,
  coverageAreas: [
    "Nilüfer",
    "Osmangazi",
    "Yıldırım",
    "Üçevler",
    "Küçük Sanayi",
    "Özlüce",
    "Görükle",
    "Ataevler",
    "Mudanya",
    "Gemlik",
    "Kestel",
    "Gürsu",
    "İnegöl",
    "Karacabey",
    "Orhangazi",
    "Mustafakemalpaşa",
    "Yenişehir",
    "İznik",
    "Bursa Çevre Yolu",
    "Bursa - İzmir Otoyolu",
  ],
  services: [
    "Oto Kurtarma & Çekici",
    "Kaza Sonrası Araç Kurtarma",
    "Akü Takviye",
    "Lastik Değişimi",
    "Yakıt İkmali",
    "Vinç ile Kurtarma",
    "Otoban Yol Yardım",
    "Şehirlerarası Araç Taşıma",
  ],
  vehicleTypes: ["Otomobil", "SUV", "Panelvan", "Kamyonet", "Minibüs", "Motosiklet"],
};

const YOL_YARDIM_LIGHT_BRAND_CONFIG = {
  schemaVersion: 1,
  sector: "yol_yardim",
  businessName: "Güneş Oto Lastik & Yol Yardım",
  tagline: "Antalya merkez ve sahil yollarında mobil lastik, akü takviye ve oto çekici desteği.",
  city: "Antalya",
  district: "Muratpaşa",
  phone: "0544 310 07 07",
  whatsappPhone: "0544 310 07 07",
  email: "bilgi@gunesyolyardim-ornek.com.tr",
  address: "Kızılarık Mahallesi Aspendos Bulvarı No: 94, Muratpaşa / Antalya",
  workingHours: "Pazartesi – Pazar · 00:00 – 24:00",
  primaryColor: "#FEF08A",
  accentColor: "#BAE6FD",
  aboutText:
    "Antalya merkez ilçeleri ve çevre yollarında lastik arızaları, akü takviyesi ve çekici yönlendirmesi için ulaşabilirsiniz.",
  trustBadges: ["Yerinde Lastik & Akü", "Konum ile Hızlı İletişim"],
  is24Hours: true,
  avgArrivalMinutes: 20,
  coverageAreas: [
    "Muratpaşa",
    "Konyaaltı",
    "Kepez",
    "Lara",
    "Döşemealtı",
    "Aksu",
    "Kemer Yolu",
    "Havalimanı Çevre Yolu",
  ],
  services: ["Mobil Lastik Değişimi", "Akü Takviye", "Oto Çekici", "Yakıt Desteği"],
  vehicleTypes: ["Otomobil", "SUV", "Hafif Ticari"],
};

const SAGLIK_FULL_CONFIG = {
  schemaVersion: 1,
  sector: "saglik",
  businessName: "Kapadokya Fizyoterapi ve Hareket Merkezi",
  tagline:
    "Nevşehir Merkez’de kişiye özel fizyoterapi değerlendirmesi, manuel terapi ve klinik egzersiz planlaması.",
  city: "Nevşehir",
  district: "Merkez",
  phone: "0551 310 50 50",
  whatsappPhone: "0551 310 50 50",
  email: "randevu@kapadokyafizyoterapi-ornek.com.tr",
  address: "Yeni Mahalle Lale Caddesi No: 42/B, Merkez / Nevşehir",
  workingHours: "Pazartesi – Cumartesi · 09:00 – 18:30",
  primaryColor: "#1D4E4F",
  accentColor: "#C48B5C",
  aboutText:
    "Kapadokya Fizyoterapi ve Hareket Merkezi olarak Nevşehir Merkez’de sakin, düzenli ve randevulu bir görüşme ortamı sunuyoruz.\nİlk başvuruda şikâyetinizi ve günlük hareket alışkanlıklarınızı dinleyerek size uygun değerlendirme ve takip düzenini birlikte konuşuyoruz.",
  trustBadges: ["Randevulu Görüşme", "Sakin Değerlendirme Ortamı", "Kişiye Özel Planlama"],
  services: [
    "Ortopedik Rehabilitasyon",
    "Manuel Terapi",
    "Pediatrik Fizyoterapi",
    "Klinik Pilates ve Postür Çalışması",
    "Bel ve Boyun Ağrısı Değerlendirmesi",
    "Skolyoz ve Duruş Takibi",
  ],
  people: [
    { name: "İrem Karaca", title: "Fizyoterapist" },
    { name: "Mert Aydın", title: "Fizyoterapist" },
    { name: "Selin Yılmaz" },
  ],
};

const SAGLIK_MINIMAL_CONFIG = {
  schemaVersion: 1,
  sector: "saglik",
  businessName: "Defne Beslenme Danışmanlığı",
  tagline: "Konya’da günlük yaşama uyumlu, sade ve sürdürülebilir beslenme görüşmeleri.",
  city: "Konya",
  phone: "0533 420 42 18",
  primaryColor: "#2D6A4F",
  accentColor: "#D97706",
  services: ["Bireysel Beslenme Danışmanlığı"],
};

const SAGLIK_LIGHT_BRAND_CONFIG = {
  schemaVersion: 1,
  sector: "saglik",
  businessName: "Sakin Adım Psikolojik Danışmanlık",
  tagline:
    "İzmir Karşıyaka’da yetişkin, çift ve aileler için gizlilik esaslı, sakin görüşme ortamı.",
  city: "İzmir",
  district: "Karşıyaka",
  phone: "0542 350 35 12",
  whatsappPhone: "0542 350 35 12",
  email: "bilgi@sakinadim-ornek.com.tr",
  address: "Bostanlı Mahallesi Cemal Gürsel Caddesi No: 118 Kat: 2, Karşıyaka / İzmir",
  workingHours: "Salı – Cumartesi · 10:00 – 19:00",
  primaryColor: "#FEF08A",
  accentColor: "#BAE6FD",
  aboutText:
    "Bostanlı’da sakin ve mahremiyete özen gösteren görüşme odalarımızda yetişkin, çift ve aile görüşmeleri düzenliyoruz.",
  trustBadges: ["Gizlilik Esaslı Görüşme", "Yüz Yüze Randevu"],
  services: [
    "Bireysel Psikolojik Danışmanlık",
    "Çift ve Aile Görüşmeleri",
    "Ergen Danışmanlığı",
    "Kaygı ve Stres Yönetimi Görüşmeleri",
  ],
  people: [{ name: "Elif Demir", title: "Klinik Psikolog" }, { name: "Caner Özkan" }],
};

const SAGLIK_EDGECASES_CONFIG = {
  schemaVersion: 1,
  sector: "saglik",
  businessName:
    "Anadolu Bütüncül Aile Sağlığı Fizyoterapi Beslenme ve Özel Klinik Değerlendirme Merkezi Ltd. Şti.",
  tagline:
    "Ankara Çankaya’da randevulu genel klinik muayene, koruyucu takip ve farklı sağlık disiplinlerinde düzenli değerlendirme hizmetleri.",
  city: "Ankara",
  district: "Çankaya",
  phone: "+90 532 610 06 06",
  whatsappPhone: "+90 532 610 06 06",
  email: "iletisim@anadoluklinik-ornek.com.tr",
  address: "Kavaklıdere Mahallesi Tunalı Hilmi Caddesi No: 88 Kat: 3, Çankaya / Ankara",
  workingHours: "Pazartesi – Cumartesi · 08:30 – 19:00",
  primaryColor: "#0A0A0A",
  accentColor: "#111827",
  aboutText:
    "Ankara Çankaya’da farklı branşlarda randevulu görüşme ve takip süreçlerini sakin, düzenli bir klinik ortamında bir araya getiriyoruz.",
  trustBadges: ["Randevulu Kabul", "Çok Branşlı Değerlendirme", "Merkezi Konum"],
  services: [
    "Genel Sağlık Değerlendirmesi",
    "Koruyucu Takip Görüşmesi",
    "Kan Tahlili ve Tetkik Planlaması",
    "Pansuman ve Enjeksiyon",
    "Tansiyon ve Şeker İzlemi",
    "İşe Giriş Sağlık Görüşmesi",
    "Aile Sağlığı Danışmanlığı",
    "Cilt ve Bakım Değerlendirmesi",
    "Uyku Düzeni Görüşmesi",
    "Evde Bakım Planlaması",
    "Yaşlı Bakım Takibi",
    "Kronik Süreç Takibi",
    "Bağışıklık ve Mevsimsel Kontrol",
    "Kulak Yıkama ve Kontrol",
    "Spor Öncesi Sağlık Kontrolü",
    "Seyahat Öncesi Sağlık Danışmanlığı",
    "Çocuk Gelişim İzlemi",
    "Gebelik Öncesi Bilgilendirme",
    "Emzirme Dönemi Danışmanlığı",
    "Genel Kontrol ve Raporlama",
  ],
  people: [
    { name: "Zeynep Aksoy", title: "Klinik Koordinatörü" },
    { name: "Burak Şahin", title: "Hemşire" },
    { name: "Ayşe Korkmaz", title: "Fizyoterapist" },
    { name: "Emre Yıldız", title: "Diyetisyen" },
    { name: "Derya Çetin", title: "Psikolog" },
    { name: "Hakan Arslan" },
    { name: "Melis Koç" },
    { name: "Okan Tunç" },
  ],
};

const YAPI_SU_YALITIMI_CONFIG = {
  schemaVersion: 1,
  sector: "yapi_is_makinesi",
  businessName: "Anadolu İzolasyon ve Su Yalıtımı",
  tagline:
    "Nevşehir ve çevresinde teras, çatı ve temel su yalıtımı ile dış cephe mantolama uygulamaları.",
  city: "Nevşehir",
  district: "Merkez",
  phone: "0532 510 50 18",
  whatsappPhone: "0532 510 50 18",
  email: "kesif@anadoluizolasyon-ornek.com.tr",
  address: "Yeni Sanayi Sitesi 7. Blok No: 24, Merkez / Nevşehir",
  workingHours: "Pazartesi – Cumartesi · 08:00 – 19:00",
  primaryColor: "#1F3A3D",
  accentColor: "#C26D1F",
  aboutText:
    "Anadolu İzolasyon ve Su Yalıtımı olarak Nevşehir Merkez ve çevre ilçelerde konut, depo ve ticari yapıların su ve ısı yalıtımı ihtiyaçlarında yerinde inceleme sonrası uygulama yapıyoruz.\nYüzey hazırlığı, gider eğimi ve birleşim detaylarını uygulama öncesinde açık biçimde planlıyoruz.",
  trustBadges: [
    "Yerinde İnceleme",
    "Teras, Çatı & Temel",
    "Açık Uygulama Planı",
    "Doğrudan Saha İletişimi",
  ],
  services: [
    "Teras ve Balkon Su Yalıtımı",
    "Çatı İzolasyonu ve Aktarma",
    "Temel Bohçalama ve Perde Yalıtımı",
    "Poliüretan Sürme Yalıtım",
    "Dış Cephe Mantolama",
    "Bina Çevresi Drenaj Hattı",
  ],
  coverageAreas: [
    "Nevşehir Merkez",
    "Ürgüp",
    "Avanos",
    "Göreme",
    "Uçhisar",
    "Ortahisar",
    "Gülşehir",
    "Derinkuyu",
    "Acıgöl",
    "Kozaklı",
    "Hacıbektaş",
    "Aksaray Çevre Yolu",
  ],
  hasFreeSurvey: true,
};

const YAPI_MAKINE_KIRALAMA_CONFIG = {
  schemaVersion: 1,
  sector: "yapi_is_makinesi",
  businessName: "Kapadokya İş Makinesi Kiralama",
  tagline:
    "Kayseri ve çevre ilçelerde temel, saha ve dar alan çalışmaları için günlük ve dönemsel iş makinesi kiralama.",
  city: "Kayseri",
  district: "Melikgazi",
  phone: "0541 380 38 24",
  whatsappPhone: "0541 380 38 24",
  email: "kiralama@kapadokyamakine-ornek.com.tr",
  address: "Organize Sanayi Bölgesi 22. Cadde Makine Parkı No: 9, Melikgazi / Kayseri",
  workingHours: "Pazartesi – Cumartesi · 07:30 – 19:30",
  primaryColor: "#1E293B",
  accentColor: "#D97706",
  aboutText:
    "Kayseri Melikgazi çıkışlı makine parkımızla şantiye, sanayi tesisi ve bireysel arsa çalışmalarında ihtiyaca uygun tonajda iş makinesi yönlendiriyoruz.\nSahaya çıkmadan önce zemin durumunu, giriş genişliğini ve ataşman ihtiyacını telefonda netleştiriyoruz.",
  trustBadges: [
    "Geniş Tonaj Seçeneği",
    "Dar Alana Uygun Mini Filo",
    "Kırıcı & Kova Ataşmanları",
    "Doğrudan Saha Planlaması",
  ],
  services: [
    "Paletli Ekskavatör Kiralama",
    "Beko Loder (Kazıcı Yükleyici) Kiralama",
    "Bobcat Mini Yükleyici Kiralama",
    "Sepetli Platform ve Manlift Kiralama",
    "Silindir ve Zemin Sıkıştırma Kiralama",
    "Dönemsel Proje Makinesi Tedariği",
  ],
  machines: [
    "22 Ton Paletli Ekskavatör",
    "Kazıcı Yükleyici (Beko Loder)",
    "Kompakt Mini Yükleyici (Bobcat)",
    "8 Ton Mini Ekskavatör",
    "12 m Akülü Makaslı Platform",
    "10 Ton Toprak Silindiri",
  ],
  coverageAreas: [
    "Melikgazi",
    "Kocasinan",
    "Talas",
    "Hacılar",
    "İncesu",
    "Develi",
    "Bünyan",
    "Kayseri OSB",
    "Mimarsinan OSB",
    "İncesu OSB",
  ],
  hasFreeSurvey: true,
};

const YAPI_HAFRIYAT_MINIMAL_CONFIG = {
  schemaVersion: 1,
  sector: "yapi_is_makinesi",
  businessName: "Yalın Hafriyat",
  tagline: "Konya içi arsa temel kazısı ve saha hafriyat çalışmaları.",
  city: "Konya",
  phone: "0535 420 42 70",
  primaryColor: "#57534E",
  accentColor: "#B45309",
  services: ["Temel Kazısı ve Hafriyat"],
  coverageAreas: ["Konya Merkez", "Selçuklu"],
  hasFreeSurvey: false,
};

const YAPI_LIGHT_BRAND_CONFIG = {
  schemaVersion: 1,
  sector: "yapi_is_makinesi",
  businessName: "Güneş Yapı ve Saha Uygulamaları",
  tagline:
    "Antalya merkez ve çevre ilçelerde teras su yalıtımı, temel kazısı ve şantiye ekipman desteği.",
  city: "Antalya",
  district: "Muratpaşa",
  phone: "0544 310 07 44",
  whatsappPhone: "0544 310 07 44",
  email: "bilgi@gunesyapi-ornek.com.tr",
  address: "Akdeniz Sanayi Sitesi 5018. Sokak No: 14, Muratpaşa / Antalya",
  workingHours: "Pazartesi – Cumartesi · 08:30 – 18:30",
  primaryColor: "#FEF08A",
  accentColor: "#BAE6FD",
  aboutText:
    "Antalya merkez ve yakın ilçelerde yapı yalıtımı, zemin hazırlığı ve saha uygulamaları için doğrudan iletişimle çalışıyoruz.",
  trustBadges: ["Doğrudan İletişim", "Yerinde Değerlendirme"],
  services: [
    "Teras Su Yalıtımı",
    "Temel Kazısı",
    "Şap ve Eğim Betonu Hazırlığı",
    "Saha Temizliği ve Düzenleme",
    "İstinat Duvarı Zemin Hazırlığı",
    "Özel Cephe Onarım Hazırlığı",
  ],
  machines: ["3.5 Ton Mini Ekskavatör", "Hidrolik Kırıcı Ataşman", "Plaka Kompaktör"],
  coverageAreas: [
    "Muratpaşa",
    "Konyaaltı",
    "Kepez",
    "Döşemealtı",
    "Aksu",
    "Lara",
    "Belek",
    "Kemer",
  ],
  hasFreeSurvey: true,
};

const YAPI_EDGECASES_CONFIG = {
  schemaVersion: 1,
  sector: "yapi_is_makinesi",
  businessName:
    "İç Anadolu Yapı İzolasyon Hafriyat Altyapı Kazı ve Ağır İş Makineleri Kiralama Mühendislik Hizmetleri Ltd. Şti.",
  tagline:
    "Ankara genelinde kapsamlı hafriyat, altyapı kazısı, su yalıtımı ve farklı tonajlarda iş makinesi kiralama çözümleri.",
  city: "Ankara",
  district: "Yenimahalle",
  phone: "+90 532 610 06 88",
  whatsappPhone: "+90 532 610 06 88",
  email: "planlama@icanadoluyapi-ornek.com.tr",
  address: "İvedik Organize Sanayi Bölgesi 1422. Cadde No: 62, Yenimahalle / Ankara",
  workingHours: "Pazartesi – Cumartesi · 07:30 – 19:00",
  primaryColor: "#0A0A0A",
  accentColor: "#111827",
  aboutText:
    "Ankara merkez ve sanayi bölgelerinde saha hazırlığı, kazı, izolasyon ve makine desteği ihtiyaçlarını tek noktadan planlıyoruz.",
  trustBadges: ["20+ Hizmet Kalemi", "Geniş Saha Ağı", "Doğrudan Operasyon Hattı"],
  services: [
    "Temel Kazısı",
    "Bina Yıkım ve Beton Kırım",
    "Arazi Tesviye ve Dolgu",
    "Altyapı ve Kanal Kazısı",
    "Moloz ve Hafriyat Nakliyesi",
    "Kaya Kırma Çalışması",
    "Çatı Su Yalıtımı",
    "Teras Su Yalıtımı",
    "Balkon Su Yalıtımı",
    "Temel Bohçalama",
    "Dış Cephe Mantolama",
    "Epoksi Zemin Kaplama",
    "Enjeksiyon ve Çatlak Onarımı",
    "Paletli Ekskavatör Kiralama",
    "Beko Loder Kiralama",
    "Bobcat Kiralama",
    "Silindir Sıkıştırma",
    "Özel Saha Hazırlığı",
    "Şantiye Yol Açma",
    "İstinat Duvarı Zemin Hazırlığı",
  ],
  machines: [
    "30 Ton Paletli Ekskavatör",
    "22 Ton Paletli Ekskavatör",
    "14 Ton Lastikli Ekskavatör",
    "8 Ton Mini Ekskavatör",
    "3.5 Ton Mini Ekskavatör",
    "Beko Loder (4x4)",
    "Kompakt Bobcat Yükleyici",
    "Lastikli Yükleyici (Loder)",
    "12 Ton Toprak Silindiri",
    "3 Ton Asfalt Silindiri",
    "Hidrolik Kırıcı (Büyük)",
    "Hidrolik Kırıcı (Mini)",
    "Damperli Kamyon (8x4)",
    "Damperli Kamyon (6x4)",
    "Lowbed Makine Taşıyıcı",
    "Teleskopik Yükleyici (Telehandler)",
    "14 m Makaslı Platform",
    "18 m Eklemli Manlift",
    "Dizel Forklift (5 Ton)",
    "Plaka Kompaktör",
  ],
  coverageAreas: [
    "Yenimahalle",
    "Çankaya",
    "Etimesgut",
    "Sincan",
    "Gölbaşı",
    "Keçiören",
    "Mamak",
    "Altındağ",
    "Pursaklar",
    "Kahramankazan",
    "Akyurt",
    "Çubuk",
    "Elmadağ",
    "Polatlı",
    "Temelli",
    "İvedik OSB",
    "Ostim",
    "Başkent OSB",
    "Sincan OSB",
    "Anadolu OSB",
  ],
  hasFreeSurvey: false,
};

const DIS_KLINIGI_FULL_CONFIG = {
  schemaVersion: 1,
  sector: "dis_klinigi",
  businessName: "Berrak Ağız ve Diş Sağlığı Kliniği",
  tagline:
    "Nevşehir Merkez’de genel diş muayenesi, koruyucu bakım, estetik diş hekimliği ve implant planlaması.",
  city: "Nevşehir",
  district: "Merkez",
  phone: "0552 340 50 50",
  whatsappPhone: "0552 340 50 50",
  email: "randevu@berrakdis-ornek.com.tr",
  address: "Yeni Mahalle Milli İrade Caddesi No: 36/A, Merkez / Nevşehir",
  workingHours: "Pazartesi – Cumartesi · 09:00 – 19:00",
  primaryColor: "#0E9496",
  accentColor: "#38BDF8",
  aboutText:
    "Berrak Ağız ve Diş Sağlığı Kliniği olarak Nevşehir Merkez’de aydınlık, ferah ve sakin bir ortamda randevulu muayene ve tedavi planlaması sunuyoruz.\nİlk görüşmede şikâyetinizi dinleyip tüm seçenekleri sade bir dille paylaşarak kendi hızınızda karar vermenizi önemsiyoruz.",
  trustBadges: [
    "Randevulu Muayene",
    "Aydınlık ve Ferah Ortam",
    "Açık Tedavi Planlaması",
    "Merkezi Ulaşım",
  ],
  services: [
    "Genel Diş Muayenesi",
    "Diş Taşı Temizliği",
    "Kompozit Dolgu",
    "Kanal Tedavisi",
    "Diş Beyazlatma",
    "Zirkonyum Kaplama",
    "Şeffaf Plak Ortodonti",
    "Dental İmplant",
    "20’lik Diş Çekimi",
    "Çocuk Diş Muayenesi",
  ],
  people: [
    { name: "Dt. Ece Karahan", title: "Diş Hekimi" },
    { name: "Dt. Kerem Yalçın", title: "Diş Hekimi" },
    { name: "Sude Demir", title: "Klinik Koordinatörü" },
  ],
};

const DIS_KLINIGI_MINIMAL_CONFIG = {
  schemaVersion: 1,
  sector: "dis_klinigi",
  businessName: "Mavi İnci Diş Muayenehanesi",
  tagline: "Konya’da düzenli diş kontrolü ve temel ağız sağlığı muayeneleri.",
  city: "Konya",
  phone: "0534 420 42 80",
  primaryColor: "#0284C7",
  accentColor: "#0EA5E9",
  services: ["Diş Muayenesi ve Çürük Tedavisi"],
};

const DIS_KLINIGI_EDGECASES_CONFIG = {
  schemaVersion: 1,
  sector: "dis_klinigi",
  businessName:
    "Anadolu Ağız Diş ve Çene Sağlığı Polikliniği Estetik Diş Hekimliği ve İmplant Merkezi Ltd. Şti.",
  tagline:
    "Ankara Çankaya’da koruyucu diş hekimliğinden implant, ortodonti ve çocuk diş sağlığına kadar kapsamlı ağız ve diş sağlığı uygulamaları.",
  city: "Ankara",
  district: "Çankaya",
  phone: "+90 532 610 06 55",
  whatsappPhone: "+90 532 610 06 55",
  email: "bilgi@anadoludis-ornek.com.tr",
  address: "Çukurambar Mahallesi Muhsin Yazıcıoğlu Caddesi No: 54 Kat: 2, Çankaya / Ankara",
  workingHours: "Pazartesi – Cumartesi · 08:30 – 20:00",
  primaryColor: "#0F172A",
  accentColor: "#0EA5E9",
  aboutText:
    "Ankara Çankaya’da koruyucu bakım, estetik diş hekimliği, cerrahi işlemler ve çocuk diş hekimliği alanlarında randevulu hizmet veriyoruz.",
  trustBadges: ["Çok Yönlü Planlama", "Merkezi Konum", "Randevulu Kabul"],
  services: [
    "Genel Diş Muayenesi",
    "Diş Taşı Temizliği ve Polisaj",
    "Kompozit Dolgu",
    "Çürük Tedavisi",
    "Kanal Tedavisi (Endodonti)",
    "Diş Eti Tedavisi",
    "Gece Plağı ve Bruksizm",
    "Panoramik Röntgen",
    "Diş Beyazlatma",
    "Zirkonyum Kaplama",
    "Porselen Lamina (Yaprak Porselen)",
    "Gülüş Tasarımı",
    "Estetik Bonding",
    "Şeffaf Plak ve Ortodonti",
    "Dental İmplant",
    "All-on-Four Sabit Protez",
    "Gömülü 20’lik Diş Çekimi",
    "Çocuk Diş Muayenesi (Pedodonti)",
    "Süt Dişi Tedavisi",
    "Fissür Örtücü ve Yer Tutucu",
  ],
  people: [
    { name: "Dt. Selin Kaya", title: "Diş Hekimi" },
    { name: "Dt. Emre Yıldırım", title: "Diş Hekimi" },
    { name: "Dt. Zeynep Arslan", title: "Ortodonti" },
    { name: "Dt. Burak Özdemir", title: "Ağız ve Çene Cerrahisi" },
    { name: "Dt. Melis Çelik", title: "Çocuk Diş Hekimliği" },
    { name: "Dt. Hakan Aydın", title: "Protetik Diş Tedavisi" },
    { name: "Ayşe Yılmaz" },
    { name: "Deniz Koç" },
  ],
};

const DIS_KLINIGI_LIGHT_BRAND_CONFIG = {
  schemaVersion: 1,
  sector: "dis_klinigi",
  businessName: "Güneş Gülüş Diş Kliniği",
  tagline:
    "İzmir Karşıyaka’da diş beyazlatma, porselen lamina, şeffaf plak ve koruyucu ağız bakımı.",
  city: "İzmir",
  district: "Karşıyaka",
  phone: "0542 350 35 66",
  whatsappPhone: "0542 350 35 66",
  email: "iletisim@gunesgulus-ornek.com.tr",
  address: "Bostanlı Mahallesi Hasan Ali Yücel Bulvarı No: 72 Kat: 1, Karşıyaka / İzmir",
  workingHours: "Pazartesi – Cumartesi · 09:30 – 19:00",
  primaryColor: "#FEF08A",
  accentColor: "#BAE6FD",
  aboutText:
    "Bostanlı’da gün ışığı alan ferah kliniğimizde estetik ve koruyucu diş hekimliği uygulamalarını sakin bir randevu düzeniyle planlıyoruz.",
  trustBadges: ["Ferah Klinik Ortamı", "Randevulu Çalışma"],
  services: [
    "Diş Beyazlatma",
    "Porselen Lamina",
    "Zirkonyum Kaplama",
    "Gülüş Tasarımı",
    "Şeffaf Plak",
    "Diş Taşı Temizliği",
    "Genel Diş Muayenesi",
  ],
  people: [
    { name: "Dt. İpek Şahin", title: "Diş Hekimi" },
    { name: "Dt. Onur Aktaş", title: "Diş Hekimi" },
  ],
};

const UNKNOWN_SECTOR_UNIMPLEMENTED_CONFIG = {
  schemaVersion: 1,
  sector: "bilinmeyen_sektor_ornek",
  businessName: "Örnek Bilinmeyen Sektör A.Ş.",
  tagline: "Sistemde tanımlı olmayan sektör doğrulama örneği.",
  city: "Nevşehir",
  phone: "0532 000 00 00",
  primaryColor: "#0F766E",
  accentColor: "#D97706",
};

const GAYRIMENKUL_KONUT_CONFIG = {
  schemaVersion: 1,
  sector: "gayrimenkul",
  businessName: "Kaya & Ortakları Gayrimenkul",
  tagline:
    "Çankaya ve çevresinde konut alım-satım, kiralama ve bölge odaklı gayrimenkul danışmanlığı.",
  city: "Ankara",
  district: "Çankaya",
  phone: "0532 410 06 10",
  whatsappPhone: "0532 410 06 10",
  email: "iletisim@kayaortaklari-ornek.com.tr",
  address: "Gaziosmanpaşa Mahallesi İran Caddesi No: 34/2, Çankaya / Ankara",
  workingHours: "Pazartesi – Cumartesi · 09:30 – 19:00",
  primaryColor: "#243B35",
  accentColor: "#9A6F3B",
  aboutText:
    "Çankaya’nın farklı mahallelerindeki konut stokunu sokak düzeyinde takip ederek alıcı, satıcı ve mülk sahiplerine sakin, şeffaf bir süreç sunuyoruz.",
  trustBadges: ["Yerinde Gösterim", "Bölge Odaklı Portföy", "Tapu Süreç Takibi"],
  services: [
    "Konut Satış Danışmanlığı",
    "Konut Kiralama",
    "Yatırım Danışmanlığı",
    "Ticari ve Ofis Kiralama",
    "Tapu ve Devir Süreç Takibi",
    "Piyasa ve Emsal Araştırması",
  ],
  coverageAreas: [
    "Gaziosmanpaşa",
    "Çayyolu",
    "Ümitköy",
    "Oran",
    "Ayrancı",
    "Kavaklıdere",
    "Yıldız",
    "Beysukent",
  ],
  listings: [
    {
      title: "Gaziosmanpaşa’da Güney Cepheli, Geniş Balkonlu 3+1 Daire",
      detail: "Brüt 155 m², kapalı otoparklı, asansörlü ve gün ışığı alan yüksek giriş kat.",
      price: "9.450.000 TL",
    },
    {
      title: "Çayyolu Park Caddesi Yakını Site İçi 4+1 Aile Dairesi",
      detail: "Brüt 195 m², ebeveyn banyolu, giyinme odalı ve düzenli yeşil alan manzaralı.",
      price: "12.800.000 TL",
    },
    {
      title: "Ayrancı Hoşdere Aksında Yenilenmiş 2+1 Kiralık Daire",
      detail: "Net 92 m², kombili, toplu ulaşım ve yürüyüş akslarına yürüme mesafesinde.",
      price: "34.000 TL / Ay",
    },
    {
      title: "Oran Panora Çevresinde Teraslı 3+1 Dubleks Konut",
      detail: "Brüt 180 m², geniş üst teras, iki araçlık kapalı otopark ve sakin sokak konumu.",
      price: "11.200.000 TL",
    },
    {
      title: "Kavaklıdere Tunalı Yakını Butik Binada 2+1 Ofis / Konut",
      detail: "Net 105 m², yüksek tavanlı, yenilenmiş ıslak hacimler ve merkezi ulaşım imkânı.",
      price: "7.900.000 TL",
    },
    {
      title: "Ümitköy Müstakil Bahçeli, İki Katlı Taş Detaylı 5+1 Villa",
      detail:
        "340 m² arsa içinde, bağımsız girişli, kış bahçeli ve düzenli peyzajlı müstakil yapı.",
      price: "28.500.000 TL",
    },
    {
      title: "Yıldız Sancak Mahallesi’nde Ferah Köşe Konumlu 3+1 Daire",
      detail: "Brüt 140 m², iki cepheli, kapalı mutfaklı ve temiz teslim edilmeye hazır.",
      price: "6.750.000 TL",
    },
    {
      title:
        "Beysukent’te Geniş Bahçe Kullanımlı, Doğa Manzaralı ve Güneş Alan 4+1 Bahçe Katı Konut",
      detail: "Net 165 m², bağımsız veranda çıkışı, yerden ısıtma ve sakin site yerleşimi.",
      price: "14.600.000 TL",
    },
  ],
};

const GAYRIMENKUL_ARSA_CONFIG = {
  schemaVersion: 1,
  sector: "gayrimenkul",
  businessName: "Kapadokya Arazi ve Arsa Danışmanlığı",
  tagline: "Ürgüp, Avanos ve Nevşehir çevresinde imarlı arsa, bağ-bahçe ve tarla portföyü.",
  city: "Nevşehir",
  district: "Ürgüp",
  phone: "0541 340 50 18",
  whatsappPhone: "0541 340 50 18",
  email: "bilgi@kapadokyaarazi-ornek.com.tr",
  address: "Cumhuriyet Meydanı Kayseri Caddesi No: 14, Ürgüp / Nevşehir",
  workingHours: "Pazartesi – Cumartesi · 09:00 – 18:30",
  primaryColor: "#3F4A3C",
  accentColor: "#B47B38",
  aboutText:
    "Nevşehir ve ilçelerinde kadastro, imar durumu ve arazi sınırlarını yerinde inceleyerek alıcı ve mülk sahiplerine açık bilgi veriyoruz.",
  trustBadges: ["Yerinde Parsel Gösterimi", "Müstakil Tapu Odaklı"],
  services: [
    "İmarlı Arsa Satış Danışmanlığı",
    "Tarla ve Bağ Arazisi",
    "Kat Karşılığı Arsa Görüşmeleri",
    "Hobi Bahçesi ve Parsel Danışmanlığı",
    "Tapu ve Süreç Takibi",
  ],
  coverageAreas: ["Ürgüp", "Mustafapaşa", "Avanos", "Ortahisar", "Uçhisar", "Nevşehir Merkez"],
  listings: [
    {
      title: "Ürgüp Mustafapaşa Yoluna Cepheli 1.250 m² Konut İmarlı Arsa",
      detail: "Müstakil tapulu, elektrik ve su altyapısına yakın, düz zeminli köşe parsel.",
    },
    {
      title: "Avanos Çevresinde Kadastro Yollu 4.800 m² Bağ ve Tarla Arazisi",
      detail: "Araçla doğrudan ulaşılabilir, açık vadi manzaralı ve düzenli sınırlı tarım arazisi.",
    },
    {
      title: "Ortahisar Girişinde Ticari ve Konut Gelişim Aksında 920 m² Arsa",
      detail: "Ana ulaşım hattına yakın, yerinde gösterime hazır tek tapulu parsel.",
    },
  ],
};

const GAYRIMENKUL_MINIMAL_CONFIG = {
  schemaVersion: 1,
  sector: "gayrimenkul",
  businessName: "Sade Emlak Ofisi",
  tagline: "Konya’da konut ve iş yeri alım-satım ile kiralama süreçlerinde yerel destek.",
  city: "Konya",
  phone: "0533 420 42 90",
  primaryColor: "#1E2F42",
  accentColor: "#A37B4C",
  services: ["Konut ve İş Yeri Danışmanlığı"],
  coverageAreas: ["Konya Merkez"],
};

const GAYRIMENKUL_LIGHT_BRAND_CONFIG = {
  schemaVersion: 1,
  sector: "gayrimenkul",
  businessName: "Ege Kıyı Yazlık ve Müstakil Gayrimenkul",
  tagline:
    "Urla ve yarımadada taş ev, yazlık, müstakil bahçeli konut ve sezonluk kiralama danışmanlığı.",
  city: "İzmir",
  district: "Urla",
  phone: "0542 350 35 77",
  whatsappPhone: "0542 350 35 77",
  email: "merhaba@egekiyi-ornek.com.tr",
  address: "İskele Mahallesi Mithatpaşa Caddesi No: 28, Urla / İzmir",
  workingHours: "Pazartesi – Pazar · 10:00 – 19:00",
  primaryColor: "#F3E3A2",
  accentColor: "#D6C29F",
  aboutText:
    "Urla ve çevre koylarında dört mevsim yaşamaya elverişli taş evler, müstakil bahçeli konutlar ve yazlık seçenekler üzerine çalışıyoruz.",
  trustBadges: ["Yarımada Bölge Bilgisi", "Randevulu Yer Gösterimi"],
  services: [
    "Yazlık ve Villa Satışı",
    "Müstakil Ev Danışmanlığı",
    "Sezonluk Kiralama",
    "Bağ Evi ve Taş Ev Portföyü",
  ],
  coverageAreas: [
    "Urla İskele",
    "Çeşmealtı",
    "Kekliktepe",
    "Zeytinalanı",
    "Güzelbahçe",
    "Seferihisar",
  ],
  listings: [
    {
      title: "Urla İskele’de Zeytin Ağaçlı Bahçeye Sahip, Taş İşçilikli 3+1 Müstakil Yazlık",
      detail: "420 m² bahçe içinde, geniş taş veranda, yerden ısıtma ve yürüyerek sahile ulaşım.",
      price: "19.800.000 TL",
    },
    {
      title: "Kekliktepe’de Tek Katlı, Geniş Pergolalı ve Sakin Sokakta 4+1 Bahçeli Ev",
      detail: "Net 175 m² kapalı alan, müstakil giriş ve gün boyu doğal ışık alan cephe.",
    },
  ],
};

const GAYRIMENKUL_EDGECASES_CONFIG = {
  schemaVersion: 1,
  sector: "gayrimenkul",
  businessName:
    "Anadolu Marmara Kurumsal Konut, Ticari İş Yeri Kiralama ve Gayrimenkul Portföy Danışmanlığı Ofisi",
  tagline:
    "İstanbul’un farklı ilçelerinde konut ve iş yeri kiralama, portföy yönetimi ve danışmanlık.",
  city: "İstanbul",
  district: "Kadıköy",
  phone: "0535 212 34 88",
  whatsappPhone: "0535 212 34 88",
  email: "destek@anadolumarmara-ornek.com.tr",
  address: "Caferağa Mahallesi Moda Caddesi No: 90 Kat: 2, Kadıköy / İstanbul",
  workingHours: "Pazartesi – Cumartesi · 09:00 – 19:30",
  primaryColor: "#141414",
  accentColor: "#C59B5F",
  aboutText:
    "Anadolu Yakası’nda kiracı ve mülk sahibi buluşmalarını düzenli, açık ve takip edilebilir bir takvimle yürütüyoruz.",
  trustBadges: ["Kiralama Odaklı", "Düzenli Süreç Takibi", "Anadolu Yakası"],
  services: [
    "Konut Kiralama",
    "Kiralık Daire Portföyü",
    "Ticari ve Dükkan Kiralama",
    "Ofis ve Plaza Kiralama",
    "Mülk ve Kira Yönetimi",
    "Kiracı Takip Hizmeti",
    "Depo ve Sanayi Alanı Kiralama",
    "Konut Satış Danışmanlığı",
    "Proje Satış Danışmanlığı",
    "Kentsel Dönüşüm Danışmanlığı",
    "Yatırım Danışmanlığı",
    "Piyasa Araştırması",
    "Tapu ve Devir Takibi",
    "Kat Karşılığı Arsa Görüşmeleri",
    "İmarlı Arsa Danışmanlığı",
    "Tarla ve Bahçe Portföyü",
    "Yazlık Kiralama",
    "Villa Danışmanlığı",
    "Yabancı Alıcı Danışmanlığı",
    "Özel Portföy Araştırması",
  ],
  coverageAreas: [
    "Moda",
    "Caddebostan",
    "Suadiye",
    "Erenköy",
    "Göztepe",
    "Fenerbahçe",
    "Kozyatağı",
    "Acıbadem",
    "Bostancı",
    "Ataşehir",
    "Üsküdar",
    "Kuzguncuk",
    "Çengelköy",
    "Beykoz",
    "Maltepe",
    "Kartal",
    "Pendik",
    "Ümraniye",
    "Çekmeköy",
    "Şile",
  ],
  listings: [
    {
      title: "Moda’da Yenilenmiş, Yüksek Tavanlı ve Balkonlu 2+1 Kiralık Daire",
      detail: "Net 88 m², doğalgaz kombili, sakin ara sokakta ve hemen taşınmaya uygun.",
      price: "48.000 TL / Ay",
    },
  ],
};

const URETIM_GIDA_FULL_CONFIG = {
  schemaVersion: 1,
  sector: "uretim_ihracat",
  businessName: "İç Anadolu Doğal Gıda ve Tarım Ürünleri A.Ş.",
  tagline:
    "Gaziantep çıkışlı kuruyemiş, soğuk sıkım bitkisel yağ ve paketli bakliyat gruplarında toptan üretim ve ihracat tedariği.",
  taglineEn:
    "Wholesale food processing and export supply of Anatolian nuts, cold-pressed oils, and packed pulses from Gaziantep.",
  city: "Gaziantep",
  district: "Şehitkamil",
  phone: "0342 360 40 50",
  whatsappPhone: "0532 460 40 50",
  email: "export@icanadoludogalgida-ornek.com.tr",
  address: "4. Organize Sanayi Bölgesi 83412 Nolu Cadde No: 14, Şehitkamil / Gaziantep",
  workingHours: "Pazartesi – Cuma · 08:30 – 18:00 (GMT+3)",
  primaryColor: "#1B4332",
  accentColor: "#0F766E",
  aboutText:
    "İç Anadolu Doğal Gıda olarak Gaziantep tesisimizde seçme, kavurma, eleme ve ihracata uygun ambalajlama süreçlerini tek çatı altında yürütüyoruz.\nDökme çuval, vakumlu endüstriyel ambalaj ve perakende paket seçenekleriyle yurt içi ve yurt dışı toptan alıcılara düzenli sevkiyat sağlıyoruz.",
  aboutTextEn:
    "At İç Anadolu Doğal Gıda, we handle sorting, roasting, grading, and export-ready packaging under one roof at our Gaziantep facility.\nWe supply bulk sacks, vacuum-sealed industrial packs, and retail-ready formats for wholesale buyers in Europe, the Gulf, and Asia.",
  trustBadges: [
    "İhracat Ambalaj ve Etiket Desteği",
    "Özel Markalı (Private Label) Dolum",
    "Parti Bazlı İzlenebilirlik",
  ],
  capacitySummary: "Aylık 420 ton işleme, eleme ve vakumlu ambalajlama kapasitesi.",
  products: [
    "Kavrulmuş Antep Fıstığı (Dökme & Vakumlu)",
    "Natürel Sızma Zeytinyağı (Teneke & Cam Şişe)",
    "Kırmızı Mercimek ve İri Pilavlık Bulgur",
    "Doğal Çiğ İç Fındık (11–13 mm Kalibre)",
    "Kuru Kayısı ve Güneş Kurusu İncir",
    "Susam Tahini ve Üzüm Pekmezi (Endüstriyel Kova)",
  ],
  capabilities: [
    "Optik Renk ve Boyut Ayıklama",
    "Azot Gazlı Vakumlu Ambalajlama",
    "Özel Markalı (Private Label) Paketleme",
    "Sıcak Hava Kontrollü Kavurma Hattı",
    "Euro Palet ve Konteyner Yükleme Planlaması",
    "Çok Dilli İhracat Etiket Hazırlığı",
  ],
  certificates: ["ISO 22000", "BRCGS Food Safety", "HACCP", "Helal Gıda Belgesi"],
  exportCountries: [
    "Almanya",
    "Hollanda",
    "Birleşik Krallık",
    "Fransa",
    "Belçika",
    "Birleşik Arap Emirlikleri",
    "Suudi Arabistan",
    "Katar",
    "Japonya",
    "Körfez Serbest Bölge",
  ],
};

const URETIM_METAL_20_CONFIG = {
  schemaVersion: 1,
  sector: "uretim_ihracat",
  businessName:
    "Marmara Hassas CNC Talaşlı İmalat, Paslanmaz Bağlantı Elemanları ve Endüstriyel Makine Parçaları San. Tic. A.Ş.",
  tagline:
    "Teknik resme göre CNC torna, 5 eksen freze ve paslanmaz çelik makine bileşenleri seri imalatı.",
  taglineEn:
    "Drawing-based CNC turning, 5-axis milling, and stainless steel industrial components for European and global OEM buyers.",
  city: "Bursa",
  district: "Nilüfer",
  phone: "+90 224 411 28 60",
  whatsappPhone: "+90 533 411 28 60",
  email: "rfq@marmarahassascnc-ornek.com.tr",
  address: "Nilüfer Organize Sanayi Bölgesi (NOSAB) 114. Sokak No: 22, Nilüfer / Bursa",
  workingHours: "Pazartesi – Cumartesi · 08:00 – 18:30",
  primaryColor: "#111827",
  accentColor: "#2563EB",
  aboutText:
    "Bursa NOSAB üretim tesisimizde otomotiv yan sanayi, tarım makineleri ve proses ekipmanları için teknik çizime uygun seri parça imalatı gerçekleştiriyoruz.",
  aboutTextEn:
    "From our Bursa NOSAB plant, we machine serial metal components to technical drawings for industrial machinery, hydraulics, and process equipment manufacturers.",
  capacitySummary: "18 CNC tezgâh ile aylık 65.000+ hassas işlenmiş parça üretim kapasitesi.",
  products: [
    "Paslanmaz Çelik Hidrolik Flanş (AISI 316L)",
    "CNC Torna Tahrik Mili ve Burç Grubu",
    "Alüminyum 6082-T6 Gövde Bloğu",
    "Yüksek Basınçlı Vana Gövdesi",
    "Hassas Dişli Kutusu Kapağı",
    "Endüstriyel Konveyör Rulo Mili",
    "Özel Ölçü Somun ve Saplama Seti",
    "Pnömatik Silindir Uç Kapağı",
    "Lazer Kesim Çelik Şasi Braketi",
    "Kaynaklı Paslanmaz Manifold Grubu",
    "Tarım Makinesi Şaft Kavrama Parçası",
    "Pompa Çarkı ve Sızdırmazlık Halkası",
    "Isıl İşlemli Pim ve Yataklama Burcu",
    "Alüminyum Soğutucu Kanat Bloğu",
    "Paslanmaz Gıda Hattı Kelepçesi",
    "Özel Bağlantı Plakası ve Konsol",
    "Boru Büküm ve Flanşlı Dirsek Grubu",
    "Ağır Hizmet Menteşe ve Kilit Gövdesi",
    "Otomasyon Robot Tutucu Adaptörü",
    "Modüler Makine Ayak ve Tesviye Takımı",
  ],
  capabilities: [
    "5 Eksen CNC Dik İşleme",
    "Kayar Otomat Seri Tornalama",
    "CMM 3 Boyutlu Ölçüm Kontrolü",
    "Fiber Lazer Sac Kesim",
    "TIG ve Robotik MIG Kaynak",
    "CNC Abkant Büküm",
    "Eloksal ve Çinko Kaplama Organizasyonu",
    "İndüksiyon ve Vakum Isıl İşlem",
    "Ultrasonik Parça Yıkama",
    "İhracat Sandıklama ve VCI Koruma",
    "Teknik Resim Üretilebilirlik İncelemesi",
    "Prototip ve Küçük Parti Üretimi",
    "Seri Üretim ve Barkodlu Paketleme",
    "Malzeme Sertifikası (EN 10204 3.1) Takibi",
  ],
  certificates: ["ISO 9001", "ISO 3834-2", "EN 1090", "CE"],
  exportCountries: [
    "Almanya",
    "İtalya",
    "Fransa",
    "Hollanda",
    "Avusturya",
    "İsviçre",
    "Polonya",
    "İspanya",
    "Belçika",
    "Çekya",
    "İsveç",
    "Danimarka",
    "Norveç",
    "Birleşik Krallık",
    "Romanya",
    "Macaristan",
    "ABD",
    "Kanada",
    "Birleşik Arap Emirlikleri",
    "Suudi Arabistan",
  ],
};

const URETIM_MOBILYA_MINIMAL_CONFIG = {
  schemaVersion: 1,
  sector: "uretim_ihracat",
  businessName: "İnegöl Çınar Ahşap Mobilya Atölyesi",
  tagline: "Masif meşe ve kayın yemek masası, sandalye ve otel mobilyaları seri üretimi.",
  city: "Bursa",
  phone: "0224 715 30 40",
  email: "siparis@cinarahsap-ornek.com.tr",
  primaryColor: "#334155",
  accentColor: "#64748B",
  aboutText:
    "İnegöl’de masif ahşap yemek odası ve proje bazlı otel-restoran mobilyaları üretiyoruz.",
  products: [
    "Masif Meşe Yemek Masası Serisi",
    "Kumaş Döşemeli Kayın Sandalye",
    "Proje Bazlı Otel Oda Başlığı ve Komodin",
  ],
};

const URETIM_LIGHT_BRAND_CONFIG = {
  schemaVersion: 1,
  sector: "uretim_ihracat",
  businessName: "Ege Dokuma Ev Tekstili ve Kumaş İhracat Ltd. Şti.",
  tagline:
    "Denizli’de pamuklu havlu, bornoz ve otel tekstili gruplarında doğrudan fabrika üretimi.",
  taglineEn:
    "Direct mill production of combed cotton towels, bathrobes, and hospitality linens in Denizli.",
  city: "Denizli",
  district: "Honaz",
  phone: "0258 269 20 20",
  whatsappPhone: "0535 269 20 20",
  email: "sales@egedokuma-ornek.com.tr",
  address: "Denizli Organize Sanayi Bölgesi 2. Kısım Turan Bahadır Cad. No: 8, Honaz / Denizli",
  workingHours: "Pazartesi – Cuma · 08:30 – 18:00",
  primaryColor: "#FEF08A",
  accentColor: "#BAE6FD",
  aboutText:
    "Denizli Honaz’daki dokuma ve konfeksiyon hattımızda Avrupa otel zincirleri ve ev tekstili markaları için yüksek gramajlı pamuklu ürünler üretiyoruz.",
  aboutTextEn:
    "At our weaving and cut-and-sew facility in Honaz, Denizli, we manufacture heavyweight cotton towels and linens for European hospitality groups and retail brands.",
  capacitySummary: "Aylık 90 ton havlu dokuma ve 45.000 adet konfeksiyon dikim kapasitesi.",
  products: [
    "Penye Pamuk Otel Havlusu (550–650 GSM)",
    "Şal Yaka ve Kapüşonlu Pamuklu Bornoz",
    "Saten Dokuma Nevresim ve Yastık Kılıfı",
    "Organik Pamuk Peştemal ve Plaj Havlusu",
    "Jakarlı El ve Banyo Havlu Seti",
  ],
  capabilities: [
    "Jakar ve Armürlü Havlu Dokuma",
    "Reaktif Boya ve Yıkama Terbiyesi",
    "Nakış, Etiket ve Özel Kutu Paketleme",
    "Otel Grubu Özel Gramaj Üretimi",
  ],
  certificates: ["OEKO-TEX Standard 100", "GOTS", "BSCI"],
  exportCountries: ["Almanya", "Birleşik Krallık", "Fransa", "Hollanda", "İspanya", "İsveç", "ABD"],
};

const URETIM_MINIMAL_PHONE_ONLY_CONFIG = {
  schemaVersion: 1,
  sector: "uretim_ihracat",
  businessName: "Yalın Ambalaj Kutu Üretim",
  tagline: "Oluklu mukavva ihracat kolisi ve özel kesim ambalaj üretimi.",
  city: "Konya",
  phone: "0332 239 42 10",
  primaryColor: "#1E3A5F",
  accentColor: "#0F766E",
  products: ["Çift Oluklu İhracat Kolisi"],
};

const ETICARET_FULL_CONFIG = {
  schemaVersion: 1,
  sector: "e_ticaret",
  businessName: "Güz İzi Doğal Bakım & Sabun Atölyesi",
  tagline:
    "İzmir Urla’da küçük partilerle hazırlanan soğuk işlem zeytinyağlı sabunlar, uçucu yağlar ve günlük bakım ürünleri.",
  city: "İzmir",
  district: "Urla",
  phone: "0542 350 31 31",
  whatsappPhone: "0542 350 31 31",
  email: "siparis@guzizi-ornek.com.tr",
  address: "Sanat Sokağı Zafer Caddesi No: 22/A, Urla / İzmir",
  workingHours: "Salı – Pazar · 10:00 – 19:00",
  primaryColor: "#1B4332",
  accentColor: "#C86D3B",
  deliveryInfo:
    "Siparişler hafta içi özenle paketlenip kargoya veya Urla mağaza teslimine hazırlanır.",
  aboutText:
    "Güz İzi olarak Urla’daki atölyemizde zeytinyağı, defne ve yöresel bitki özleriyle sade içerikli sabun ve günlük bakım ürünleri üretiyoruz.\nMağazamızdan elden teslim alabilir veya seçtiğiniz ürünleri WhatsApp üzerinden doğrudan sipariş verebilirsiniz.",
  trustBadges: ["Küçük Parti Üretim", "Urla Mağazadan Teslim", "Sade İçerik Listesi"],
  categories: [
    "Soğuk İşlem Sabunlar",
    "Uçucu Yağlar",
    "El & Dudak Bakımı",
    "Banyo Tuzları",
    "Oda & Kumaş Kokuları",
    "Hediye Kutuları",
  ],
  products: [
    {
      name: "Soğuk Sıkım Zeytinyağlı Defne Sabunu (120 g)",
      detail: "Klasik kalıp, yoğun köpüklü ve sade içerikli günlük temizlik sabunu.",
      price: "195 ₺",
    },
    {
      name: "Lavanta & Biberiye Uçucu Yağı (20 ml)",
      detail: "Amber cam damlalıklı şişede, buhurdanlık ve bakım karışımlarına uygun.",
      price: "340 ₺",
    },
    {
      name: "Shea Yağlı Yoğun El Kremi (75 ml)",
      detail: "Alüminyum tüpte, çabuk emilen günlük el bakım kremi.",
      price: "285 ₺",
    },
    {
      name: "Isırgan Otu & Kil Saç Sabunu",
      detail: "Seyahat ve günlük kullanım için katı kalıp şampuan alternatifi.",
      price: "220 ₺",
    },
    {
      name: "Bergamot & Sedir Oda Spreyi (200 ml)",
      detail: "Cam sprey şişede taze narenciye ve odunsu notalar.",
      price: "410 ₺",
    },
    {
      name: "Mineral Banyo Tuzu — Okaliptüs (450 g)",
      detail: "Yeniden kullanılabilir cam kavanozda aromatik banyo tuzu.",
      price: "365 ₺",
    },
    {
      name: "Üçlü Klasik Sabun Hediye Kutusu",
      detail: "Kraft kutuda seçeceğiniz üç adet 120 g doğal sabun ve keten kese.",
      price: "690 ₺",
    },
    {
      name: "Kış Bakım Seti (El Kremi + Dudak Balmı + Sabun)",
      detail: "Kuru havalar için hazırlanan üçlü günlük bakım kutusu.",
      price: "1.150 ₺",
    },
  ],
};

const ETICARET_PARTIAL_PRICE_CONFIG = {
  schemaVersion: 1,
  sector: "e_ticaret",
  businessName: "Demirtaş Oto Yedek Parça & Aksesuar",
  tagline:
    "Kayseri’de binek ve hafif ticari araçlar için bakım filtreleri, fren grubu ve elektrik aksamı tedariki.",
  city: "Kayseri",
  district: "Kocasinan",
  phone: "0533 380 32 32",
  whatsappPhone: "0533 380 32 32",
  email: "parca@demirtasoto-ornek.com.tr",
  address: "Yeni Sanayi Mahallesi 4. Cadde No: 74, Kocasinan / Kayseri",
  workingHours: "Pazartesi – Cumartesi · 08:30 – 18:30",
  primaryColor: "#1E3A8A",
  accentColor: "#D97706",
  deliveryInfo: "Şasi numarasıyla uyumluluk kontrolü sonrası mağaza teslimi veya anlaşmalı kargo.",
  aboutText:
    "Kocasinan Yeni Sanayi’deki mağazamızda binek ve hafif ticari araçların periyodik bakım ve mekanik parça ihtiyaçları için doğrudan destek veriyoruz.",
  trustBadges: ["Şasi No ile Parça Teyidi", "Sanayiden Elden Teslim"],
  categories: [
    "Periyodik Bakım Filtreleri",
    "Fren Diski & Balata",
    "Aydınlatma & Ampul",
    "Silecek & Cam Bakımı",
    "Motor Yağları",
    "Akü & Elektrik Aksamı",
  ],
  products: [
    {
      name: "4’lü Periyodik Bakım Filtre Seti",
      detail: "Yağ, hava, polen ve yakıt filtresi — araç modeline göre hazırlanır.",
      price: "1.450 ₺",
    },
    {
      name: "Ön Fren Balata Takımı (Binek Grubu)",
      detail: "Şasi numarası paylaşımında araca birebir uyumlu takım verilir.",
      price: "1.180 ₺",
    },
    {
      name: "5W-30 Tam Sentetik Motor Yağı (4 Litre)",
      detail: "Güncel üretim tarihli kapalı ambalaj.",
      price: "1.690 ₺",
    },
    {
      name: "Orijinal / Eşdeğer Triger Kayış & Devirdaim Seti",
      detail: "Motor kodu ve şasi numarasına göre fiyatlandırılır.",
    },
    {
      name: "Araç Modeline Özel LED Far Ampul Takımı",
      detail: "Duy tipine göre (H4, H7, H11) güncel stok ve fiyat bilgisi verilir.",
    },
  ],
};

const ETICARET_CATEGORIES_ONLY_CONFIG = {
  schemaVersion: 1,
  sector: "e_ticaret",
  businessName: "Yalın Kumaş & Tuhafiye",
  tagline:
    "Konya’da günlük dikim, ev tekstili ve el işi projeleri için seçili kumaş ve tuhafiye çeşitleri.",
  city: "Konya",
  phone: "0535 420 33 33",
  primaryColor: "#5B2333",
  accentColor: "#D97706",
  categories: [
    "Pamuklu Poplin Kumaşlar",
    "Keten & Müslin Dokumalar",
    "Perdelik & Döşemelik Kumaş",
    "Dikiş İplikleri & Fermuar",
    "Düğme & Biye Çeşitleri",
    "Nakış & Örgü Malzemeleri",
  ],
};

const ETICARET_LIGHT_BRAND_CONFIG = {
  schemaVersion: 1,
  sector: "e_ticaret",
  businessName: "Sarı Liman Hediyelik & Seramik",
  tagline:
    "Antalya Kaleiçi yakınında el yapımı seramik kupalar, sofra objeleri ve kişiye özel hediye kutuları.",
  city: "Antalya",
  district: "Muratpaşa",
  phone: "0544 310 34 34",
  whatsappPhone: "0544 310 34 34",
  email: "merhaba@sariliman-ornek.com.tr",
  address: "Kılınçarslan Mahallesi Hesapçı Sokak No: 19, Muratpaşa / Antalya",
  workingHours: "Pazartesi – Pazar · 10:30 – 20:00",
  primaryColor: "#FEF08A",
  accentColor: "#BAE6FD",
  deliveryInfo:
    "Kırılmaya karşı çift kat koruyucu ambalaj ile mağaza teslimi veya kargo gönderimi.",
  aboutText:
    "Sarı Liman’da küçük atölyelerden seçilen seramik sofra parçalarını ve sade hediyelik objeleri bir araya getiriyoruz.",
  trustBadges: ["Koruyucu Hediye Paketi", "Mağazadan Teslim"],
  categories: [
    "Seramik Kupalar",
    "Kahve Fincanları",
    "Sofra & Sunum Tabakları",
    "Vazo & Mumluklar",
    "Hediye Kutuları",
  ],
  products: [
    {
      name: "Benekli Taş Seramik Kahve Kupası (280 ml)",
      detail: "Mat sırlı, elde şekillendirilmiş günlük kahve kupası.",
      price: "420 ₺",
    },
    {
      name: "İkili Espresso Fincan ve Tabak Takımı",
      detail: "Hediye kutulu, taş dokulu iki kişilik fincan seti.",
      price: "780 ₺",
    },
    {
      name: "Geniş Kenarlı Seramik Meyve & Salata Kâsesi",
      detail: "26 cm çapında el yapımı sofra kâsesi.",
      price: "940 ₺",
    },
    {
      name: "Kurumsal veya Özel Gün İçin Kişisel Seramik Hediye Seti",
      detail: "Adet ve parça seçimine göre hazırlanır.",
    },
  ],
};

const ETICARET_EDGECASES_CONFIG = {
  schemaVersion: 1,
  sector: "e_ticaret",
  businessName:
    "Anadolu Güneş İş Kıyafetleri, Güvenlik Ekipmanları ve Teknik Tekstil Tedarik Mağazası Ltd. Şti.",
  tagline:
    "Ankara Ostim’de şantiye, atölye, gıda ve hizmet ekipleri için dayanıklı iş kıyafetleri ve koruyucu ekipmanlar.",
  city: "Ankara",
  district: "Yenimahalle",
  phone: "+90 532 610 35 35",
  whatsappPhone: "+90 532 610 35 35",
  email: "satis@anadolugunesis-ornek.com.tr",
  address: "Ostim OSB 100. Yıl Bulvarı No: 112/C, Yenimahalle / Ankara",
  workingHours: "Pazartesi – Cumartesi · 08:00 – 18:30",
  primaryColor: "#0A0A0A",
  accentColor: "#EAB308",
  categories: [
    "İş Pantolonları",
    "Reflektörlü Yelekler",
    "İş Güvenliği Ayakkabıları",
    "Çelik Burunlu Botlar",
    "Polar & Softshell Montlar",
    "Aşçı & Mutfak Önlükleri",
    "Atölye Tulumları",
    "Koruyucu İş Eldivenleri",
    "Baret & Baş Koruyucular",
    "Koruyucu Gözlükler",
    "Kulak Koruyucular",
    "Toz Maskeleri",
    "Yağmurluk & Su Geçirmez Takımlar",
    "Kışlık Termal İçlikler",
    "Kısa Kollu Polo Tişörtler",
    "Saha Çantaları & Kemerler",
    "İlk Yardım Çantaları",
    "Uyarı Levhaları",
    "Tek Kullanımlık Bone & Galoş",
    "Kurumsal Baskılı İş Kıyafetleri",
  ],
  products: [
    {
      name: "Çok Cepli, Diz Takviyeli, Reflektör Şeritli Dört Mevsim Saha ve Atölye İş Pantolonu (S–3XL)",
      detail:
        "Yırtılmaya dayanıklı pamuk-polyester gabardin kumaş, çift dikişli cep yapısı ve farklı renk seçenekleri.",
      price: "1.290 ₺",
    },
  ],
};

const EGITIM_DIL_OKULU_CONFIG = {
  schemaVersion: 1,
  sector: "egitim",
  businessName: "Kuzey Işığı Yabancı Dil Okulu",
  tagline:
    "Çankaya’da çocuklar, gençler ve yetişkinler için konuşma odaklı yabancı dil programları.",
  city: "Ankara",
  district: "Çankaya",
  phone: "0532 410 06 41",
  whatsappPhone: "0532 410 06 41",
  email: "bilgi@kuzeyisigidil-ornek.com.tr",
  address: "Kavaklıdere Mahallesi Bestekâr Sokak No: 28 Kat: 3, Çankaya / Ankara",
  workingHours: "Pazartesi – Cumartesi · 09:00 – 20:30",
  primaryColor: "#1E4D40",
  accentColor: "#D97706",
  aboutText:
    "Kuzey Işığı Yabancı Dil Okulu’nda her yaş grubunun günlük yaşamda ve iş hayatında dili rahatça kullanabilmesi için düzenli, sade bir ders işleyişi sunuyoruz.\nBaşlamadan önce hedeflerinizi birlikte konuşuyor, size uygun programı ve ders düzenini netleştiriyoruz.",
  trustBadges: [
    "Konuşma Odaklı Programlar",
    "Yüz Yüze ve Çevrim İçi Seçenek",
    "Çocuk ve Yetişkin Grupları",
    "Doğrudan Eğitmen Görüşmesi",
  ],
  courses: [
    "Genel İngilizce",
    "İş İngilizcesi ve Sunum",
    "Almanca Konuşma Programı",
    "Çocuklar İçin İngilizce",
    "İspanyolca Başlangıç",
    "Sınavlara Hazırlık İngilizce",
  ],
  ageGroups: ["İlkokul Öğrencileri", "Ortaokul ve Lise", "Üniversite ve Yetişkinler"],
  lessonFormats: ["Yüz Yüze Sınıf Dersi", "Birebir Özel Ders", "Canlı Çevrim İçi Ders"],
  people: [
    { name: "Defne Şahin", title: "İngilizce Eğitmeni" },
    { name: "Çağrı Özdemir", title: "Almanca Eğitmeni" },
    { name: "İpek Gündoğdu", title: "Çocuk Programları Eğitmeni" },
    { name: "Kerem Arslan", title: "İspanyolca Eğitmeni" },
  ],
  hasTrialLesson: true,
};

const EGITIM_MUZIK_MINIMAL_CONFIG = {
  schemaVersion: 1,
  sector: "egitim",
  businessName: "Nota Müzik Atölyesi",
  tagline: "Eskişehir’de her yaştan katılımcı için birebir piyano dersleri.",
  city: "Eskişehir",
  phone: "0535 222 26 42",
  primaryColor: "#7C2D3B",
  accentColor: "#C88A3B",
  courses: ["Piyano Eğitimi"],
  hasTrialLesson: true,
};

const EGITIM_DERSHANE_20_KURS_CONFIG = {
  schemaVersion: 1,
  sector: "egitim",
  businessName:
    "Anadolu Bilim Kültür Fen Matematik ve Yabancı Dil Etüt Özel Öğretim Kursu Ltd. Şti.",
  tagline:
    "Kayseri Melikgazi’de okul derslerine destek, etüt takibi ve çok branşlı akademik hazırlık programları.",
  city: "Kayseri",
  district: "Melikgazi",
  phone: "+90 533 380 38 43",
  whatsappPhone: "+90 533 380 38 43",
  email: "kayit@anadolubilimkurs-ornek.com.tr",
  address: "Alpaslan Mahallesi Kızılırmak Caddesi No: 52, Melikgazi / Kayseri",
  workingHours: "Pazartesi – Pazar · 08:30 – 20:00",
  primaryColor: "#0F172A",
  accentColor: "#2563EB",
  aboutText:
    "Melikgazi’de ortaokul ve lise öğrencilerinin okul derslerini düzenli takip etmeleri için branş öğretmenleriyle planlı etüt ve konu çalışma programları yürütüyoruz.",
  trustBadges: ["Branş Öğretmenleri", "Düzenli Etüt Takibi", "Veli Bilgilendirme"],
  courses: [
    "Lise Matematik",
    "Geometri",
    "Fizik",
    "Kimya",
    "Biyoloji",
    "Türkçe ve Paragraf",
    "Türk Dili ve Edebiyatı",
    "Tarih",
    "Coğrafya",
    "Felsefe Grubu",
    "Ortaokul Matematik",
    "Fen Bilimleri",
    "Sosyal Bilgiler",
    "İngilizce Destek",
    "TYT Hazırlık",
    "AYT Sayısal",
    "AYT Eşit Ağırlık",
    "LGS Hazırlık",
    "Hızlı Okuma ve Anlama",
    "Ödev ve Etüt Takibi",
  ],
  ageGroups: ["5–8. Sınıf", "9–11. Sınıf", "12. Sınıf ve Mezun"],
  lessonFormats: ["Küçük Grup Dersi", "Birebir Takviye", "Hafta Sonu Etüt"],
  people: [
    { name: "Oğuzhan Çelik", title: "Matematik" },
    { name: "Şeyma Karataş", title: "Fizik" },
    { name: "İlker Aydın", title: "Kimya" },
    { name: "Gülşen Yılmaz", title: "Biyoloji" },
    { name: "Tuğba Demir", title: "Türkçe ve Edebiyat" },
    { name: "Mertcan Kaya", title: "Geometri" },
    { name: "Özgür Şimşek", title: "Tarih ve Coğrafya" },
    { name: "Büşra Aksoy" },
  ],
  hasTrialLesson: false,
};

const EGITIM_ACIK_RENK_CONFIG = {
  schemaVersion: 1,
  sector: "egitim",
  businessName: "Güneş Sanat ve Ritim Atölyesi",
  tagline:
    "İzmir Karşıyaka’da çocuklar ve yetişkinler için resim, seramik ve temel çizim atölyeleri.",
  city: "İzmir",
  district: "Karşıyaka",
  phone: "0542 350 35 44",
  whatsappPhone: "0542 350 35 44",
  email: "merhaba@gunessanat-ornek.com.tr",
  address: "Bostanlı Mahallesi Cengiz Kocatoros Sokak No: 16/A, Karşıyaka / İzmir",
  workingHours: "Salı – Pazar · 10:00 – 19:30",
  primaryColor: "#FEF08A",
  accentColor: "#BAE6FD",
  aboutText:
    "Bostanlı’da sakin ve aydınlık atölyemizde hem çocuklar hem yetişkinler için uygulamalı resim, suluboya ve seramik çalışmaları düzenliyoruz.",
  trustBadges: ["Uygulamalı Atölye", "Çocuk ve Yetişkin Programları"],
  courses: ["Suluboya ve Çizim Atölyesi", "Seramik Şekillendirme", "Çocuk Sanat Atölyesi"],
  ageGroups: ["Çocuklar", "Gençler", "Yetişkinler"],
  lessonFormats: ["Hafta İçi Atölye", "Hafta Sonu Atölye"],
  people: [
    { name: "Eylül Öztürk", title: "Resim ve Çizim" },
    { name: "Doruk Başaran", title: "Seramik Atölyesi" },
  ],
  hasTrialLesson: true,
};

const EGITIM_SURUCU_KURSU_CONFIG = {
  schemaVersion: 1,
  sector: "egitim",
  businessName: "Örnek Sürücü ve Trafik Eğitim Merkezi",
  tagline: "Nevşehir Merkez’de B sınıfı sürücü belgesi ve direksiyon geliştirme eğitimleri.",
  city: "Nevşehir",
  district: "Merkez",
  phone: "0541 384 50 45",
  primaryColor: "#1D4ED8",
  accentColor: "#EA580C",
  courses: ["B Sınıfı Otomatik", "B Sınıfı Manuel", "Direksiyon Geliştirme Dersi", "A2 Motosiklet"],
  lessonFormats: ["Teorik Sınıf Eğitimi", "Birebir Direksiyon Pratiği"],
  people: [{ name: "İbrahim Kılıç" }],
  hasTrialLesson: false,
};

const ETICARET_SPECIAL_CHARS_CONTACT_CONFIG = {
  ...ETICARET_FULL_CONFIG,
  businessName: "Çelik & Yılmaz \"Özel\" 'Şifa' Mağazası",
};

const DEMO_CONTACT_SAMPLE = { phone: "+905550001122" };

const DEMO_FIXTURES = {
  "tasimacilik-full-sample-0001": { status: 200, config: FULL_CONFIG },
  "tasimacilik-minimal-0002": { status: 200, config: MINIMAL_CONFIG },
  "tasimacilik-longname-0003": { status: 200, config: LONG_NAME_CONFIG },
  "tasimacilik-lightbrand-0004": { status: 200, config: LIGHT_BRAND_CONFIG },
  "tasimacilik-darkbrand-0005": { status: 200, config: DARK_BRAND_CONFIG },
  "yol-yardim-sample-0006": { status: 200, config: YOL_YARDIM_FULL_CONFIG },
  "demo-expired-sample-0007": { status: 410, code: "DEMO_EXPIRED" },
  "demo-revoked-sample-0008": { status: 410, code: "DEMO_REVOKED" },
  "yol-yardim-minimal-0009": { status: 200, config: YOL_YARDIM_MINIMAL_CONFIG },
  "yol-yardim-longname-0010": { status: 200, config: YOL_YARDIM_LONG_NAME_CONFIG },
  "yol-yardim-lightbrand-0011": { status: 200, config: YOL_YARDIM_LIGHT_BRAND_CONFIG },
  "saglik-full-sample-0012": { status: 200, config: SAGLIK_FULL_CONFIG },
  "saglik-minimal-0013": { status: 200, config: SAGLIK_MINIMAL_CONFIG },
  "saglik-lightbrand-0014": { status: 200, config: SAGLIK_LIGHT_BRAND_CONFIG },
  "saglik-edgecases-0015": { status: 200, config: SAGLIK_EDGECASES_CONFIG },
  "bilinmeyen-sektor-unimplemented-0016": {
    status: 200,
    config: UNKNOWN_SECTOR_UNIMPLEMENTED_CONFIG,
  },
  "yapi-su-yalitimi-0017": { status: 200, config: YAPI_SU_YALITIMI_CONFIG },
  "yapi-makine-kiralama-0018": { status: 200, config: YAPI_MAKINE_KIRALAMA_CONFIG },
  "yapi-hafriyat-minimal-0019": { status: 200, config: YAPI_HAFRIYAT_MINIMAL_CONFIG },
  "yapi-lightbrand-0020": { status: 200, config: YAPI_LIGHT_BRAND_CONFIG },
  "yapi-edgecases-0021": { status: 200, config: YAPI_EDGECASES_CONFIG },
  "dis-klinigi-full-0022": { status: 200, config: DIS_KLINIGI_FULL_CONFIG },
  "dis-klinigi-minimal-0023": { status: 200, config: DIS_KLINIGI_MINIMAL_CONFIG },
  "dis-klinigi-edgecases-0024": { status: 200, config: DIS_KLINIGI_EDGECASES_CONFIG },
  "dis-klinigi-lightbrand-0025": { status: 200, config: DIS_KLINIGI_LIGHT_BRAND_CONFIG },
  "gayrimenkul-konut-0026": { status: 200, config: GAYRIMENKUL_KONUT_CONFIG },
  "gayrimenkul-arsa-0027": { status: 200, config: GAYRIMENKUL_ARSA_CONFIG },
  "gayrimenkul-minimal-0028": { status: 200, config: GAYRIMENKUL_MINIMAL_CONFIG },
  "gayrimenkul-lightbrand-0029": { status: 200, config: GAYRIMENKUL_LIGHT_BRAND_CONFIG },
  "gayrimenkul-edgecases-0030": { status: 200, config: GAYRIMENKUL_EDGECASES_CONFIG },
  "uretim-ihracat-gida-full-0051": { status: 200, config: URETIM_GIDA_FULL_CONFIG },
  "uretim-ihracat-metal-20urun-0052": { status: 200, config: URETIM_METAL_20_CONFIG },
  "uretim-ihracat-mobilya-minimal-0053": { status: 200, config: URETIM_MOBILYA_MINIMAL_CONFIG },
  "uretim-ihracat-lightbrand-0054": { status: 200, config: URETIM_LIGHT_BRAND_CONFIG },
  "uretim-ihracat-minimal-phone-0055": { status: 200, config: URETIM_MINIMAL_PHONE_ONLY_CONFIG },
  "e-ticaret-full-0031": { status: 200, config: ETICARET_FULL_CONFIG },
  "e-ticaret-partial-price-0032": { status: 200, config: ETICARET_PARTIAL_PRICE_CONFIG },
  "e-ticaret-categories-only-0033": { status: 200, config: ETICARET_CATEGORIES_ONLY_CONFIG },
  "e-ticaret-lightbrand-0034": { status: 200, config: ETICARET_LIGHT_BRAND_CONFIG },
  "e-ticaret-edgecases-0035": { status: 200, config: ETICARET_EDGECASES_CONFIG },
  "egitim-dil-okulu-0041": { status: 200, config: EGITIM_DIL_OKULU_CONFIG },
  "egitim-muzik-minimal-0042": { status: 200, config: EGITIM_MUZIK_MINIMAL_CONFIG },
  "egitim-dershane-20-kurs-0043": { status: 200, config: EGITIM_DERSHANE_20_KURS_CONFIG },
  "egitim-acik-renk-0044": { status: 200, config: EGITIM_ACIK_RENK_CONFIG },
  "egitim-surucu-kursu-0045": { status: 200, config: EGITIM_SURUCU_KURSU_CONFIG },
  "yol-yardim-contact-0061": {
    status: 200,
    config: YOL_YARDIM_FULL_CONFIG,
    contact: DEMO_CONTACT_SAMPLE,
  },
  "e-ticaret-contact-0062": {
    status: 200,
    config: ETICARET_SPECIAL_CHARS_CONTACT_CONFIG,
    contact: DEMO_CONTACT_SAMPLE,
  },
  "egitim-contact-0063": {
    status: 200,
    config: EGITIM_DIL_OKULU_CONFIG,
    contact: DEMO_CONTACT_SAMPLE,
  },
  "yol-yardim-bad-contact-0064": {
    status: 200,
    config: YOL_YARDIM_FULL_CONFIG,
    contact: { phone: "+902121112233" },
  },
  "demo-expired-contact-0065": {
    status: 410,
    code: "DEMO_EXPIRED",
    contact: DEMO_CONTACT_SAMPLE,
  },
  "demo-revoked-contact-0066": {
    status: 410,
    code: "DEMO_REVOKED",
    contact: DEMO_CONTACT_SAMPLE,
  },
  "demo-expired-bad-contact-0067": {
    status: 410,
    code: "DEMO_EXPIRED",
    contact: { phone: "not-a-phone" },
  },
  "demo-starts-when-sent-0068": {
    status: 200,
    config: FULL_CONFIG,
    contact: DEMO_CONTACT_SAMPLE,
    startsWhenSent: true,
    expiresAt: "2020-01-01T00:00:00.000Z",
    remainingSeconds: 0,
  },
};

const server = http.createServer((req, res) => {
  const parsed = new URL(req.url || "/", `http://${HOST}:${PORT}`);

  if (parsed.pathname === "/health") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true }));
    return;
  }

  const match = parsed.pathname.match(/^\/v1\/demos\/([^/]+)$/);
  if (!match) {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ code: "NOT_FOUND" }));
    return;
  }

  const token = decodeURIComponent(match[1]);
  const entry = DEMO_FIXTURES[token];
  if (!entry) {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ code: "NOT_FOUND" }));
    return;
  }

  if (entry.status === 410) {
    res.writeHead(410, { "content-type": "application/json" });
    const body =
      entry.contact !== undefined
        ? { code: entry.code, contact: entry.contact }
        : { code: entry.code };
    res.end(JSON.stringify(body));
    return;
  }

  res.writeHead(200, { "content-type": "application/json" });
  const payload = {
    token,
    sector: entry.config.sector,
    businessName: entry.config.businessName,
    config: entry.config,
    expiresAt: entry.expiresAt ?? in47Hours(),
    remainingSeconds: entry.remainingSeconds ?? 47 * 3600 + 18 * 60,
  };
  if (entry.startsWhenSent !== undefined) {
    payload.startsWhenSent = entry.startsWhenSent;
  }
  if (entry.contact !== undefined) {
    payload.contact = entry.contact;
  }
  res.end(JSON.stringify(payload));
});

server.listen(PORT, HOST, () => {
  console.log(`[demo-mock-server] Listening on http://${HOST}:${PORT}`);
  console.log("Available sample demo tokens:");
  for (const token of Object.keys(DEMO_FIXTURES)) {
    console.log(`  http://localhost:3001/demo/${token}`);
  }
});
