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

const DIS_KLINIGI_UNIMPLEMENTED_CONFIG = {
  schemaVersion: 1,
  sector: "dis_klinigi",
  businessName: "Örnek Diş Kliniği",
  tagline: "Henüz şablonu eklenmemiş sektör doğrulama örneği.",
  city: "Nevşehir",
  phone: "0532 000 00 00",
  primaryColor: "#0F766E",
  accentColor: "#D97706",
  services: ["Diş Muayenesi"],
};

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
  "dis-klinigi-unimplemented-0016": { status: 200, config: DIS_KLINIGI_UNIMPLEMENTED_CONFIG },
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
    res.end(JSON.stringify({ code: entry.code }));
    return;
  }

  res.writeHead(200, { "content-type": "application/json" });
  res.end(
    JSON.stringify({
      token,
      sector: entry.config.sector,
      businessName: entry.config.businessName,
      config: entry.config,
      expiresAt: in47Hours(),
      remainingSeconds: 47 * 3600 + 18 * 60,
    })
  );
});

server.listen(PORT, HOST, () => {
  console.log(`[demo-mock-server] Listening on http://${HOST}:${PORT}`);
  console.log("Available sample demo tokens:");
  for (const token of Object.keys(DEMO_FIXTURES)) {
    console.log(`  http://localhost:3001/demo/${token}`);
  }
});
