// Esbâbü'n-Nüzûl Hikayeleri için Tarihsel Kronoloji (610 Hira → 632 Veda Haccı),
// Mekan, Dönem, İnen Ayet Sayısı ve Mekan İllüstrasyonu Eşleştirmesi
(function applyStoryChronology() {
  if (!window.NUZUL_DATA || !Array.isArray(window.NUZUL_DATA.ayahStories)) return;

  // Anahtar: "surah:from" -> { sira, tarih, yer, evre, gorsel }
  const CHRONO_META = {
    "96:1":   { sira: 1,  tarih: "610 Ramazan (Bi'setin 1. Yılı)", yer: "Hira Mağarası, Nur Dağı — Mekke", evre: "ilk-vahiy", gorsel: "images/hira.jpg" },
    "68:1":   { sira: 2,  tarih: "610 (İlk Vahiy Dönemi)", yer: "Mekke", evre: "ilk-vahiy", gorsel: "images/hira.jpg" },
    "73:1":   { sira: 3,  tarih: "610–611 (Erken Mekke)", yer: "Mekke", evre: "ilk-vahiy", gorsel: "images/hira.jpg" },
    "74:1":   { sira: 4,  tarih: "610–611 (Fetret-i Vahiy Sonrası)", yer: "Mekke", evre: "ilk-vahiy", gorsel: "images/hira.jpg" },
    "1:1":    { sira: 5,  tarih: "611 civarı (Erken Mekke)", yer: "Mekke", evre: "ilk-vahiy", gorsel: "images/mekke-kabe.jpg" },
    "111:1":  { sira: 6,  tarih: "613 (Açıktan Davet Başlangıcı)", yer: "Safa Tepesi — Mekke", evre: "ilk-vahiy", gorsel: "images/safa-tepesi.jpg" },
    "26:214": { sira: 5.5, tarih: "613 (Açıktan Davetin İlk Emri)", yer: "Safa Tepesi — Mekke", evre: "ilk-vahiy", gorsel: "images/safa-tepesi.jpg" },
    "96:6":   { sira: 7,  tarih: "613–614 (Erken Mekke)", yer: "Kâbe / Makâm-ı İbrahim — Mekke", evre: "ilk-vahiy", gorsel: "images/mekke-kabe.jpg" },
    "74:11":  { sira: 8,  tarih: "613–614 (Erken Mekke)", yer: "Mekke (Kureyş Meclisi)", evre: "ilk-vahiy", gorsel: "images/mekke-kabe.jpg" },
    "92:17":  { sira: 9,  tarih: "614 (Erken Mekke)", yer: "Mekke", evre: "ilk-vahiy", gorsel: "images/mekke-kabe.jpg" },
    "93:1":   { sira: 10, tarih: "614 civarı (Erken Mekke)", yer: "Mekke", evre: "ilk-vahiy", gorsel: "images/hira.jpg" },
    "94:1":   { sira: 11, tarih: "614 civarı (Duhâ'nın Hemen Ardından)", yer: "Mekke", evre: "ilk-vahiy", gorsel: "images/hira.jpg" },
    "108:1":  { sira: 12, tarih: "614–615 (Erken Mekke)", yer: "Mekke", evre: "ilk-vahiy", gorsel: "images/mekke-kabe.jpg" },
    "102:1":  { sira: 13, tarih: "614–615 (Erken Mekke)", yer: "Mekke", evre: "ilk-vahiy", gorsel: "images/mekke-kabe.jpg" },
    "109:1":  { sira: 14, tarih: "614–615 (Erken Mekke)", yer: "Mekke (Kâbe Çevresi)", evre: "ilk-vahiy", gorsel: "images/mekke-kabe.jpg" },
    "105:1":  { sira: 15, tarih: "Erken Mekke (571 Fil Vakası'nı Hatırlatma)", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "113:1":  { sira: 16, tarih: "Erken Mekke (Bazı rivayetlerde Medine)", yer: "Mekke / Medine", evre: "mekke", gorsel: "images/hira.jpg" },
    "114:1":  { sira: 17, tarih: "Erken Mekke (Muavvizeteyn)", yer: "Mekke / Medine", evre: "mekke", gorsel: "images/hira.jpg" },
    "112:1":  { sira: 18, tarih: "614–615 (Erken Mekke)", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "53:1":   { sira: 19, tarih: "615 (Bi'setin 5. Yılı)", yer: "Kâbe Avlusu — Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "80:1":   { sira: 20, tarih: "615 civarı (Erken Mekke)", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "97:1":   { sira: 21, tarih: "615 civarı (Erken Mekke)", yer: "Mekke", evre: "mekke", gorsel: "images/hira.jpg" },
    "54:1":   { sira: 22, tarih: "617 civarı (Hicretten ~5 Yıl Önce)", yer: "Mekke / Mina", evre: "mekke", gorsel: "images/hira.jpg" },
    "7:31":   { sira: 23, tarih: "Orta Mekke Dönemi", yer: "Mekke (Kâbe Çevresi)", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "19:1":   { sira: 24, tarih: "615 (Habeşistan Hicreti Dönemi)", yer: "Mekke (Habeşistan'da Okundu)", evre: "mekke", gorsel: "images/habesistan.jpg" },
    "20:1":   { sira: 25, tarih: "616 (Bi'setin 6. Yılı — Hz. Ömer'in İslam'a Girişi)", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "36:77":  { sira: 26, tarih: "Orta Mekke Dönemi", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "41:1":   { sira: 27, tarih: "616–617 (Hz. Hamza'nın Müslüman Oluşu Sonrası)", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "28:56":  { sira: 28, tarih: "619 (Hüzün Yılı — Ebû Tâlib'in Vefatı)", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "12:1":   { sira: 29, tarih: "619–620 (Hüzün Yılı Civarı)", yer: "Mekke", evre: "mekke", gorsel: "images/hira.jpg" },
    "72:1":   { sira: 30, tarih: "620 (Taif Dönüşü — Nahle Vadisi)", yer: "Nahle Vadisi — Mekke Yakınları", evre: "mekke", gorsel: "images/sevr-hicret.jpg" },
    "17:1":   { sira: 31, tarih: "621 (İsrâ ve Miraç Gecesi)", yer: "Mescid-i Harâm → Mescid-i Aksâ", evre: "mekke", gorsel: "images/isra-kudus.jpg" },
    "17:85":  { sira: 32, tarih: "621–622 (Geç Mekke / Medine)", yer: "Mekke / Medine", evre: "mekke", gorsel: "images/isra-kudus.jpg" },
    "17:110": { sira: 32.5, tarih: "621 (Geç Mekke Dönemi)", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "18:9":   { sira: 33, tarih: "Geç Mekke Dönemi", yer: "Mekke", evre: "mekke", gorsel: "images/sevr-hicret.jpg" },
    "18:28":  { sira: 33.5, tarih: "Geç Mekke Dönemi", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "21:98":  { sira: 33.7, tarih: "Geç Mekke Dönemi", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "25:27":  { sira: 26.5, tarih: "Orta Mekke Dönemi", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "52:35":  { sira: 38.5, tarih: "621–624 (Mekke'de İndi, Medine'de Dinlendi)", yer: "Mekke / Medine", evre: "mekke", gorsel: "images/hira.jpg" },
    "6:52":   { sira: 34, tarih: "621–622 (Hicretten Kısa Süre Önce)", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "6:82":   { sira: 35, tarih: "621–622 (Geç Mekke)", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "39:53":  { sira: 36, tarih: "Geç Mekke Dönemi", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "30:1":   { sira: 37, tarih: "615–621 (Sasani-Bizans Savaşı Dönemi)", yer: "Mekke", evre: "mekke", gorsel: "images/isra-kudus.jpg" },
    "29:8":   { sira: 38, tarih: "Geç Mekke Dönemi", yer: "Mekke", evre: "mekke", gorsel: "images/mekke-kabe.jpg" },
    "83:1":   { sira: 39, tarih: "622 (Mekke'nin Sonu / Medine'nin Başı)", yer: "Mekke → Medine Geçişi", evre: "medine", gorsel: "images/sevr-hicret.jpg" },
    "9:40":   { sira: 40, tarih: "622 (Hicret Yolculuğu — Sevr Mağarası)", yer: "Sevr Mağarası — Mekke-Medine Yolu", evre: "medine", gorsel: "images/sevr-hicret.jpg" },
    "2:207":  { sira: 41, tarih: "622 (Hicret — Suheyb er-Rûmî)", yer: "Mekke-Medine Hicret Yolu", evre: "medine", gorsel: "images/sevr-hicret.jpg" },
    "2:26":   { sira: 42, tarih: "622–623 (Hicri 1–2)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "2:115":  { sira: 43, tarih: "623 (Hicri 1–2)", yer: "Medine / Sefer", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "2:142":  { sira: 44, tarih: "624 Şubat (Hicri 2 — Şaban Ayı)", yer: "Mescid-i Kıbleteyn — Medine", evre: "medine", gorsel: "images/kibleteyn.jpg" },
    "2:158":  { sira: 45, tarih: "624–628 (Medine Dönemi)", yer: "Medine", evre: "medine", gorsel: "images/safa-tepesi.jpg" },
    "2:186":  { sira: 46, tarih: "624 (Hicri 2 — Oruç Ayetleri İle)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "2:187":  { sira: 47, tarih: "624 (Hicri 2 — İlk Ramazan Orucu)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "22:39":  { sira: 48, tarih: "623–624 (Hicri 2 — İlk Savunma İzni)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "8:1":    { sira: 49, tarih: "624 Mart (Hicri 2 — Bedir Zaferi)", yer: "Bedir — Medine Yakınları", evre: "medine", gorsel: "images/bedir.jpg" },
    "8:9":    { sira: 48.5, tarih: "624 Mart (Hicri 2 — Bedir Gecesi)", yer: "Bedir Ovası", evre: "medine", gorsel: "images/bedir.jpg" },
    "2:219":  { sira: 47.2, tarih: "624 (Hicri 2 — Medine)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "2:222":  { sira: 47.4, tarih: "624 (Hicri 2 — Medine)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "76:8":   { sira: 50.5, tarih: "Medine Dönemi (Hicri 2–4)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "11:114": { sira: 50, tarih: "Medine / Geç Mekke (Namaz ve İyilik)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "3:92":   { sira: 51, tarih: "625 civarı (Hicri 3)", yer: "Medine — Mescid-i Nebevî", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "3:159":  { sira: 52, tarih: "625 Mart (Hicri 3 — Uhud Savaşı Sonrası)", yer: "Uhud / Medine", evre: "medine", gorsel: "images/uhud.jpg" },
    "3:169":  { sira: 52.3, tarih: "625 Mart (Hicri 3 — Uhud Şehitleri)", yer: "Uhud / Medine", evre: "medine", gorsel: "images/uhud.jpg" },
    "33:23":  { sira: 52.6, tarih: "625–627 (Uhud Sadakati / Hendek)", yer: "Uhud / Medine", evre: "medine", gorsel: "images/uhud.jpg" },
    "4:94":   { sira: 54.5, tarih: "626 (Hicri 4–5)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "4:95":   { sira: 54.7, tarih: "626 (Hicri 4–5)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "33:53":  { sira: 61.5, tarih: "627 (Hicri 5 — Medine)", yer: "Medine — Mescid-i Nebevî", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "4:7":    { sira: 53, tarih: "625 (Hicri 3–4 — Uhud Sonrası Miras Hukuku)", yer: "Medine", evre: "medine", gorsel: "images/uhud.jpg" },
    "4:43":   { sira: 54, tarih: "625–626 (Hicri 4)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "4:105":  { sira: 55, tarih: "626 (Hicri 4 — Tu'me b. Übeyrik Olayı)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "59:9":   { sira: 56, tarih: "625 (Hicri 4 — Benî Nadîr / Ensar'ın Îsârı)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "2:255":  { sira: 57, tarih: "Medine Dönemi (Ayetel Kürsî)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "2:256":  { sira: 58, tarih: "625 (Hicri 4 — Benî Nadîr Sonrası)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "2:285":  { sira: 59, tarih: "Medine Dönemi (Âmenerresûlü)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "33:9":   { sira: 60, tarih: "627 Nisan (Hicri 5 — Hendek Savaşı)", yer: "Medine (Hendek Kuşatması)", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "33:35":  { sira: 61, tarih: "627 (Hicri 5)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "24:11":  { sira: 62, tarih: "627 (Hicri 5–6 — İfk Hadisesi)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "24:22":  { sira: 63, tarih: "627 (Hicri 5–6 — Hz. Ebû Bekir'in Affı)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "63:1":   { sira: 64, tarih: "627 (Hicri 5–6 — Benî Mustalik Seferi)", yer: "Müreysî / Medine Yolu", evre: "medine", gorsel: "images/sevr-hicret.jpg" },
    "49:6":   { sira: 65, tarih: "627–628 (Benî Mustalik Zekat Hadisesi)", yer: "Medine", evre: "medine", gorsel: "images/medine-mescid.jpg" },
    "58:1":   { sira: 66, tarih: "628 civarı (Hicri 6–7 — Havle bint Sa'lebe)", yer: "Medine", evre: "fetih-veda", gorsel: "images/medine-mescid.jpg" },
    "48:1":   { sira: 67, tarih: "628 Mart (Hicri 6 — Hudeybiye Barışı)", yer: "Hudeybiye — Mekke-Medine Yolu", evre: "fetih-veda", gorsel: "images/hudeybiye.jpg" },
    "48:18":  { sira: 66.8, tarih: "628 Mart (Hicri 6 — Rıdvân Biatı)", yer: "Hudeybiye", evre: "fetih-veda", gorsel: "images/hudeybiye.jpg" },
    "58:11":  { sira: 66.5, tarih: "628 (Hicri 6–7 — Medine)", yer: "Medine — Mescid-i Nebevî", evre: "fetih-veda", gorsel: "images/medine-mescid.jpg" },
    "2:278":  { sira: 72.5, tarih: "630 (Hicri 8 — Mekke Fethi Sonrası)", yer: "Mekke / Medine", evre: "fetih-veda", gorsel: "images/mekke-kabe.jpg" },
    "49:14":  { sira: 74.5, tarih: "631 (Hicri 9 — Heyetler Yılı)", yer: "Medine", evre: "fetih-veda", gorsel: "images/medine-mescid.jpg" },
    "9:84":   { sira: 75.5, tarih: "630–631 (Hicri 9 — Tebük Sonrası)", yer: "Medine", evre: "fetih-veda", gorsel: "images/medine-mescid.jpg" },
    "9:102":  { sira: 75.8, tarih: "630–631 (Hicri 9 — Tebük Sonrası)", yer: "Medine — Mescid-i Nebevî", evre: "fetih-veda", gorsel: "images/medine-mescid.jpg" },
    "60:8":   { sira: 68, tarih: "628–629 (Hudeybiye Barışı Dönemi)", yer: "Medine", evre: "fetih-veda", gorsel: "images/hudeybiye.jpg" },
    "62:9":   { sira: 69, tarih: "Medine Dönemi (Cuma Hutbesi Kervanı)", yer: "Medine — Mescid-i Nebevî", evre: "fetih-veda", gorsel: "images/medine-mescid.jpg" },
    "66:1":   { sira: 70, tarih: "629 civarı (Hicri 7–8)", yer: "Medine", evre: "fetih-veda", gorsel: "images/medine-mescid.jpg" },
    "60:1":   { sira: 71, tarih: "630 Ocak (Hicri 8 — Mekke Fethi Hazırlığı)", yer: "Medine", evre: "fetih-veda", gorsel: "images/medine-mescid.jpg" },
    "4:58":   { sira: 72, tarih: "630 Ocak (Hicri 8 — Mekke'nin Fethi)", yer: "Kâbe — Mekke", evre: "fetih-veda", gorsel: "images/mekke-kabe.jpg" },
    "49:11":  { sira: 73, tarih: "630 (Hicri 8–9 — Mekke Fethi Sonrası)", yer: "Mekke / Medine", evre: "fetih-veda", gorsel: "images/mekke-kabe.jpg" },
    "49:1":   { sira: 74, tarih: "630–631 (Hicri 9 — Heyetler Yılı)", yer: "Medine — Mescid-i Nebevî", evre: "fetih-veda", gorsel: "images/medine-mescid.jpg" },
    "3:61":   { sira: 75, tarih: "631 (Hicri 9 — Necrân Heyeti)", yer: "Medine — Mescid-i Nebevî", evre: "fetih-veda", gorsel: "images/medine-mescid.jpg" },
    "9:118":  { sira: 76, tarih: "630–631 (Hicri 9 — Tebük Seferi Sonrası)", yer: "Medine", evre: "fetih-veda", gorsel: "images/sevr-hicret.jpg" },
    "5:90":   { sira: 77, tarih: "Medine Dönemi (İçkinin Kesin Yasağı)", yer: "Medine", evre: "fetih-veda", gorsel: "images/medine-mescid.jpg" },
    "5:3":    { sira: 78, tarih: "632 Mart (Hicri 10 — Veda Haccı, Arefe Cuma)", yer: "Arafat — Rahmet Tepesi", evre: "fetih-veda", gorsel: "images/arafat-veda.jpg" },
    "110:1":  { sira: 79, tarih: "632 (Hicri 10 — Veda Haccı / Son İnen Sure)", yer: "Mina / Mekke", evre: "fetih-veda", gorsel: "images/arafat-veda.jpg" }
  };

  const QURAN = window.QURAN_DATA || [];
  const surahById = new Map();
  QURAN.forEach((s) => surahById.set(s.id, s));

  function calcProphetAge(tarihStr, isMedeni) {
    const m = String(tarihStr || "").match(/(61\d|62\d|63[0-2])/);
    if (m) {
      const yr = Number(m[1]);
      return `~${yr - 570} Yaşında`;
    }
    return isMedeni ? "Medine Dönemi (53–63 Yaş)" : "Mekke Dönemi (40–52 Yaş)";
  }

  // Konuya özel 3 sahneli belgesel görsel kurgusu (32 farklı tarihi/tematik tablo) + canlı atmosfer modu
  function pickThematicStoryboard(st, baseImg, evre) {
    const key = `${st.surah}:${st.from}`;
    const txt = `${st.baslik || ""} ${st.yer || ""} ${Array.isArray(st.olay) ? st.olay.join(" ") : (st.olay || "")}`.toLowerCase();

    // 1. Kesin sure:ayet eşleştirmeleri (en yüksek öncelik)
    const EXACT_BOARDS = {
      "96:1":   { imgs: ["images/hira.jpg", "images/kalem-parsomen.jpg", "images/kadir-gecesi.jpg"], mood: "night" },
      "68:1":   { imgs: ["images/kalem-parsomen.jpg", "images/hira.jpg", "images/mekke-kabe.jpg"], mood: "sanctuary" },
      "73:1":   { imgs: ["images/kadir-gecesi.jpg", "images/hira.jpg", "images/tesbih-mescid.jpg"], mood: "night" },
      "74:1":   { imgs: ["images/hira.jpg", "images/safa-tepesi.jpg", "images/mekke-kabe.jpg"], mood: "night" },
      "1:1":    { imgs: ["images/tesbih-mescid.jpg", "images/mekke-kabe.jpg", "images/ravza-veda.jpg"], mood: "sanctuary" },
      "26:214": { imgs: ["images/safa-tepesi.jpg", "images/mekke-kabe.jpg", "images/fil-vakasi.jpg"], mood: "desert" },
      "15:94":  { imgs: ["images/safa-tepesi.jpg", "images/mekke-kabe.jpg", "images/kalem-parsomen.jpg"], mood: "desert" },
      "111:1":  { imgs: ["images/safa-tepesi.jpg", "images/fil-vakasi.jpg", "images/mekke-kabe.jpg"], mood: "desert" },
      "105:1":  { imgs: ["images/fil-vakasi.jpg", "images/mekke-kabe.jpg", "images/mekke-fetih.jpg"], mood: "desert" },
      "106:1":  { imgs: ["images/sam-kervan.jpg", "images/mekke-kabe.jpg", "images/fil-vakasi.jpg"], mood: "desert" },
      "97:1":   { imgs: ["images/kadir-gecesi.jpg", "images/hira.jpg", "images/hilal-oruc.jpg"], mood: "night" },
      "54:1":   { imgs: ["images/ay-yarilmasi.jpg", "images/mekke-kabe.jpg", "images/kadir-gecesi.jpg"], mood: "night" },
      "53:1":   { imgs: ["images/kadir-gecesi.jpg", "images/mekke-kabe.jpg", "images/tesbih-mescid.jpg"], mood: "night" },
      "19:1":   { imgs: ["images/deniz-firtina.jpg", "images/habesistan.jpg", "images/tesbih-mescid.jpg"], mood: "sea" },
      "16:41":  { imgs: ["images/deniz-firtina.jpg", "images/habesistan.jpg", "images/baris-zeytin.jpg"], mood: "sea" },
      "12:1":   { imgs: ["images/yusuf-misir.jpg", "images/sam-kervan.jpg", "images/kalem-parsomen.jpg"], mood: "desert" },
      "30:1":   { imgs: ["images/yusuf-misir.jpg", "images/isra-kudus.jpg", "images/sam-kervan.jpg"], mood: "desert" },
      "72:1":   { imgs: ["images/cinler-nahle.jpg", "images/taif-baglari.jpg", "images/kadir-gecesi.jpg"], mood: "night" },
      "17:1":   { imgs: ["images/isra-kudus.jpg", "images/kadir-gecesi.jpg", "images/mekke-kabe.jpg"], mood: "night" },
      "18:9":   { imgs: ["images/kehf-magara.jpg", "images/sam-kervan.jpg", "images/kadir-gecesi.jpg"], mood: "sanctuary" },
      "18:23":  { imgs: ["images/kalem-parsomen.jpg", "images/kehf-magara.jpg", "images/hira.jpg"], mood: "sanctuary" },
      "9:40":   { imgs: ["images/sevr-hicret.jpg", "images/kehf-magara.jpg", "images/kuba-mescid.jpg"], mood: "desert" },
      "28:85":  { imgs: ["images/sevr-hicret.jpg", "images/sam-kervan.jpg", "images/mekke-fetih.jpg"], mood: "desert" },
      "9:108":  { imgs: ["images/kuba-mescid.jpg", "images/tesbih-mescid.jpg", "images/medine-mescid.jpg"], mood: "sanctuary" },
      "2:142":  { imgs: ["images/kibleteyn.jpg", "images/mekke-kabe.jpg", "images/isra-kudus.jpg"], mood: "sanctuary" },
      "2:186":  { imgs: ["images/hilal-oruc.jpg", "images/tesbih-mescid.jpg", "images/kadir-gecesi.jpg"], mood: "night" },
      "2:187":  { imgs: ["images/hilal-oruc.jpg", "images/medine-mescid.jpg", "images/kadir-gecesi.jpg"], mood: "night" },
      "2:189":  { imgs: ["images/hilal-oruc.jpg", "images/ay-yarilmasi.jpg", "images/medine-mescid.jpg"], mood: "night" },
      "8:1":    { imgs: ["images/bedir.jpg", "images/tebuk-col.jpg", "images/medine-mescid.jpg"], mood: "desert" },
      "8:9":    { imgs: ["images/bedir.jpg", "images/kadir-gecesi.jpg", "images/tebuk-col.jpg"], mood: "night" },
      "8:17":   { imgs: ["images/bedir.jpg", "images/fil-vakasi.jpg", "images/tebuk-col.jpg"], mood: "desert" },
      "8:67":   { imgs: ["images/bedir.jpg", "images/kalem-parsomen.jpg", "images/adalet-terazi.jpg"], mood: "desert" },
      "3:121":  { imgs: ["images/uhud.jpg", "images/medine-mescid.jpg", "images/tebuk-col.jpg"], mood: "desert" },
      "3:152":  { imgs: ["images/uhud.jpg", "images/tebuk-col.jpg", "images/hendek-medine.jpg"], mood: "desert" },
      "3:159":  { imgs: ["images/uhud.jpg", "images/baris-zeytin.jpg", "images/medine-mescid.jpg"], mood: "sanctuary" },
      "3:169":  { imgs: ["images/uhud.jpg", "images/ravza-veda.jpg", "images/kadir-gecesi.jpg"], mood: "sanctuary" },
      "3:172":  { imgs: ["images/uhud.jpg", "images/tebuk-col.jpg", "images/sam-kervan.jpg"], mood: "desert" },
      "33:9":   { imgs: ["images/hendek-medine.jpg", "images/kadir-gecesi.jpg", "images/medine-mescid.jpg"], mood: "night" },
      "33:21":  { imgs: ["images/hendek-medine.jpg", "images/ravza-veda.jpg", "images/tesbih-mescid.jpg"], mood: "sanctuary" },
      "48:1":   { imgs: ["images/hudeybiye.jpg", "images/baris-zeytin.jpg", "images/mekke-fetih.jpg"], mood: "sanctuary" },
      "48:18":  { imgs: ["images/hudeybiye.jpg", "images/baris-zeytin.jpg", "images/kuba-mescid.jpg"], mood: "sanctuary" },
      "48:24":  { imgs: ["images/hudeybiye.jpg", "images/baris-zeytin.jpg", "images/tesbih-mescid.jpg"], mood: "sanctuary" },
      "60:10":  { imgs: ["images/adalet-terazi.jpg", "images/hudeybiye.jpg", "images/baris-zeytin.jpg"], mood: "sanctuary" },
      "4:58":   { imgs: ["images/mekke-fetih.jpg", "images/adalet-terazi.jpg", "images/mekke-kabe.jpg"], mood: "sanctuary" },
      "49:13":  { imgs: ["images/mekke-fetih.jpg", "images/baris-zeytin.jpg", "images/adalet-terazi.jpg"], mood: "sanctuary" },
      "9:25":   { imgs: ["images/tebuk-col.jpg", "images/taif-baglari.jpg", "images/mekke-fetih.jpg"], mood: "desert" },
      "9:118":  { imgs: ["images/tebuk-col.jpg", "images/medine-mescid.jpg", "images/ravza-veda.jpg"], mood: "desert" },
      "5:3":    { imgs: ["images/arafat-veda.jpg", "images/mekke-fetih.jpg", "images/ravza-veda.jpg"], mood: "sanctuary" },
      "110:1":  { imgs: ["images/ravza-veda.jpg", "images/arafat-veda.jpg", "images/mekke-fetih.jpg"], mood: "sanctuary" },
      "2:281":  { imgs: ["images/ravza-veda.jpg", "images/kadir-gecesi.jpg", "images/tesbih-mescid.jpg"], mood: "sanctuary" }
    };
    if (EXACT_BOARDS[key]) return EXACT_BOARDS[key];

    // 2. Anlam/Konu tabanlı akıllı eşleştirme (kalan tüm hikayeler konusuna göre benzersiz 3 sahne alır)
    if (/(infak|sadaka|zekat|zekât|cömert|hurma|fakir|yetim|yoksul|köle|azad|leyl|mâûn|beled|fecr|îsâr)/.test(txt)) {
      return { imgs: ["images/infak-bereket.jpg", "images/kuba-mescid.jpg", "images/baris-zeytin.jpg"], mood: "sanctuary" };
    }
    if (/(adalet|miras|kadın|boşan|zıhar|iftira|ifk|hırsız|zırh|ölçü|tartı|mutaffif|faiz|ribâ|emanet|gıybet|alay|lakap)/.test(txt)) {
      return { imgs: ["images/adalet-terazi.jpg", "images/tesbih-mescid.jpg", "images/baris-zeytin.jpg"], mood: "sanctuary" };
    }
    if (/(oruç|ramazan|hilal|sahur|iftar|gece|teheccüd|kadir|ay\b|kamer)/.test(txt)) {
      return { imgs: ["images/hilal-oruc.jpg", "images/kadir-gecesi.jpg", "images/tesbih-mescid.jpg"], mood: "night" };
    }
    if (/(namaz|secde|kıble|cuma|abdest|teyemmüm|dua|zikir|tesbih|mescid|ihlas|felak|nas)/.test(txt)) {
      return { imgs: ["images/tesbih-mescid.jpg", "images/kuba-mescid.jpg", "images/mekke-kabe.jpg"], mood: "sanctuary" };
    }
    if (/(habeş|deniz|gemi|necaş|necâş)/.test(txt)) {
      return { imgs: ["images/deniz-firtina.jpg", "images/habesistan.jpg", "images/sam-kervan.jpg"], mood: "sea" };
    }
    if (/(tâif|taif|nahle|cin|bağ|üzüm)/.test(txt)) {
      return { imgs: ["images/taif-baglari.jpg", "images/cinler-nahle.jpg", "images/hira.jpg"], mood: "night" };
    }
    if (/(tebük|huneyn|mûte|bedir|uhud|hendek|nadîr|kureyza|savaş|seriyye|cihad|dırâr|münafık)/.test(txt)) {
      return { imgs: [baseImg || "images/tebuk-col.jpg", "images/hendek-medine.jpg", "images/medine-mescid.jpg"], mood: "desert" };
    }
    if (/(barış|aff|hoşgörü|kardeş|hudeybiye|heyet|necrân|vüfûd|merhamet|tövbe)/.test(txt)) {
      return { imgs: ["images/baris-zeytin.jpg", "images/ravza-veda.jpg", "images/tesbih-mescid.jpg"], mood: "sanctuary" };
    }
    if (/(ilim|oku|kalem|kitap|vahiy|soru|ruh|kehf|masal|şiir|yusuf|kıssa)/.test(txt)) {
      return { imgs: ["images/kalem-parsomen.jpg", "images/yusuf-misir.jpg", "images/hira.jpg"], mood: "sanctuary" };
    }
    if (/(hicret|sevr|mağara|kervan|yolculuk|şam)/.test(txt)) {
      return { imgs: ["images/sevr-hicret.jpg", "images/sam-kervan.jpg", "images/kuba-mescid.jpg"], mood: "desert" };
    }

    // 3. Dönem varsayılanı (çeşitli 3 sahne)
    const fallbackPools = {
      "ilk-vahiy":  { imgs: ["images/hira.jpg", "images/kalem-parsomen.jpg", "images/safa-tepesi.jpg"], mood: "night" },
      "mekke":      { imgs: ["images/mekke-kabe.jpg", "images/sam-kervan.jpg", "images/taif-baglari.jpg"], mood: "desert" },
      "medine":     { imgs: ["images/kuba-mescid.jpg", "images/medine-mescid.jpg", "images/baris-zeytin.jpg"], mood: "sanctuary" },
      "fetih-veda": { imgs: ["images/mekke-fetih.jpg", "images/arafat-veda.jpg", "images/ravza-veda.jpg"], mood: "sanctuary" }
    };
    const fb = fallbackPools[evre] || fallbackPools.mekke;
    const list = baseImg ? [baseImg] : [];
    fb.imgs.forEach((img) => { if (!list.includes(img) && list.length < 3) list.push(img); });
    return { imgs: list, mood: fb.mood };
  }

  // Mevcut 100 hikayeyi önce kendi h01..h100 ses dosyalarıyla kilitle ki yeni 40 hikaye araya girdiğinde hiçbir ses kaymasın!
  const baseEnriched = window.NUZUL_DATA.ayahStories.map((st) => {
    const key = `${st.surah}:${st.from}`;
    const meta = CHRONO_META[key];
    const s = surahById.get(st.surah);
    const fallbackOrder = s ? (s.nuzul * 10) : 999;
    const isMedeni = s && s.period === "Medeni";
    const tarihTxt = meta ? meta.tarih : (isMedeni ? "Medine Dönemi (622–632)" : "Mekke Dönemi (610–622)");
    const evreVal = meta ? meta.evre : (isMedeni ? "medine" : "mekke");
    const baseImg = meta ? meta.gorsel : (isMedeni ? "images/medine-mescid.jpg" : "images/mekke-kabe.jpg");
    const sb = pickThematicStoryboard(st, baseImg, evreVal);
    return {
      ...st,
      ayetSayisi: (st.to - st.from) + 1,
      tarihSira: meta ? meta.sira : fallbackOrder,
      tarih: tarihTxt,
      yas: calcProphetAge(tarihTxt, isMedeni),
      yer: meta ? meta.yer : (isMedeni ? "Medine" : "Mekke"),
      evre: evreVal,
      gorsel: sb.imgs[0],
      gorseller: sb.imgs,
      atmosfer: sb.mood
    };
  });

  baseEnriched.sort((a, b) => a.tarihSira - b.tarihSira);
  baseEnriched.forEach((st, idx) => {
    st.audioFile = `audio/hikaye/h${String(idx + 1).padStart(2, "0")}.mp3`;
  });

  // Yeni 40 Sahîh Esbâb-ı Nüzûl Hikayesini (e01..e40.mp3) ekle
  const existingKeySet = new Set(baseEnriched.map((x) => `${x.surah}:${x.from}`));
  const extra40 = (window.ESBAB_EK40 || [])
    .filter((st) => !existingKeySet.has(`${st.surah}:${st.from}`))
    .map((st) => {
      const s = surahById.get(st.surah);
      const isMedeni = s && s.period === "Medeni";
      const evreVal = st.evre || (isMedeni ? "medine" : "mekke");
      const sb = pickThematicStoryboard(st, st.gorsel, evreVal);
      return {
        ...st,
        ayetSayisi: (st.to - st.from) + 1,
        yas: calcProphetAge(st.tarih, isMedeni),
        gorsel: sb.imgs[0],
        gorseller: sb.imgs,
        atmosfer: sb.mood
      };
    });

  const enriched = [...baseEnriched, ...extra40];
  enriched.sort((a, b) => a.tarihSira - b.tarihSira);
  enriched.forEach((st, idx) => {
    st.kronolojiNo = idx + 1;
  });

  window.NUZUL_DATA.ayahStories = enriched;

  // Günlük Öğrenme Planı da 610 Hira'dan başlayarak tarihsel sırayla ilerlesin
  window.NUZUL_DATA.dailyPlan = enriched.map((item) => ({
    surah: item.surah,
    ayah: item.from,
    toAyah: item.to,
    baslik: `#${item.kronolojiNo} — ${item.baslik}`
  }));
})();
