// Siyer Atlası — 571'den 632'ye Kronolojik, Kaynaklı, Haritalı ve Resimli Hz. Peygamber (s.a.v.) Tarihi
// Temel Kaynaklar: Dr. Şevki Ebû Halîl (Siyer Atlası), İbn Hişâm (es-Sîretü'n-Nebeviyye),
// İbn Sa'd (et-Tabakâtü'l-Kübrâ), Sahîh-i Buhârî, Sahîh-i Müslim, TDV İslâm Ansiklopedisi.
window.SIYER_ATLASI = {
  // SVG Harita Koordinatları (viewBox: 0 0 800 560)
  places: {
    kudus:      { name: "Kudüs (Mescid-i Aksâ)", x: 255, y: 66 },
    sam:        { name: "Şam / Busrâ", x: 325, y: 52 },
    mute:       { name: "Mûte", x: 288, y: 112 },
    tebuk:      { name: "Tebük", x: 315, y: 168 },
    hayber:     { name: "Hayber", x: 378, y: 245 },
    uhud:       { name: "Uhud Dağı", x: 405, y: 274 },
    medine:     { name: "Medine (Yesrib)", x: 396, y: 292 },
    bedir:      { name: "Bedir Ovası", x: 356, y: 318 },
    ebva:       { name: "Ebvâ", x: 374, y: 352 },
    hudeybiye:  { name: "Hudeybiye", x: 402, y: 398 },
    hira:       { name: "Hira (Nur Dağı)", x: 432, y: 392 },
    mekke:      { name: "Mekke (Kâbe)", x: 422, y: 408 },
    sevr:       { name: "Sevr Mağarası", x: 418, y: 424 },
    arafat:     { name: "Arafat / Mina", x: 444, y: 414 },
    taif:       { name: "Tâif", x: 468, y: 432 },
    habesistan: { name: "Habeşistan (Aksum)", x: 215, y: 495 }
  },

  events: [
    {
      no: 1,
      tarih: "571 (Fil Yılı — 12 Rebîülevvel)",
      evre: "oncesi",
      yer: "Mekke — Kâbe Çevresi",
      placeId: "mekke",
      route: [],
      gorsel: "images/mekke-kabe.jpg",
      baslik: "Fil Vakası ve Hz. Muhammed'in (s.a.v.) Kutlu Doğumu",
      ayetRef: { surah: 105, ayah: 1, label: "Fîl Suresi (105:1–5)" },
      anlatim: [
        "Miladi 571 yılında Habeşistan'ın Yemen valisi Ebrehe, Kâbe'yi yıkmak üzere önünde büyük bir fil bulunan kalabalık bir orduyla Mekke'ye yürüdü. Allah Teâlâ'nın gönderdiği Ebâbîl kuşlarıyla bu ordu bozguna uğratıldı ve o yıl tarihe 'Fil Yılı' olarak geçti.",
        "Fil Vakası'ndan yaklaşık elli gün sonra, Kureyş kabilesinin Hâşimoğulları kolundan Abdullah ile Vehb'in kızı Âmine'nin oğlu Hz. Muhammed (s.a.v.) Mekke'de dünyaya geldi. Babası Abdullah, onun doğumundan önce Şam ticaretinden dönerken Yesrib'de (Medine) vefat etmişti. Dedesi Abdülmuttalib, torununu Kâbe'ye götürüp Allah'a şükretti ve ona 'çok övülen' anlamında Muhammed adını verdi."
      ],
      kaynaklar: [
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 158–160",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Doğumu ve Fil Vakası'",
        "TDV İslâm Ansiklopedisi, 'Muhammed' maddesi"
      ]
    },
    {
      no: 2,
      tarih: "571 – 579 (Çocukluk Yılları)",
      evre: "oncesi",
      yer: "Benî Sa'd Yurdu, Ebvâ ve Mekke",
      placeId: "ebva",
      route: ["mekke", "medine", "ebva", "mekke"],
      gorsel: "images/sevr-hicret.jpg",
      baslik: "Sütanne Halîme, Annesinin ve Dedesinin Vefatı",
      ayetRef: { surah: 93, ayah: 6, label: "Duhâ Suresi (93:6)" },
      anlatim: [
        "Mekke'nin köklü geleneği gereği çocukların fasih Arapça öğrenmesi ve temiz havada büyümesi için sütanneye verilmesi adetti. Hz. Muhammed (s.a.v.), Hevâzin kabilesinin Benî Sa'd kolundan Halîme es-Sa'diyye'nin yanında dört yıl kadar kaldı.",
        "Altı yaşındayken annesi Âmine ile birlikte Medine'deki dayılarını ve babasının kabrini ziyaret etti. Mekke'ye dönüş yolunda Ebvâ mevkiinde annesi vefat etti; küçük Muhammed'i dadısı Ümmü Eymen Mekke'ye, dedesi Abdülmuttalib'in yanına getirdi. Sekiz yaşında dedesini de kaybedince amcası Ebû Tâlib'in himayesine girdi."
      ],
      kaynaklar: [
        "İbn Sa'd, et-Tabakâtü'l-Kübrâ, c. 1, s. 110–119",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Sütanne ve Ebvâ Yolculuğu'",
        "Sahîh-i Müslim, Îmân, 261"
      ]
    },
    {
      no: 3,
      tarih: "583 – 595 (Gençlik, Ticaret ve Evlilik)",
      evre: "oncesi",
      yer: "Mekke — Şam (Busrâ) Ticaret Yolu",
      placeId: "sam",
      route: ["mekke", "medine", "tebuk", "sam"],
      gorsel: "images/bedir.jpg",
      baslik: "Şam Yolculukları, Hılfü'l-Fudûl ve Hz. Hatice ile Evlilik",
      ayetRef: null,
      anlatim: [
        "On iki yaşındayken amcası Ebû Tâlib ile Şam ticaret kervanına katıldı; Busrâ'da Rahip Bahîrâ ile karşılaştı. Yirmili yaşlarında Mekke'de haksızlığa uğrayan zayıfları ve yabancıları korumak amacıyla kurulan 'Hılfü'l-Fudûl' (Erdemliler Cemiyeti) antlaşmasına bizzat katıldı ve peygamberliğinden sonra bile 'Bugün de böyle bir antlaşmaya çağrılsam hemen icabet ederim' buyurdu.",
        "Dürüstlüğü ve güvenilirliği sebebiyle Mekke'de 'Muhammedü'l-Emîn' (Güvenilir Muhammed) unvanıyla tanındı. Yirmi beş yaşındayken Mekke'nin saygın tüccar hanımı Hz. Hatice'nin (r.a.) ticaret kervanını Şam'a götürdü; dönüşte Hz. Hatice ile evlendi ve bu mutlu evlilik yirmi beş yıl sürdü."
      ],
      kaynaklar: [
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 180–190",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Şam Ticaret Yolculuğu'",
        "TDV İslâm Ansiklopedisi, 'Hılfü'l-Fudûl' maddesi"
      ]
    },
    {
      no: 4,
      tarih: "605 (Peygamberlikten 5 Yıl Önce)",
      evre: "oncesi",
      yer: "Mekke — Kâbe",
      placeId: "mekke",
      route: [],
      gorsel: "images/mekke-kabe.jpg",
      baslik: "Kâbe'nin Onarımı ve Hacerülesved Hakemliği",
      ayetRef: null,
      anlatim: [
        "Şiddetli seller sebebiyle duvarları hasar gören Kâbe, Kureyş kabilelerinin ortak çalışmasıyla yeniden inşa edildi. Sıra Hacerülesved'i (Siyah Taş) yerine koymaya gelince kabileler arasında bu şerefin kime ait olacağı konusunda kanlı bir çatışmaya dönüşebilecek ağır bir anlaşmazlık çıktı.",
        "Kâbe kapısından ilk girecek kişinin hakem olmasına karar verildi; giren kişi otuz beş yaşındaki 'el-Emîn' Hz. Muhammed (s.a.v.) oldu. Herkes sevindi. Peygamberimiz hırkasını yere serdi, taşı ortasına koydu ve her kabilenin liderine hırkanın bir ucundan tutturup taşı birlikte kaldırtarak yerine bizzat yerleştirdi. Böylece büyük bir kabile savaşını hikmetle önledi."
      ],
      kaynaklar: [
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 192–197",
        "Ahmed b. Hanbel, el-Müsned, c. 3, s. 425",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Kâbe Hakemliği'"
      ]
    },
    {
      no: 5,
      tarih: "610 Ramazan (Bi'setin 1. Yılı)",
      evre: "mekke",
      yer: "Hira Mağarası (Nur Dağı) — Mekke",
      placeId: "hira",
      route: ["mekke", "hira"],
      gorsel: "images/hira.jpg",
      baslik: "Hira Mağarası ve İlk Vahiy (Alak 1–5)",
      ayetRef: { surah: 96, ayah: 1, label: "Alak Suresi (96:1–5)" },
      anlatim: [
        "Kırk yaşına yaklaştığında Mekke'deki putperestlik ve adaletsizlikten uzaklaşıp Nur Dağı'ndaki Hira Mağarası'nda günlerce tefekkür ve ibadetle (tahannüs) meşgul oluyordu.",
        "610 yılı Ramazan ayında bir gece Cebrail (a.s.) gelerek 'Yaratan Rabbinin adıyla oku!' ayetleriyle (Alak 1–5) ilk vahyi getirdi. Böylece insanlık tarihinin son peygamberlik dönemi ve 23 yıl sürecek Kur'an nüzulü başladı. Eşi Hz. Hatice (r.a.) ona ilk iman eden ve en büyük desteği veren kişi oldu."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Bed'ü'l-Vahy, 3",
        "Sahîh-i Müslim, Îmân, 252",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Hira Mağarası ve İlk Vahiy'"
      ]
    },
    {
      no: 6,
      tarih: "610 – 613 (Bi'setin 1–3. Yılları)",
      evre: "mekke",
      yer: "Mekke — Dârülerkam (Safa Eteği)",
      placeId: "mekke",
      route: [],
      gorsel: "images/hira.jpg",
      baslik: "Gizli Davet, İlk Müslümanlar ve Dârülerkam",
      ayetRef: { surah: 74, ayah: 1, label: "Müddessir Suresi (74:1–7)" },
      anlatim: [
        "İlk üç yıl boyunca İslam daveti gizlice ve birebir yürütüldü. Hz. Hatice, Hz. Ebû Bekir, Hz. Ali ve Hz. Zeyd b. Hârise ilk iman edenler oldu; ardından Hz. Osman, Abdurrahman b. Avf, Sa'd b. Ebî Vakkâs, Zübeyr b. Avvâm ve Talha b. Ubeydullah İslam'a girdi.",
        "Safa tepesi eteğindeki genç sahabe Erkam b. Ebü'l-Erkam'ın evi (Dârülerkam), Müslümanların yeni inen Kur'an ayetlerini öğrendiği, namaz kıldığı ve eğitim gördüğü ilk İslam merkezi haline geldi."
      ],
      kaynaklar: [
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 245–260",
        "İbn Sa'd, et-Tabakât, c. 3, s. 242",
        "TDV İslâm Ansiklopedisi, 'Dârülerkam' maddesi"
      ]
    },
    {
      no: 7,
      tarih: "613 (Bi'setin 3. Yılı Sonu)",
      evre: "mekke",
      yer: "Safa Tepesi — Mekke",
      placeId: "mekke",
      route: [],
      gorsel: "images/safa-tepesi.jpg",
      baslik: "Safa Tepesi ve Açıktan Tebliğin Başlaması",
      ayetRef: { surah: 111, ayah: 1, label: "Tebbet Suresi (111:1–5)" },
      anlatim: [
        "'En yakın akrabalarını uyar' (Şuarâ 214) ve 'Sana emrolunanı açıkça ortaya koy' (Hicr 94) ayetlerinin inmesiyle açıktan davet dönemi başladı. Hz. Peygamber (s.a.v.) Safa tepesine çıkarak Kureyş kabilelerini tevhide ve ahiret sorumluluğuna davet etti.",
        "Amcası Ebû Leheb'in sert tepkisi üzerine Tebbet Suresi nazil oldu. Bu günden itibaren Kureyş ileri gelenleri özellikle güçsüz ve kimsesiz Müslümanlara (Bilâl-i Habeşî, Ammâr b. Yâsir ve ailesi, Habbâb b. Eret) ağır işkenceler uygulamaya başladı; Hz. Sümeyye İslam'ın ilk şehidi oldu."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Tefsîr, 26/2 ve 111/1",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Açıktan Davet'"
      ]
    },
    {
      no: 8,
      tarih: "615 (Bi'setin 5. Yılı)",
      evre: "mekke",
      yer: "Mekke → Kızıldeniz → Habeşistan (Aksum)",
      placeId: "habesistan",
      route: ["mekke", "habesistan"],
      gorsel: "images/habesistan.jpg",
      baslik: "Habeşistan'a Hicret ve Kral Necâşî'nin Adaleti",
      ayetRef: { surah: 19, ayah: 1, label: "Meryem Suresi (19:1–40)" },
      anlatim: [
        "Mekke'de işkenceler dayanılmaz hale gelince Hz. Peygamber (s.a.v.), 'Habeşistan'da kimseye zulmetmeyen adil bir hükümdar (Necâşî) vardır' diyerek bir grup sahabenin oraya hicret etmesine izin verdi. İlk kafilede Hz. Osman ve eşi Hz. Rukıyye dahil 15 sahabe, ikinci kafilede ise Ca'fer b. Ebî Tâlib öncülüğünde 80'den fazla Müslüman Kızıldeniz'i aşarak Habeşistan'a ulaştı.",
        "Kureyş, Müslümanları geri getirmek için Amr b. Âs'ı elçi gönderdi. Ancak Ca'fer b. Ebî Tâlib'in Necâşî huzurunda yaptığı etkileyici konuşma ve okuduğu Meryem Suresi ayetleri üzerine Necâşî gözyaşlarına hakim olamayıp Müslümanları tam güvence altına aldı."
      ],
      kaynaklar: [
        "Ahmed b. Hanbel, el-Müsned, c. 1, s. 201–203",
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 321–338",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Habeşistan Hicreti Haritası'"
      ]
    },
    {
      no: 9,
      tarih: "616 (Bi'setin 6. Yılı)",
      evre: "mekke",
      yer: "Mekke — Kâbe ve Dârülerkam",
      placeId: "mekke",
      route: [],
      gorsel: "images/mekke-kabe.jpg",
      baslik: "Hz. Hamza ve Hz. Ömer'in Müslüman Oluşu",
      ayetRef: { surah: 20, ayah: 1, label: "Tâhâ Suresi (20:1–8)" },
      anlatim: [
        "Bi'setin 6. yılında önce Hz. Peygamber'in yiğit amcası Hz. Hamza, ardından birkaç gün sonra Kureyş'in kararlı şahsiyetlerinden Hz. Ömer (Tâhâ Suresi'nin ilk ayetlerini kız kardeşinin evinde okuyarak) Müslüman oldu.",
        "İbn Mes'ûd'un Sahîh-i Buhârî'deki ifadesiyle: 'Ömer Müslüman olduğu günden itibaren biz güç ve izzet kazandık; o günden sonra Kâbe avlusunda açıktan namaz kılmaya başladık.'"
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Fezâilü Ashâbi'n-Nebî, 6",
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 342–348"
      ]
    },
    {
      no: 10,
      tarih: "616 – 619 (Bi'setin 7–10. Yılları)",
      evre: "mekke",
      yer: "Mekke — Şi'b-i Ebî Tâlib Mahallesi",
      placeId: "mekke",
      route: [],
      gorsel: "images/mekke-kabe.jpg",
      baslik: "Üç Yıllık Boykot ve Hüzün Yılı (619)",
      ayetRef: { surah: 28, ayah: 56, label: "Kasas Suresi (28:56)" },
      anlatim: [
        "İslam'ın yayılışını durduramayan Kureyş müşrikleri, Hâşimoğulları ve Müslümanlara karşı üç yıl süren acımasız bir sosyal ve ekonomik boykot uyguladı; alışveriş, evlilik ve konuşma yasaklandı. Boykot sayfası Kâbe'ye asıldı, ancak üç yılın sonunda vicdanlı birkaç Kureyşlinin girişimiyle yırtılıp son buldu.",
        "Boykotun hemen ardından 619 yılında Hz. Peygamber (s.a.v.), önce en büyük koruyucusu amcası Ebû Tâlib'i, kısa süre sonra da 25 yıllık hayat arkadaşı ve ilk destekçisi Hz. Hatice'yi (r.a.) kaybetti. Bu ağır yıl tarihe 'Âmü'l-Hüzün' (Hüzün Yılı) olarak geçti."
      ],
      kaynaklar: [
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 350–378",
        "Sahîh-i Buhârî, Menâkıbü'l-Ensâr, 20",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Boykot ve Hüzün Yılı'"
      ]
    },
    {
      no: 11,
      tarih: "620 (Bi'setin 10. Yılı)",
      evre: "mekke",
      yer: "Mekke → Tâif → Nahle Vadisi",
      placeId: "taif",
      route: ["mekke", "taif", "mekke"],
      gorsel: "images/sevr-hicret.jpg",
      baslik: "Tâif Yolculuğu, Merhamet Duası ve Nahle Vadisi",
      ayetRef: { surah: 72, ayah: 1, label: "Cin Suresi (72:1–15)" },
      anlatim: [
        "Mekke'de davet yolları tıkanınca Hz. Peygamber (s.a.v.), Zeyd b. Hârise ile birlikte yeni bir destek aramak üzere yaklaşık 100 km uzaklıktaki Tâif'e yürüdü. Ancak Sakîf kabilesi liderleri daveti reddedip çocuklara ve ayak takımına Peygamberimizi taşlattılar; mübarek ayakları kanlar içinde kaldı.",
        "Bir bağa sığınıp Allah'a meşhur Tâif duasını etti. Dağlar meleği gelip dilerse iki dağı onların üzerine kapatabileceğini söylediğinde, 'Hayır, ben Allah'ın onların soyundan yalnız Allah'a kulluk edecek nesiller çıkarmasını umuyorum' buyurdu. Dönüşte Nahle vadisinde sabah namazında okuduğu Kur'an'ı bir grup cin dinleyip iman etti."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Bed'ü'l-Halk, 7; Tefsîr, 72/1",
        "Sahîh-i Müslim, Cihâd, 111",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Tâif Yolculuğu Haritası'"
      ]
    },
    {
      no: 12,
      tarih: "621 (Hicretten Yaklaşık 1 Yıl Önce)",
      evre: "mekke",
      yer: "Mekke (Mescid-i Harâm) → Kudüs (Mescid-i Aksâ)",
      placeId: "kudus",
      route: ["mekke", "kudus"],
      gorsel: "images/isra-kudus.jpg",
      baslik: "İsrâ ve Miraç Mucizesi — Beş Vakit Namaz",
      ayetRef: { surah: 17, ayah: 1, label: "İsrâ Suresi (17:1)" },
      anlatim: [
        "Hüzün Yılı ve Tâif acılarının ardından büyük bir ilahi teselli olarak İsrâ ve Miraç mucizesi gerçekleşti. Hz. Peygamber (s.a.v.) bir gece Mescid-i Harâm'dan Kudüs'teki Mescid-i Aksâ'ya yürütüldü (İsrâ), orada peygamberlere imamlık yaptı ve ardından semaya yükseltildi (Miraç).",
        "Bu mübarek gecede ümmete üç büyük hediye verildi: Beş vakit namaz, Bakara Suresi'nin son iki ayeti (Âmenerresûlü) ve Allah'a şirk koşmayanların bağışlanacağı müjdesi."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Salât, 1; Menâkıbü'l-Ensâr, 41–42",
        "Sahîh-i Müslim, Îmân, 259–279",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'İsrâ Güzergahı'"
      ]
    },
    {
      no: 13,
      tarih: "621 – 622 (Bi'setin 12–13. Yılları)",
      evre: "mekke",
      yer: "Akabe (Mina) — Mekke Yakınları",
      placeId: "arafat",
      route: ["medine", "arafat"],
      gorsel: "images/arafat-veda.jpg",
      baslik: "I. ve II. Akabe Biatları — Medine'nin İslam'a Açılması",
      ayetRef: null,
      anlatim: [
        "Hac mevsiminde Mina'daki Akabe mevkiinde Yesrib'den (Medine) gelen Hazrec ve Evs kabilelerinden heyetlerle görüşen Hz. Peygamber (s.a.v.), onlara İslam'ı anlattı. 621'de 12 kişiyle I. Akabe Biatı yapıldı ve Mus'ab b. Umeyr Medine'ye ilk İslam öğretmeni olarak gönderildi.",
        "Bir yıl sonra (622) 73 erkek ve 2 kadın sahabeden oluşan Medineli heyet II. Akabe Biatı'nda Hz. Peygamber'i ve Müslümanları kendi aileleri gibi koruyacaklarına söz verdiler. Böylece Medine'ye hicretin yolu açıldı."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Menâkıbü'l-Ensâr, 43",
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 431–448"
      ]
    },
    {
      no: 14,
      tarih: "622 Eylül (Hicri 1 — Rebîülevvel)",
      evre: "hicret",
      yer: "Mekke → Sevr Mağarası → Kuba → Medine",
      placeId: "sevr",
      route: ["mekke", "sevr", "ebva", "medine"],
      gorsel: "images/sevr-hicret.jpg",
      baslik: "Büyük Hicret Yolculuğu ve Sevr Mağarası",
      ayetRef: { surah: 9, ayah: 40, label: "Tevbe Suresi (9:40)" },
      anlatim: [
        "Kureyş, Dârünnedve'de toplanarak her kabileden bir gencin katılacağı suikast kararı alınca Allah Teâlâ hicret iznini verdi. Hz. Ali emanetleri sahiplerine teslim etmek üzere Peygamberimizin yatağında kaldı; Hz. Peygamber (s.a.v.) ve Hz. Ebû Bekir güneydeki Sevr Mağarası'na sığınıp üç gece orada kaldılar.",
        "Takipçiler mağara ağzına kadar gelmesine rağmen onları göremedi. Ardından sahil yolundan yaklaşık 450 km'lik zorlu bir yolculukla önce Kuba'ya (ilk mescit Kuba Mescidi inşa edildi), ardından coşkulu sevinç gösterileriyle Medine'ye (Medînetü'n-Nebî) ulaştılar. Bu kutlu yolculuk Hicri takvimin başlangıcı oldu."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Menâkıbü'l-Ensâr, 45",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Hicret Güzergahı Haritası'",
        "TDV İslâm Ansiklopedisi, 'Hicret' maddesi"
      ]
    },
    {
      no: 15,
      tarih: "622 – 623 (Hicri 1)",
      evre: "hicret",
      yer: "Medine — Mescid-i Nebevî",
      placeId: "medine",
      route: [],
      gorsel: "images/medine-mescid.jpg",
      baslik: "Mescid-i Nebevî, Muâhât (Kardeşlik) ve Medine Vesikası",
      ayetRef: { surah: 59, ayah: 9, label: "Haşr Suresi (59:9)" },
      anlatim: [
        "Medine'de ilk iş olarak devesi Kasvâ'nın çöktüğü arsa iki yetim çocuktan bedeli ödenerek satın alındı ve bizzat Peygamberimizin de kerpiç taşıyarak çalıştığı Mescid-i Nebevî ile yanındaki eğitim alanı (Suffe) inşa edildi.",
        "Mekke'den her şeyini bırakıp gelen Muhacirler ile Medineli Ensar birbirleriyle kardeş ilan edildi (Muâhât). Ayrıca şehirdeki Müslümanlar, Yahudiler ve diğer kabilelerin haklarını, inanç özgürlüğünü ve ortak savunma esaslarını belirleyen yazılı 'Medine Vesikası' hazırlandı."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Menâkıbü'l-Ensâr, 45; Edeb, 67",
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 501–505",
        "TDV İslâm Ansiklopedisi, 'Medine Vesikası' maddesi"
      ]
    },
    {
      no: 16,
      tarih: "624 Şubat (Hicri 2 — Şaban)",
      evre: "hicret",
      yer: "Medine — Mescid-i Kıbleteyn",
      placeId: "medine",
      route: ["kudus", "medine", "mekke"],
      gorsel: "images/kibleteyn.jpg",
      baslik: "Kıblenin Kudüs'ten Kâbe'ye Çevrilmesi",
      ayetRef: { surah: 2, ayah: 144, label: "Bakara Suresi (2:142–144)" },
      anlatim: [
        "Medine'de yaklaşık 16–17 ay boyunca namazlar Kudüs'teki Mescid-i Aksâ'ya yönelerek kılındı. Şaban ayında bir namaz esnasında Bakara 144. ayeti nazil olunca Hz. Peygamber (s.a.v.) ve cemaat namaz içinde yönlerini Kâbe'ye çevirdiler.",
        "Aynı yıl (Hicri 2) Ramazan orucu, zekat ve bayram namazları da farz kılınarak İslam toplumunun ibadet hayatı şekillendi."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Salât, 31; Tefsîr, 2/12–19",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Tahvîl-i Kıble'"
      ]
    },
    {
      no: 17,
      tarih: "624 Mart (Hicri 2 — 17 Ramazan)",
      evre: "hicret",
      yer: "Bedir Ovası (Medine'nin ~150 km Güneybatısı)",
      placeId: "bedir",
      route: ["medine", "bedir"],
      gorsel: "images/bedir.jpg",
      baslik: "Bedir Savaşı — İslam Tarihinin İlk Büyük Zaferi",
      ayetRef: { surah: 8, ayah: 1, label: "Enfâl Suresi (8:1–19)" },
      anlatim: [
        "Mekkeli müşriklerin Müslümanların geride kalan mallarına el koyması ve Ebû Cehil komutasındaki yaklaşık 1.000 kişilik tam teçhizatlı orduyla Medine üzerine yürümesi sonucu, 313 sahabeden oluşan Müslüman ordusu Bedir kuyuları mevkiinde karşılaştı.",
        "Kur'an'da 'Yevmü'l-Furkân' (Hak ile bâtılın ayrıldığı gün) diye anılan bu savaş, Allah'ın yardımı ve sahabelerin eşsiz disipliniyle kesin zaferle sonuçlandı. Esirlere son derece insanca muamele edildi; okuma-yazma bilen esirler on Müslüman çocuğa okuma-yazma öğretmeleri karşılığında serbest bırakıldı."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Megâzî, 1–12",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Bedir Gazvesi Haritası'",
        "TDV İslâm Ansiklopedisi, 'Bedir Gazvesi' maddesi"
      ]
    },
    {
      no: 18,
      tarih: "625 Mart (Hicri 3 — Şevval)",
      evre: "savunma",
      yer: "Uhud Dağı — Medine'nin Kuzeyi",
      placeId: "uhud",
      route: ["mekke", "uhud"],
      gorsel: "images/uhud.jpg",
      baslik: "Uhud Savaşı ve Okçular Tepesi İmtihanı",
      ayetRef: { surah: 3, ayah: 159, label: "Âl-i İmrân Suresi (3:121–175)" },
      anlatim: [
        "Bedir'in intikamını almak isteyen Kureyş, 3.000 kişilik orduyla Medine yakınlarındaki Uhud Dağı eteklerine geldi. Hz. Peygamber (s.a.v.) 700 kişilik ordusuyla şehri savundu ve Ayneyn (Okçular) tepesine yerleştirdiği 50 okçuya 'Kazansak da kaybetsek de yerinizden asla ayrılmayın' talimatını verdi.",
        "Savaşın başında Müslümanlar üstünlük kurduysa da okçuların çoğunun yerlerini terk etmesiyle Hâlid b. Velîd arkadan kuşatma yaptı. Hz. Hamza ve Mus'ab b. Umeyr dahil 70 sahabe şehit oldu; Peygamberimiz de yaralandı. Buna rağmen Kur'an (Âl-i İmrân 159) yumuşaklık, affetme ve istişareye devam edilmesini emretti."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Megâzî, 17–28",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Uhud Gazvesi Haritası'"
      ]
    },
    {
      no: 19,
      tarih: "627 Nisan (Hicri 5 — Şevval)",
      evre: "savunma",
      yer: "Medine (Kuzey Savunma Hattı)",
      placeId: "medine",
      route: ["mekke", "medine"],
      gorsel: "images/medine-mescid.jpg",
      baslik: "Hendek (Ahzâb) Savaşı — Medine'nin Kuşatılması",
      ayetRef: { surah: 33, ayah: 9, label: "Ahzâb Suresi (33:9–25)" },
      anlatim: [
        "Kureyş, Gatafân ve diğer Arap kabilelerinden oluşan 10.000 kişilik büyük bir müttefik ordu (Ahzâb) Medine'yi tamamen yok etmek amacıyla kuşattı. Selmân-ı Fârisî'nin tavsiyesiyle şehrin açık kuzey tarafına Arapların daha önce görmediği derin bir hendek kazıldı; Hz. Peygamber de bizzat kazma sallayıp toprak taşıdı.",
        "Yaklaşık bir ay süren soğuk, açlık ve stres dolu kuşatmanın sonunda şiddetli bir fırtına müttefiklerin çadırlarını dağıtınca düşman geri çekildi. Bu zaferden sonra Kureyş bir daha Medine'ye saldırma gücü bulamadı."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Megâzî, 29",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Hendek Gazvesi Haritası'"
      ]
    },
    {
      no: 20,
      tarih: "628 Mart (Hicri 6 — Zilkade)",
      evre: "savunma",
      yer: "Hudeybiye — Mekke Sınırı",
      placeId: "hudeybiye",
      route: ["medine", "hudeybiye"],
      gorsel: "images/hudeybiye.jpg",
      baslik: "Hudeybiye Barış Antlaşması — 'Apaçık Fetih'",
      ayetRef: { surah: 48, ayah: 1, label: "Fetih Suresi (48:1–29)" },
      anlatim: [
        "Hz. Peygamber (s.a.v.) 1.400 sahabeyle silahsız olarak sadece umre yapmak üzere Mekke'ye yöneldi. Kureyş onları şehre sokmayınca Hudeybiye mevkiinde konaklandı; ağaç altında Rıdvân Biatı yapıldı ve on yıllık Hudeybiye Barış Antlaşması imzalandı.",
        "İlk bakışta şartları Müslümanların aleyhine gibi görünse de dönüş yolunda inen Fetih Suresi bu barışı 'Feth-i Mübîn' (Apaçık Fetih) diye müjdeledi. Nitekim sağlanan barış ortamında sadece iki yıl içinde İslam'a girenlerin sayısı önceki on sekiz yılın toplamını aştı."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Şürût, 15; Megâzî, 35",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Hudeybiye Haritası'"
      ]
    },
    {
      no: 21,
      tarih: "628 (Hicri 7 — Muharrem / Safer)",
      evre: "savunma",
      yer: "Medine → Hayber ve Komşu Devletler",
      placeId: "hayber",
      route: ["medine", "hayber"],
      gorsel: "images/bedir.jpg",
      baslik: "Devlet Başkanlarına İslam'a Davet Mektupları ve Hayber Fethi",
      ayetRef: null,
      anlatim: [
        "Hudeybiye barışının sağladığı huzurla Hz. Peygamber (s.a.v.), İslam'ın evrensel çağrısını Bizans İmparatoru Herakleios, İran Kisrâsı, Mısır Mukavkısı ve Habeşistan Necâşîsi başta olmak üzere dönemin devlet başkanlarına mühürlü mektuplarla ulaştırdı.",
        "Aynı yıl (Hicri 7) Medine'nin güvenliğini tehdit eden ve Hendek ittifakını organize eden Hayber kaleleri fethedildi; Hz. Ali'nin büyük kahramanlığıyla bölge barış ve ziraat ortaklığı düzenine kavuştu."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Bed'ü'l-Vahy, 6; Megâzî, 38",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Davet Mektupları ve Hayber'"
      ]
    },
    {
      no: 22,
      tarih: "629 (Hicri 8 — Cemâziyelevvel)",
      evre: "fetih",
      yer: "Mûte — Şam Sınırı (Ürdün)",
      placeId: "mute",
      route: ["medine", "hayber", "tebuk", "mute"],
      gorsel: "images/bedir.jpg",
      baslik: "Mûte Seferi ve Hâlid b. Velîd'in Stratejik Çekilişi",
      ayetRef: null,
      anlatim: [
        "Busrâ valisine gönderilen İslam elçisi Hâris b. Umeyr'in öldürülmesi üzerine 3.000 kişilik İslam ordusu Mûte'ye gönderildi. Karşılarında Bizans destekli çok kalabalık bir ordu buldular.",
        "Sırasıyla komutanlar Zeyd b. Hârise, Ca'fer b. Ebî Tâlib ve Abdullah b. Revâha şehit düştü. Sancağı devralan Hâlid b. Velîd, ustaca bir savaş taktiğiyle orduyu büyük bir felaketten kurtarıp güvenle Medine'ye getirdi ve Hz. Peygamber tarafından 'Seyfullah' (Allah'ın Kılıcı) unvanıyla onurlandırıldı."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Megâzî, 44",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Mûte Seferi Haritası'"
      ]
    },
    {
      no: 23,
      tarih: "630 Ocak (Hicri 8 — 20 Ramazan)",
      evre: "fetih",
      yer: "Medine → Mekke (Kâbe)",
      placeId: "mekke",
      route: ["medine", "ebva", "hudeybiye", "mekke"],
      gorsel: "images/mekke-kabe.jpg",
      baslik: "Mekke'nin Kansız Fethi ve Büyük Genel Af",
      ayetRef: { surah: 4, ayah: 58, label: "Nisâ Suresi (4:58)" },
      anlatim: [
        "Kureyş'in Hudeybiye Antlaşması'nı bozması üzerine Hz. Peygamber (s.a.v.) 10.000 kişilik orduyla Mekke'ye yürüdü. 20 Ramazan günü başı Allah'a şükürden devesinin eyerine değecek kadar eğilmiş bir tevazu içinde, neredeyse hiç kan dökülmeden Mekke'ye girdi.",
        "Kâbe'yi 360 puttan temizledi ve Bilâl-i Habeşî'ye Kâbe üzerinde ezan okuttu. Kendisine 21 yıl düşmanlık etmiş Kureyşlilere Hz. Yusuf'un sözüyle 'Bugün size kınama yoktur; gidin, hepiniz serbestsiniz!' diyerek tarihin en büyük genel affını ilan etti."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Megâzî, 48–52",
        "Sahîh-i Müslim, Cihâd, 84–87",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Mekke Fethi Haritası'"
      ]
    },
    {
      no: 24,
      tarih: "630 (Hicri 8–9)",
      evre: "fetih",
      yer: "Medine → Tebük (Kuzey Sınırı)",
      placeId: "tebuk",
      route: ["medine", "hayber", "tebuk"],
      gorsel: "images/sevr-hicret.jpg",
      baslik: "Huneyn, Tebük Seferi ve Heyetler Yılı",
      ayetRef: { surah: 9, ayah: 118, label: "Tevbe Suresi (9:117–118)" },
      anlatim: [
        "Mekke'nin fethinden hemen sonra Huneyn'de yaşanan zorlu imtihan zaferle sonuçlandı. Hicretin 9. yılında ise Bizans'ın saldırı hazırlığı haberi üzerine kavurucu yaz sıcağında 30.000 kişilik orduyla Tebük'e kadar yüründü ('Zorluk Ordusu / Ceyşü'l-Usre'); düşman çıkmayınca sınır kabileleriyle barış antlaşmaları yapılıp dönüldü.",
        "Hicri 9. yıl, Arap yarımadasının dört bir yanından 70'ten fazla kabile heyetinin Medine'ye gelerek İslam'ı kabul etmesi sebebiyle 'Senetü'l-Vüfûd' (Heyetler Yılı) olarak adlandırıldı."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Megâzî, 78–80",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Tebük Seferi Haritası'"
      ]
    },
    {
      no: 25,
      tarih: "632 Mart (Hicri 10 — 9 Zilhicce)",
      evre: "fetih",
      yer: "Arafat (Rahmet Tepesi) ve Mina — Mekke",
      placeId: "arafat",
      route: ["medine", "mekke", "arafat"],
      gorsel: "images/arafat-veda.jpg",
      baslik: "Veda Haccı, Veda Hutbesi ve Dinin Kemale Ermesi",
      ayetRef: { surah: 5, ayah: 3, label: "Mâide Suresi (5:3)" },
      anlatim: [
        "Hicretin 10. yılında Hz. Peygamber (s.a.v.) yüz binden fazla sahabeyle ilk ve son haccını (Veda Haccı) eda etti. Arafat'ta insanlık tarihinin en evrensel haklar beyannamesi olan Veda Hutbesi'ni irat etti: Can, mal ve namus dokunulmazlığı, faizin ve kan davalarının kaldırılması, kadın haklarına riayet ve ırkçılığın tamamen reddi ('Arabın Arap olmayana üstünlüğü yoktur; üstünlük ancak takvadadır').",
        "Aynı gün Arafat'ta 'Bugün sizin için dininizi kemale erdirdim, üzerinizdeki nimetimi tamamladım' (Mâide 3) ayeti nazil oldu."
      ],
      kaynaklar: [
        "Sahîh-i Müslim, Hac, 147",
        "Sahîh-i Buhârî, Îmân, 33; Hac, 132",
        "Dr. Şevki Ebû Halîl, Siyer Atlası, 'Veda Haccı'"
      ]
    },
    {
      no: 26,
      tarih: "632 Haziran (Hicri 11 — 12 Rebîülevvel)",
      evre: "fetih",
      yer: "Medine — Mescid-i Nebevî (Hücre-i Saâdet)",
      placeId: "medine",
      route: [],
      gorsel: "images/medine-mescid.jpg",
      baslik: "Refîk-i A'lâ'ya Kavuşma (Hz. Peygamber'in Vefatı)",
      ayetRef: { surah: 3, ayah: 144, label: "Âl-i İmrân Suresi (3:144)" },
      anlatim: [
        "Veda Haccı'ndan yaklaşık üç ay sonra hastalanan Hz. Peygamber (s.a.v.), son günlerini Hz. Âişe'nin (r.a.) odasında geçirdi ve namazları Hz. Ebû Bekir'in kıldırmasını emretti. Son tavsiyelerinde namaza ve emri altındakilerin haklarına dikkat çekti.",
        "Hicretin 11. yılında, 12 Rebîülevvel Pazartesi günü 63 yaşındayken 'Allah'ım! Beni bağışla, bana merhamet et ve beni Refîk-i A'lâ'ya (En Yüce Dost'a) kavuştur' duasıyla ruhunu teslim etti. Hz. Ebû Bekir, şaşkınlık içindeki sahabelere Âl-i İmrân 144. ayetini okuyarak metanet kazandırdı."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Megâzî, 83–85; Fezâilü Ashâbi'n-Nebî, 5",
        "Sahîh-i Müslim, Fezâilü's-Sahâbe, 87",
        "TDV İslâm Ansiklopedisi, 'Muhammed' maddesi"
      ]
    }
  ],

  // Bölüm 1-3: Arap Yarımadası, Hicaz Merkezleri, Cahiliye Ortamı ve Mübarek Soy Ağacı
  backgroundSections: [
    {
      etiket: "Bölüm 1 • Coğrafya ve Merkezler",
      baslik: "Arap Yarımadası ve Hicaz'ın Üç Büyük Merkezi (Mekke, Medine, Tâif)",
      maddeler: [
        "Arap Yarımadası; Asya, Afrika ve Avrupa'nın kesişim noktasında, batıda Kızıldeniz, güneyde Hint Okyanusu ve doğuda Basra Körfezi ile çevrili stratejik bir coğrafyadadır. Kuzeyde Bizans ve Sasani imparatorlukları arasında kalması, Hicaz'ın dış işgallerden korunarak özgün dilini ve yapısını muhafaza etmesini sağlamıştır.",
        "Mekke (Bekke): Hz. İbrahim ve Hz. İsmail'in inşa ettiği Kâbe'ye ev sahipliği yapan, hac ve ticaret sayesinde tüm Arabistan'ın manevi ve ticari merkezi olan kutsal şehirdir.",
        "Medine (Yesrib): Verimli hurma bahçeleri, su kuyuları ve tarıma elverişli vadisiyle öne çıkan, Evs ve Hazrec kabileleriyle Yahudi kabilelerin bir arada yaşadığı vaha şehridir.",
        "Tâif: Mekke'nin güneydoğusunda yüksek ve serin yaylası, üzüm bağları ve meyve bahçeleriyle tanınan Sakîf kabilesinin yaşadığı önemli merkezdir."
      ],
      kaynaklar: [
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1",
        "TDV İslâm Ansiklopedisi, 'Hicaz', 'Mekke' ve 'Medine' maddeleri"
      ]
    },
    {
      etiket: "Bölüm 2 • İslam Öncesi Ortam",
      baslik: "Peygamber Öncesi Cahiliye Dönemi (Siyasi, Dini ve Sosyal Yapı)",
      maddeler: [
        "Siyasi Yapı: Hicaz'da merkezi bir devlet yoktu; kabile asabiyeti ve kan davaları hakimdi. Ancak Mekke'de Kureyş liderlerinin toplandığı 'Dârünnedve' adlı bir danışma meclisi ve Kâbe hizmetleri (sikâye, rifâde, hicâbe) bulunuyordu.",
        "Dini Hayat: Hz. İbrahim'den kalan haniflik inancı zamanla bozulmuş, Kâbe içi ve çevresi 360 putla dolmuştu. Buna rağmen Zeyd b. Amr, Varaka b. Nevfel ve Kus b. Sâide gibi putlara tapmayan az sayıda 'Hanif' de vardı.",
        "Sosyal Hayat: Misafirperverlik, cömertlik, sözünde durma ve şiirde ustalık gibi güzel özelliklerin yanında; kölelik, faiz, içki, kumar, kadınlara mirastan pay verilmemesi ve bazı kabilelerde kız çocuklarının diri diri toprağa gömülmesi gibi ağır zulümler yaygındı."
      ],
      kaynaklar: [
        "İbn Sa'd, et-Tabakâtü'l-Kübrâ, c. 1",
        "TDV İslâm Ansiklopedisi, 'Câhiliye' maddesi"
      ]
    },
    {
      etiket: "Bölüm 3 • Neseb-i Şerîf",
      baslik: "Hz. Muhammed'in (s.a.v.) Mübarek Soy Ağacı (Adnân'a Kadar İttifaklı Nesep)",
      maddeler: [
        "Baba Tarafı (21 Göbek — İttifaklı Silsile): Muhammed b. Abdullah b. Abdülmuttalib (Şeybe) b. Hâşim b. Abdümenâf b. Kusay b. Kilâb b. Mürre b. Ka'b b. Lüey b. Gâlib b. Fihr (Kureyş) b. Mâlik b. Nadr b. Kinâne b. Huzeyme b. Müdrike b. İlyâs b. Mudar b. Nizâr b. Meadd b. Adnân (Hz. İsmail ve Hz. İbrahim soyundan).",
        "Anne Tarafı: Âmine bint Vehb b. Abdümenâf b. Zühre b. Kilâb (Anne ve baba soyu beşinci dedesi Kilâb'da birleşir).",
        "Mübarek Evlatları: Hz. Hatice'den (r.a.) Kâsım, Zeyneb, Rukıyye, Ümmü Gülsüm, Fâtıma ve Abdullah; Hz. Mâriye'den ise İbrâhim dünyaya gelmiştir. Nesli kızı Hz. Fâtıma ile Hz. Ali'nin evlatları Hz. Hasan ve Hz. Hüseyin üzerinden devam etmiştir."
      ],
      kaynaklar: [
        "Sahîh-i Buhârî, Menâkıbü'l-Ensâr, 28",
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 1–3",
        "TDV İslâm Ansiklopedisi, 'Muhammed (Nesebi ve Ailesi)' maddesi"
      ]
    }
  ],

  // Bölüm 6: Şemâil-i Şerîf (Hz. Peygamber'in Ahlakı ve Hususiyetleri)
  shamailSections: [
    {
      etiket: "Şemâil-i Şerîf • 1",
      baslik: "Mübarek Ahlakı ve İnsan İlişkileri",
      maddeler: [
        "Hz. Âişe'ye (r.a.) Peygamberimizin ahlakı sorulduğunda 'Onun ahlakı Kur'an'dı' cevabını vermiştir (Sahîh-i Müslim, Salâtü'l-Müsâfirîn, 139).",
        "Enes b. Mâlik (r.a.) şöyle anlatır: 'Resulullah'a (s.a.v.) on yıl hizmet ettim; bana bir kez bile öf demedi, yaptığım bir şey için bunu niçin yaptın, yapmadığım bir şey için de niçin yapmadın demedi.' (Sahîh-i Buhârî, Edeb, 39).",
        "Kimsenin sözünü kesmez, kendisiyle konuşana yalnızca yüzünü değil bütün vücudunu dönerek dinler, tokalaştığında karşısındaki elini çekmeden elini çekmezdi. Çocuklara selam verir, başlarını okşar ve onlarla şakalaşırdı."
      ],
      kaynaklar: [
        "İmam Tirmizî, eş-Şemâilü'l-Muhammediyye, 'Tevazuu ve Güzel Ahlakı'",
        "Sahîh-i Buhârî, Edeb, 39; Sahîh-i Müslim, Fezâil, 51–55"
      ]
    },
    {
      etiket: "Şemâil-i Şerîf • 2",
      baslik: "Konuşması, Tebessümü ve Nezaketi",
      maddeler: [
        "Sözleri son derece açık, tane tane ve anlaşılırdı; dinleyen kimse kelimelerini saymak istese sayabilirdi. Önemli bir hususu anlaşılması için üç kez tekrarlardı.",
        "Gülüşü kahkaha değil, çoğunlukla mübarek yüzünü aydınlatan samimi bir tebessümdü. Cerîr b. Abdullah 'Müslüman olduğum günden beri Resulullah beni ne zaman görse mutlaka tebessüm etmiştir' demiştir (Buhârî, Edeb, 68).",
        "Kötü söz söylemez, kimseyi kırmaz, bir yanlış gördüğünde kişinin adını verip utandırmak yerine 'Bazı kimselere ne oluyor ki şöyle yapıyorlar...' diyerek genel ve nazik bir üslupla düzeltirdi."
      ],
      kaynaklar: [
        "İmam Tirmizî, eş-Şemâilü'l-Muhammediyye, 'Konuşması ve Gülüşü'",
        "Sahîh-i Buhârî, Menâkıb, 23; Edeb, 68"
      ]
    },
    {
      etiket: "Şemâil-i Şerîf • 3",
      baslik: "Sadelik, Cömertlik ve İbadet Hayatı",
      maddeler: [
        "Ev işlerinde eşlerine yardım eder, elbisesini kendi yamar, ayakkabısını kendi onarır, koyunlarını sağar ve kendi işini kendisi görürdü (Buhârî, Ezân, 44).",
        "Kendisine bir şey sorulduğunda veya istendiğinde 'hayır' dediği görülmemişti; özellikle Ramazan ayında esen bereketli rüzgardan daha cömert olurdu.",
        "Gece namazlarında ayakları şişinceye kadar ibadet ederdi. Hz. Âişe 'Geçmiş ve gelecek günahların bağışlandığı halde neden bu kadar yoruluyorsun?' deyince 'Allah'a çok şükreden bir kul olmayayım mı?' buyurmuştur (Buhârî, Teheccüd, 6)."
      ],
      kaynaklar: [
        "İmam Tirmizî, eş-Şemâilü'l-Muhammediyye, 'İbadeti ve Tevazuu'",
        "Sahîh-i Buhârî, Teheccüd, 6; Ezân, 44"
      ]
    }
  ],

  // Siyer Olay No -> İlgili İniş Hikayeleri (surah:from anahtarları)
  eventStoriesMap: {
    1:  ["105:1"],
    5:  ["96:1", "68:1", "73:1"],
    6:  ["74:1", "1:1"],
    7:  ["111:1", "96:6", "74:11", "92:17", "93:1", "94:1", "108:1", "102:1", "109:1", "112:1", "80:1"],
    8:  ["53:1", "19:1"],
    9:  ["20:1", "41:1"],
    10: ["28:56", "12:1", "39:53"],
    11: ["72:1"],
    12: ["17:1", "17:85", "18:9", "54:1"],
    14: ["83:1", "9:40", "2:207"],
    15: ["2:26", "2:115", "59:9", "2:255", "2:256", "2:285"],
    16: ["2:142", "2:158", "2:186", "2:187"],
    17: ["22:39", "8:1"],
    18: ["3:92", "3:159", "4:7", "4:43", "4:105"],
    19: ["33:9", "33:35", "24:11", "24:22", "63:1", "49:6"],
    20: ["58:1", "48:1", "60:8", "62:9", "66:1"],
    23: ["60:1", "4:58", "49:11"],
    24: ["49:1", "3:61", "9:118", "5:90"],
    25: ["5:3", "110:1"]
  }
};
