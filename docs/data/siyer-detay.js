// Siyer Atlası — Derinleştirilmiş Kronolojik Arşiv (47 Tarihi Dönüm Noktası, 450–632)
// Temel Klasik ve Kurumsal Kaynaklar:
// - İbn İshâk (es-Sîre), İbn Hişâm (es-Sîretü'n-Nebeviyye), İbn Sa'd (et-Tabakâtü'l-Kübrâ), Vâkıdî (el-Meğâzî), Taberî (Târîh), Belâzurî (Ensâbü'l-Eşrâf)
// - Sahîh-i Buhârî (Meğâzî / Menâkıb), Sahîh-i Müslim (Cihâd ve Siyer), Sünen-i Tirmizî, Müsned-i Ahmed b. Hanbel
// - Diyanet İşleri Başkanlığı (Hadislerle İslam / Siyer-i Nebi), TDV İslâm Ansiklopedisi (DİA)
// - Prof. Dr. Muhammed Hamidullah (İslâm Peygamberi), M. Âsım Köksal (İslâm Tarihi), Safiyyürrahman el-Mübârekfûrî (er-Rahîku'l-Mahtûm)

(function () {
  if (!window.SIYER_ATLASI || !Array.isArray(window.SIYER_ATLASI.events)) return;

  const S = window.SIYER_ATLASI;

  // Haritaya yeni stratejik mekan pinleri ekle ve Mekke/Medine çevresi detay pinlerini yakınlaştırmada üst üste binmeyecek şekilde aç
  Object.assign(S.places, {
    uhud:      { name: "Uhud Dağı", x: 408, y: 266 },
    kuba:      { name: "Kuba Mescidi", x: 384, y: 308 },
    hudeybiye: { name: "Hudeybiye", x: 394, y: 400 },
    hira:      { name: "Hira (Nur Dağı)", x: 432, y: 378 },
    mekke:     { name: "Mekke (Kâbe)", x: 422, y: 406 },
    sevr:      { name: "Sevr Mağarası", x: 408, y: 432 },
    akabe:     { name: "Akabe", x: 446, y: 394 },
    arafat:    { name: "Arafat / Mina", x: 452, y: 416 },
    nahle:     { name: "Nahle Vadisi", x: 468, y: 386 },
    huneyn:    { name: "Huneyn Vadisi", x: 472, y: 430 },
    ukaz:      { name: "Ukâz Panayırı", x: 496, y: 404 },
    taif:      { name: "Tâif", x: 494, y: 452 }
  });

  // Mevcut 26 olayın her birini yaş, öne çıkan şahsiyetler, derin anlatım ve tarihsel önemle zenginleştir
  const enrichExisting = {
    1: {
      yas: "Doğum (0 Yaş)",
      kisiler: ["Hz. Âmine", "Abdullah b. Abdülmuttalib", "Abdülmuttalib", "Ümmü Eymen (Bereke)", "Süveybe"],
      detayEk: "Klasik siyer kaynaklarında (İbn Hişâm, İbn Sa'd) doğumunun Rebîülevvel ayının 12. gecesi Pazartesi sabaha karşı gerçekleştiği nakledilir. Dedesi Abdülmuttalib, doğumu haber alınca sevincinden Kâbe'ye giderek dua etmiş ve o güne dek Araplar arasında pek yaygın olmayan 'Muhammed' adını vermiştir. İlk birkaç gün amcası Ebû Leheb'in azatlısı Süveybe tarafından emzirilmiştir.",
      onem: "Fil Vakası ile Kâbe'nin ilahî koruma altında olduğu tüm Arap Yarımadası'nda tescillenmiş; hemen ardından son peygamberin dünyaya gelişi tarihin akışını değiştirecek yeni bir çağın başlangıcı olmuştur."
    },
    2: {
      yas: "0 – 8 Yaş Arası",
      kisiler: ["Halîme es-Sa'diyye", "Hâris b. Abdüluzzâ", "Hz. Âmine", "Abdülmuttalib", "Ebû Tâlib"],
      detayEk: "Annesi Hz. Âmine'nin Ebvâ'da vefatı üzerine altı yaşında hem yetim hem öksüz kalan Hz. Muhammed'i (s.a.v.) dedesi Abdülmuttalib büyük bir şefkatle bağrına bastı; Kâbe gölgesindeki minderine yalnızca onu oturturdu. Sekiz yaşında dedesini de kaybedince, dedesinin vasiyeti üzerine amcası Ebû Tâlib ve yengesi Fâtıma bint Esed onu kendi öz evlatlarından üstün tutarak büyüttüler.",
      onem: "Erken yaşta yetimlik ve öksüzlük tatması, ömrü boyunca yetimlere, kimsesizlere ve mazlumlara karşı eşsiz bir merhamet ve hassasiyet geliştirmesinin (Duhâ 93:6–9) zeminini hazırlamıştır."
    },
    3: {
      yas: "12 – 25 Yaş Arası",
      kisiler: ["Ebû Tâlib", "Rahip Bahîrâ", "Hz. Hatice (r.a.)", "Meysere", "Zeyd b. Hârise"],
      detayEk: "Hz. Hatice'nin (r.a.) kervanıyla çıktığı Şam yolculuğunda yardımcısı Meysere, onun ticaretteki olağanüstü dürüstlüğüne, bereketine ve asil ahlakına şahit oldu. Evlilikleri boyunca Mekke'nin en huzurlu yuvasını kurdular; altı çocukları (Kâsım, Zeyneb, Rukıyye, Ümmü Gülsüm, Fâtıma, Abdullah) bu evlilikten dünyaya geldi.",
      onem: "Peygamberlikten yıllar önce 'el-Emîn' (Güvenilir) sıfatını kazanması, ileride vahyi tebliğ ettiğinde en azılı düşmanlarının bile ona 'yalancı' diyememesini sağlamıştır."
    },
    4: {
      yas: "35 Yaşında",
      kisiler: ["Kureyş Kabile Reisleri", "Ebû Ümeyye b. Muğîre", "Abbas b. Abdülmuttalib"],
      detayEk: "Kureyş, Kâbe'yi yalnızca helal kazançla inşa etme kararı almış; malzeme yetmediği için bugün 'Hatîm / Hicr-i İsmail' denilen yarım daire kısmı dışarıda bırakılmıştır. Hacerülesved tartışması dört-beş gün sürmüş, kabileler kan yemini etmeye hazırlanırken en yaşlı lider Ebû Ümeyye'nin 'Benî Şeybe kapısından ilk gireni hakem yapalım' teklifiyle kriz Hz. Muhammed'in (s.a.v.) adil çözümüyle son bulmuştur.",
      onem: "Kriz anlarında tarafları kırmadan ortak şeref üreten liderlik ve uzlaştırıcılık vasfının en meşhur örneğidir."
    },
    5: {
      yas: "40 Yaşında",
      kisiler: ["Cebrail (a.s.)", "Hz. Hatice (r.a.)", "Varaka b. Nevfel"],
      detayEk: "İlk vahyin ağır manevi yüküyle titreyerek eve dönen Peygamberimizi Hz. Hatice (r.a.) şu tarihi sözlerle teselli etti: 'Asla korkma! Allah seni hiçbir zaman utandırmaz. Çünkü sen akrabanı gözetirsin, doğru konuşursun, güçsüzün yükünü taşırsın, misafire ikram edersin.' Ardından amcasının oğlu bilgin Varaka b. Nevfel'e gittiler; Varaka gelen meleğin Hz. Musa'ya inen Nâmûs-ı Ekber (Cebrail) olduğunu tasdik etti.",
      onem: "İnsanlığa son ilahî hitap 'Oku!' emriyle başlamış; ilim, tefekkür ve tevhid merkezli İslam medeniyetinin temeli atılmıştır."
    },
    6: {
      yas: "40 – 43 Yaş Arası",
      kisiler: ["Hz. Hatice", "Hz. Ebû Bekir", "Hz. Ali", "Hz. Zeyd b. Hârise", "Erkam b. Ebi'l-Erkam", "Hz. Osman", "Abdurrahman b. Avf", "Sa'd b. Ebî Vakkâs", "Talha b. Ubeydullah", "Zübeyr b. Avvâm"],
      detayEk: "Safa Tepesi'nin eteğindeki Erkam b. Ebi'l-Erkam'ın evi (Dârülerkam), Müslümanların ilk gizli mektebi ve buluşma merkezi oldu. Hz. Ebû Bekir'in samimi davetiyle aşere-i mübeşşereden pek çok genç sahabe bu dönemde İslam'la şereflendi. Sayıları kırka ulaşıncaya kadar ibadetler ve Kur'an eğitimi burada sürdürüldü.",
      onem: "Üç yıllık bu sabırlı çekirdek eğitim dönemi, ileride bütün zorluklara göğüs gerecek sarsılmaz ilk sahabe kuşağını yetiştirmiştir."
    },
    7: {
      yas: "43 Yaşında",
      kisiler: ["Ebû Leheb", "Ebû Tâlib", "Hz. Ali", "Kureyş Eşrafı"],
      detayEk: "'En yakın akrabalarını uyar' (Şuarâ 26:214) emri üzerine önce Hâşimoğullarına yemek ziyafeti verdi, ardından 'Emrolunduğun şeyi açıkça tebliğ et' (Hicr 15:94) ayetiyle Safa Tepesi'ne çıktı. Kureyş'e 'Şu vadinin arkasında size saldıracak bir ordu var desem inanır mısınız?' diye sordu. 'Evet, senden hiç yalan duymadık' dediklerinde tevhide davet etti; amcası Ebû Leheb'in hakaretine karşı Tebbet Suresi nazil oldu.",
      onem: "İslam daveti artık Mekke'nin kamusal alanına taşınmış ve Kureyş oligarşisiyle açık fikrî mücadele başlamıştır."
    },
    8: {
      yas: "44 – 45 Yaş Arası",
      kisiler: ["Hz. Osman b. Affân", "Hz. Rukıyye", "Zübeyr b. Avvâm", "Abdurrahman b. Avf", "Necâşî Ashame"],
      detayEk: "Baskıların dayanılmaz hale gelmesi üzerine Peygamberimiz, 'Habeşistan'da yanında kimseye zulmedilmeyen adil bir hükümdar vardır' buyurarak Recep ayında 11 erkek ve 4 kadından oluşan ilk kafileyi gönderdi. Bu, İslam tarihinin ilk hicretidir; Müslümanlar ilk kez dinlerini özgürce yaşayabilecekleri güvenli bir yurda kavuştu.",
      onem: "İnanç özgürlüğü uğruna yurt değiştirmeyi (hicreti) ve adil gayrimüslim bir yönetimle barış içinde yaşamayı öğreten tarihi adımdır."
    },
    9: {
      yas: "45 – 46 Yaş Arası",
      kisiler: ["Hz. Hamza b. Abdülmuttalib", "Hz. Ömer b. Hattâb", "Fâtıma bint Hattâb", "Saîd b. Zeyd", "Habbâb b. Eret"],
      detayEk: "Hz. Hamza'nın Ebû Cehil'e karşı Peygamberimizi savunup Müslüman olmasından yalnızca birkaç gün sonra, kız kardeşi Fâtıma'nın evinde Tâhâ Suresi'nin ilk ayetlerini dinleyen Hz. Ömer derinden etkilendi ve Dârülerkam'a giderek kelime-i şehadet getirdi. İbn Mes'ûd'un ifadesiyle 'Ömer'in Müslüman olması bir fetihti'; Müslümanlar ilk kez Kâbe'de saf tutup açıktan namaz kıldılar.",
      onem: "İslam topluluğu gizlilikten çıkıp Mekke içinde görünür, özgüvenli bir topluluk haline geldi."
    },
    10: {
      yas: "46 – 49 Yaş Arası",
      kisiler: ["Ebû Tâlib", "Hz. Hatice", "Hâşim ve Muttalib Oğulları", "Hişâm b. Amr", "Mut'im b. Adî"],
      detayEk: "Müşriklerin Kâbe duvarına astığı boykot sahifesi gereği Müslümanlarla kız alıp vermek, alışveriş yapmak ve konuşmak üç yıl boyunca yasaklandı. Şi'b-i Ebî Tâlib mahallesinde açlıktan ağaç yaprakları yemek zorunda kalan Müslümanlara rağmen kimse dininden dönmedi. Boykot bittikten kısa süre sonra önce hamisi Ebû Tâlib, ardından 25 yıllık hayat arkadaşı Hz. Hatice (r.a.) vefat etti.",
      onem: "En ağır maddi ambargo ve en derin ailevi kayıpların yaşandığı bu yıllar, sarsılmaz sabrın ve Allah'a tam tevekkülün zirvesidir."
    },
    11: {
      yas: "50 Yaşında",
      kisiler: ["Zeyd b. Hârise", "Sakîf Liderleri (Abdüyâlîl)", "Addâs", "Mut'im b. Adî"],
      detayEk: "Mekke'de tebliğ imkanları daralınca yeni bir merkez aramak üzere Zeyd b. Hârise ile yürüyerek Tâif'e gitti. Sakîf ileri gelenlerinin alay ve taşlı saldırısıyla mübarek ayakları kan içinde kaldı; Zeyd b. Hârise vücudunu siper etti. Bir üzüm bağında sığındığında yaptığı meşhur 'Tâif Duası' ve dağlar meleğinin teklifine 'Hayır, onların soyundan Allah'a ibadet edenler çıkmasını umarım' cevabı tarihe geçti. Dönüşte Nahle Vadisi'nde bir cin topluluğu Kur'an dinleyip iman etti.",
      onem: "En acı hakaret ve fiziki saldırı karşısında dahi intikam yerine hidayet ve rahmet dilemenin zirve örneğidir."
    },
    12: {
      yas: "51 Yaşında",
      kisiler: ["Cebrail (a.s.)", "Hz. Ebû Bekir (es-Sıddîk)", "Önceki Peygamberler"],
      detayEk: "Hüzün Yılı ve Tâif acılarının ardından ilahî bir teselli olarak gerçekleşen bu mucizevi gecede, Mescid-i Harâm'dan Mescid-i Aksâ'ya yürütüldü (İsrâ), orada peygamberlere imamlık yaptı ve semalara yükseltildi (Mi'râc). Bu gecede Müslümanlara üç büyük hediye verildi: Beş vakit namaz, Bakara Suresi'nin son iki ayeti (Âmenerrasûlü) ve şirk koşmadan ölenlerin affedileceği müjdesi. Sabah müşrikler alay edince Hz. Ebû Bekir tereddütsüz tasdik ederek 'es-Sıddîk' unvanını aldı.",
      onem: "Mescid-i Aksâ ile Mescid-i Harâm arasındaki ebedî manevi bağ kurulmuş ve müminin miracı olan beş vakit namaz farz kılınmıştır."
    },
    13: {
      yas: "51 – 52 Yaş Arası",
      kisiler: ["Es'ad b. Zürâre", "Mus'ab b. Umeyr", "Sa'd b. Muâz", "Üseyd b. Hudayr", "Berâ b. Ma'rûr", "Hz. Abbas"],
      detayEk: "621'deki I. Akabe Biatı'na katılan 12 Medineli ile birlikte öğretmen olarak gönderilen genç sahabi Mus'ab b. Umeyr, hikmetli tebliğiyle bir yıl içinde Medine'de İslam'ın girmediği tek bir ev bırakmadı. 622'deki II. Akabe Biatı'nda 73 erkek ve 2 kadın (Nesîbe bint Ka'b ve Ümmü Menî') Peygamberimizi kendi canları ve aileleri gibi koruyacaklarına söz verdiler.",
      onem: "Silahla değil tebliğ ve gönül fethiyle kurulan Medine İslam Devleti'nin hukuki ve siyasi sözleşmesi Akabe'de atılmıştır."
    },
    14: {
      yas: "52 Yaşında",
      kisiler: ["Hz. Ebû Bekir", "Hz. Ali", "Hz. Esmâ (Zâtü'n-Nitâkayn)", "Abdullah b. Ebî Bekir", "Âmir b. Füheyre", "Abdullah b. Uraykıt", "Sürâka b. Mâlik"],
      detayEk: "Dârünnedve'deki suikast kararının ardından Hz. Ali yatağında kalarak emanetleri sahiplerine teslim etme görevini üstlendi. Peygamberimiz ve Hz. Ebû Bekir güneye, Yemen yönündeki Sevr Mağarası'na gizlenerek müşrikleri şaşırttı. Üç gün sonra rehber Abdullah b. Uraykıt eşliğinde sahil yolundan yaklaşık 450 km'lik zorlu yolculukla Medine'ye ulaştılar.",
      onem: "Hicret bir kaçış değil, stratejik planlama, tevekkül ve yeni bir medeniyet inşasıdır; bu sebeple Hz. Ömer döneminde İslam takviminin başlangıcı kabul edilmiştir."
    },
    15: {
      yas: "52 – 53 Yaş Arası",
      kisiler: ["Ebû Eyyûb el-Ensârî", "Sa'd b. Rebî'", "Abdurrahman b. Avf", "Ensar ve Muhacirler", "Medine Kabileleri"],
      detayEk: "İlk 7 ay Ebû Eyyûb el-Ensârî'nin evinde misafir olan Peygamberimiz, iki yetim çocuğun (Sehl ve Süheyl) arsasını bedelini ödeyerek satın aldı ve bizzat kerpiç taşıyarak Mescid-i Nebevî'yi inşa etti. Muhacirlerle Ensar arasında kurulan 'Muâhât' (Kardeşlik) ile tarihin en büyük sosyal dayanışması sağlandı; Müslümanlar, Yahudiler ve diğer kabileler arasında 47 maddelik yazılı 'Medine Vesikası' (Anayasası) imzalandı.",
      onem: "Mescid merkezli eğitim, kardeşlik ekonomisi ve çoğulcu hukuk devleti modeliyle İslam şehir medeniyeti resmen kurulmuştur."
    },
    16: {
      yas: "53 Yaşında",
      kisiler: ["Benî Seleme Cemaati", "Hz. Ebû Bekir", "Hz. Ömer"],
      detayEk: "Hicretten sonra 16–17 ay boyunca namazlar Kudüs'teki Mescid-i Aksâ'ya yönelerek kılınmıştı. Peygamberimiz gönlünden Kâbe'ye yönelmeyi arzu ediyor, yüzünü sık sık semaya çeviriyordu. Benî Seleme Mescidi'nde öğle (veya ikindi) namazının ikinci rekâtında Bakara 144. ayet nazil olunca cemaatle birlikte namaz içinde 180 derece dönerek Kâbe'ye yöneldi; bu mescid 'Mescid-i Kıbleteyn' (İki Kıbleli Mescid) adını aldı.",
      onem: "İslam ümmetinin bağımsız manevi merkezi ve birlik sembolü olarak Kâbe ebediyen kıble kılınmıştır."
    },
    17: {
      yas: "53 Yaşında",
      kisiler: ["Hz. Hamza", "Hz. Ali", "Hz. Ebû Bekir", "Hubâb b. Münzir", "Sa'd b. Muâz", "Ebû Cehil"],
      detayEk: "Mekkelilerin gasp ettiği mallara karşılık Şam kervanını engellemek üzere yola çıkılmış, ancak Ebû Cehil komutasındaki yaklaşık 1.000 kişilik tam teçhizatlı Kureyş ordusuyla Bedir kuyuları başında karşılaşılmıştı. Hubâb b. Münzir'in askeri tavsiyesini kabul ederek stratejik su başlarını tutan Peygamberimiz, savaş gecesi sabaha kadar dua etti. 313 kişilik İslam ordusu Allah'ın yardımıyla kesin zafer kazandı; esirlere iyi davranıldı ve okuma-yazma bilen esirler on Müslüman çocuğa öğretme karşılığında serbest bırakıldı.",
      onem: "Kur'an'da 'Yevmü'l-Furkân' (Hak ile batılın ayrıldığı gün) diye anılan Bedir, Müslümanların Arabistan'da artık yok edilemeyecek bir güç olduğunu göstermiştir."
    },
    18: {
      yas: "54 Yaşında",
      kisiler: ["Hz. Hamza (Seyyidü'ş-Şühedâ)", "Abdullah b. Cübeyr", "Mus'ab b. Umeyr", "Nesîbe bint Ka'b", "Talha b. Ubeydullah", "Hâlid b. Velîd"],
      detayEk: "Bedir'in intikamını almak isteyen 3.000 kişilik Kureyş ordusuna karşı Peygamberimiz istişare sonucu Uhud Dağı eteklerinde savunma düzeni kurdu ve Ayneyn (Okçular) Tepesi'ne 50 okçu yerleştirdi. Savaşın başında Müslümanlar galip gelirken, okçuların çoğunun ganimet endişesiyle 'Ne olursa olsun yerinizi terk etmeyin' emrine uymayıp tepeden inmesiyle Hâlid b. Velîd süvarileriyle arkadan kuşatma yaptı. Hz. Hamza ve Mus'ab b. Umeyr dahil 70 sahabi şehit düştü; Peygamberimizin mübarek dişi kırıldı ve yanağı yaralandı.",
      onem: "İtaat, disiplin ve istişare ahlakı üzerine kıyamete kadar geçerli tarihî bir ders (Âl-i İmrân 3:152, 159) verilmiştir."
    },
    19: {
      yas: "56 Yaşında",
      kisiler: ["Selmân-ı Fârisî", "Nuaym b. Mes'ûd", "Huzeyfe b. Yemân", "Hz. Ali", "Sa'd b. Muâz"],
      detayEk: "Kureyş, Gatafân ve diğer müttefik kabilelerden (Ahzâb) oluşan 10.000 kişilik dev ordu Medine'yi yok etmek üzere yürüdü. Selmân-ı Fârisî'nin önerisiyle şehrin kuzeyine yaklaşık 5,5 km uzunluğunda derin bir hendek kazıldı; Peygamberimiz bizzat kazma vurdu. Yaklaşık bir ay süren dondurucu kuşatma, Nuaym b. Mes'ûd'un diplomatik zekası ve Allah'ın gönderdiği şiddetli fırtınayla (Ahzâb 33:9) müttefiklerin dağılmasıyla sonuçlandı.",
      onem: "Bu zaferden sonra Peygamberimiz 'Artık onlar bize saldıramayacak, biz onların üzerine yürüyeceğiz' buyurmuş ve savunma dönemi sona ermiştir."
    },
    20: {
      yas: "57 Yaşında",
      kisiler: ["Hz. Osman", "Hz. Ömer", "Ümmü Seleme (r.a.)", "Süheyl b. Amr", "Ebû Cendel"],
      detayEk: "1.400 sahabi ile sadece umre niyetiyle ihramlı olarak Mekke'ye yaklaşan Peygamberimiz Hudeybiye'de durduruldu. Elçi gönderilen Hz. Osman'ın öldürüldüğü şayiası üzerine bir ağacın altında 'Rıdvan Biatı' (Fetih 48:18) alındı. İlk bakışta Müslümanların aleyhine gibi görünen 10 yıllık barış maddeleri imzalandı; oysa sağlanan barış ortamında sonraki iki yılda Müslümanların sayısı önceki 19 yılın toplamını katladı.",
      onem: "Silahsız barış diplomasisinin en büyük zaferidir; Kur'an-ı Kerim bu antlaşmayı 'Apaçık Fetih' (Feth-i Mübîn) diye isimlendirmiştir."
    },
    21: {
      yas: "57 – 58 Yaş Arası",
      kisiler: ["Dıhye el-Kelbî", "Hâtıb b. Ebî Beltea", "Hz. Ali", "Heraklius", "Mukavkıs", "Kisrâ"],
      detayEk: "Hudeybiye barışının sağladığı güvenle Bizans İmparatoru Heraklius, İran Kisrâsı, Mısır Mukavkısı, Habeş Necâşîsi, Gassân ve Umman hükümdarlarına gümüş mühürlü ('Muhammed Resûlullah') davet mektupları gönderildi. Aynı yılın baharında, Medine'ye karşı sürekli ittifak kuran Hayber kaleleri fethedildi; fetih sırasında Hz. Ali'nin büyük kahramanlığı öne çıktı ve Hayber arazisi yarıcılık (müzâraa) esasıyla tarıma açık bırakıldı.",
      onem: "İslam'ın yalnızca Arabistan'a değil tüm insanlığa hitap eden evrensel bir çağrı olduğu devletler düzeyinde ilan edilmiştir."
    },
    22: {
      yas: "58 Yaşında",
      kisiler: ["Zeyd b. Hârise", "Ca'fer b. Ebî Tâlib (Ca'fer-i Tayyâr)", "Abdullah b. Revâha", "Hâlid b. Velîd (Seyfullah)"],
      detayEk: "Busrâ valisinin İslam elçisi Hâris b. Umeyr'i şehit etmesi üzerine gönderilen 3.000 kişilik ordu, Mûte'de Bizans destekli çok büyük bir orduyla karşılaştı. Peygamberimizin sırayla tayin ettiği üç komutan (Zeyd, Ca'fer ve Abdullah b. Revâha) destansı bir mücadeleyle şehit olunca sancağı Hâlid b. Velîd aldı. Ertesi gün sağ-sol kanatları değiştirerek takviye gelmiş izlenimi verdi ve orduyu imhadan kurtararak Medine'ye döndürdü; Peygamberimiz ona 'Seyfullah' (Allah'ın Kılıcı) unvanını verdi.",
      onem: "İslam ordusunun Bizans ile ilk düzenli karşılaşması olup askeri deha ve fedakarlığın unutulmaz bir örneğidir."
    },
    23: {
      yas: "59 Yaşında",
      kisiler: ["Hz. Ebû Bekir", "Ebû Süfyân", "Hz. Abbas", "Bilâl-i Habeşî", "Osman b. Talha", "Hâlid b. Velîd"],
      detayEk: "Kureyş'in Hudeybiye Antlaşması'nı bozması üzerine 10.000 kişilik orduyla gizlilik içinde yürünerek Mekke neredeyse hiç kan dökülmeden fethedildi. Peygamberimiz devesinin üzerinde başı tevazuyla eğik halde şehre girdi, Kâbe'deki 360 putu 'Hak geldi, batıl yok oldu' (İsrâ 17:81) ayetini okuyarak devirdi. Kendisine 21 yıl zulmedenlere Hz. Yusuf'un sözüyle 'Bugün size kınama yoktur, gidiniz, hepiniz serbestsiniz' diyerek tarihin en büyük genel affını ilan etti. Kâbe anahtarını eski emanetçisi Osman b. Talha'ya iade etti ve Hz. Bilâl Kâbe damında ilk ezanı okudu.",
      onem: "İntikam yerine merhamet, yıkım yerine gönül fethi ilkesinin insanlık tarihindeki en parlak zaferidir."
    },
    24: {
      yas: "59 – 60 Yaş Arası",
      kisiler: ["Hz. Abbas", "Hz. Osman (Ceyşü'l-Usre)", "Hz. Ebû Bekir", "Hz. Ömer", "Ka'b b. Mâlik"],
      detayEk: "Mekke'nin fethinden hemen sonra Hevâzin ve Sakîf kabilelerinin kurduğu Huneyn pususunda ilk sarsıntı Hz. Peygamber'in sarsılmaz duruşuyla zafere dönüştü. Hicri 9. yılın kavurucu yazında Bizans tehdidine karşı 30.000 kişilik orduyla çıkılan Tebük Seferi ('Zorluk Ordusu') düşmanın çekilmesiyle savaşsız kazanıldı; Hz. Osman ordunun üçte birini tek başına donattı.",
      onem: "Sayıca çokluğa değil Allah'a güvenmenin dersi (Tevbe 9:25) ve zor şartlarda samimi fedakarlığın zirvesi yaşanmıştır."
    },
    25: {
      yas: "62 Yaşında",
      kisiler: ["100.000'i Aşkın Sahabe", "Hz. Ali", "Hz. Fâtıma", "Hz. Âişe", "Rebîa b. Ümeyye"],
      detayEk: "Arafat Vakfesi'nde yüz bini aşkın Müslümana hitap eden Peygamberimiz, insan haklarının evrensel beyannamesi niteliğindeki Veda Hutbesi'nde can, mal ve namus dokunulmazlığını, faizin ve kan davasının kaldırıldığını, kadınların haklarını ve ırk üstünlüğünün olmadığını ('Arabın Arap olmayana üstünlüğü yoktur; üstünlük ancak takvadadır') ilan etti. O gün Arafat'ta 'Bugün dininizi kemale erdirdim' (Mâide 5:3) ayeti nazil oldu.",
      onem: "İslam'ın evrensel insan hakları, eşitlik ve kardeşlik manifestosu tüm insanlığa emanet edilmiştir."
    },
    26: {
      yas: "63 Yaşında",
      kisiler: ["Hz. Âişe (r.a.)", "Hz. Fâtıma (r.a.)", "Hz. Ebû Bekir", "Hz. Ömer", "Hz. Ali", "Hz. Abbas"],
      detayEk: "Hastalığının son günlerinde Mescid'e çıkıp helallik istedi ve namazları Hz. Ebû Bekir'in kıldırmasını emretti. Son anlarında Hz. Âişe'nin (r.a.) odasında 'Namaza ve elinizin altındakilere dikkat ediniz' vasiyetinde bulunarak 'Allâhümme er-Refîka'l-A'lâ' (Ey Allah'ım, En Yüce Dost'a!) sözleriyle ruhunu teslim etti. Büyük sarsıntı yaşayan ashabı Hz. Ebû Bekir şu tarihi sözle teskin etti: 'Kim Muhammed'e tapıyorsa bilsin ki Muhammed vefat etmiştir; kim Allah'a kulluk ediyorsa bilsin ki Allah diridir, asla ölmez!' (Âl-i İmrân 3:144).",
      onem: "23 yıllık nübüvvet görevi eksiksiz tamamlanmış; geride kıyamete kadar rehber olacak Kur'an-ı Kerim ve Sünnet-i Seniyye bırakılmıştır."
    }
  };

  // Mevcut 26 olayı zenginleştir
  const baseEvents = S.events.map((ev) => {
    const ext = enrichExisting[ev.no] || {};
    const anlatim = Array.isArray(ev.anlatim) ? [...ev.anlatim] : [String(ev.anlatim || "")];
    if (ext.detayEk) anlatim.push(ext.detayEk);
    return {
      ...ev,
      origNo: ev.no,
      yas: ext.yas || "",
      kisiler: ext.kisiler || [],
      onem: ext.onem || "",
      anlatim
    };
  });

  // 21 Yeni Detaylı Klasik Siyer Dönüm Noktası (origNo yerine sortKey ile tam kronolojik sıraya yerleşir)
  const extraEvents = [
    {
      sortAfter: 0.2,
      tarih: "~450 (Doğumdan ~120 Yıl Önce)",
      yas: "Nübüvvet Öncesi Arka Plan",
      evre: "oncesi",
      yer: "Mekke — Kâbe ve Dârünnedve",
      placeId: "mekke",
      route: [],
      gorsel: "images/mekke-kabe.jpg",
      baslik: "Kureyş'in Atası Kusay b. Kilâb, Dârünnedve ve Cahiliye Karanlığı",
      kisiler: ["Kusay b. Kilâb", "Hâşim b. Abdümenâf", "Kureyş Kabileleri"],
      ozetMaddeler: [
        "Dağınık yaşayan Kureyş kollarının Mekke'de Kâbe çevresinde toplanması",
        "Mekke'nin ilk şehir meclisi Dârünnedve'nin ve hac hizmetlerinin (sikâye, rifâde, hicâbe) kurulması",
        "Hz. İbrahim'in tevhid mirasının zamanla putperestlik, kabile taassubu ve zulümle gölgelenmesi"
      ],
      anlatim: [
        "Peygamber Efendimizin (s.a.v.) dördüncü kuşaktan büyük dedesi Kusay b. Kilâb, yaklaşık 450 yıllarında dağınık halde yaşayan Kureyş kollarını Mekke'de Kâbe çevresinde bir araya getirdi. Kâbe'nin anahtarını ve hacılara su (sikâye) ile yemek (rifâde) ikram etme görevini düzene koydu; kabile işlerinin görüşüldüğü ilk meclis olan 'Dârünnedve'yi inşa ederek Mekke'yi bir şehir devletine dönüştürdü.",
        "Torunu Hâşim b. Abdümenâf ise Kureyş'in kışın Yemen'e, yazın Şam'a güvenle ticaret kervanları göndermesini sağlayan 'îlâf' (güvenlik ve ticaret antlaşmaları) sistemini kurdu (Kureyş Suresi 106:1–4). Ancak sonraki yüzyılda Hz. İbrahim'in tevhid dini unutulmuş, Kâbe'nin etrafı 360 putla dolmuş, tefecilik, kan davası ve kız çocuklarına yönelik zulüm toplumu derin bir 'Cahiliye karanlığına' sürüklemişti."
      ],
      onem: "Mekke'nin siyasi ve dini yapısını tanımak, İslam'ın hangi toplumsal çöküşe bir rahmet ve diriliş olarak geldiğini anlamanın ilk anahtarıdır.",
      beyit: {
        dize1: "Zulmet içre kalmış idi kâinâtın her yanı,",
        dize2: "Bir güneş doğmak gerek ki aydın ola cihanı.",
        sair: "Klasik Naat Geleneği",
        anlam: "İnsanlığın karanlığa gömüldüğü o çağda, alemlere rahmet olacak nurun gelişi bekleniyordu."
      },
      kaynaklar: [
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 117–135",
        "İbn Sa'd, et-Tabakâtü'l-Kübrâ, c. 1, s. 65–78",
        "TDV İslâm Ansiklopedisi, 'Kusay b. Kilâb' ve 'Dârünnedve' maddeleri"
      ],
      linkedKeys: []
    },
    {
      sortAfter: 0.6,
      tarih: "~557 (Doğumdan ~14 Yıl Önce)",
      yas: "Doğum Öncesi — Aile Kökleri",
      evre: "oncesi",
      yer: "Mekke — Kâbe Avlusu ve Zemzem Kuyusu",
      placeId: "mekke",
      route: [],
      gorsel: "images/mekke-kabe.jpg",
      baslik: "Dede Abdülmuttalib, Kayıp Zemzem'in Bulunuşu ve Abdullah'ın Kurban Adağı",
      kisiler: ["Abdülmuttalib (Şeybe)", "Abdullah b. Abdülmuttalib", "Hâris b. Abdülmuttalib", "Hz. Âmine"],
      ozetMaddeler: [
        "Yüzyıllardır yeri unutulmuş kutsal Zemzem kuyusunun rüya işaretiyle yeniden kazılıp ortaya çıkarılması",
        "Abdülmuttalib'in on oğlu olursa birini kurban etme adağı ve kur'anın en küçük oğlu Abdullah'a çıkması",
        "Yüz deve fidyesiyle Abdullah'ın kurtulması ve Hz. Âmine ile evlenerek kutlu neslin hazırlanması"
      ],
      anlatim: [
        "Cürhüm kabilesinin Mekke'den ayrılırken örtüp gizlediği Zemzem kuyusunun yeri asırlarca unutulmuştu. Peygamberimizin dedesi Abdülmuttalib, peş peşe gördüğü rüyalar üzerine Kâbe'nin hemen yanında oğlu Hâris ile kazı yaptı ve Kureyş'in alaylarına rağmen hem Zemzem suyuna hem de eski altın kılıçlara ulaştı. Bu olay Abdülmuttalib'in Mekke'deki itibarını zirveye taşıdı.",
        "Kazı sırasında yalnızlık hissedip 'Allah bana on oğul verirse birini Kâbe'de kurban edeceğim' diye adakta bulunan Abdülmuttalib'in yıllar sonra on oğlu oldu. Çekilen kur'a, en sevgili ve en yumuşak huylu oğlu Abdullah'a çıktı. Kureyş ileri gelenlerinin ve kızlarının araya girmesiyle her defasında on deve eklenerek kur'a yenilendi; nihayet yüz deveye ulaşıldığında ok develere çıktı ve Abdullah kurtuldu. Bu hadise sebebiyle Peygamberimiz kendisi için 'Ben iki kurbanlığın (Hz. İsmail ve babası Abdullah'ın) oğluyum' buyurmuştur. Kısa süre sonra Abdullah, Kureyş'in en erdemli hanımlarından Vehb'in kızı Hz. Âmine ile evlendi."
      ],
      onem: "Zemzem'in yeniden açılması ve Abdullah'ın mucizevi şekilde kurtulması, İslam tarihinde ilahî takdirin son peygamberin doğumu için yolu nasıl hazırladığının en çarpıcı örneklerindendir.",
      beyit: {
        dize1: "İki zâbihin neslidir ol Şâh-ı Risâlet,",
        dize2: "Zemzem gibi cânlara verir feyz ü hidâyet.",
        sair: "Klasik Siyer Geleneği",
        anlam: "Hem Hz. İsmail'in hem de babası Abdullah'ın feda edilmekten kurtuluşunun bereketli mirasını taşır."
      },
      kaynaklar: [
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 142–156",
        "İbn Sa'd, et-Tabakâtü'l-Kübrâ, c. 1, s. 83–95",
        "Taberî, Târîhu'l-Ümem ve'l-Mülûk, c. 2, s. 240–246",
        "TDV İslâm Ansiklopedisi, 'Abdülmuttalib' ve 'Zemzem' maddeleri"
      ],
      linkedKeys: []
    },
    {
      sortAfter: 1.5,
      tarih: "575 (Çocukluk — Benî Sa'd Yurdu)",
      yas: "~4 Yaşında",
      evre: "oncesi",
      yer: "Benî Sa'd Yurdu (Tâif–Mekke Çevresi)",
      placeId: "mekke",
      route: ["mekke", "taif"],
      gorsel: "images/sevr-hicret.jpg",
      baslik: "Şakk-ı Sadr (Göğsün Yarılması) Hadisesi",
      kisiler: ["Halîme es-Sa'diyye", "Sütkardeşi Damre", "Cebrail (a.s.)"],
      anlatim: [
        "Hz. Muhammed (s.a.v.) dört yaşlarındayken Benî Sa'd yurdunda sütkardeşleriyle koyun otlattığı bir sırada, beyaz elbiseli iki melek gelerek mübarek göğsünü açtı, kalbini zemzem suyuyla yıkayıp manevi hikmetle doldurdu ve tekrar kapattı.",
        "Sahîh-i Müslim'de Enes b. Mâlik'ten (r.a.) nakledilen bu hadiseden sonra sütannesi Halîme, çocuğa bir zarar gelmesinden endişe ederek onu güven içinde annesi Hz. Âmine'ye teslim etmek üzere Mekke'ye götürdü."
      ],
      onem: "Klasik siyer ve hadis şarihlerine göre bu olay, peygamberliğe manevi hazırlığın ve kalbin her türlü kötülükten arındırılmasının (İnşirâh 94:1 ile bağlantılı olarak) ilk işaretidir.",
      kaynaklar: [
        "Sahîh-i Müslim, Îmân, 261",
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 164–166",
        "TDV İslâm Ansiklopedisi, 'Şakk-ı Sadr' maddesi"
      ],
      linkedKeys: ["94:1"]
    },
    {
      sortAfter: 3.2,
      tarih: "590 (Gençlik Yılları)",
      yas: "~19–20 Yaşında",
      evre: "oncesi",
      yer: "Mekke — Ukaz Panayırı Çevresi",
      placeId: "mekke",
      route: ["mekke", "nahle"],
      gorsel: "images/safa-tepesi.jpg",
      baslik: "Ficâr Savaşları ve Gençlikte Ahlakî Duruş",
      kisiler: ["Ebû Tâlib", "Zübeyr b. Abdülmuttalib", "Kureyş ve Kinâne Gençleri"],
      anlatim: [
        "Haram aylarda (savaşın yasak olduğu aylarda) Kureyş-Kinâne ile Kays-Aylân kabileleri arasında patlak veren Ficâr savaşlarında genç Muhammed (s.a.v.), amcalarının yanında bulundu; ancak kimseye silah çekmedi, yalnızca düşmanların attığı okları toplayıp savunma amaçlı amcalarına verdi.",
        "Bu savaşların yol açtığı kan ve zulüm ortamı, Mekke'nin vicdanlı ileri gelenlerini harekete geçirdi ve hemen ardından zulme karşı 'Hılfü'l-Fudûl' (Erdemliler Antlaşması) kuruldu. Genç Muhammed, Cahiliye toplumunun içki, kumar ve eğlence meclislerinden Allah'ın korumasıyla ömrü boyunca uzak kaldı."
      ],
      onem: "Savaşta dahi kan dökmekten kaçınması ve zulme karşı barışçıl ittifaklara katılması, nübüvvet öncesi temiz fıtratının açık göstergesidir.",
      kaynaklar: [
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 184–187",
        "İbn Sa'd, et-Tabakâtü'l-Kübrâ, c. 1, s. 126–128",
        "Diyanet İşleri Başkanlığı, İslam Tarihi — Siyer-i Nebi"
      ],
      linkedKeys: []
    },
    {
      sortAfter: 7.5,
      tarih: "614 (Bi'setin 4–5. Yılı)",
      yas: "~44 Yaşında",
      evre: "mekke",
      yer: "Mekke — Bathâ ve Kâbe Çevresi",
      placeId: "mekke",
      route: [],
      gorsel: "images/mekke-kabe.jpg",
      baslik: "İlk İşkenceler ve İslam'ın İlk Şehitleri (Yâsir Ailesi & Bilâl)",
      kisiler: ["Hz. Sümeyye (r.a.)", "Yâsir b. Âmir", "Ammâr b. Yâsir", "Bilâl-i Habeşî", "Habbâb b. Eret", "Hz. Ebû Bekir"],
      anlatim: [
        "Açıktan tebliğle birlikte Kureyş müşrikleri özellikle kabilesi ve koruyucusu olmayan fakir ve köle Müslümanlara akıl almaz işkenceler uyguladı. Kızgın kumlar üzerine yatırılıp göğsüne ağır kayalar konulan Bilâl-i Habeşî yalnızca 'Ehad, Ehad! (Allah birdir)' diyerek direndi; onu Hz. Ebû Bekir (r.a.) yüksek bedel ödeyerek satın alıp azat etti.",
        "Yâsir, eşi Hz. Sümeyye ve oğulları Ammâr'a uygulanan işkence sırasında Peygamberimiz yanlarından geçerken 'Sabredin ey Yâsir ailesi! Sizin buluşma yeriniz cennettir' buyurdu. Hz. Sümeyye Ebû Cehil tarafından şehit edilerek İslam tarihinin ilk şehidi oldu. İşkence altında kalbi imanla dolu iken diliyle müşriklerin istediği sözü söylemek zorunda kalan Ammâr hakkında Nahl 106. ayet nazil oldu."
      ],
      onem: "İman uğruna ödenen ilk ağır bedeller, İslam'ın kılıçla değil sarsılmaz bir sabır ve gönül direnişiyle kökleştiğini ispatlamıştır.",
      kaynaklar: [
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 317–322",
        "İbn Sa'd, et-Tabakâtü'l-Kübrâ, c. 3, s. 246–250",
        "Prof. Dr. Muhammed Hamidullah, İslâm Peygamberi, c. 1"
      ],
      linkedKeys: ["16:106", "29:2"]
    },
    {
      sortAfter: 8.5,
      tarih: "615 – 616 (Bi'setin 5–6. Yılı)",
      yas: "~45 Yaşında",
      evre: "mekke",
      yer: "Habeşistan (Aksum Sarayı)",
      placeId: "habesistan",
      route: ["mekke", "habesistan"],
      gorsel: "images/habesistan.jpg",
      baslik: "İkinci Habeşistan Hicreti ve Ca'fer'in Tarihi Konuşması",
      kisiler: ["Ca'fer b. Ebî Tâlib", "Ümmü Seleme", "Amr b. Âs", "Necâşî Ashame"],
      anlatim: [
        "İkinci kafilede 83 erkek ve 18 kadın Habeşistan'a hicret etti. Kureyş, Müslümanları geri getirmek için Amr b. Âs ve Abdullah b. Ebî Rebîa'yı değerli hediyelerle Kral Necâşî'ye elçi gönderdi.",
        "Necâşî huzurunda Müslümanların sözcüsü Ca'fer b. Ebî Tâlib, Cahiliye karanlığından İslam'ın adalet ve ahlakına nasıl kavuştuklarını özetleyen o meşhur konuşmayı yaptı ve Meryem Suresi'nin ilk ayetlerini okudu. Gözyaşlarına boğulan Necâşî, 'Bu sözler ile Hz. İsa'ya gelen aynı kaynaktan çıkmıştır' diyerek Kureyş elçilerini reddetti ve Müslümanlara tam güvence verdi."
      ],
      onem: "İslam'ın adalet, merhamet ve ehli kitapla ortak hakikat dili, diplomasi tarihinin en etkileyici savunmalarından biri olarak kayda geçmiştir.",
      kaynaklar: [
        "Ahmed b. Hanbel, el-Müsned, c. 1, s. 201–203",
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 333–339",
        "Safiyyürrahman el-Mübârekfûrî, er-Rahîku'l-Mahtûm"
      ],
      linkedKeys: ["19:1", "5:82"]
    },
    {
      sortAfter: 14.5,
      tarih: "622 Eylül (Hicri 1 — 8–12 Rebîülevvel)",
      yas: "52 Yaşında",
      evre: "hicret",
      yer: "Kuba ve Rânûnâ Vadisi — Medine",
      placeId: "kuba",
      route: ["sevr", "kuba", "medine"],
      gorsel: "images/medine-mescid.jpg",
      baslik: "Kuba Mescidi'nin İnşası ve İlk Cuma Namazı",
      kisiler: ["Külsûm b. Hidm", "Hz. Ali", "Hz. Ebû Bekir", "Benî Sâlim b. Avf"],
      anlatim: [
        "Hicret yolculuğunun sonunda Medine'nin girişindeki Kuba köyüne ulaşan Peygamberimiz, burada birkaç gün (rivayetlere göre 4 ila 14 gün) kaldı. Emanetleri teslim edip yürüyerek yetişen Hz. Ali de burada kafileye katıldı. Müslümanlar ilk iş olarak temeli takva üzerine kurulan (Tevbe 9:108) Kuba Mescidi'ni inşa ettiler.",
        "Cuma günü Kuba'dan Medine merkezine doğru hareket edildiğinde, Benî Sâlim b. Avf yurdundaki Rânûnâ Vadisi'nde öğle vakti girdi. Peygamberimiz burada yüz kişilik cemaate İslam tarihinin ilk Cuma hutbesini okudu ve ilk Cuma namazını kıldırdı. Ardından Medineliler onu 'Talea'l-Bedru Aleynâ' coşkusuyla karşıladılar."
      ],
      onem: "İslam'da ilk mescidin (Kuba) ve ilk Cuma namazının kılınmasıyla hür ibadet ve cemaat hayatı resmen başlamıştır.",
      kaynaklar: [
        "Sahîh-i Buhârî, Menâkıbü'l-Ensâr, 45–46",
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 2, s. 138–146",
        "TDV İslâm Ansiklopedisi, 'Kubâ Mescidi' maddesi"
      ],
      linkedKeys: ["9:108"]
    },
    {
      sortAfter: 15.5,
      tarih: "623 (Hicri 1–2)",
      yas: "52 – 53 Yaşında",
      evre: "hicret",
      yer: "Medine — Mescid-i Nebevî (Suffe)",
      placeId: "medine",
      route: [],
      gorsel: "images/medine-mescid.jpg",
      baslik: "Ezanın Meşru Kılınması ve Suffe Mektebi",
      kisiler: ["Abdullah b. Zeyd", "Hz. Ömer", "Bilâl-i Habeşî", "Ebû Hüreyre", "Abdullah b. Mes'ûd"],
      anlatim: [
        "Müslümanların sayısı artınca namaz vakitlerini duyurmak için istişare yapıldı; çan, boru veya ateş yakma önerileri benimsenmedi. Abdullah b. Zeyd ve Hz. Ömer'in aynı gece gördüğü sadık rüya üzerine Peygamberimiz ezan sözlerini onayladı ve gür, güzel sesli Bilâl-i Habeşî'ye öğreterek İslam'ın ilk ezanını okuttu.",
        "Aynı dönemde Mescid-i Nebevî'nin arka kısmında 'Suffe' adı verilen gölgelik alan oluşturuldu. Evsiz ve ilme adanmış yüzlerce sahabi (Ashâb-ı Suffe) burada yatılı olarak Kur'an, hadis ve yazı öğrendi; İslam'ın ilk üniversitesi ve öğretmen yetiştirme merkezi böylece kuruldu."
      ],
      onem: "Ezan tevhidin beş vakit semaya yükselen evrensel çağrısı olmuş; Suffe ise ilim ve eğitim medeniyetinin çekirdeğini oluşturmuştur.",
      kaynaklar: [
        "Sünen-i Ebû Dâvûd, Salât, 27–28",
        "Sahîh-i Buhârî, Ezân, 1–2",
        "TDV İslâm Ansiklopedisi, 'Suffe' ve 'Ezan' maddeleri"
      ],
      linkedKeys: []
    },
    {
      sortAfter: 17.5,
      tarih: "624 Nisan (Hicri 2 — Şevval)",
      yas: "53 Yaşında",
      evre: "hicret",
      yer: "Medine — Benî Kaynuka Çarşısı",
      placeId: "medine",
      route: [],
      gorsel: "images/medine-mescid.jpg",
      baslik: "Benî Kaynuka Gazvesi — Medine Vesikası'nın İlk İhlali",
      kisiler: ["Ubâde b. Sâmit", "Abdullah b. Übey", "Benî Kaynuka Kabilesi"],
      anlatim: [
        "Bedir Zaferi'nin ardından Medine'deki Yahudi kabilelerinden kuyumculukla uğraşan Benî Kaynuka, Medine Vesikası'na aykırı olarak Müslümanlara karşı açık tehditler savurmaya başladı. Çarşılarında Müslüman bir kadına yapılan çirkin taciz ve onu korumaya çalışan bir Müslümanın şehit edilmesiyle antlaşma fiilen bozuldu.",
        "Peygamberimiz 15 gün süren kuşatmanın ardından canlarına dokunmadan, kadın ve çocuklarıyla birlikte güvenlik içinde Medine'den ayrılmalarına izin verdi; böylece şehir içindeki ilk güvenlik krizi kan dökülmeden çözüldü."
      ],
      onem: "Toplumsal barış sözleşmesini (Medine Vesikası) bozan ve masum bir kadının onuruna saldıranlara karşı hukuk ve caydırıcılık tavizsiz uygulanmıştır.",
      kaynaklar: [
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 3, s. 50–53",
        "Vâkıdî, el-Meğâzî, c. 1, s. 176–180",
        "Diyanet İşleri Başkanlığı, Siyer-i Nebi"
      ],
      linkedKeys: []
    },
    {
      sortAfter: 18.3,
      tarih: "625 (Hicri 4 — Safer)",
      yas: "54 Yaşında",
      evre: "savunma",
      yer: "Recî Suyu ve Bi'r-i Maûne",
      placeId: "medine",
      route: ["medine", "mekke"],
      gorsel: "images/uhud.jpg",
      baslik: "Recî ve Bi'r-i Maûne Faciası — İrşad Heyetlerinin Şehadeti",
      kisiler: ["Hubeyb b. Adî", "Âsım b. Sâbit", "Zeyd b. Desine", "Münzir b. Amr", "70 Kurrâ Sahabi"],
      anlatim: [
        "Uhud'un ardından bazı kabileler 'Bize İslam'ı öğretecek muallimler gönder' diyerek Peygamberimizden heyet istedi. Recî suyunda 10 kişilik irşad heyeti pusuya düşürüldü; esir alınıp Mekke'de şehit edilen Hubeyb b. Adî idamından önce iki rekât namaz kıldı ve 'Müslüman olarak öldürüldükten sonra hangi yanım üzere düşersem düşeyim gam yemem' beyitlerini okudu.",
        "Aynı günlerde Necid'e gönderilen 70 hafız sahabi (Kurrâ) Bi'r-i Maûne'de haince pusuya düşürülerek şehit edildi. Peygamberimiz bu iki acı hadiseye çok üzüldü ve bir ay boyunca sabah namazlarında zulmedenler için kunut duası okudu."
      ],
      onem: "İslam'ı öğretmek için silahsız yola çıkan öğretmen sahabilerin fedakarlığı, davet yolundaki en derin hüzün ve sadakat sayfalarındandır.",
      kaynaklar: [
        "Sahîh-i Buhârî, Meğâzî, 28–29",
        "İbn Sa'd, et-Tabakâtü'l-Kübrâ, c. 2, s. 51–56",
        "TDV İslâm Ansiklopedisi, 'Bi'rimaûne' ve 'Recî' maddeleri"
      ],
      linkedKeys: []
    },
    {
      sortAfter: 18.7,
      tarih: "625 Ağustos (Hicri 4 — Rebîülevvel)",
      yas: "54 Yaşında",
      evre: "savunma",
      yer: "Medine Güneyi — Benî Nadîr Kaleleri",
      placeId: "medine",
      route: [],
      gorsel: "images/medine-mescid.jpg",
      baslik: "Benî Nadîr Gazvesi ve Haşr Suresi'nin İnişi",
      kisiler: ["Hz. Ebû Bekir", "Hz. Ömer", "Hz. Ali", "Huyey b. Ahtab"],
      anlatim: [
        "Bir diyet meselesini görüşmek üzere Medine Vesikası gereği Benî Nadîr yurduna giden Peygamberimize, kalenin damından büyük bir kaya yuvarlayarak suikast düzenlemeye kalkıştılar. Durum kendisine vahiy yoluyla bildirilince Peygamberimiz hemen Medine'ye döndü ve antlaşmayı bozan kabileye şehri terk etmeleri için 10 gün süre tanıdı.",
        "Münafık lider Abdullah b. Übey'in boş vaatlerine aldanıp direnen Benî Nadîr, kuşatma sonucunda savaşsız teslim oldu ve silahları hariç tüm taşınabilir mallarıyla Hayber ve Şam yönüne göç etti. Bu olay üzerine Haşr Suresi nazil oldu; elde edilen fey gelirleri fakir muhacirlere dağıtılarak Medine'de ekonomik denge sağlandı."
      ],
      onem: "Suikast girişimine karşı dahi kan dökülmeden şehrin güvenliği sağlanmış ve Haşr Suresi ile 'servetin yalnızca zenginler arasında dönmemesi' ilkesi (59:7) konmuştur.",
      kaynaklar: [
        "Sahîh-i Buhârî, Meğâzî, 14; Tefsîr, Haşr",
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 3, s. 199–205",
        "Diyanet Kur'an Yolu Tefsiri, Haşr Suresi"
      ],
      linkedKeys: ["59:9"]
    },
    {
      sortAfter: 19.3,
      tarih: "627 Mayıs (Hicri 5 — Zilkade)",
      yas: "56 Yaşında",
      evre: "savunma",
      yer: "Medine Güneydoğusu — Benî Kureyza",
      placeId: "medine",
      route: [],
      gorsel: "images/medine-mescid.jpg",
      baslik: "Benî Kureyza Kuşatması — Hendek İhanetinin Hesabı",
      kisiler: ["Sa'd b. Muâz (r.a.)", "Hz. Ali", "Huyey b. Ahtab"],
      anlatim: [
        "Hendek Savaşı'nın en kritik anında, Medine'nin güneyini korumakla yükümlü Benî Kureyza kabilesi antlaşmayı bozarak 10.000 kişilik düşman ordusuyla işbirliği yaptı ve kadınlarla çocukların bulunduğu kalelere saldırmaya hazırlandı.",
        "Hendek kuşatması dağılınca Benî Kureyza kaleleri 25 gün kuşatıldı. Teslim olurken kendi eski müttefikleri olan Evs lideri Sa'd b. Muâz'ın hakem olmasını bizzat kendileri istediler. Sa'd b. Muâz, kendi kutsal kitapları Tevrat'taki ihanet hükmüne (Tesniye 20:10–14) uygun ağır savaş kararını verdi."
      ],
      onem: "Şehri yok olma eşiğine getiren açık vatana ihanet sonrasında Medine'nin iç güvenliği kalıcı olarak tesis edilmiştir.",
      kaynaklar: [
        "Sahîh-i Buhârî, Meğâzî, 30",
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 3, s. 244–255",
        "TDV İslâm Ansiklopedisi, 'Kurayza (Benî Kurayza)' maddesi"
      ],
      linkedKeys: []
    },
    {
      sortAfter: 19.7,
      tarih: "627 (Hicri 5–6 — Şaban)",
      yas: "56 Yaşında",
      evre: "savunma",
      yer: "Müreysî' Suyu (Medine–Mekke Yolu)",
      placeId: "ebva",
      route: ["medine", "ebva"],
      gorsel: "images/bedir.jpg",
      baslik: "Benî Müstalik Gazvesi ve İfk (İftira) Hadisesi",
      kisiler: ["Hz. Âişe (r.a.)", "Safvân b. Muattal", "Hz. Cüveyriye (r.a.)", "Hz. Ebû Bekir", "Abdullah b. Übey"],
      anlatim: [
        "Medine'ye saldırmak için hazırlık yapan Benî Müstalik üzerine çıkılan sefer kısa sürede zaferle sonuçlandı; kabile liderinin kızı Hz. Cüveyriye'nin Peygamberimizle evlenmesi üzerine sahabiler 'Resulullah'ın akrabaları esir tutulamaz' diyerek yüzlerce esiri serbest bıraktı ve kabilenin tamamı İslam'a girdi.",
        "Dönüş yolculuğunda konaklama yerinde kolyesini ararken kafileden geri kalan Hz. Âişe'yi (r.a.) artçı sahabi Safvân b. Muattal devesine bindirip Medine'ye ulaştırdı. Münafıkların başı Abdullah b. Übey'in başlattığı ağır iftira (İfk) kampanyası Medine'yi bir ay boyunca sarstı; sonunda Nûr Suresi'nin 11–22. ayetleri inerek Hz. Âişe'nin mutlak masumiyetini ilan etti ve iftira, dedikodu ile hüsnüzan hukukunu koydu."
      ],
      onem: "İslam toplumunda onur dokunulmazlığı, delilsiz dedikodunun haramlığı ve müminlerin birbirine karşı hüsnüzanla yaklaşma ölçüsü Nûr Suresi ile ebedîleştirilmiştir.",
      kaynaklar: [
        "Sahîh-i Buhârî, Şehâdât, 15; Meğâzî, 34",
        "Sahîh-i Müslim, Tevbe, 56",
        "Diyanet Kur'an Yolu Tefsiri, Nûr 11–22"
      ],
      linkedKeys: ["24:11", "24:22", "63:1"]
    },
    {
      sortAfter: 21.5,
      tarih: "629 Mart (Hicri 7 — Zilkade)",
      yas: "58 Yaşında",
      evre: "fetih",
      yer: "Mekke — Mescid-i Harâm",
      placeId: "mekke",
      route: ["medine", "mekke"],
      gorsel: "images/mekke-kabe.jpg",
      baslik: "Kaza Umresi — Yedi Yıl Sonra Kâbe'ye Kavuşma",
      kisiler: ["2.000 Sahabi", "Abdullah b. Revâha", "Hz. Meymûne (r.a.)", "Hâlid b. Velîd", "Amr b. Âs"],
      anlatim: [
        "Hudeybiye Antlaşması gereği ertesi yıl yaklaşık 2.000 sahabi ile Mekke'ye gelen Müslümanlar, yedi yıllık hasretin ardından telbiyelerle Kâbe'yi tavaf edip Safa ile Merve arasında sa'y yaptılar. Kureyşliler tepelerden Müslümanların vakar, birlik ve disiplinini hayranlıkla izledi.",
        "Bu üç günlük barışçıl umre Mekkelilerin kalbindeki önyargıları büyük ölçüde kırdı; nitekim hemen ardından Kureyş'in en büyük iki komutanı Hâlid b. Velîd ve Amr b. Âs kendiliklerinden Medine'ye giderek Müslüman oldular."
      ],
      onem: "Kur'an'ın 'Mescid-i Harâm'a güven içinde gireceksiniz' (Fetih 48:27) müjdesi fiilen gerçekleşmiş ve Mekke'nin gönüllerde fethi başlamıştır.",
      kaynaklar: [
        "Sahîh-i Buhârî, Meğâzî, 43",
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 4, s. 369–374",
        "Prof. Dr. Muhammed Hamidullah, İslâm Peygamberi, c. 1"
      ],
      linkedKeys: ["48:1"]
    },
    {
      sortAfter: 24.2,
      tarih: "630 Şubat (Hicri 8 — Şevval / Zilkade)",
      yas: "59 Yaşında",
      evre: "fetih",
      yer: "Tâif ve Ci'râne",
      placeId: "taif",
      route: ["mekke", "huneyn", "taif"],
      gorsel: "images/safa-tepesi.jpg",
      baslik: "Tâif Kuşatması ve Hevâzin Esirlerinin Serbest Bırakılması",
      kisiler: ["Sütkardeşi Şeymâ", "Mâlik b. Avf", "Ensar Gençleri", "Urve b. Mes'ûd"],
      anlatim: [
        "Huneyn'den kaçıp surlarına sığınan Sakîf kabilesinin yaşadığı Tâif yaklaşık yirmi gün kuşatıldı; ancak kan dökülmesini önlemek için kuşatma kaldırıldı. Sahabiler 'Ya Resulallah, Sakîf'e beddua et' deyince Peygamberimiz 'Allah'ım! Sakîf kabilesine hidayet ver ve onları bize getir!' diye dua etti. Çok geçmeden Tâif heyeti kendiliğinden Medine'ye gelip Müslüman oldu.",
        "Ci'râne'de toplanan 6.000 Hevâzin esiri arasında sütannesi Halîme'nin kızı Şeymâ'yı tanıyan Peygamberimiz ona hırkasını serip ikram etti. Hevâzin heyeti Müslüman olup esirlerini rica edince, Peygamberimizin öncülüğünde tüm sahabiler 6.000 esiri tek bir bedel almadan serbest bıraktı."
      ],
      onem: "On yıl önce taşlandığı Tâif'e beddua yerine hidayet duası etmesi ve 6.000 esiri bir anda serbest bırakması, gönülleri fetheden peygamberî merhametin zirvesidir.",
      kaynaklar: [
        "Sahîh-i Buhârî, Meğâzî, 56",
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 4, s. 482–495",
        "Safiyyürrahman el-Mübârekfûrî, er-Rahîku'l-Mahtûm"
      ],
      linkedKeys: []
    },
    {
      sortAfter: 24.5,
      tarih: "630 – 631 (Hicri 9–10 — Senetü'l-Vüfûd)",
      yas: "60 – 61 Yaşında",
      evre: "fetih",
      yer: "Medine — Mescid-i Nebevî (Elçiler Sütunu)",
      placeId: "medine",
      route: ["taif", "mekke", "medine", "tebuk"],
      gorsel: "images/medine-mescid.jpg",
      baslik: "Heyetler Yılı (Senetü'l-Vüfûd) — Arabistan'ın İslam'a Girişi",
      kisiler: ["Muâz b. Cebel", "Ebû Mûsâ el-Eş'arî", "Necran Heyeti", "Temîm, Sakîf, Abdülkays ve Yemen Heyetleri"],
      anlatim: [
        "Mekke'nin fethi ve Tebük zaferinin ardından Arabistan'ın dört bir yanından (Yemen, Umman, Bahreyn, Necran, Tâif, Hadramut ve Necid) yetmişi aşkın kabile heyeti Medine'ye gelerek İslam'a girdi. Nasr Suresi'nin 'İnsanların bölük bölük Allah'ın dinine girdiğini gördüğünde...' ayeti bu dönemi tasvir eder.",
        "Peygamberimiz her heyeti bizzat ağırladı; Yemen'e gönderdiği Muâz b. Cebel ve Ebû Mûsâ el-Eş'arî'ye şu ebedî yönetim ve tebliğ ilkesini vasiyet etti: 'Kolaylaştırınız, zorlaştırmayınız; müjdeleyiniz, nefret ettirmeyiniz!' Necranlı Hristiyan heyetiyle Mescid-i Nebevî'de görüşüp inanç ve ibadet güvenliği tanıyan antlaşma imzaladı."
      ],
      onem: "On yıllardır kan davalarıyla bölünmüş kabileler, adalet ve kardeşlik ekseninde tek bir barış toplumuna dönüştü.",
      kaynaklar: [
        "Sahîh-i Buhârî, Meğâzî, 60; İlim, 11",
        "İbn Sa'd, et-Tabakâtü'l-Kübrâ, c. 1, s. 291–359 (Vüfûd Bölümü)",
        "TDV İslâm Ansiklopedisi, 'Vüfûd' maddesi"
      ],
      linkedKeys: ["49:1", "3:61", "110:1"]
    },
    {
      sortAfter: 3.5,
      tarih: "~600 (Nübüvvetten ~10 Yıl Önce)",
      yas: "~29 – 30 Yaşında",
      evre: "oncesi",
      yer: "Ukâz Panayırı (Mekke – Tâif Arası)",
      placeId: "ukaz",
      route: ["mekke", "ukaz"],
      gorsel: "images/safa-tepesi.jpg",
      baslik: "Ukâz Panayırı ve Kuss b. Sâide'nin Tarihi Hutbesi",
      kisiler: ["Kuss b. Sâide el-İyâdî", "Hz. Ebû Bekir", "Hanîfler (Zeyd b. Amr, Varaka b. Nevfel)"],
      ozetMaddeler: [
        "Arabistan'ın en büyük edebiyat, ticaret ve kültür buluşması olan Ukâz Panayırı",
        "Ünlü hatip ve hanîf bilge Kuss b. Sâide'nin kızıl devesi üzerinde irad ettiği ölümsüz tevhid hutbesi",
        "Peygamberimizin (s.a.v.) gençlik yıllarında bu hutbeyi bizzat dinleyip yıllar sonra rahmetle anması"
      ],
      anlatim: [
        "İslam öncesinde Zilkade ayında Mekke ile Tâif arasındaki Ukâz Ovası'nda kurulan büyük panayır, yalnızca ticaretin değil Arap şiirinin, hitabetinin ve fikir alışverişinin de kalbiydi. Putperestliğin hakim olduğu bu dönemde bile Hz. İbrahim'in saf tevhid inancını arayan 'Hanîfler' toplumun vicdanını diri tutuyordu.",
        "Bu bilgelerden Necranlı Kuss b. Sâide, kızıl bir devenin üzerinde kalabalığa hitap ederek şu sarsıcı sözleri söyledi: 'Ey insanlar! Dinleyin ve ibret alın! Yaşayan ölür, ölen gider; olacak olan mutlaka olur. Gökte haber, yerde ibret vardır... Gidenler neden geri dönmüyor? Allah'a yemin olsun ki Allah'ın razı olduğu, şu an içinde bulunduğunuz dinden daha üstün bir din yakında gelecektir!' Gençlik çağındaki Hz. Muhammed (s.a.v.) o gün panayırda bu hutbeyi bizzat dinlemiş, peygamberliğinden yıllar sonra Medine'ye gelen İyâd kabilesi heyetine Kuss b. Sâide'yi sorup hutbesini rahmetle yâd etmiştir."
      ],
      onem: "Cahiliye karanlığının ortasında bile temiz fıtratların tek Allah inancını ve beklenen son peygamberi nasıl aradığını gösteren canlı bir tarih belgesidir.",
      beyit: {
        dize1: "Yeryüzünde ibret var, gökyüzünde bir haber,",
        dize2: "Hakikati arayan gönül mutlaka O'nu bulur er geç.",
        sair: "Kuss b. Sâide Hutbesinden İlhamla",
        anlam: "Kâinatı dikkatle okuyan selim akıl, tevhide ve son elçinin mesajına ulaşır."
      },
      kaynaklar: [
        "Beyhakî, Delâilü'n-Nübüvve, c. 2, s. 101–104",
        "İbn Kesîr, el-Bidâye ve'n-Nihâye, c. 2, s. 230–236",
        "TDV İslâm Ansiklopedisi, 'Kuss b. Sâide' ve 'Ukâz' maddeleri"
      ],
      linkedKeys: []
    },
    {
      sortAfter: 7.2,
      tarih: "614 (Nübüvvetin 4. Yılı)",
      yas: "44 Yaşında",
      evre: "mekke",
      yer: "Mekke — Kâbe Harem-i Şerîf",
      placeId: "mekke",
      route: ["mekke"],
      gorsel: "images/mekke-kabe.jpg",
      baslik: "Ebû Zer el-Gıfârî'nin Hakikat Arayışı ve Kâbe'de İslam'ı İlanı",
      kisiler: ["Ebû Zer el-Gıfârî (Cündeb b. Cünâde)", "Hz. Ali", "Hz. Abbas"],
      ozetMaddeler: [
        "Peygamberlikten önce bile putlara tapmayan Gıfâr kabilesinden Ebû Zer'in Mekke'ye gelişi",
        "Kâbe'de günlerce Zemzem suyuyla bekleyip Hz. Ali'nin rehberliğinde Peygamberimizle buluşması",
        "İlklerden biri olarak Kâbe avlusunda cesurca kelime-i şehadet getirmesi ve kabilesini İslam'a çağırması"
      ],
      anlatim: [
        "Mekke ile Şam kervan yolu üzerindeki Gıfâr kabilesine mensup Ebû Zer, daha İslam'ı duymadan üç yıl boyunca putları terk edip tek Allah'a yönelmişti. Mekke'de yeni bir peygamber çıktığını işitince bizzat hakikati yerinde görmek için yola düştü. Müşriklerin tepkisinden çekindiği için kimseye doğrudan soramadı; günlerce Kâbe avlusunda yalnızca Zemzem suyu içerek bekledi.",
        "Durumunu fark eden genç Hz. Ali onu misafir edip gizlice Peygamberimizin (s.a.v.) huzuruna götürdü. İslam'ı dinler dinlemez dördüncü veya beşinci Müslüman olarak iman eden Ebû Zer, 'Vallahi bunu onların ortasında haykıracağım!' diyerek Kâbe'ye gitti ve yüksek sesle şehadet getirdi. Müşrikler üzerine çullanıp bayıltıncaya kadar dövdüler; onu ancak Hz. Abbas 'Bu adam Gıfâr kabilesindendir, Şam ticaret yolunuz onlardan geçer!' diyerek kurtardı. Ebû Zer memleketine döndüğünde kabilesinin yarısının İslam'a girmesine vesile oldu."
      ],
      onem: "Hakikati bizzat kaynağından araştırma azminin ve inancını korkusuzca savunmanın sahabe neslindeki en parlak örneklerinden biridir.",
      kaynaklar: [
        "Sahîh-i Buhârî, Menâkıbü'l-Ensâr, 33",
        "Sahîh-i Müslim, Fezâilü's-Sahâbe, 132",
        "TDV İslâm Ansiklopedisi, 'Ebû Zer el-Gıfârî' maddesi"
      ],
      linkedKeys: []
    },
    {
      sortAfter: 15.8,
      tarih: "623 (Hicretin 1–2. Yılı)",
      yas: "53 Yaşında",
      evre: "hicret",
      yer: "Isfahan → Şam → Ammûriye → Medine (Kuba)",
      placeId: "medine",
      route: ["sam", "medine"],
      gorsel: "images/medine-mescid.jpg",
      baslik: "Selmân-ı Fârisî'nin Isfahan'dan Medine'ye Hakikat Yolculuğu",
      kisiler: ["Selmân-ı Fârisî (r.a.)", "Hz. Peygamber (s.a.v.)", "Medine Sahabileri"],
      ozetMaddeler: [
        "İran'ın Isfahan şehrinden Mecusilikten ayrılıp hak dini aramak için çıktığı uzun yolculuk",
        "Şam, Musul, Nusaybin ve Ammûriye'deki bilge rahiplerin 'Arap diyarında iki kara taşlık arasındaki hurmalık' işareti",
        "Köleliğe düşmesine rağmen Medine'de üç nübüvvet alametini (sadaka yememe, hediye kabul etme, nübüvvet mührü) bizzat görüp Müslüman olması"
      ],
      anlatim: [
        "İran'ın Isfahan bölgesinde varlıklı bir ailenin oğlu olan Selmân, baba dininde aradığı huzuru bulamayınca hakikatin peşine düştü. Yıllarca Şam, Musul, Nusaybin ve Anadolu'daki Ammûriye'de dürüst din bilginlerinin yanında ilim öğrendi. Son hocası vefat ederken ona, 'Artık benim gibi biri kalmadı; ama İbrahim'in diniyle gönderilecek son peygamberin zamanı yaklaştı. İki siyah taşlık arasındaki hurmalık bir diyara (Medine) hicret edecektir. Sadaka yemez, hediye kabul eder ve iki kürek kemiği arasında nübüvvet mührü vardır' diye vasiyet etti.",
        "Bir ticaret kervanının ihanetine uğrayıp Medine'de bir hurma bahçesinde köle olarak satılan Selmân, Peygamberimizin Kuba'ya geldiğini duyunca sevinçle koştu. İlk gün 'sadaka' diyerek getirdiği hurmadan Efendimizin yemeyip ashabına ikram ettiğini, ikinci gün 'hediye' diyerek getirdiği hurmadan bizzat yediğini ve nihayet iki omuzu arasındaki nübüvvet mührünü gözleriyle görünce hıçkırarak Müslüman oldu. Efendimiz ve sahabiler el birliğiyle 300 hurma fidanı dikip bedelini ödeyerek Selmân'ı özgürlüğüne kavuşturdular. Efendimiz onun için 'Selmân bizdendir, Ehl-i Beyt'tendir' buyurdu."
      ],
      onem: "İslam'ın yalnızca Araplara değil, hakikati samimiyetle arayan tüm milletlere ve gönüllere hitap eden evrensel bir rahmet olduğunun yaşayan timsalidir.",
      beyit: {
        dize1: "Arayan bulur elbet, sadık ise niyeti,",
        dize2: "Isfahan'dan Medine'ye ulaştı muhabbeti.",
        sair: "Klasik Siyer Geleneği",
        anlam: "Samimi hakikat arayışı mesafeleri ve engelleri aşarak insanı Peygamber iklimine ulaştırır."
      },
      kaynaklar: [
        "Ahmed b. Hanbel, Müsned, c. 5, s. 441–444",
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 1, s. 214–222",
        "TDV İslâm Ansiklopedisi, 'Selmân-ı Fârisî' maddesi"
      ],
      linkedKeys: []
    },
    {
      sortAfter: 17.3,
      tarih: "624 (Hicretin 2. Yılı — Bedir Sonrası)",
      yas: "54 Yaşında",
      evre: "hicret",
      yer: "Medine — Mescid-i Nebevî Çevresi",
      placeId: "medine",
      route: ["medine"],
      gorsel: "images/medine-mescid.jpg",
      baslik: "Hz. Fâtıma ile Hz. Ali'nin Mütevazı Evliliği ve Hz. Zeyneb'in Gerdanlığı",
      kisiler: ["Hz. Fâtıma (r.a.)", "Hz. Ali (r.a.)", "Hz. Zeyneb (r.a.)", "Ebü'l-Âs b. Rebî'"],
      ozetMaddeler: [
        "Bedir sonrası Hz. Ali'nin zırhını satarak mehir vermesiyle kurulan sade ve bereketli Ehl-i Beyt yuvası",
        "Bedir esirleri arasındaki damadı Ebü'l-Âs'ın fidyesi için kızı Hz. Zeyneb'in gönderdiği Hz. Hatice yadigârı gerdanlık",
        "Peygamberimizin gözyaşları içinde ashabından izin isteyerek gerdanlığı iade etmesi ve aile içi vefanın zirvesi"
      ],
      anlatim: [
        "Bedir Zaferi'nin ardından Medine'de Peygamber ailesinin iki unutulmaz vefa tablosu yaşandı. İlk olarak, Bedir esirleri arasında bulunan Peygamberimizin damadı Ebü'l-Âs b. Rebî'nin kurtuluş fidyesi olarak Mekke'den kızı Hz. Zeyneb, annesi Hz. Hatice'nin düğün gecesi taktığı gerdanlığı göndermişti. Efendimiz o gerdanlığı görünce Hz. Hatice'yi hatırlayıp gözyaşlarına hakim olamadı ve ashabına 'Eğer uygun görürseniz esirini serbest bırakıp şu gerdanlığı kendisine geri verelim' diye danıştı. Sahabiler gönülden kabul edince Ebü'l-Âs serbest bırakıldı ve Zeyneb'i Medine'ye göndermeye söz verdi; yıllar sonra Ebü'l-Âs da Müslüman olarak yuvasına kavuştu.",
        "Aynı yıl Peygamberimizin sevgili kızı Hz. Fâtıma ile Hz. Ali'nin nikâhı kıyıldı. Hz. Ali'nin tek sermayesi olan zırhını satarak sağladığı sade mehirle bir kadife örtü, hurma lifi dolu bir yastık, bir su kırbası ve iki el değirmeninden oluşan mütevazı bir yuva kuruldu. Efendimiz düğünlerinde 'Allah'ım, bu ikisini birbirine mübarek kıl ve nesillerini bereketlendir' diye dua etti; Hz. Hasan ve Hz. Hüseyin bu bereketli yuvadan dünyaya geldi."
      ],
      onem: "Devlet başkanı ve peygamber olmasına rağmen gösterişten uzak aile sadeleşmesini, eşe ve anne hatırasına duyulan derin vefayı tüm insanlığa örnek olarak bırakmıştır.",
      kaynaklar: [
        "Ebû Dâvûd, Cihâd, 121 (Hz. Zeyneb'in gerdanlığı)",
        "İbn Sa'd, et-Tabakâtü'l-Kübrâ, c. 8, s. 19–25 (Hz. Fâtıma'nın evliliği)",
        "Diyanet İşleri Başkanlığı, Hadislerle İslam, 'Aile ve Evlilik' bölümü"
      ],
      linkedKeys: []
    },
    {
      sortAfter: 24.7,
      tarih: "631 (Hicretin 9. Yılı)",
      yas: "61 Yaşında",
      evre: "fetih",
      yer: "Medine — Mescid-i Nebevî",
      placeId: "medine",
      route: ["mekke", "medine"],
      gorsel: "images/medine-mescid.jpg",
      baslik: "Şair Ka'b b. Züheyr ve Kasîde-i Bürde (Hırka-i Şerîf)",
      kisiler: ["Ka'b b. Züheyr", "Büceyr b. Züheyr", "Hz. Ebû Bekir", "Mescid-i Nebevî Cemaati"],
      ozetMaddeler: [
        "Yıllarca İslam aleyhine hicivler yazan ünlü şair Ka'b b. Züheyr'in pişman olup gizlice Medine'ye gelişi",
        "Mescid-i Nebevî'de okuduğu 'Bânet Suâd' (Kasîde-i Bürde) şiiriyle Peygamberimizden af dilemesi",
        "Efendimizin affedici merhametiyle sırtındaki mübarek hırkasını (Bürde) çıkarıp şaire hediye etmesi"
      ],
      anlatim: [
        "Arap edebiyatının en meşhur şairlerinden Züheyr'in oğlu Ka'b, uzun yıllar İslam'a ve Müslümanlara karşı sert şiirler yazmıştı. Mekke'nin fethinden sonra Müslüman olan kardeşi Büceyr ona bir mektup yazarak 'Pişman olup gelen hiç kimseyi geri çevirmeyen o rahmet Peygamberine gel ve af dile' dedi.",
        "Ka'b bir sabah namazında kimliğini gizleyerek Mescid-i Nebevî'ye girdi ve Peygamberimizin elini tutup 'Ey Allah'ın Resûlü! Ka'b b. Züheyr pişman olup Müslüman olarak gelse ona eman verir misin?' diye sordu. 'Evet' cevabını alınca 'İşte o Ka'b benim!' dedi ve ünlü 'Bânet Suâd' kasidesini okumaya başladı. 'Şüphesiz ki Peygamber, kendisiyle aydınlanılan bir nurdur; Allah'ın çekilmiş keskin kılıçlarından biridir' beytine gelince Efendimiz büyük bir memnuniyetle omuzlarındaki Yemen işi mübarek hırkasını (Bürde) çıkarıp Ka'b'ın sırtına örttü. Bu sebeple şiir tarihe 'Kasîde-i Bürde' olarak geçti."
      ],
      onem: "Gönülden tövbe edip dönen en sert muhalifleri dahi kucaklayan nebevî merhametin ve İslam medeniyetinde sanat ile edebiyata verilen değerin ölümsüz sembolüdür.",
      beyit: {
        dize1: "İnne'r-Resûle le-nûrun yüsteda'u bihî,",
        dize2: "Muhakkak ki Resûl, kendisiyle aydınlanılan bir nurdur.",
        sair: "Ka'b b. Züheyr (Kasîde-i Bürde, 631)",
        anlam: "Peygamber Efendimizin huzurunda bizzat okunup Hırka-i Şerîf ile ödüllendirilen tarihi beyit."
      },
      kaynaklar: [
        "İbn Hişâm, es-Sîretü'n-Nebeviyye, c. 4, s. 151–160",
        "İbn Kesîr, el-Bidâye ve'n-Nihâye, c. 4, s. 371–376",
        "TDV İslâm Ansiklopedisi, 'Ka'b b. Züheyr' ve 'Kasîdetü'l-Bürde' maddeleri"
      ],
      linkedKeys: []
    }
  ];

  // Tüm 47 olayı kronolojik sırada birleştir ve 1..47 numarala
  const merged = [
    ...baseEvents.map((e) => ({ sortKey: e.origNo, data: e })),
    ...extraEvents.map((e) => ({ sortKey: e.sortAfter, data: e }))
  ].sort((a, b) => a.sortKey - b.sortKey);

  const oldMap = S.eventStoriesMap || {};
  const newMap = {};

  S.events = merged.map((item, idx) => {
    const newNo = idx + 1;
    const ev = item.data;
    if (ev.origNo && oldMap[ev.origNo]) {
      newMap[newNo] = [...oldMap[ev.origNo]];
    } else if (ev.linkedKeys && ev.linkedKeys.length) {
      newMap[newNo] = [...ev.linkedKeys];
    }
    const cleanEv = { ...ev, no: newNo };
    delete cleanEv.origNo;
    delete cleanEv.sortAfter;
    delete cleanEv.linkedKeys;
    return cleanEv;
  });

  // Başlıca dönüm noktalarına bölüm özeti maddeleri ve klasik Osmanlı/İslam edebiyatı naat beyitleri ekle
  const chapterExtras = [
    {
      match: "Fil Vakası ve Hz. Muhammed",
      ozetMaddeler: [
        "Ebrehe'nin filli ordusunun Ebâbîl kuşlarıyla bozguna uğraması (Fîl Suresi)",
        "12 Rebîülevvel 571 Pazartesi sabaha karşı Mekke'de kutlu doğum",
        "Dede Abdülmuttalib'in Kâbe'de şükür duası ve 'Muhammed' adını vermesi"
      ],
      beyit: {
        dize1: "Doğdu ol sâatte ol Sultân-ı Dîn,",
        dize2: "Nûra gark oldu semâvât ü zemîn.",
        sair: "Süleyman Çelebi (Vesîletü'n-Necât, 1409)",
        anlam: "O kutlu doğum anında yer ve gök rahmet nuruyla aydınlandı."
      }
    },
    {
      match: "Hira Mağarası",
      ozetMaddeler: [
        "Kırk yaşında Nur Dağı'ndaki Hira Mağarası'nda tefekkür ve inziva",
        "Cebrail'in (a.s.) 'Oku!' (Alak 96:1–5) emriyle ilk vahyin inişi",
        "Hz. Hatice'nin tesellisi ve bilgin Varaka b. Nevfel'in nübüvveti tasdiki"
      ],
      beyit: {
        dize1: "Saçma ey göz eşkden gönlümdeki odlara su,",
        dize2: "Kim bu denlü dutuşan odlara kılmaz çâre su.",
        sair: "Fuzûlî (Su Kasidesi, 16. yy.)",
        anlam: "Klasik edebiyatımızın en meşhur naatından; Peygamber sevgisinin gönüldeki dinmeyen ateşi."
      }
    },
    {
      match: "Safa Tepesi",
      ozetMaddeler: [
        "Üç yıllık gizli davetin ardından yakın akrabaların ve tüm Mekke'nin açıkça uyarılması",
        "Kureyş'in 'Senden hiç yalan duymadık' ikrarı ve Ebû Leheb'in tepkisi",
        "Tebbet Suresi'nin inişi ve açık tebliğ döneminin başlaması"
      ]
    },
    {
      match: "Hüzün Yılı",
      ozetMaddeler: [
        "Üç yıl süren ağır boykotun ardından hamisi Ebû Tâlib'in vefatı",
        "Yirmi beş yıllık yol arkadaşı ve ilk mümin Hz. Hatice'nin (r.a.) vefatı",
        "En derin acılar içinde Allah'a tevekkül ve sabır dersi"
      ],
      beyit: {
        dize1: "Cânım kurban olsun senin yoluna,",
        dize2: "Adı güzel, kendi güzel Muhammed.",
        sair: "Yûnus Emre (13.–14. yy.)",
        anlam: "Anadolu irfanının Peygamber Efendimize duyduğu saf ve içten muhabbet."
      }
    },
    {
      match: "Tâif Yolculuğu",
      ozetMaddeler: [
        "Zeyd b. Hârise ile yürüyerek yeni bir tebliğ kapısı aramak üzere Tâif'e gidiş",
        "Taşlı saldırı karşısında tarihe geçen 'Tâif Duası' ve intikam yerine hidayet dileği",
        "Bağ kölesi Addâs'ın imanı ve Nahle Vadisi'nde cinlerin Kur'an dinlemesi"
      ]
    },
    {
      match: "İsrâ ve Mi'râc",
      ozetMaddeler: [
        "Mescid-i Harâm'dan Mescid-i Aksâ'ya gece yürüyüşü (İsrâ) ve peygamberlere imamlık",
        "Semalara yükseliş (Mi'râc) ve beş vakit namaz ile Âmenerrasûlü hediyesi",
        "Hz. Ebû Bekir'in tereddütsüz tasdikiyle 'es-Sıddîk' unvanını alması"
      ],
      beyit: {
        dize1: "Sultân-ı rüsül, Şâh-ı mümeccedsin efendim,",
        dize2: "Bî-çârelere devlet-i sermedsin efendim.",
        sair: "Şeyh Gâlib (18. yy.)",
        anlam: "Peygamberlerin sultanı, çaresiz gönüllerin ebedî sığınağısın."
      }
    },
    {
      match: "Büyük Hicret",
      ozetMaddeler: [
        "Dârünnedve suikast planı ve Hz. Ali'nin emanetleri teslim için yatakta kalışı",
        "Hz. Ebû Bekir ile Sevr Mağarası'nda üç günlük tevekkül ('Üzülme, Allah bizimledir')",
        "450 km'lik sahil yolculuğuyla Kuba'ya ve Medine'ye varış, Hicrî takvimin başlangıcı"
      ],
      beyit: {
        dize1: "Kudûmün rahmet ü zevk u safâdır yâ Resûlallah,",
        dize2: "Zuhûrun derd-i uşşâka devâdır yâ Resûlallah.",
        sair: "Aziz Mahmud Hüdayi (17. yy.)",
        anlam: "Gelişin alemlere rahmet ve huzur, varlığın dertli gönüllere şifadır."
      }
    },
    {
      match: "Bedir Savaşı",
      ozetMaddeler: [
        "313 müminin Kureyş'in 1000 kişilik tam teçhizatlı ordusu karşısındaki tarihi direnişi",
        "İstişare ile su kuyularının tutulması ve sabaha kadar süren dua",
        "İslam tarihinin ilk büyük zaferi ve esirlere okuma-yazma karşılığı özgürlük kuralı"
      ]
    },
    {
      match: "Uhud Savaşı",
      ozetMaddeler: [
        "Aynayn Tepesi'ndeki okçuların yerini terk etmesiyle savaşın seyrinin değişmesi",
        "Hz. Hamza ve Mus'ab b. Umeyr dahil 70 sahabenin şehadeti",
        "Disiplin, istişare ve zorlukta dağılmama üzerine inen Âl-i İmrân dersleri"
      ]
    },
    {
      match: "Hendek (Ahzâb)",
      ozetMaddeler: [
        "Selmân-ı Fârisî'nin teklifiyle Medine kuzeyine 5,5 km'lik savunma hendeğinin kazılması",
        "Peygamberimizin bizzat kazma sallayıp taş taşıması ve üç büyük fetih müjdesi",
        "10.000 kişilik müttefik ordusunun şiddetli rüzgar ve stratejik sabırla dağılması"
      ]
    },
    {
      match: "Hudeybiye",
      ozetMaddeler: [
        "Umre niyetiyle yola çıkan 1400 sahabenin Hudeybiye'de önünün kesilmesi ve Rıdvan Biatı",
        "İlk bakışta ağır görünen ama Kur'an'ın 'Apaçık Fetih' (Fetih 48:1) dediği 10 yıllık barış",
        "Barış ortamında devlet başkanlarına İslam davet mektuplarının gönderilmesi"
      ]
    },
    {
      match: "Mekke'nin Kansız Fethi",
      ozetMaddeler: [
        "On bin kişilik orduyla Mekke'ye başı tevazuyla eğik halde kansız giriş",
        "Kâbe'nin 360 puttan temizlenmesi ve Hz. Bilâl'in Kâbe damında ilk ezanı okuması",
        "Eski düşmanlara 'Bugün size kınama yok, hepiniz serbestsiniz' genel affı"
      ],
      beyit: {
        dize1: "Sakın terk-i edebden kûy-ı Mahbûb-ı Hudâ'dır bu,",
        dize2: "Nazargâh-ı İlâhî'dir, makâm-ı Mustafâ'dır bu.",
        sair: "Nâbî (17. yy.)",
        anlam: "Allah'ın sevgilisinin makamında edebi koru; orası ilahî rahmetin nazar ettiği yerdir."
      }
    },
    {
      match: "Veda Haccı",
      ozetMaddeler: [
        "Yüz bini aşkın sahabeyle Arafat'ta insan hakları evrensel beyannamesi niteliğindeki Veda Hutbesi",
        "Can, mal, namus dokunulmazlığı, kadın hakları, faiz ve kan davasının kaldırılması",
        "Irk üstünlüğünün reddi ve 'Bugün dininizi kemale erdirdim' (Mâide 5:3) ayetinin inişi"
      ],
      beyit: {
        dize1: "Cemâlin şem'ine pervâne gönlüm,",
        dize2: "Yanar aşkın ile dîvâne gönlüm.",
        sair: "Yaman Dede (20. yy.)",
        anlam: "Senin güzel ahlakının ve nurunun etrafında dönen pervane gibi gönlüm sana müştaktır."
      }
    }
  ];

  chapterExtras.forEach((cx) => {
    const target = S.events.find((e) => e.baslik && e.baslik.includes(cx.match));
    if (!target) return;
    if (cx.ozetMaddeler && !target.ozetMaddeler) target.ozetMaddeler = cx.ozetMaddeler;
    if (cx.beyit && !target.beyit) target.beyit = cx.beyit;
  });

  // Yeni eklenen 21 Esbâb-ı Nüzûl hikayesinden önemli eşleştirmeleri de ilgili Siyer olaylarına ekle
  const addLinks = (matchTitle, keys) => {
    const found = S.events.find((e) => e.baslik.includes(matchTitle));
    if (!found) return;
    const cur = new Set(newMap[found.no] || []);
    keys.forEach((k) => cur.add(k));
    newMap[found.no] = Array.from(cur);
  };
  addLinks("Hira Mağarası", ["96:1", "68:1", "73:1"]);
  addLinks("Safa Tepesi", ["26:214", "15:94", "111:1", "93:1", "94:1", "108:1"]);
  addLinks("Bedir Savaşı", ["8:1", "8:9", "8:17", "22:39"]);
  addLinks("Uhud Savaşı", ["3:121", "3:152", "3:159", "3:169"]);
  addLinks("Hendek (Ahzâb)", ["33:9", "33:21", "33:23"]);
  addLinks("Hudeybiye", ["48:1", "48:18", "48:24", "60:10"]);
  addLinks("Mekke'nin Kansız Fethi", ["60:1", "4:58", "49:11", "49:13"]);
  addLinks("Huneyn, Tebük", ["9:25", "9:40", "9:84", "9:117", "9:118"]);
  addLinks("Veda Haccı", ["5:3", "2:281", "110:1"]);

  S.eventStoriesMap = newMap;
})();
