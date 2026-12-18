// Siyer Atlası — 13 Yeni Derin Bölüm (47 → 60 Kronolojik Bölüm, 450–632) & 20 Görselli Zenginleştirme
// Klasik ve Kurumsal Kaynaklar: İbn İshâk, İbn Hişâm, İbn Sa'd, Taberî, Vâkıdî, Sahîh-i Buhârî, Sahîh-i Müslim,
// Sünen-i Tirmizî (Şemâil), Diyanet İşleri Başkanlığı, TDV İslâm Ansiklopedisi (DİA), M. Hamidullah, M. Âsım Köksal.
(function () {
  if (!window.SIYER_ATLASI || !Array.isArray(window.SIYER_ATLASI.events)) return;
  const S = window.SIYER_ATLASI;

  // Mevcut 47 olayın başlık anahtarıyla kronolojik yerleştirme yardımcısı
  const existing = S.events.slice().sort((a, b) => a.no - b.no);
  const findPos = (substr, fallback) => {
    const idx = existing.findIndex((e) => (e.baslik || "").includes(substr));
    return idx >= 0 ? (idx + 1) : fallback;
  };

  const newChapters = [
    {
      afterNo: findPos("Ficâr Savaşları", 7) + 0.15,
      tarih: "~590 (Nübüvvetten ~20 Yıl Önce)",
      yas: "20 Yaşında",
      evre: "oncesi",
      yer: "Mekke — Abdullah b. Cüd'ân'ın Evi",
      placeId: "mekke",
      route: ["mekke"],
      gorsel: "images/mekke-kabe.jpg",
      baslik: "Hılfü'l-Fudûl (Erdemliler Cemiyeti) — Mazlumun Yanında Tarihi Yemin",
      kisiler: ["Zübeyr b. Abdülmuttalib", "Abdullah b. Cüd'ân", "Hz. Ebû Bekir", "Zebîdli Tüccar"],
      ozetMaddeler: [
        "Yemenli bir tüccarın Mekke'de malının gasbedilmesi ve Kâbe'de yardım çığlığı atması",
        "Kureyş'in vicdanlı gençlerinin Abdullah b. Cüd'ân'ın evinde mazlumları koruma yemini etmesi",
        "Peygamberimizin yıllar sonra 'Bugün de o antlaşmaya çağrılsam yine katılırım' buyurması"
      ],
      anlatim: [
        "Yemen'in Zebîd şehrinden Mekke'ye mal getiren garip bir tüccarın kıymetli eşyalarını, şehrin nüfuzlu zorbalarından Âs b. Vâil satın almış ama parasını ödememişti. Çaresiz kalan tüccar bir sabah Kâbe'nin karşısındaki Ebû Kubeys tepesine çıkıp Kureyş'in vicdanına seslenen acı bir şiir okudu.",
        "Bu feryat üzerine amcası Zübeyr b. Abdülmuttalib'in öncülüğünde Mekke'nin dürüst ve hamiyetli kimseleri Abdullah b. Cüd'ân'ın evinde toplandılar. Henüz yirmi yaşında bir delikanlı olan Hz. Muhammed (s.a.v.) de bu mecliste yer aldı. 'Mekke'de yerli veya yabancı kime zulmedilirse, hakkı alınıncaya kadar tek vücut olup mazlumun yanında duracağız!' diye yemin ettiler ve tüccarın hakkını bizzat gidip geri aldılar. Efendimiz peygamberliğinden sonra bile o günü özlemle anarak, 'Bana o meclise karşılık kızıl develer verseler değişmem; bugün İslam döneminde de böyle bir adalet sözleşmesine çağrılsam hemen icabet ederim' buyurmuştur."
      ],
      onem: "İslam'ın evrensel insan hakları ve adalet bilincinin, daha vahiy gelmeden önce bile Peygamberimizin karakterinde ne kadar köklü olduğunu gösteren altın bir sayfadır.",
      kaynaklar: [
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 133–135",
        "Ahmed b. Hanbel, Müsned, c. 1, s. 190",
        "TDV İslâm Ansiklopedisi, 'Hilfü'l-Fudûl' maddesi"
      ],
      linkedKeys: []
    },
    {
      afterNo: findPos("Ficâr Savaşları", 7) + 0.35,
      tarih: "595 (Nübüvvetten 15 Yıl Önce)",
      yas: "25 Yaşında",
      evre: "oncesi",
      yer: "Mekke — Hz. Hatice'nin Hanesi",
      placeId: "mekke",
      route: ["sam", "mekke"],
      gorsel: "images/sam-kervan.jpg",
      baslik: "Hz. Hatice ile Mübarek Evlilik ve Zeyd b. Hârise'nin Vefası",
      kisiler: ["Hz. Hatice bint Huveylid (r.a.)", "Nefîse bint Münye", "Ebû Tâlib", "Zeyd b. Hârise (r.a.)"],
      ozetMaddeler: [
        "Şam ticaretindeki eşsiz dürüstlüğü ve 'el-Emîn' ahlakıyla Hz. Hatice'nin derin takdirini kazanması",
        "Yirmi beş yıl sürecek sevgi, sadakat ve huzur dolu örnek aile yuvasının kurulması",
        "Genç köle Zeyd b. Hârise'nin özgürlüğü ve öz babası yerine Peygamberimizin sevgisini tercih etmesi"
      ],
      anlatim: [
        "Mekke'nin en asil, akıllı ve iffetli hanımı olduğu için 'Tâhire' (tertemiz) lakabıyla anılan Hz. Hatice (r.a.), Şam kervanından dönen yardımcısı Meysere'den Hz. Muhammed'in (s.a.v.) eşsiz doğruluğunu, inceliğini ve bereketini dinleyince gönlünde derin bir saygı doğdu. Ortak dostları Nefîse aracılığıyla evlilik teklifini iletti; Ebû Tâlib'in okuduğu zarif nikâh hutbesiyle Mekke'nin en huzurlu yuvası kuruldu.",
        "Bu yuvanın kapısı her zaman yetimlere, yoksullara ve kimsesizlere açıktı. Hz. Hatice'nin hediye ettiği genç köle Zeyd b. Hârise'yi Peygamberimiz derhal azat etti. Yıllar sonra Zeyd'i arayıp bulan babası ve amcası onu memleketine götürmek istediğinde, Efendimiz Zeyd'i tamamen serbest bıraktı. Ancak Zeyd gözyaşlarıyla 'Ben onda öyle bir merhamet ve güzellik gördüm ki, ona hiç kimseyi tercih edemem!' diyerek Efendimizin yanında kalmayı seçti."
      ],
      onem: "Sevgiye, karşılıklı saygıya ve merhamete dayalı peygamberî aile modelinin en parlak örneğidir; Zeyd'in tercihi ise Efendimizin insan kalplerini nasıl fethettiğinin canlı delilidir.",
      beyit: {
        dize1: "Gönül tahtına sultân olan merhametle girer,",
        dize2: "Onun ikliminde köle bile hürriyetten geçer.",
        sair: "Klasik Siyer Geleneği",
        anlam: "Peygamber Efendimizin şefkati, insan ruhuna hiçbir dünya nimetinin veremeyeceği bir huzur bahşeder."
      },
      kaynaklar: [
        "İbn Hişâm, es-Sîre, c. 1, s. 187–191",
        "İbn Sa'd, et-Tabakâtü'l-Kübrâ, c. 3, s. 40–43 (Zeyd b. Hârise)",
        "TDV İslâm Ansiklopedisi, 'Hatice' ve 'Zeyd b. Hârise' maddeleri"
      ],
      linkedKeys: []
    },
    {
      afterNo: findPos("İlk İşkenceler", 14) + 0.35,
      tarih: "614 – 615 (Bi'setin 4–5. Yılı)",
      yas: "44 – 45 Yaşında",
      evre: "mekke",
      yer: "Mekke — Bathâ Çölü",
      placeId: "mekke",
      route: ["mekke"],
      gorsel: "images/fil-vakasi.jpg",
      baslik: "Hz. Ebû Bekir'in Cömertliği ve Bilâl-i Habeşî'nin Özgürlüğe Kavuşması",
      kisiler: ["Hz. Bilâl-i Habeşî (r.a.)", "Hz. Ebû Bekir (r.a.)", "Ümeyye b. Halef", "Âmir b. Füheyre", "Zinnîre"],
      ozetMaddeler: [
        "Ümeyye b. Halef'in kızgın Mekke kumlarında göğsüne kaya koyduğu Bilâl'in 'Ehad! Ehad!' direnişi",
        "Hz. Ebû Bekir'in servetini harcayarak Bilâl dahil yedi mazlum köleyi satın alıp azat etmesi",
        "Leyl Suresi'nin (92:17–21) yalnızca Allah rızasını arayan bu eşsiz fedakârlığı övmesi"
      ],
      anlatim: [
        "Mekke'nin öğle sıcağında, çıplak ayakla basılamayacak kadar kızgın Bathâ kumlarına yatırılan Bilâl-i Habeşî'nin (r.a.) göğsüne birkaç kişinin zor kaldırdığı kocaman bir kaya konuyordu. Efendisi Ümeyye b. Halef 'Ya Lât ve Uzzâ'ya taparsın ya da burada ölürsün!' diye haykırırken, Bilâl'in çatlamış dudaklarından yalnızca iki kelime dökülüyordu: 'Ehad! Ehad! (Allah birdir!)'",
        "Bu insanlık dışı manzaraya dayanamayan Hz. Ebû Bekir (r.a.), Ümeyye'ye gidip istediği yüksek bedeli tereddütsüz ödedi ve Bilâl'i satın alıp hemen özgürlüğüne kavuşturdu. Babası Ebû Kuhâfe 'Oğlum, bari güçlü kuvvetli köleleri kurtar ki seni korusunlar' deyince Hz. Ebû Bekir 'Babacığım, ben bunu yalnızca Allah rızası için yapıyorum' cevabını verdi. Hz. Ömer yıllar sonra bu günü anarak 'Ebû Bekir efendimizdir ve efendimizi (Bilâl'i) o azat etmiştir!' derdi."
      ],
      onem: "İslam'ın ten rengine ve statüye bakmaksızın insan onurunu nasıl yücelttiğini, gerçek cömertliğin ise karşılık beklemeden mazlumu kurtarmak olduğunu tüm tarihe kazımıştır.",
      kaynaklar: [
        "İbn Hişâm, es-Sîre, c. 1, s. 317–319",
        "Sahîh-i Buhârî, Fezâilü's-Sahâbe, 23",
        "Diyanet Kur'an Yolu Tefsiri, Leyl 17–21"
      ],
      linkedKeys: ["92:17", "92:1"]
    },
    {
      afterNo: findPos("Hz. Hamza ve Hz. Ömer", 17) + 0.35,
      tarih: "616 (Bi'setin 6. Yılı)",
      yas: "46 Yaşında",
      evre: "mekke",
      yer: "Mekke — Kâbe Çevresi",
      placeId: "mekke",
      route: ["mekke"],
      gorsel: "images/safa-tepesi.jpg",
      baslik: "Müşriklerin Pazarlık Teklifleri ve Utbe b. Rebîa'nın Kur'an Hayreti",
      kisiler: ["Utbe b. Rebîa", "Kureyş Eşrafı", "Ebû Tâlib"],
      ozetMaddeler: [
        "İşkencelerle İslam'ı durduramayan Kureyş'in mal, liderlik ve krallık teklifleriyle pazarlığa oturması",
        "Peygamberimizin Utbe'ye sessizce Fussilet Suresi'nin ilk ayetlerini okuması ve Utbe'nin büyülenmesi",
        "'Bir elime güneşi, diğer elime ayı koysalar yine de bu davadan vazgeçmem!' kararlılığı"
      ],
      anlatim: [
        "Hz. Hamza ve Hz. Ömer'in Müslüman olmasıyla sarsılan Kureyş ileri gelenleri, bu kez diplomatik pazarlık yolunu denemeye karar verdiler. Aralarından sözü dinlenen yaşlı ve akıllı lider Utbe b. Rebîa'yı elçi gönderdiler. Utbe gelip 'Kardeşimin oğlu! Eğer bu işle mal istiyorsan seni aramızın en zengini yapalım; makam istiyorsan seni başımıza kral seçelim; yeter ki şu davetten vazgeç!' dedi.",
        "Peygamber Efendimiz (s.a.v.) Utbe'yi sonuna kadar nezaketle dinledi ve 'Sözün bitti mi ey Ebü'l-Velîd? Şimdi beni dinle' buyurarak Fussilet Suresi'nin ilk ayetlerini okudu. Kur'an'ın ruhu titreten ahengi karşısında Utbe ellerini arkasına dayayıp donakaldı. Kavmine döndüğünde yüzünün rengi değişmişti: 'Vallahi ondan öyle bir söz dinledim ki ne şiirdir ne sihir ne kehanet! Bu adamı kendi haline bırakın; eğer galip gelirse onun şerefi sizin de şerefinizdir!' dedi ama Kureyş kibri yüzünden onu dinlemedi."
      ],
      onem: "Hakikat davasının hiçbir dünyevi makam, servet veya pazarlıkla satılamayacağını ve Kur'an'ın en katı kalpleri bile sarsan ilahî belagatini ortaya koyar.",
      kaynaklar: [
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 293–295",
        "Beyhakî, Delâilü'n-Nübüvve, c. 2, s. 202–204",
        "TDV İslâm Ansiklopedisi, 'Utbe b. Rebîa' maddesi"
      ],
      linkedKeys: ["41:1"]
    },
    {
      afterNo: findPos("Hz. Hamza ve Hz. Ömer", 17) + 0.65,
      tarih: "617 (Bi'setin 7. Yılı — Hicretten ~5 Yıl Önce)",
      yas: "47 Yaşında",
      evre: "mekke",
      yer: "Mekke — Mina / Ebû Kubeys Tepesi",
      placeId: "mekke",
      route: ["mekke"],
      gorsel: "images/mekke-fetih.jpg",
      baslik: "İnşikâk-ı Kamer — Ay'ın İkiye Yarılması Mucizesi",
      kisiler: ["Abdullah b. Mes'ûd (r.a.)", "Enes b. Mâlik (r.a.)", "Kureyş Eşrafı"],
      ozetMaddeler: [
        "Müşriklerin dolunay gecesinde Peygamberimizden açık bir semavi mucize talep etmeleri",
        "Allah'ın izniyle ayın ikiye yarılıp bir parçasının Hira Dağı'nın bir yanında, diğerinin öbür yanında görünmesi",
        "Kamer Suresi'nin ilk ayetlerinin inmesi ve inatçı kalplerin 'Bu süregelen bir sihirdir' demesi"
      ],
      anlatim: [
        "Mekkeli müşrikler, peygamberliğini tasdik etmek için gökyüzünden olağanüstü bir delil istediler. Dolunayın ışıldadığı berrak bir gecede, Allah Teâlâ'nın izniyle ay ikiye yarıldı. Sahîh-i Buhârî ve Müslim'de bizzat şahit olarak nakleden Abdullah b. Mes'ûd (r.a.), 'Ayın bir yarısını Hira Dağı'nın bir tarafında, diğer yarısını öbür tarafında gözlerimizle gördük; Efendimiz bize Şahit olun! buyurdu' diye anlatır.",
        "Buna rağmen gerçeği kabul etmeye niyeti olmayan Kureyş liderleri 'Muhammed bize sihir yaptı, dışarıdan gelecek yolculara soralım!' dediler. Farklı yönlerden gelen kervan yolcuları da aynı gece gökyüzünde ayın ikiye ayrıldığını gördüklerini doğruladı; fakat inatçı kalpler yine de 'Bu süregelen bir sihirdir!' diyerek yüz çevirdiler. Bunun üzerine 'Saat yaklaştı ve ay yarıldı!' (Kamer 54:1–2) ayetleri nazil oldu."
      ],
      onem: "İman meselesinin yalnızca gözle mucize görmek değil, kibri bırakıp hakikate kalbi açmakla ilgili olduğunu gösteren sarsıcı bir tarihsel mucizedir.",
      kaynaklar: [
        "Sahîh-i Buhârî, Menâkıb, 27; Tefsîr, 54/1",
        "Sahîh-i Müslim, Sıfatü'l-Kıyâme, 43–48",
        "TDV İslâm Ansiklopedisi, 'İnşikâku'l-Kamer' maddesi"
      ],
      linkedKeys: ["54:1"]
    },
    {
      afterNo: findPos("Tâif Yolculuğu", 19) + 0.4,
      tarih: "620 (Bi'setin 10. Yılı — Tâif Dönüşü)",
      yas: "50 Yaşında",
      evre: "mekke",
      yer: "Hira Etekleri → Kâbe — Mekke",
      placeId: "mekke",
      route: ["taif", "nahle", "mekke"],
      gorsel: "images/taif-baglari.jpg",
      baslik: "Tâif Dönüşü Mut'im b. Adî'nin Himayesi ve Vefa Örneği",
      kisiler: ["Mut'im b. Adî", "Zeyd b. Hârise", "Cübeyr b. Mut'im"],
      ozetMaddeler: [
        "Tâif dönüşü Mekke'ye güvencesiz giremeyen Peygamberimizin hukuki himaye (civâr) istemesi",
        "Müslüman olmadığı halde mertlik gösterip silahlanan Mut'im b. Adî ve oğullarının Efendimizi Kâbe'ye getirmesi",
        "Bedir esirleri gününde Peygamberimizin Mut'im'in iyiliğini unutmadığı büyük vefa sözü"
      ],
      anlatim: [
        "Tâif'ten yaralı ve yorgun dönen Peygamber Efendimiz (s.a.v.), amcası Ebû Tâlib'in vefatından sonra Mekke'de himayesiz kaldığı için şehre doğrudan girmedi; Hira yakınlarında bekleyip birkaç kabile reisine haber gönderdi. Çoğu Kureyş'ten korkup reddederken, Müslüman olmadığı halde mertliğiyle tanınan Mut'im b. Adî teklifi kabul etti.",
        "Mut'im, altı-yedi oğluyla birlikte kılıçlarını kuşanıp Kâbe'ye gitti ve 'Ey Kureyş! Ben Muhammed'i himayeme aldım, kimse ona dokunmasın!' diye ilan etti. Peygamberimiz onun güvencesiyle Kâbe'yi tavaf edip evine döndü. Bu mertliği asla unutmayan Efendimiz, yıllar sonra Bedir esirleri hakkında 'Eğer Mut'im b. Adî hayatta olsaydı ve benden şu esirleri isteseydi, hepsini onun hatırına karşılıksız bağışlardım!' buyurarak insanlığa eşsiz bir vefa dersi verdi."
      ],
      onem: "İnancı farklı olsa bile adaletli, mert ve iyiliksever insanların iyiliğini unutmamanın ve vefanın İslam ahlakındaki yüce yerini gösterir.",
      kaynaklar: [
        "Sahîh-i Buhârî, Meğâzî, 12; Farzu'l-Humus, 16",
        "İbn Hişâm, es-Sîre, c. 1, s. 381",
        "TDV İslâm Ansiklopedisi, 'Mut'im b. Adî' maddesi"
      ],
      linkedKeys: []
    },
    {
      afterNo: findPos("Ezanın Meşru Kılınması", 25) + 0.35,
      tarih: "623 (Hicri 1–2 — Şevval Ayı)",
      yas: "53 Yaşında",
      evre: "hicret",
      yer: "Medine — Mescid-i Nebevî Bitişiği (Hücre-i Saâdet)",
      placeId: "medine",
      route: ["medine"],
      gorsel: "images/kuba-mescid.jpg",
      baslik: "Hz. Âişe (r.a.) ile Evlilik ve İlim Yuvası Hücre-i Saâdet",
      kisiler: ["Hz. Âişe bint Ebî Bekir (r.a.)", "Hz. Ebû Bekir (r.a.)", "Ümmü Rûmân"],
      ozetMaddeler: [
        "Hz. Ebû Bekir'in kızı Hz. Âişe ile Medine'de sade ve bereketli evliliğin gerçekleşmesi",
        "Mescid-i Nebevî'ye bitişik mütevazı odada (Hücre-i Saâdet) aile içi nezaket, şakalaşma ve muhabbet",
        "Hz. Âişe'nin 2.210 hadis rivayetiyle İslam'ın en büyük kadın alimi ve fıkıh hocası haline gelmesi"
      ],
      anlatim: [
        "Medine'de Mescid-i Nebevî'nin hemen yanına kerpiçten yapılan mütevazı odalarda, Peygamber Efendimiz ile en yakın dostu Hz. Ebû Bekir'in zeki ve hafızası güçlü kızı Hz. Âişe'nin (r.a.) evliliği gerçekleşti. Düğünleri son derece sade olmuş, davetlilere yalnızca süt ikram edilmişti.",
        "Hücre-i Saâdet yalnızca bir aile yuvası değil, aynı zamanda ümmetin yarım asır boyunca ilim öğreneceği bir mektep oldu. Efendimiz evde eşine yardım eder, koşu yarışı yaparak gönlünü hoş ederdi. Hz. Âişe ise üstün zekasıyla Kur'an tefsiri, fıkıh, siyer ve 2.210 sahîh hadisi bizzat kaynağından öğrenerek başta kadınlar olmak üzere bütün sahabe ve tâbiîn nesline hocalık yaptı."
      ],
      onem: "İslam'da kadınların ilim, eğitim ve toplum rehberliğindeki öncü rolünün en büyük tarihi timsalidir.",
      kaynaklar: [
        "Sahîh-i Buhârî, Nikâh, 39; Menâkıbü'l-Ensâr, 44",
        "İbn Sa'd, et-Tabakâtü'l-Kübrâ, c. 8, s. 58–80",
        "TDV İslâm Ansiklopedisi, 'Âişe' maddesi"
      ],
      linkedKeys: []
    },
    {
      afterNo: findPos("Uhud Savaşı", 31) + 0.25,
      tarih: "625 Mart (Hicri 3 — Uhud Meydanı)",
      yas: "55 Yaşında",
      evre: "savunma",
      yer: "Uhud Dağı Etekleri — Medine",
      placeId: "uhud",
      route: ["medine", "uhud"],
      gorsel: "images/uhud.jpg",
      baslik: "Uhud'un Kahramanları: Hz. Hamza'nın Şehadeti ve Hz. Nesîbe'nin Siper Oluşu",
      kisiler: ["Hz. Hamza (Seyyidü'ş-Şühedâ)", "Nesîbe bint Ka'b (Ümmü Umâre)", "Mus'ab b. Umeyr", "Ebû Dücâne", "Talha b. Ubeydullah"],
      ozetMaddeler: [
        "Savaşın en kritik anında Peygamberimizin etrafında etten duvar ören kadın sahabi Hz. Nesîbe (Ümmü Umâre)",
        "Sancaktar Mus'ab b. Umeyr'in iki kolu kesilene kadar sancağı bırakmayışı",
        "'Allah'ın Aslanı' Hz. Hamza'nın şehadeti ve Efendimizin sabır ile ölçülü adalet emri"
      ],
      anlatim: [
        "Uhud'da düşman süvarileri arkadan saldırıp saflar dağılınca, Peygamber Efendimizin (s.a.v.) etrafında çok az sahabi kalmıştı. Yaralıları tedavi etmek ve su dağıtmak için meydana gelen Medineli hanım sahabi Nesîbe bint Ka'b (Ümmü Umâre), tehlikeyi görünce su kırbasını bırakıp eline kılıç ve kalkan aldı; omuzundan derin bir yara almasına rağmen vücudunu Peygamberimize siper etti. Efendimiz sonradan 'Uhud günü sağıma soluma baktıkça hep Ümmü Umâre'yi önümde çarpışırken gördüm!' diye onu övmüştür.",
        "Aynı gün İslam'ın ilk öğretmeni Mus'ab b. Umeyr ve Peygamberimizin sevgili amcası, 'Şehitlerin Efendisi' Hz. Hamza da şehit düştü. Efendimiz amcasının naaşı başında gözyaşlarını tutamadı ama öfkeye kapılıp aşırılık yapmayı (müsle) kesinlikle yasakladı; sabır ve affetme yolunu seçti."
      ],
      onem: "Kadın-erkek bütün müminlerin zor günde gösterdiği eşsiz sadakati ve en ağır acıda bile savaş ahlakından taviz verilmemesini öğretir.",
      kaynaklar: [
        "İbn Hişâm, es-Sîre, c. 3, s. 81–96",
        "İbn Sa'd, et-Tabakâtü'l-Kübrâ, c. 8, s. 412–416 (Ümmü Umâre)",
        "TDV İslâm Ansiklopedisi, 'Hamza' ve 'Ümmü Umâre' maddeleri"
      ],
      linkedKeys: ["3:169", "33:23"]
    },
    {
      afterNo: findPos("Uhud Savaşı", 31) + 0.55,
      tarih: "625 Mart (Hicri 3 — Uhud'un Ertesi Sabahı)",
      yas: "55 Yaşında",
      evre: "savunma",
      yer: "Hamrâülesed (Medine'nin 13 km Güneyi)",
      placeId: "medine",
      route: ["uhud", "medine"],
      gorsel: "images/tebuk-col.jpg",
      baslik: "Hamrâülesed Seferi — Yaralı Halde Sarsılmaz İman Direnişi",
      kisiler: ["Hz. Peygamber (s.a.v.)", "Uhud Gazileri", "Ma'bed el-Huzâî", "Ebû Süfyân"],
      ozetMaddeler: [
        "Uhud'un hemen ertesi sabahı yorgun ve yaralı sahabilerin düşmana caydırıcılık göstermek için tekrar yola çıkışı",
        "Üç gün boyunca Hamrâülesed'de ateşler yakarak Medine'nin dimdik ayakta olduğunun ilan edilmesi",
        "'Allah bize yeter, O ne güzel vekildir!' (Âl-i İmrân 173) şiarıyla düşman planının bozulması"
      ],
      anlatim: [
        "Uhud akşamı Medine hüzün ve yaraların acısıyla doluydu. Ancak Peygamber Efendimiz (s.a.v.) ileri görüşlü bir lider olarak Kureyş ordusunun yolda pişman olup savunmasız Medine'ye geri dönme ihtimalini gördü. Ertesi sabah hemen emir verdi: 'Düşmanı takip edeceğiz; ama bizimle yalnızca dün Uhud'da bulunanlar gelsin!'",
        "Kimi kolundan kimi ayağından yaralı sahabiler, birbirine destek olarak hiç tereddüt etmeden yola çıktılar. Hamrâülesed mevkiinde üç gece boyunca beş yüz ayrı ateş yakıldı. Bu sarsılmaz kararlılığı ve ateşlerin göğe yükselen ışığını haber alan Ebû Süfyân, Müslümanların gücünün kırılmadığını anlayıp geri dönmekten vazgeçti ve hızla Mekke'ye çekildi."
      ],
      onem: "Bir yenilgi veya kriz anında moralini kaybetmeden ayağa kalkmanın, stratejik liderliğin ve Allah'a tam tevekkülün eşsiz örneğidir.",
      kaynaklar: [
        "Sahîh-i Buhârî, Meğâzî, 24",
        "İbn Hişâm, es-Sîre, c. 3, s. 107–111",
        "Diyanet Kur'an Yolu Tefsiri, Âl-i İmrân 172–174"
      ],
      linkedKeys: ["3:172"]
    },
    {
      afterNo: findPos("Devlet Başkanlarına", 38) + 0.45,
      tarih: "628 Mayıs (Hicri 7 — Hayber Zaferi)",
      yas: "58 Yaşında",
      evre: "savunma",
      yer: "Hayber Kaleleri (Medine'nin 150 km Kuzeyi)",
      placeId: "hayber",
      route: ["medine", "hayber"],
      gorsel: "images/hendek-medine.jpg",
      baslik: "Hayber'in Fethi, Hz. Ali'nin Sancağı ve Ca'fer b. Ebî Tâlib'e Kavuşma",
      kisiler: ["Hz. Ali (r.a.)", "Ca'fer b. Ebî Tâlib (r.a.)", "Hz. Safiyye (r.a.)", "Habeşistan Muhacirleri"],
      ozetMaddeler: [
        "Hendek ittifakını organize eden Hayber kalelerinin stratejik kuşatmayla fethedilmesi",
        "Peygamberimizin 'Yarın sancağı Allah ve Resûlünü seven birine vereceğim' buyurup Hz. Ali'ye teslim etmesi",
        "Tam 13 yıl sonra Habeşistan'dan dönen Ca'fer b. Ebî Tâlib ile gözyaşlı kucaklaşma"
      ],
      anlatim: [
        "Hudeybiye Barışı ile güney sınırını güvenceye alan Peygamberimiz, kuzeyde sürekli Medine aleyhine ittifaklar kuran müstahkem Hayber kalelerine yürüdü. En çetin kale olan Kamûs günlerce direnince Efendimiz akşam 'Yarın sancağı öyle birine vereceğim ki Allah ve Resûlü onu sever, o da Allah ve Resûlünü sever; Allah fethi onun eliyle nasip edecektir' buyurdu. Sabah gözleri ağrıyan Hz. Ali'yi çağırıp dua etti ve sancağı ona verdi; Hz. Ali'nin yiğitliğiyle kale fethedildi.",
        "Zaferin sevinci sürerken ufukta yıllardır özlemle beklenen Habeşistan muhacirleri göründü. Başlarında amcasının oğlu Ca'fer b. Ebî Tâlib vardı! Peygamberimiz ona koşup alnından öptü ve sevinçle 'Hayber'in fethine mi daha çok sevineyim, yoksa Ca'fer'in gelişine mi bilemiyorum!' buyurdu."
      ],
      onem: "Kuzey cephesinin güvenliği sağlanmış, İslam devleti ekonomik olarak güçlenmiş ve yıllar süren Habeşistan hicreti vuslatla taçlanmıştır.",
      kaynaklar: [
        "Sahîh-i Buhârî, Meğâzî, 38; Cihâd, 102",
        "Sahîh-i Müslim, Fezâilü's-Sahâbe, 32–35",
        "TDV İslâm Ansiklopedisi, 'Hayber' maddesi"
      ],
      linkedKeys: []
    },
    {
      afterNo: findPos("Tâif Kuşatması", 43) + 0.35,
      tarih: "630 Ekim – Aralık (Hicri 9 — Tebük)",
      yas: "60 Yaşında",
      evre: "fetih",
      yer: "Medine → Tebük (Kuzey Hicaz Çölü)",
      placeId: "tebuk",
      route: ["medine", "hayber", "tebuk"],
      gorsel: "images/tebuk-col.jpg",
      baslik: "Tebük Seferi (Zorluk Ordusu) ve Ka'b b. Mâlik'in Doğruluk İmtihanı",
      kisiler: ["Hz. Osman (r.a.)", "Hz. Ebû Bekir (r.a.)", "Hz. Ömer (r.a.)", "Ka'b b. Mâlik (r.a.)", "Ebû Akîl"],
      ozetMaddeler: [
        "Kavurucu yaz sıcağında 30.000 kişilik ordunun Bizans tehdidine karşı 700 km kuzeye, Tebük'e yürüyüşü",
        "Hz. Ebû Bekir'in tüm malını, Hz. Ömer'in yarısını, Hz. Osman'ın yüzlerce deveyi infak ettiği büyük seferberlik",
        "Seferden geri kalan Ka'b b. Mâlik'in yalan mazeret uydurmayıp doğrulukta direnmesi ve 50 gün sonra gelen tövbe müjdesi"
      ],
      anlatim: [
        "Mekke'nin fethinden sonra Bizans'ın kuzeyde ordu topladığı haberi gelince, en yakıcı yaz sıcağında ve hurma hasadı vaktinde Tebük Seferi ilan edildi. Yol uzun ve şartlar çok ağır olduğu için bu orduya 'Ceyşü'l-Usre' (Zorluk Ordusu) dendi. Hz. Ebû Bekir evindeki her şeyi, Hz. Ömer servetinin yarısını, Hz. Osman 300 yüklü deve ve bin dinar altın bağışladı; fakir sahabi Ebû Akîl ise gece boyu çalışıp kazandığı bir avuç hurmayı getirip teslim etti.",
        "Otuz bin kişilik ordu Tebük'e ulaşınca Bizans çekildi ve kuzey kabileleriyle barış antlaşmaları yapıldı. Medine'ye dönüldüğünde sefere mazeretsiz katılmayan samimi sahabi Ka'b b. Mâlik (r.a.) yalan söylemek yerine tüm içtenliğiyle gerçeği itiraf etti. Elli gün süren ağır pişmanlık ve imtihanın ardından Tevbe Suresi 118. ayetle tövbesinin kabul edildiği müjdelenince, doğruluk ömür boyu kurtuluşun anahtarı olarak tarihe geçti."
      ],
      onem: "Zorluk zamanında fedakârlığın, devlet güvenliğinin ve hata yapılsa dahi yalana sığınmadan doğrulukta sebat etmenin unutulmaz dersidir.",
      kaynaklar: [
        "Sahîh-i Buhârî, Meğâzî, 79 (Ka'b b. Mâlik hadisi)",
        "Sahîh-i Müslim, Tevbe, 53",
        "TDV İslâm Ansiklopedisi, 'Tebük Gazvesi' maddesi"
      ],
      linkedKeys: ["9:118", "9:79", "9:49", "9:107"]
    },
    {
      afterNo: findPos("Ka'b b. Züheyr", 45) + 0.45,
      tarih: "632 Ocak (Hicri 10 — Şevval Sonu)",
      yas: "62 Yaşında",
      evre: "fetih",
      yer: "Medine — Cennetü'l-Bakî",
      placeId: "medine",
      route: ["medine"],
      gorsel: "images/ravza-veda.jpg",
      baslik: "Oğlu Hz. İbrâhim'in Vefatı — 'Göz Yaşarır, Kalp Mahzun Olur'",
      kisiler: ["Hz. İbrâhim (r.a.)", "Hz. Mâriye (r.a.)", "Abdurrahman b. Avf", "Enes b. Mâlik"],
      ozetMaddeler: [
        "Peygamberimizin henüz 18 aylık küçük oğlu Hz. İbrâhim'i kucağında severek uğurlaması",
        "Gözlerinden yaşlar süzülürken 'Göz yaşarır, kalp hüzünlenir; fakat biz Rabbimizin razı olmayacağı bir söz söylemeyiz' buyurması",
        "Aynı gün gerçekleşen güneş tutulmasını oğlunun ölümüne bağlayan hurafeyi kesinlikle reddetmesi"
      ],
      anlatim: [
        "Peygamber Efendimiz (s.a.v.), hayattayken Hz. Fâtıma dışındaki bütün evlatlarının acısını yaşamış bir babaydı. İleri yaşında dünyaya gelen ve çok sevdiği henüz on sekiz aylık oğlu İbrâhim ağır hastalandığında onu şefkatle kucağına alıp öptü; mübarek gözlerinden yaşlar süzüldü. Abdurrahman b. Avf hayretle 'Ey Allah'ın Resûlü, siz de mi ağlıyorsunuz?' deyince Efendimiz tarihe geçen şu merhamet sözünü söyledi: 'Bu rahmettir! Göz yaşarır, kalp mahzun olur; fakat biz Rabbimizin razı olmayacağı tek bir söz söylemeyiz. Ey İbrâhim, senden ayrıldığımız için gerçekten çok üzgünüz!'",
        "Tam o gün güneş tutulunca halk arasında 'Güneş, Peygamberin oğlunun vefatı yüzünden tutuldu!' diye konuşulmaya başlandı. Efendimiz derhal mescide çıkıp bu batıl inancı düzeltti: 'Güneş ve ay Allah'ın ayetlerindendir; hiç kimsenin ölümü veya doğumu için tutulmazlar!'"
      ],
      onem: "Bir babanın en derin acısında bile isyana düşmeden nasıl zarif bir sabır gösterdiğini ve İslam'ın hurafeleri kesin akıl ve tevhidle nasıl reddettiğini öğretir.",
      kaynaklar: [
        "Sahîh-i Buhârî, Cenâiz, 44; Küsûf, 1",
        "Sahîh-i Müslim, Fezâil, 62; Küsûf, 29",
        "Diyanet İşleri Başkanlığı, Hadislerle İslam, 'Merhamet ve Sabır'"
      ],
      linkedKeys: []
    },
    {
      afterNo: 999,
      tarih: "Ebedî Miras (450 – 632 Özeti)",
      yas: "Üsve-i Hasene (En Güzel Örnek)",
      evre: "fetih",
      yer: "Medine — Ravza-i Mutahhara",
      placeId: "medine",
      route: ["mekke", "medine"],
      gorsel: "images/ravza-veda.jpg",
      baslik: "Efendimizin (s.a.v.) Şemâil-i Şerîfi, Günlük Ahlakı ve İnsanlığa Mirası",
      kisiler: ["Hz. Ali (r.a.)", "Hz. Âişe (r.a.)", "Enes b. Mâlik (r.a.)", "İmam Tirmizî (Şemâil)"],
      ozetMaddeler: [
        "Hz. Âişe'nin ölümsüz tarifi: 'Onun ahlakı Kur'an'dı!'",
        "Tebessümü, çocuklarla şakalaşması, yoksulla aynı sofraya oturması ve on yıl hizmet eden Enes'e bir kez bile 'Öf' dememesi",
        "Zorbalıktan değil merhametten, kibirden değil tevazudan doğan ebedî medeniyet mirası"
      ],
      anlatim: [
        "İmam Tirmizî'nin 'Şemâil-i Şerîf'inde Hz. Ali ve Enes b. Mâlik'in (r.a.) anlattığına göre Peygamber Efendimiz (s.a.v.) orta boylu, nur yüzlü, güler yüzlü, son derece nazik ve güven veren bir çehreye sahipti. Yürürken vakur ve zinde yürür, birine döndüğünde yalnızca başıyla değil tüm vücuduyla dönerek muhatabına değer verirdi. Karşılaştığı herkes kendini onun en sevdiği kişi zannederdi.",
        "On yıl boyunca bizzat hizmetinde bulunan Enes b. Mâlik, 'Bana bir kez bile öf demedi; yaptığım bir şeye niye böyle yaptın, yapmadığım bir şeye niye yapmadın diye tek bir gün çıkışmadı!' diye şahitlik eder. Kendi söküğünü diker, ayakkabısını onarır, ev işlerinde eşlerine yardım eder, çocuklara ilk önce kendisi selam verirdi. Hz. Âişe'ye onun ahlakı sorulduğunda verdiği o tek cümle bütün siyeri özetler: 'Siz hiç Kur'an okumuyor musunuz? İşte onun ahlakı Kur'an'ın ta kendisiydi!'"
      ],
      onem: "Siyeri öğrenmenin asıl gayesi yalnızca tarih ezberlemek değil; Efendimizin (s.a.v.) merhametini, dürüstlüğünü, sabrını ve güzel ahlakını bugün kendi hayatımıza taşımaktır.",
      beyit: {
        dize1: "Senin ahlâkın Kur'ân, sözün rahmet pınarı,",
        dize2: "Ümmetine ışık tutar asırlar boyu nûrun.",
        sair: "Klasik Naat Geleneği",
        anlam: "Alemlere rahmet olarak gönderilen son elçinin güzel ahlakı çağlar boyu gönüllere rehberdir."
      },
      kaynaklar: [
        "Sahîh-i Müslim, Müsâfirîn, 139 ('Ahlakı Kur'an'dı')",
        "Sünen-i Tirmizî, eş-Şemâilü'l-Muhammediyye",
        "Sahîh-i Buhârî, Edeb, 39 (Enes b. Mâlik şahitliği)"
      ],
      linkedKeys: ["33:21", "68:1"]
    }
  ];

  // Mevcut 47 + 13 yeni = 60 bölümü tam kronolojik sırada birleştir
  const combined = [
    ...existing.map((e) => ({ sortKey: e.no, data: e, isNew: false })),
    ...newChapters.map((e) => ({ sortKey: e.afterNo, data: e, isNew: true }))
  ].sort((a, b) => a.sortKey - b.sortKey);

  // Yeni 8 görseli mevcut 47 olaydan uygun olanlara da dağıtarak görsel tekrarı kır
  const visualOverrides = [
    ["Fil Vakası", "images/fil-vakasi.jpg"],
    ["Kusay", "images/fil-vakasi.jpg"],
    ["Şam Yolculukları", "images/sam-kervan.jpg"],
    ["Ukâz Panayırı", "images/sam-kervan.jpg"],
    ["Selmân-ı Fârisî", "images/sam-kervan.jpg"],
    ["Tâif Yolculuğu", "images/taif-baglari.jpg"],
    ["Kuba Mescidi", "images/kuba-mescid.jpg"],
    ["Ezanın Meşru", "images/kuba-mescid.jpg"],
    ["Fâtıma ile Hz. Ali", "images/kuba-mescid.jpg"],
    ["Hendek (Ahzâb)", "images/hendek-medine.jpg"],
    ["Benî Nadîr", "images/hendek-medine.jpg"],
    ["Benî Kureyza", "images/hendek-medine.jpg"],
    ["Mekke'nin Kansız Fethi", "images/mekke-fetih.jpg"],
    ["Kaza Umresi", "images/mekke-fetih.jpg"],
    ["Mûte Seferi", "images/tebuk-col.jpg"],
    ["Huneyn, Tebük", "images/tebuk-col.jpg"],
    ["Tâif Kuşatması", "images/taif-baglari.jpg"],
    ["Ka'b b. Züheyr", "images/ravza-veda.jpg"],
    ["Refîk-i A'lâ", "images/ravza-veda.jpg"]
  ];

  const oldMap = S.eventStoriesMap || {};
  const newMap = {};

  S.events = combined.map((item, idx) => {
    const newNo = idx + 1;
    const ev = { ...item.data };
    if (!item.isNew) {
      if (oldMap[ev.no]) newMap[newNo] = [...oldMap[ev.no]];
      for (const [needle, imgPath] of visualOverrides) {
        if ((ev.baslik || "").includes(needle)) {
          ev.gorsel = imgPath;
          break;
        }
      }
    } else if (ev.linkedKeys && ev.linkedKeys.length) {
      newMap[newNo] = [...ev.linkedKeys];
    }
    ev.no = newNo;
    delete ev.afterNo;
    delete ev.linkedKeys;
    return ev;
  });

  S.eventStoriesMap = newMap;
})();
