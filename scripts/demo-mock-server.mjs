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
  address: "Organize Sanayi Bölgesi 14. Cadde Lojistik Merkezi Blok B No: 42/A, Melikgazi / Kayseri",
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
  tagline: "Nevşehir ve çevresinde binek ve ticari araçlar için doğrudan çekici ve yol yardım hattı.",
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
