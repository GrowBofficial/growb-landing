export type DemoLang = "tr" | "en";

interface StandardReference {
  pattern: RegExp;
  scopeTr: string;
  scopeEn: string;
}

/**
 * General, neutral descriptions of what well-known international or national
 * standards are about. Never claims that a specific product fulfills or is
 * accredited beyond what the business listed.
 */
const STANDARD_REFERENCES: StandardReference[] = [
  {
    pattern: /\biso\s*9001\b/i,
    scopeTr: "Kalite yönetim sistemi standardı.",
    scopeEn: "Quality management system standard.",
  },
  {
    pattern: /\biso\s*22000\b/i,
    scopeTr: "Gıda güvenliği yönetim sistemi standardı.",
    scopeEn: "Food safety management system standard.",
  },
  {
    pattern: /\bfssc\s*22000\b/i,
    scopeTr: "GFSI tarafından tanınan gıda güvenliği belgelendirme programı.",
    scopeEn: "GFSI-recognized food safety certification scheme.",
  },
  {
    pattern: /\biso\s*14001\b/i,
    scopeTr: "Çevre yönetim sistemi standardı.",
    scopeEn: "Environmental management system standard.",
  },
  {
    pattern: /\biso\s*45001\b/i,
    scopeTr: "İş sağlığı ve güvenliği yönetim sistemi standardı.",
    scopeEn: "Occupational health and safety management standard.",
  },
  {
    pattern: /\biso\s*13485\b/i,
    scopeTr: "Tıbbi cihaz sektörü kalite yönetim sistemi standardı.",
    scopeEn: "Quality management system standard for medical devices.",
  },
  {
    pattern: /\biso\s*27001\b/i,
    scopeTr: "Bilgi güvenliği yönetim sistemi standardı.",
    scopeEn: "Information security management system standard.",
  },
  {
    pattern: /\biso\s*3834\b/i,
    scopeTr: "Metalik malzemelerin ergitme kaynağı için kalite şartları standardı.",
    scopeEn: "Quality requirements for fusion welding of metallic materials.",
  },
  {
    pattern: /\biso\s*50001\b/i,
    scopeTr: "Enerji yönetim sistemi standardı.",
    scopeEn: "Energy management system standard.",
  },
  {
    pattern: /\biatf\s*16949\b/i,
    scopeTr: "Otomotiv tedarik zinciri kalite yönetim sistemi standardı.",
    scopeEn: "Automotive supply chain quality management system standard.",
  },
  {
    pattern: /\bhaccp\b/i,
    scopeTr: "Gıda üretiminde tehlike analizi ve kritik kontrol noktaları sistemi.",
    scopeEn: "Hazard analysis and critical control points system for food safety.",
  },
  {
    pattern: /\bbrc(gs)?\b/i,
    scopeTr: "Gıda ve ambalaj güvenliği için küresel tedarik zinciri standardı.",
    scopeEn: "Global supply chain standard for food and packaging safety.",
  },
  {
    pattern: /\bifs\b/i,
    scopeTr: "Uluslararası gıda ve ürün güvenliği denetim standardı.",
    scopeEn: "International food and product safety audit standard.",
  },
  {
    pattern: /\boeko[\s-]*tex\b/i,
    scopeTr: "Tekstil ürünlerinde zararlı madde kontrolüne yönelik bağımsız test sistemi.",
    scopeEn: "Independent testing framework for harmful substances in textiles.",
  },
  {
    pattern: /\bgots\b/i,
    scopeTr: "Organik liflerden üretilen tekstiller için küresel işleme standardı.",
    scopeEn: "Global processing standard for textiles made from organic fibers.",
  },
  {
    pattern: /\bfsc\b/i,
    scopeTr: "Sorumlu orman yönetimi ve ahşap tedarik zinciri izlenebilirlik sistemi.",
    scopeEn: "Responsible forest management and timber chain-of-custody standard.",
  },
  {
    pattern: /\ben\s*1090\b/i,
    scopeTr: "Çelik ve alüminyum yapı bileşenleri için Avrupa uygulama standardı.",
    scopeEn: "European execution standard for structural steel and aluminum components.",
  },
  {
    pattern: /\basme\b/i,
    scopeTr: "Basınçlı kaplar ve mekanik mühendislik kodları çerçevesi.",
    scopeEn: "Pressure vessel and mechanical engineering code framework.",
  },
  {
    pattern: /\bgmp\b/i,
    scopeTr: "İyi üretim uygulamaları kalite güvence rehberi.",
    scopeEn: "Good Manufacturing Practice quality assurance framework.",
  },
  {
    pattern: /\bfda\b/i,
    scopeTr: "ABD Gıda ve İlaç Dairesi (FDA) kayıt ve düzenleme çerçevesi.",
    scopeEn: "U.S. Food and Drug Administration regulatory framework.",
  },
  {
    pattern: /\b(helal|halal)\b/i,
    scopeTr: "Helal üretim ve tedarik şartlarına yönelik belgelendirme çerçevesi.",
    scopeEn: "Certification framework covering Halal production requirements.",
  },
  {
    pattern: /\bkosher\b/i,
    scopeTr: "Koşer beslenme gerekliliklerine yönelik belgelendirme çerçevesi.",
    scopeEn: "Certification framework covering Kosher dietary requirements.",
  },
  {
    pattern: /\breach\b/i,
    scopeTr: "Avrupa Birliği kimyasalların kaydı ve değerlendirilmesi tüzüğü.",
    scopeEn: "European Union regulation on registration and evaluation of chemicals.",
  },
  {
    pattern: /\brohs\b/i,
    scopeTr: "Elektrikli ve elektronik ekipmanlarda zararlı madde kısıtlama direktifi.",
    scopeEn: "Directive restricting hazardous substances in electrical equipment.",
  },
  {
    pattern: /\b(sedex|bsci|amfori)\b/i,
    scopeTr: "Tedarik zincirinde sosyal uygunluk ve etik ticaret denetim çerçevesi.",
    scopeEn: "Supply chain social compliance and ethical trade audit framework.",
  },
  {
    pattern: /\btse\b/i,
    scopeTr: "Türk Standardları Enstitüsü uygunluk çerçevesi.",
    scopeEn: "Turkish Standards Institution conformity framework.",
  },
  {
    pattern: /(^|\s|\()ce(\s|\)|$|[-/])/i,
    scopeTr: "Avrupa Ekonomik Alanı teknik uygunluk işaretleme çerçevesi.",
    scopeEn: "European Economic Area technical conformity marking framework.",
  },
];

export function describeKnownStandard(certificateName: string, lang: DemoLang): string | null {
  const clean = certificateName.trim();
  for (const entry of STANDARD_REFERENCES) {
    if (entry.pattern.test(clean)) {
      return lang === "en" ? entry.scopeEn : entry.scopeTr;
    }
  }
  return null;
}
