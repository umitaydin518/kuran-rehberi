import json
import os
import urllib.request

# Standart Diyanet / Ezher Nüzul (İniş) Sırası: indeks+1 = iniş sırası, değer = Mushaf sure no
NUZUL_SEQUENCE = [
    96, 68, 73, 74, 1, 111, 81, 87, 92, 89, 93, 94, 103, 100, 108, 102, 107, 109,
    105, 113, 114, 112, 53, 80, 97, 91, 85, 95, 106, 101, 75, 104, 77, 50, 90, 86,
    54, 38, 7, 72, 36, 25, 35, 19, 20, 56, 26, 27, 28, 17, 10, 11, 12, 15, 6, 37,
    31, 34, 39, 40, 41, 42, 43, 44, 45, 46, 51, 88, 18, 16, 71, 14, 21, 23, 32, 52,
    67, 69, 70, 78, 79, 82, 84, 30, 29, 83,
    # Medeni dönem (87 - 114)
    2, 8, 3, 33, 60, 4, 99, 57, 47, 13, 55, 76, 65, 98, 59, 24, 22, 63, 58, 49, 66,
    64, 61, 62, 48, 5, 9, 110
]

assert len(NUZUL_SEQUENCE) == 114, f"Expected 114, got {len(NUZUL_SEQUENCE)}"
assert set(NUZUL_SEQUENCE) == set(range(1, 115)), "Duplicate or missing surah in NUZUL_SEQUENCE"

NUZUL_MAP = {surah_no: idx + 1 for idx, surah_no in enumerate(NUZUL_SEQUENCE)}

# 114 Sure Türkçe Adı ve Anlamı
SURAH_META_TR = {
    1: ("Fâtiha", "Açılış"),
    2: ("Bakara", "İnek"),
    3: ("Âl-i İmrân", "İmrân Ailesi"),
    4: ("Nisâ", "Kadınlar"),
    5: ("Mâide", "Sofra"),
    6: ("En'âm", "Hayvanlar / Davarlar"),
    7: ("A'râf", "Yüksek Yerler"),
    8: ("Enfâl", "Ganimetler"),
    9: ("Tevbe", "Tövbe / Bağışlanma"),
    10: ("Yûnus", "Hz. Yûnus"),
    11: ("Hûd", "Hz. Hûd"),
    12: ("Yûsuf", "Hz. Yûsuf"),
    13: ("Ra'd", "Gök Gürültüsü"),
    14: ("İbrâhîm", "Hz. İbrâhîm"),
    15: ("Hicr", "Taşlı Bölge (Hicr)"),
    16: ("Nahl", "Bal Arısı"),
    17: ("İsrâ", "Gece Yürüyüşü"),
    18: ("Kehf", "Mağara"),
    19: ("Meryem", "Hz. Meryem"),
    20: ("Tâhâ", "Tâ-Hâ"),
    21: ("Enbiyâ", "Peygamberler"),
    22: ("Hac", "Hac İbadeti"),
    23: ("Mü'minûn", "Müminler"),
    24: ("Nûr", "Işık / Aydınlık"),
    25: ("Furkân", "Hakkı Bâtıldan Ayıran"),
    26: ("Şuarâ", "Şairler"),
    27: ("Neml", "Karınca"),
    28: ("Kasas", "Kıssalar / Anlatılar"),
    29: ("Ankebût", "Örümcek"),
    30: ("Rûm", "Rumlular / Bizans"),
    31: ("Lokmân", "Hz. Lokmân"),
    32: ("Secde", "Secde"),
    33: ("Ahzâb", "Gruplar / Müttefikler"),
    34: ("Sebe'", "Sebe' Halkı"),
    35: ("Fâtır", "Yaratan"),
    36: ("Yâsîn", "Yâ-Sîn"),
    37: ("Sâffât", "Saf Tutanlar"),
    38: ("Sâd", "Sâd"),
    39: ("Zümer", "Gruplar / Topluluklar"),
    40: ("Mü'min", "İnanan (Gâfir)"),
    41: ("Fussilet", "Açıklanmış Ayetler"),
    42: ("Şûrâ", "Danışma / İstişare"),
    43: ("Zuhruf", "Altın Süsler"),
    44: ("Duhân", "Duman"),
    45: ("Câsiye", "Diz Çökenler"),
    46: ("Ahkâf", "Kum Tepeleri"),
    47: ("Muhammed", "Hz. Muhammed (s.a.v.)"),
    48: ("Fetih", "Zafer / Fetih"),
    49: ("Hucurât", "Odalar"),
    50: ("Kâf", "Kâf"),
    51: ("Zâriyât", "Savurup Dağıtanlar"),
    52: ("Tûr", "Tûr Dağı"),
    53: ("Necm", "Yıldız"),
    54: ("Kamer", "Ay"),
    55: ("Rahmân", "Çok Merhametli"),
    56: ("Vâkıa", "Gerçekleşecek Olay"),
    57: ("Hadîd", "Demir"),
    58: ("Mücâdele", "Tartışma / Mücadele"),
    59: ("Haşr", "Toplanma / Sürgün"),
    60: ("Mümtehine", "İmtihan Edilen Kadın"),
    61: ("Saf", "Sıra / Saf"),
    62: ("Cum'a", "Cuma Günü"),
    63: ("Münâfikûn", "Münafıklar"),
    64: ("Tegâbün", "Aldanışın Ortaya Çıkması"),
    65: ("Talâk", "Boşanma"),
    66: ("Tahrîm", "Yasaklama"),
    67: ("Mülk", "Hükümranlık"),
    68: ("Kalem", "Kalem"),
    69: ("Hâkka", "Gerçekleşecek Kıyamet"),
    70: ("Meâric", "Yükselme Dereceleri"),
    71: ("Nûh", "Hz. Nûh"),
    72: ("Cin", "Cinler"),
    73: ("Müzzemmil", "Örtünüp Bürünen"),
    74: ("Müddessir", "Örtüsüne Bürünen"),
    75: ("Kıyâmet", "Diriliş Günü"),
    76: ("İnsân", "İnsan"),
    77: ("Mürselât", "Gönderilenler"),
    78: ("Nebe'", "Büyük Haber"),
    79: ("Nâziât", "Söküp Çıkaranlar"),
    80: ("Abese", "Yüzünü Ekşitti"),
    81: ("Tekvîr", "Dürülüp Bükülme"),
    82: ("İnfitâr", "Yarılma"),
    83: ("Mutaffifîn", "Ölçüde Hile Yapanlar"),
    84: ("İnşikâk", "Göğün Yarılması"),
    85: ("Burûc", "Burçlar"),
    86: ("Târık", "Gece Gelen Yıldız"),
    87: ("A'lâ", "En Yüce"),
    88: ("Gâşiye", "Her Şeyi Kaplayan"),
    89: ("Fecr", "Şafak Vakti"),
    90: ("Beled", "Şehir (Mekke)"),
    91: ("Şems", "Güneş"),
    92: ("Leyl", "Gece"),
    93: ("Duhâ", "Kuşluk Vakti"),
    94: ("İnşirâh", "Göğsün Ferahlaması"),
    95: ("Tîn", "İncir"),
    96: ("Alak", "Asılıp Tutunan / Embriyo"),
    97: ("Kadr", "Kadir Gecesi"),
    98: ("Beyyine", "Açık Delil"),
    99: ("Zilzâl", "Deprem / Sarsıntı"),
    100: ("Âdiyât", "Hızlı Koşan Atlar"),
    101: ("Kâria", "Kapıyı Çalan Felaket"),
    102: ("Tekâsür", "Çoğaltma Yarışı"),
    103: ("Asr", "Zaman / İkindi"),
    104: ("Hümeze", "Alay Eden / Çekiştiren"),
    105: ("Fîl", "Fil Ordusu"),
    106: ("Kureyş", "Kureyş Kabilesi"),
    107: ("Mâûn", "Küçük Yardım / Zekât"),
    108: ("Kevser", "Bol Nimet"),
    109: ("Kâfirûn", "İnkârcılar"),
    110: ("Nasr", "Yardım ve Zafer"),
    111: ("Tebbet", "Kurusun (Mesed)"),
    112: ("İhlâs", "Samimiyet / Tevhid"),
    113: ("Felak", "Sabah Aydınlığı"),
    114: ("Nâs", "İnsanlar"),
}


def fetch_json(url: str) -> dict:
    req = urllib.request.Request(url, headers={"User-Agent": "KuranRehberiBuilder/1.0"})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.loads(resp.read().decode("utf-8"))


def main():
    print("Arapca metin indiriliyor (quran-uthmani)...")
    ar_data = fetch_json("https://api.alquran.cloud/v1/quran/quran-uthmani")["data"]["surahs"]
    print("Kolay Hat / Imla metni indiriliyor (quran-simple)...")
    sm_data = fetch_json("https://api.alquran.cloud/v1/quran/quran-simple")["data"]["surahs"]
    print("Diyanet Turkce meal indiriliyor (tr.diyanet)...")
    tr_data = fetch_json("https://api.alquran.cloud/v1/quran/tr.diyanet")["data"]["surahs"]
    print("Turkce okunus indiriliyor (tr.transliteration)...")
    tl_data = fetch_json("https://api.alquran.cloud/v1/quran/tr.transliteration")["data"]["surahs"]

    surahs = []
    total_ayahs = 0
    bismillah_uthmani = "بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ "
    bismillah_simple = "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ "

    for i in range(114):
        ar_s = ar_data[i]
        sm_s = sm_data[i]
        tr_s = tr_data[i]
        tl_s = tl_data[i]
        s_no = ar_s["number"]
        name_tr, meaning_tr = SURAH_META_TR[s_no]
        nuzul_order = NUZUL_MAP[s_no]
        period = "Mekki" if nuzul_order <= 86 else "Medeni"

        ayahs = []
        start_page = ar_s["ayahs"][0]["page"]
        for a_ar, a_sm, a_tr, a_tl in zip(ar_s["ayahs"], sm_s["ayahs"], tr_s["ayahs"], tl_s["ayahs"]):
            ar_text = a_ar["text"].strip()
            sm_text = a_sm["text"].strip()
            if s_no not in (1, 9) and a_ar["numberInSurah"] == 1:
                if ar_text.startswith(bismillah_uthmani):
                    ar_text = ar_text[len(bismillah_uthmani):].strip()
                if sm_text.startswith(bismillah_simple):
                    sm_text = sm_text[len(bismillah_simple):].strip()

            # [numInSurah, uthmaniAr, trRead, trMeal, simpleAr, page, juz, globalNo]
            ayahs.append([
                a_ar["numberInSurah"],
                ar_text,
                a_tl["text"].strip(),
                a_tr["text"].strip(),
                sm_text,
                a_ar["page"],
                a_ar["juz"],
                a_ar["number"]
            ])
            total_ayahs += 1

        surahs.append({
            "id": s_no,
            "nuzul": nuzul_order,
            "name": name_tr,
            "arName": ar_s["name"],
            "meaning": meaning_tr,
            "period": period,
            "count": len(ayahs),
            "startPage": start_page,
            "ayahs": ayahs
        })

    out_dir = os.path.join(os.path.dirname(__file__), "..", "data")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "quran-data.js")

    payload = json.dumps(surahs, ensure_ascii=False, separators=(",", ":"))
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("window.QURAN_DATA = ")
        f.write(payload)
        f.write(";\n")

    size_mb = os.path.getsize(out_path) / (1024 * 1024)
    print(f"Tamamlandi! {len(surahs)} sure, {total_ayahs} ayet -> {out_path} ({size_mb:.2f} MB)")


if __name__ == "__main__":
    main()
