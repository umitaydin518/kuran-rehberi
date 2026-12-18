// Kronolojik Vahiy Adımları (1, 2, 3, 4...)
// İlk vahiyden son inen ayetlere kadar hangi ayet/pasajın hangi sureye hangi ayet numarasıyla
// eklendiği, nerede indiği ve klasik kaynağı (Süyûtî el-İtkân, Diyanet Nüzul Tertibi, Buhârî/Müslim).
(function buildVahiySirasi() {
  const QURAN = window.QURAN_DATA || [];
  const NUZUL = window.NUZUL_DATA || { surahStories: {} };
  const surahById = new Map();
  QURAN.forEach((s) => surahById.set(s.id, s));

  // Klasik kaynaklarda parçalı (pasaj bazlı) inişi ve özel mekanı kesin kaydedilen öncelikli adımlar
  const SPECIAL_BY_SURAH = {
    96: [
      {
        surah: 96, from: 1, to: 5,
        yer: "Hira Mağarası (Nur Dağı) — Mekke (610 Ramazan)",
        eklenmeNotu: "Kur'an'ın ilk inen 5 ayetidir. Alak Suresi'ne (96. Sure) 1–5. ayetler olarak yerleştirildi; surenin geri kalan 6–19. ayetleri daha sonra Mekke'de inip devamına eklendi.",
        kaynak: "Sahîh-i Buhârî, Bed'ü'l-Vahy 3; Sahîh-i Müslim, Îmân 252; Süyûtî, el-İtkân"
      },
      {
        surah: 96, from: 6, to: 19,
        yer: "Mekke — Kâbe / Makâm-ı İbrahim çevresi",
        eklenmeNotu: "Ebû Cehil'in Kâbe'de namazı engelleme girişimi üzerine nazil olup daha önce inen ilk 5 ayetin devamına 6–19. ayetler olarak eklendi.",
        kaynak: "Sahîh-i Müslim, Sıfatü'l-Kıyâme 38; Sünen-i Tirmizî, Tefsîr 96",
        insertAfterNuzul: 6
      }
    ],
    68: [
      {
        surah: 68, from: 1, to: 7,
        yer: "Mekke (İlk Vahiy Dönemi)",
        eklenmeNotu: "Alak 1–5'in hemen ardından indi ve Kalem Suresi'ne (68. Sure) 1–7. ayetler olarak eklendi; surenin devamı (8–52) Mekke'de peyderpey tamamlandı.",
        kaynak: "İbn Abbâs nüzul tertibi; Süyûtî, el-İtkân; Diyanet Kur'an Yolu, c. 5"
      },
      {
        surah: 68, from: 8, to: 52,
        yer: "Mekke (Erken Dönem — Kureyş'in alay ve iftiralarına cevap)",
        eklenmeNotu: "Kalem Suresi'nin (68. Sure) 1–7. ayetlerinin devamı olarak indi; bahçe sahipleri kıssası ve sabır tavsiyesiyle surenin 8–52. ayetlerini tamamladı.",
        kaynak: "Süyûtî, el-İtkân; Diyanet Kur'an Yolu, c. 5, Kalem Suresi",
        insertAfterNuzul: 7
      }
    ],
    73: [
      {
        surah: 73, from: 1, to: 19,
        yer: "Mekke (Erken Dönem)",
        eklenmeNotu: "Müzzemmil Suresi'nin (73. Sure) 1–19. ayetleri Mekke'de indi. Gece namazını hafifleten 20. ayet ise daha sonra inerek surenin sonuna eklendi.",
        kaynak: "Sahîh-i Müslim, Salâtü'l-Müsâfirîn 139; TDV İslâm Ansiklopedisi, 'Müzzemmil Suresi'"
      },
      {
        surah: 73, from: 20, to: 20,
        yer: "Mekke sonu / Medine (Gece namazının hafifletilmesi)",
        eklenmeNotu: "Sahîh-i Müslim'de Hz. Âişe'nin rivayetine göre gece namazı yükümlülüğünü hafifleten bu ayet sonradan nazil olup Müzzemmil Suresi'nin (73. Sure) 20. ayeti olarak sonuna eklendi.",
        kaynak: "Sahîh-i Müslim, Salâtü'l-Müsâfirîn 139; TDV İslâm Ansiklopedisi, 'Müzzemmil Suresi'",
        insertAfterNuzul: 87
      }
    ],
    74: [
      {
        surah: 74, from: 1, to: 7,
        yer: "Mekke (Fetret-i Vahiy sonrası)",
        eklenmeNotu: "Vahyin kısa kesintisinin ardından 'Kalk ve uyar!' emriyle indi; Müddessir Suresi'ne (74. Sure) 1–7. ayetler olarak yerleştirildi. Surenin 8–56. ayetleri daha sonra Velîd b. Muğîre olayı ve devamında eklendi.",
        kaynak: "Sahîh-i Buhârî, Bed'ü'l-Vahy 4; Tefsîr 74/1–5"
      },
      {
        surah: 74, from: 8, to: 56,
        yer: "Mekke (Velîd b. Muğîre hadisesi ve kıyamet uyarıları)",
        eklenmeNotu: "Velîd b. Muğîre'nin Kur'an hakkında 'sihirdir' demesi üzerine nazil olan ayetlerle birlikte Müddessir Suresi'nin (74. Sure) 8–56. ayetleri tamamlandı.",
        kaynak: "Vâhidî, Esbâbü'n-Nüzûl; İbn Hişâm, es-Sîre; Diyanet Kur'an Yolu, c. 5",
        insertAfterNuzul: 8
      }
    ],
    1: [
      {
        surah: 1, from: 1, to: 7,
        yer: "Mekke (Namazın farz kılınmaya başladığı ilk yıllar)",
        eklenmeNotu: "Bir bütün halinde tek seferde inen ilk suredir. Mushaf'ın açılışına 1. Sure (1–7. ayetler) olarak yerleştirildi.",
        kaynak: "Sahîh-i Buhârî, Tefsîr 1; Vâhidî, Esbâbü'n-Nüzûl; Diyanet Kur'an Yolu, c. 1"
      }
    ],
    111: [
      {
        surah: 111, from: 1, to: 5,
        yer: "Safa Tepesi — Mekke (Açıktan Davet Başlangıcı)",
        eklenmeNotu: "Hz. Peygamber'in Safa tepesinden Kureyş'i daveti üzerine Ebû Leheb'in hakareti akabinde tam sure (1–5. ayetler) olarak indi ve 111. Sure olarak Mushaf'ta yer aldı.",
        kaynak: "Sahîh-i Buhârî, Tefsîr 111/1–4; Sahîh-i Müslim, Îmân 355"
      }
    ],
    93: [
      {
        surah: 93, from: 1, to: 11,
        yer: "Mekke (Vahyin kısa süre gecikmesi üzerine)",
        eklenmeNotu: "Tam sure (1–11. ayetler) olarak indi ve Mushaf'a 93. Sure olarak eklendi.",
        kaynak: "Sahîh-i Buhârî, Tefsîr 93/1; Sahîh-i Müslim, Cihâd 114"
      }
    ],
    80: [
      {
        surah: 80, from: 1, to: 10,
        yer: "Mekke (Kureyş liderleriyle görüşme meclisi)",
        eklenmeNotu: "Görme engelli sahabe Abdullah b. Ümmü Mektûm hadisesi üzerine inip Abese Suresi'nin (80. Sure) 1–10. ayetleri olarak başa eklendi; devamı (11–42) sureyi tamamladı.",
        kaynak: "Sünen-i Tirmizî, Tefsîr 80; İmam Mâlik, el-Muvatta"
      },
      {
        surah: 80, from: 11, to: 42,
        yer: "Mekke (Kur'an'ın yüceliği ve ahiret sahnesi)",
        eklenmeNotu: "Abese Suresi'nin (80. Sure) devamı olarak nazil olup 11–42. ayetlerle sureyi tamamladı.",
        kaynak: "Süyûtî, el-İtkân; Diyanet Kur'an Yolu, c. 5, Abese Suresi",
        insertAfterNuzul: 24
      }
    ],
    83: [
      {
        surah: 83, from: 1, to: 36,
        donem: "Medeni",
        yer: "Medine (622 — Hicret başı; bazı kaynaklarda Mekke'nin son suresi)",
        eklenmeNotu: "Mutaffifîn Suresi (83. Sure, 1–36. ayetler) klasik kaynaklarda Mekke döneminin sonu ile Hicret'in hemen başı (Medine'nin ilk suresi) arasında zikredilir. İbn Abbâs'ın Sünen-i İbn Mâce'deki rivayetine göre Peygamberimiz Medine'ye geldiğinde ölçü ve tartıda hile yaygın olduğu için nazil olmuştur.",
        kaynak: "Sünen-i İbn Mâce, Ticârât 35; Vâhidî, Esbâbü'n-Nüzûl; TDV İslâm Ansiklopedisi, 'Mutaffifîn Suresi'"
      }
    ],
    11: [
      {
        surah: 11, from: 1, to: 123,
        donem: "Mekki",
        yer: "Mekke Dönemi (52. sırada nazil; 114. ayet Medine'de)",
        eklenmeNotu: "Hûd Suresi (11. Sure, 1–123. ayetler) genel olarak Mekke döneminin son yıllarında nazil olmuştur. Klasik tefsir ve hadis kaynakları (Buhârî, Müslim) surenin 114. ayetinin ('İyilikler kötülükleri giderir') ise Medine'de inerek sureye eklendiğini kaydeder.",
        kaynak: "Sahîh-i Buhârî, Mevâkît 4; Sahîh-i Müslim, Tevbe 42; Diyanet Kur'an Yolu, c. 3"
      }
    ],
    2: [
      {
        surah: 2, from: 1, to: 141,
        yer: "Medine (Hicretten hemen sonra — Medeni dönemin başı)",
        eklenmeNotu: "Medine'de inmeye başlayan ilk suredir (Bakara, 2. Sure). Medine dönemi boyunca farklı olaylar üzerine parça parça inen ayetler Hz. Peygamber'in (s.a.v.) işaretiyle bu sureye eklendi.",
        kaynak: "Süyûtî, el-İtkân; Diyanet Kur'an Yolu, c. 1, Bakara Suresi girişi"
      },
      {
        surah: 2, from: 142, to: 144,
        yer: "Medine — Mescid-i Kıbleteyn (Hicri 2, Şaban)",
        eklenmeNotu: "Kıblenin Kudüs'ten Kâbe'ye çevrilmesi emri olarak indi ve Bakara Suresi'ne (2. Sure) 142–144. ayetler olarak eklendi.",
        kaynak: "Sahîh-i Buhârî, Salât 31; Tefsîr 2/12–19",
        insertAfterNuzul: 88
      },
      {
        surah: 2, from: 145, to: 280,
        yer: "Medine (Hicri 2–10 — Oruç, Hac, Âyetü'l-Kürsî, İnfak ve Ribâ hükümleri)",
        eklenmeNotu: "Kıble değişikliğinin ardından Medine dönemi boyunca peyderpey nazil olan ahkâm, Ramazan orucu, Hac, Âyetü'l-Kürsî (2:255) ve faiz yasağı ayetleri Hz. Peygamber'in (s.a.v.) işaretiyle Bakara Suresi'ne (2. Sure, 145–280. ayetler) yerleştirildi.",
        kaynak: "Sahîh-i Buhârî, Tefsîr 2; Süyûtî, el-İtkân; Diyanet Kur'an Yolu, c. 1",
        insertAfterNuzul: 89
      },
      {
        surah: 2, from: 282, to: 286,
        yer: "Medine (Borçlanma ayeti ve Âmenerrasûlü)",
        eklenmeNotu: "Kur'an'ın en uzun ayeti olan Müdâyene (borçlanma) ayeti (2:282) ile Bakara Suresi'nin son iki ayeti Âmenerrasûlü (2:285–286) surenin sonuna yerleştirildi.",
        kaynak: "Sahîh-i Buhârî, Fedâilü'l-Kur'ân 10; Sahîh-i Müslim, Salâtü'l-Müsâfirîn 255",
        insertAfterNuzul: 113
      },
      {
        surah: 2, from: 281, to: 281,
        yer: "Medine / Veda Dönemi (Hicri 10 — Son İnen Ayetlerden)",
        eklenmeNotu: "İbn Abbâs ve cumhurun rivayetine göre Kur'an'da en son inen ayettir ('Allah'a döndürüleceğiniz günden sakının...'). Hz. Peygamber'in (s.a.v.) talimatıyla Bakara Suresi'nin 281. ayeti olarak yerleştirildi.",
        kaynak: "Sahîh-i Buhârî, Tefsîr 2/56; Süyûtî, el-İtkân; TDV İslâm Ansiklopedisi, 'Bakara Suresi'",
        insertAfterNuzul: 114
      }
    ],
    5: [
      {
        surah: 5, from: 1, to: 120,
        yer: "Medine — Hudeybiye sonrası ile Veda Haccı arası",
        eklenmeNotu: "Son dönem Medeni surelerindendir (5. Sure). Özellikle 3. ayet ('Bugün dininizi kemale erdirdim') Veda Haccı'nda Arafat'ta Cuma günü nazil olup Mâide Suresi'nin 3. ayeti olarak eklendi.",
        kaynak: "Sahîh-i Buhârî, Îmân 33; Sahîh-i Müslim, Tefsîr 3–5"
      }
    ],
    9: [
      {
        surah: 9, from: 1, to: 129,
        yer: "Medine — Tebük Seferi dönüşü (Hicri 9)",
        eklenmeNotu: "Başında Besmele bulunmayan tek suredir (9. Sure). Tebük Seferi ve son Medine yılı ahkamıyla inip 1–129. ayetler halinde tamamlandı.",
        kaynak: "Sahîh-i Buhârî, Tefsîr 9; Diyanet Kur'an Yolu, c. 3, Tevbe Suresi"
      }
    ],
    110: [
      {
        surah: 110, from: 1, to: 3,
        yer: "Mina / Veda Haccı (veya Mekke'nin Fethi sonrası)",
        eklenmeNotu: "Bir bütün olarak inen son suredir. 1–3. ayetler halinde Nasr Suresi (110. Sure) olarak Mushaf'a eklendi.",
        kaynak: "Sahîh-i Müslim, Tefsîr 34; Sahîh-i Buhârî, Tefsîr 110/1–4"
      }
    ]
  };

  const surahsByNuzul = [...QURAN].sort((a, b) => a.nuzul - b.nuzul);
  const steps = [];
  const deferred = [];

  surahsByNuzul.forEach((s) => {
    const specialList = SPECIAL_BY_SURAH[s.id];
    const st = NUZUL.surahStories[s.id] || {};

    if (specialList) {
      specialList.forEach((item) => {
        if (item.insertAfterNuzul) {
          deferred.push(item);
        } else {
          steps.push({
            surah: s.id,
            from: item.from,
            to: item.to,
            donem: item.donem || s.period,
            yer: item.yer,
            eklenmeNotu: item.eklenmeNotu,
            kaynak: item.kaynak,
            nuzulOrder: s.nuzul
          });
        }
      });
    } else {
      steps.push({
        surah: s.id,
        from: 1,
        to: s.count,
        donem: s.period,
        yer: s.period === "Mekki"
          ? `Mekke Dönemi (${st.donem || `${s.nuzul}. sırada nazil`})`
          : `Medine Dönemi (${st.donem || `${s.nuzul}. sırada nazil`})`,
        eklenmeNotu: `${s.name} Suresi'ne (${s.id}. Sure) 1–${s.count}. ayetler olarak eklendi. ${st.hikaye || ""}`,
        kaynak: (st.kaynaklar && st.kaynaklar.length)
          ? st.kaynaklar.slice(0, 2).join("; ")
          : "Diyanet İşleri Başkanlığı Nüzul Tertibi; Süyûtî, el-İtkân",
        nuzulOrder: s.nuzul
      });
    }

    // Bu nüzul sırasından hemen sonra eklenmesi gereken parçalı vahiyleri araya yerleştir
    deferred
      .filter((d) => d.insertAfterNuzul === s.nuzul)
      .forEach((d) => {
        const ds = surahById.get(d.surah);
        steps.push({
          surah: d.surah,
          from: d.from,
          to: d.to,
          donem: ds ? ds.period : "Mekki",
          yer: d.yer,
          eklenmeNotu: d.eklenmeNotu,
          kaynak: d.kaynak,
          nuzulOrder: s.nuzul
        });
      });
  });

  // 1, 2, 3, 4... şeklinde kesin sıra numarası + Tarih ve Efendimiz'in (s.a.v.) Yaşı
  function deriveVahiyDateAndAge(step) {
    const yer = step.yer || "";
    const m = yer.match(/(61\d|62\d|63[0-2])/);
    if (m) {
      const yr = Number(m[1]);
      return { tarih: `${yr}`, yas: `~${yr - 570} Yaşında` };
    }
    const hm = yer.match(/Hicri\s*(\d+)/i);
    if (hm) {
      const h = Number(hm[1]);
      const yr = 622 + h;
      return { tarih: `~${yr} (Hicri ${h})`, yas: `~${yr - 570} Yaşında` };
    }
    if (step.donem === "Medeni") {
      return { tarih: "Medine Dönemi (622–632)", yas: "53–63 Yaş Arası" };
    }
    if (step.nuzulOrder <= 20) return { tarih: "Erken Mekke (610–615)", yas: "40–45 Yaş Arası" };
    if (step.nuzulOrder <= 55) return { tarih: "Orta Mekke (615–619)", yas: "45–49 Yaş Arası" };
    return { tarih: "Geç Mekke (619–622)", yas: "49–52 Yaş Arası" };
  }

  window.VAHIY_SIRASI = steps.map((step, idx) => {
    const da = deriveVahiyDateAndAge(step);
    return {
      no: idx + 1,
      tarih: da.tarih,
      yas: da.yas,
      ...step
    };
  });
})();
