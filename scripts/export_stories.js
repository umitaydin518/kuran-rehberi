const fs = require("fs");
const path = require("path");

global.window = {};
require(path.join(__dirname, "..", "data", "quran-data.js"));
require(path.join(__dirname, "..", "data", "nuzul-hikayeleri.js"));
require(path.join(__dirname, "..", "data", "esbab-kaynakli.js"));
require(path.join(__dirname, "..", "data", "esbab-ek21.js"));
require(path.join(__dirname, "..", "data", "hikaye-kronoloji.js"));

// Profesyonel Türkçe belgesel spikeri için metin telaffuz temizleyici
// (Ekrandaki orijinal yazıma dokunmaz; yalnızca seslendirme metnini pürüzsüzleştirir)
function cleanForTurkishSpeech(raw) {
  let t = String(raw || "");

  // 1. Önce şapkalı harfleri normalize et ki regex'ler tüm kelimeleri eksiksiz yakalasın
  t = t.replace(/Â/g, "A").replace(/â/g, "a");
  t = t.replace(/Î/g, "İ").replace(/î/g, "i");
  t = t.replace(/Û/g, "U").replace(/û/g, "u");

  // 2. Kadın sahabelerden sonra gelen (r.a.) -> radıyallahu anha
  t = t.replace(
    /(Aişe|Hatice|Fatıma|Ümmü Seleme|Esma|Hafsa|Zeyneb|Havle|Sümeyye)(['’][a-zğüşıöç]+)?\s*\(r\.a\.\)/gi,
    "$1$2, radıyallahu anha,"
  );

  // 3. Temel İslami kısaltmalar
  t = t.replace(/\(?\s*s\.\s*a\.\s*v\.\s*\)?/gi, ", sallallahu aleyhi ve sellem, ");
  t = t.replace(/\(?\s*a\.\s*s\.\s*\)?/gi, ", aleyhisselam, ");
  t = t.replace(/\(?\s*r\.\s*a\.\s*\)?/gi, ", radıyallahu anh, ");
  t = t.replace(/\(?\s*c\.\s*c\.\s*\)?/gi, ", celle celalühü, ");
  t = t.replace(/Hz\.\s*/g, "Hazreti ");
  t = t.replace(/\s+b\.\s+/g, " bin ");
  t = t.replace(/\s+bt\.\s+/g, " bint ");

  // 4. Eş sesli ve spikerin yanlış vurguladığı dini/tarihi terimler
  const replacements = [
    [/meşhur hadise göre/gi, "meşhur hadisi şerife göre"],
    [/hadise göre/gi, "hadisi şerife göre"],
    [/\bhadiste\b/gi, "hadisi şerifte"],
    [/Aişe/g, "Ayşe"],
    [/Kur'an-ı Kerim/gi, "Kuranı Kerim"],
    [/Kur'an/gi, "Kuran"],
    [/Esbabü'n-Nüzul/gi, "Esbabün Nüzul"],
    [/Lübabü'n-Nükul/gi, "Lübabün Nükul"],
    [/Ümmü'l-Kitab/gi, "Ümmül Kitap"],
    [/Fatihatü'l-Kitab/gi, "Fatihatül Kitap"],
    [/es-Seb'u'l-Mesani/gi, "es Sebul Mesani"],
    [/Seb'u'l-Mesani/gi, "Sebul Mesani"],
    [/el-Muavvizeteyn/gi, "el Muavvizeteyn"],
    [/Mescid-i Haram/gi, "Mescidi Haram"],
    [/Mescid-i Aksa/gi, "Mescidi Aksa"],
    [/Mescid-i Nebevi/gi, "Mescidi Nebevi"],
    [/Mescid-i Kıbleteyn/gi, "Mescidi Kıbleteyn"],
    [/Makam-ı İbrahim/gi, "Makamı İbrahim"],
    [/Ashab-ı Kehf/gi, "Ashabı Kehf"],
    [/Ehl-i Kitap/gi, "Ehli Kitap"],
    [/Fetret-i Vahiy/gi, "Fetreti Vahiy"],
    [/Tahvil-i Kıble/gi, "Tahvili Kıble"],
    [/Şakk-ı Kamer/gi, "Şakkı Kamer"],
    [/Sahih-i Buhari/gi, "Sahihi Buhari"],
    [/Sahih-i Müslim/gi, "Sahihi Müslim"],
    [/Sünen-i Tirmizi/gi, "Süneni Tirmizi"],
    [/Sünen-i Ebu Davud/gi, "Süneni Ebu Davut"],
    [/Sünen-i Nesai/gi, "Süneni Nesai"],
    [/Sünen-i İbn Mace/gi, "Süneni İbni Mace"],
    [/Ka'b/g, "Kab"],
    [/Sa'd/g, "Sad"],
    [/Sa'lebe/g, "Salebe"],
    [/San'a/g, "Sana"],
    [/Mes'ud/g, "Mesut"],
    [/Ca'fer/g, "Cafer"],
    [/Nu'man/g, "Numan"],
    [/Tu'me/g, "Tume"],
    [/A'sam/g, "Asam"],
    [/Şem'un/g, "Şemun"],
    [/A'raf/g, "Araf"],
    [/En'am/g, "Enam"],
    [/Ra'd/g, "Rad"],
    [/İ'tikaf/g, "İtikaf"],
    [/Bi'set/gi, "Biset"],
    [/İbn /g, "İbni "],
    [/Ebu Davud/g, "Ebu Davut"]
  ];
  replacements.forEach(([pat, rep]) => {
    t = t.replace(pat, rep);
  });

  // 5. Sayı aralıkları ve parantez temizliği (doğal nefes akışı için)
  t = t.replace(/\bvb\./gi, "ve benzeri");
  t = t.replace(/\bvs\./gi, "vesaire");
  t = t.replace(/\bc\.\s*(\d+)/gi, "cilt $1");
  t = t.replace(/\bs\.\s*(\d+)/gi, "sayfa $1");
  t = t.replace(/~/g, "yaklaşık ");
  t = t.replace(/(\d+)\s*[–—-]\s*(\d+)/g, "$1 ile $2");
  t = t.replace(/[—–]/g, ", ");
  t = t.replace(/\(([^)]+)\)/g, ", $1, ");

  // 6. Noktalama ve boşluk temizliği
  t = t.replace(/,\s*,+/g, ",");
  t = t.replace(/,\s*\./g, ".");
  t = t.replace(/\.\s*,/g, ".");
  t = t.replace(/\s+,/g, ",");
  t = t.replace(/\s+\./g, ".");
  t = t.replace(/\s{2,}/g, " ").trim();
  return t;
}

const q = window.QURAN_DATA;
const out = window.NUZUL_DATA.ayahStories.map((st) => {
  const s = q.find((x) => x.id === st.surah);
  const range = st.from === st.to
    ? `${st.from}. Ayet`
    : `${st.from}. ayetten ${st.to}. ayete kadar`;
  const body = Array.isArray(st.olay) ? st.olay.join(" ") : st.olay;
  const fullText = cleanForTurkishSpeech(`${st.baslik}. ${s ? s.name : ""} Suresi, ${range}. ${body}`);
  return {
    kronolojiNo: st.kronolojiNo,
    narrationText: fullText
  };
});

const leftovers = out.filter((x) => /\b(s\.a\.v|a\.s\.|r\.a\.|Hz\.|b\.)/i.test(x.narrationText));
console.log("Exported:", out.length, "KalanKisaltma:", leftovers.length);
console.log("Ornek #1:", out[0].narrationText.slice(0, 260));

fs.writeFileSync(
  path.join(__dirname, "stories_export.json"),
  JSON.stringify(out, null, 2),
  "utf8"
);
