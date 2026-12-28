/**
 * Fixed Turkish -> English country name lookup table.
 * Unknown country names are never invented or machine-guessed; they remain
 * exactly as entered by the business and are flagged as `translated: false`
 * so the UI can mark them with `lang="tr"` in English view.
 */
const COUNTRY_TR_TO_EN: Record<string, string> = {
  almanya: "Germany",
  hollanda: "Netherlands",
  ingiltere: "United Kingdom",
  "birlesik krallik": "United Kingdom",
  fransa: "France",
  italya: "Italy",
  ispanya: "Spain",
  belcika: "Belgium",
  avusturya: "Austria",
  isvicre: "Switzerland",
  polonya: "Poland",
  romanya: "Romania",
  bulgaristan: "Bulgaria",
  yunanistan: "Greece",
  cekya: "Czechia",
  "cek cumhuriyeti": "Czech Republic",
  isvec: "Sweden",
  norvec: "Norway",
  danimarka: "Denmark",
  finlandiya: "Finland",
  irlanda: "Ireland",
  portekiz: "Portugal",
  macaristan: "Hungary",
  slovakya: "Slovakia",
  hirvatistan: "Croatia",
  slovenya: "Slovenia",
  sirbistan: "Serbia",
  "bosna hersek": "Bosnia and Herzegovina",
  "bosna-hersek": "Bosnia and Herzegovina",
  arnavutluk: "Albania",
  "kuzey makedonya": "North Macedonia",
  makedonya: "North Macedonia",
  karadag: "Montenegro",
  kosova: "Kosovo",
  moldova: "Moldova",
  litvanya: "Lithuania",
  letonya: "Latvia",
  estonya: "Estonia",
  luksemburg: "Luxembourg",
  malta: "Malta",
  izlanda: "Iceland",
  abd: "United States",
  "amerika birlesik devletleri": "United States",
  amerika: "United States",
  kanada: "Canada",
  meksika: "Mexico",
  brezilya: "Brazil",
  arjantin: "Argentina",
  sili: "Chile",
  kolombiya: "Colombia",
  peru: "Peru",
  "birlesik arap emirlikleri": "United Arab Emirates",
  bae: "United Arab Emirates",
  "suudi arabistan": "Saudi Arabia",
  katar: "Qatar",
  kuveyt: "Kuwait",
  umman: "Oman",
  bahreyn: "Bahrain",
  urdun: "Jordan",
  irak: "Iraq",
  lubnan: "Lebanon",
  israil: "Israel",
  misir: "Egypt",
  fas: "Morocco",
  tunus: "Tunisia",
  cezayir: "Algeria",
  libya: "Libya",
  "guney afrika": "South Africa",
  nijerya: "Nigeria",
  kenya: "Kenya",
  gana: "Ghana",
  etiyopya: "Ethiopia",
  senegal: "Senegal",
  tanzanya: "Tanzania",
  rusya: "Russia",
  ukrayna: "Ukraine",
  belarus: "Belarus",
  azerbaycan: "Azerbaijan",
  gurcistan: "Georgia",
  kazakistan: "Kazakhstan",
  ozbekistan: "Uzbekistan",
  turkmenistan: "Turkmenistan",
  kirgizistan: "Kyrgyzstan",
  tacikistan: "Tajikistan",
  cin: "China",
  japonya: "Japan",
  "guney kore": "South Korea",
  hindistan: "India",
  pakistan: "Pakistan",
  banglades: "Bangladesh",
  singapur: "Singapore",
  malezya: "Malaysia",
  endonezya: "Indonesia",
  tayland: "Thailand",
  vietnam: "Vietnam",
  filipinler: "Philippines",
  tayvan: "Taiwan",
  avustralya: "Australia",
  "yeni zelanda": "New Zealand",
  kktc: "Northern Cyprus",
  "kuzey kibris": "Northern Cyprus",
  kibris: "Cyprus",
  turkiye: "Turkey",
};

function normalizeLookupKey(input: string): string {
  return input
    .trim()
    .toLocaleLowerCase("tr-TR")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ı/g, "i")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/â/g, "a")
    .replace(/î/g, "i")
    .replace(/û/g, "u")
    .replace(/\s+/g, " ");
}

export interface LocalizedCountryName {
  label: string;
  isUntranslatedTurkish: boolean;
}

export function localizeCountryName(rawName: string, lang: "tr" | "en"): LocalizedCountryName {
  const clean = rawName.trim();
  if (lang === "tr") {
    return { label: clean, isUntranslatedTurkish: false };
  }

  const key = normalizeLookupKey(clean);
  const mapped = COUNTRY_TR_TO_EN[key];
  if (mapped) {
    return { label: mapped, isUntranslatedTurkish: false };
  }

  return { label: clean, isUntranslatedTurkish: true };
}
