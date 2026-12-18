// Siyer Atlası — 60 Bölüm İçin Derinleştirilmiş Tarihî Bağlam & Hikmet/İbret Katmanı
// Kaynaklar: İbn Hişâm, İbn Sa'd, Sahîh-i Buhârî, Sahîh-i Müslim, Taberî, TDV İslâm Ansiklopedisi
(function () {
  if (!window.SIYER_ATLASI || !Array.isArray(window.SIYER_ATLASI.events)) return;

  const DEEP_NOTES = {
    1: "Kusay b. Kilâb'ın Mekke yönetimini Kureyş'te toplaması, Kâbe hizmetlerinin (sikâye, rifâde, hicâbe, livâ ve nedve) kurumsallaşmasını sağladı. Bu miras, ileride Hz. Peygamber'in (s.a.v.) kabilesinin Hicaz'daki itibarının temelini oluşturdu.",
    2: "Hâşim b. Abdümenâf'ın kışın Yemen'e, yazın Şam'a düzenlediği iki büyük ticaret seferi (Îlâf), Kur'an-ı Kerim'de Kureyş Suresi'nde nimet olarak hatırlatılır; Mekke bu sayede kıtlıktan kurtulup güvenli bir ticaret merkezi oldu.",
    3: "Abdülmuttalib'in Zemzem kuyusunu yeniden kazıp çıkarması, Kureyş içinde büyük bir saygınlık kazandırdı. Hacılara su dağıtma görevi (sikâye) onun soyunda kaldı ve Kâbe'nin etrafındaki manevi otoritesi pekişti.",
    4: "Ebrehe'nin filli ordusunun Kâbe'ye yöneldiği gün Abdülmuttalib'in 'Ben develerimin sahibiyim; Beyt'in de onu koruyacak bir Sahibi vardır' sözü, tevhid ve tevekkül bilincinin cahiliye karanlığındaki en berrak ifadesi olarak tarihe geçti.",
    5: "Velâdet-i Nebî gecesi, insanlık tarihinin en büyük manevi dönüm noktasıdır. Yetim doğması, hiçbir dünyevî güce değil doğrudan Allah'ın terbiye ve himayesine mazhar kılınacağının ilk işaretiydi.",
    6: "Benî Sa'd yurdunda Halîme validemizin yanında geçirdiği yıllar, Efendimiz'e (s.a.v.) hem fasih Arapçanın en duru halini hem de çölün dingin tefekkür iklimini kazandırdı.",
    7: "Henüz altı yaşında annesi Hz. Âmine'yi Ebvâ'da, sekiz yaşında dedesi Abdülmuttalib'i kaybedişi; ona ömrü boyunca yetimlere ve kırık gönüllere karşı eşsiz bir merhamet ve şefkat duyarlılığı kazandırdı.",
    8: "Amcası Ebû Tâlib ile çıktığı ilk Şam yolculuğunda genç yaşta ticaret ahlakını ve farklı coğrafyaları tanıdı; Rahip Bahîrâ'nın dikkati, semavî kitapların müjdelediği son peygamber alametlerinin erken bir şahitliği oldu.",
    9: "Hılfu'l-Fudûl (Erdemliler İttifakı), Mekke'de zulme uğrayan yabancı bir tüccarın hakkını korumak için kuruldu. Peygamberimiz nübüvvetten yıllar sonra bile 'Bugün yine böyle bir anlaşmaya çağrılsam hiç tereddüt etmeden katılırım' buyurmuştur.",
    10: "Hz. Hatice (r.a.) ile kurduğu yuva, karşılıklı vefa, istişare ve derin sevginin örneği oldu. Yirmi beş yıllık bu mübarek evlilik, ilk vahyin en zor günlerinde Efendimiz'in en büyük manevi sığınağı haline geldi.",
    11: "Kâbe'nin onarımında Hacerülesved krizini ridasını yere serip her kabile reisine bir ucundan tutturarak çözmesi, kan dökülmesini önleyen eşsiz bir uzlaştırma ve liderlik dersi olarak Siyer tarihine altın harflerle yazıldı.",
    12: "Hira Mağarası'nda geçirilen tefekkür yılları (tahannüs), cahiliye toplumunun putperestlik ve zulmünden uzaklaşıp Hakikate yönelişin hazırlığıydı. 'Oku!' emriyle başlayan vahiy, insanlığa ilim ve tevhid çağını açtı.",
    13: "İlk Müslümanlar; kadın, genç, yaşlı ve köle demeden toplumun her kesiminden seçkin gönüllerden oluştu. Hz. Hatice'nin ilk tasdiki, Hz. Ebû Bekir'in tereddütsüz imanı ve Hz. Ali'nin genç yaşta omuz verişi davanın temel direkleri oldu.",
    14: "Dârülerkam'daki gizli eğitim dönemi, yalnızca ibadet değil, yeni bir insan ve toplum inşası mektebiydi. İnen ayetler anında ezberleniyor, hayatın içine taşınıyor ve sarsılmaz bir sahabe kuşağı yetişiyordu.",
    15: "Safa Tepesi'nden başlayan açıktan davet, Kureyş'in çıkar düzenini sarstı. 'Senden hiç yalan duymadık' diyenlerin tevhid çağrısı karşısında yüz çevirmesi, inkârın bilgi eksikliğinden değil kibir ve menfaatten kaynaklandığını gösterdi.",
    16: "Bilâl-i Habeşî, Ammâr b. Yâsir, Sümeyye ve Yâsir ailesinin Mekke'nin kızgın kumları üzerinde sergilediği sebat, inanç özgürlüğü uğruna ödenen bedelin ve 'Ehad, Ehad!' direnişinin ölümsüz destanı oldu.",
    17: "Habeşistan Hicreti, mazlumların can ve inanç emniyeti için adil bir yönetime sığınabileceğini gösterdi. Ca'fer b. Ebî Tâlib'in Necâşî huzurunda okuduğu Meryem Suresi ayetleri, hakikatin samimi kalplerde nasıl yankı bulduğunu ispatladı.",
    18: "Hz. Hamza ve Hz. Ömer'in (r.a.) İslam'a girişi, Müslümanların psikolojik üstünlük kazanmasını sağladı. O güne dek gizlice kılınan namazlar ilk kez Kâbe avlusunda açıktan ve saflar halinde kılındı.",
    19: "Şi'b-i Ebî Tâlib'de üç yıl süren acımasız boykot boyunca ağaç yaprakları yemek zorunda kalan Müslümanlar, buna rağmen davalarından milim taviz vermedi. Boykot sahifesinin güvelerce yenmesi, zulmün kalıcı olamayacağını gösterdi.",
    20: "Hüzün Yılı'nda hem en büyük destekçisi Hz. Hatice'yi hem de koruyucusu amcası Ebû Tâlib'i peş peşe kaybetmesi, Efendimiz'in kalbinde derin bir sızı bıraktı; ancak Rabbine olan tevekkülü bir an bile sarsılmadı.",
    21: "Tâif'te taşlanıp ayakları kanlar içinde kalınca bile 'Rabbim, kavmime hidayet ver; çünkü onlar bilmiyorlar' diye dua etmesi, âlemlere rahmet olarak gönderilişinin en zirve tezahürüdür.",
    22: "İsrâ ve Mi'râc mucizesi, en ağır hüzün günlerinin ardından gelen ilahî bir teselli ve ikramdı. Beş vakit namazın doğrudan Mi'râc'ta farz kılınması, namazın müminin günlük miracı olduğunu ortaya koydu.",
    23: "Akabe Biatları, Medine'den gelen Ensar'ın İslam'a kucak açışının resmi ahdiydi. Mus'ab b. Umeyr'in Medine'ye ilk muallim olarak gönderilmesiyle neredeyse İslam'ın girmediği tek bir Yesrib evi kalmadı.",
    24: "Hicret gecesi Hz. Ali'nin (r.a.) canını hiçe sayarak Efendimiz'in yatağına uzanması ve Mekke'deki emanetleri sahiplerine iade etmesi, düşmana karşı bile emanete sadakatin en çarpıcı örneğidir.",
    25: "Sevr Mağarası'nda 'Üzülme, şüphesiz Allah bizimledir' (Tevbe 9:40) sözü, bütün tedbirler alındıktan sonra kalbin yalnızca Allah'a dayanmasının zirvesidir. Bu yolculuk Medine'de yeni bir medeniyetin kapısını araladı.",
    26: "Kuba Mescidi'nin inşası ve ilk Cuma namazı, İslam toplumunun merkezinde mescidin, ilmin ve kardeşliğin bulunduğunu ilan etti. Efendimiz bizzat kerpiç taşıyarak liderliğin hizmet etmek olduğunu gösterdi.",
    27: "Mescid-i Nebevî'nin hemen bitişiğinde kurulan Suffe, tarihin ilk yatılı ilim ve irfan akademisi oldu. Ebû Hüreyre gibi yüzlerce sahabe burada Kur'an ve sünneti öğrenip dünyanın dört bir yanına taşıdı.",
    28: "Muhacir ve Ensar arasında kurulan Muâhât (Kardeşlik) ve Medine Vesikası, farklı inanç ve kabilelerin ortak hukuk, adalet ve barış içinde nasıl yaşayabileceğini gösteren ilk yazılı anayasa oldu.",
    29: "Kıblenin Kudüs'ten Kâbe'ye çevrilmesi, İslam ümmetinin müstakil kimliğini ve tevhid merkezini pekiştirdi. Mescid-i Kıbleteyn'de namazın ortasında emre anında uyulması, sahabenin teslimiyetini gösterdi.",
    30: "Bedir Gazvesi, sayı ve teçhizatça üç kat üstün bir orduya karşı iman, disiplin, istişare ve duanın zaferi oldu. Esirlere yapılan insanca muamele ve okuma-yazma öğretmeleri karşılığında serbest bırakılmaları, ilme verilen eşsiz değeri tarihe kazıdı.",
    31: "Uhud Gazvesi, Peygamber emrine itaatin ve disiplinin hayati önemini bütün ümmete acı bir tecrübeyle öğretti. Hz. Hamza (r.a.) başta olmak üzere yetmiş şehidin fedakârlığı Medine'yi ayakta tuttu.",
    32: "Hendek (Ahzâb) Gazvesi'nde Selmân-ı Fârisî'nin teklifiyle hendek kazılması, farklı kültürlerden faydalı strateji almanın ve ortak aklın (istişare) güzel bir örneği oldu; Kureyş'in saldırı gücü bu kuşatmayla tamamen kırıldı.",
    33: "Hudeybiye Antlaşması ilk bakışta ağır şartlar taşıyor gibi görünse de Kur'an bunu 'Feth-i Mübîn' (Apaçık Fetih) diye niteledi. Barış ortamında iki yıl içinde Müslüman olanların sayısı, önceki on sekiz yılın toplamını aştı.",
    34: "Çevre hükümdarlara (Bizans, Sasani, Mısır, Habeşistan) gönderilen davet mektupları, İslam'ın yalnızca Araplara değil bütün insanlığa hitap eden evrensel bir rahmet mesajı olduğunu ilan etti.",
    35: "Hayber'in fethi ve ardından yapılan Umretü'l-Kazâ, Müslümanların hem askeri hem de siyasi olarak Hicaz'ın en güvenilir gücü haline geldiğini gösterdi.",
    36: "Mûte'de üç bin kişilik İslam birliğinin yüz binlik Bizans ordusuna karşı gösterdiği kahramanlık ve Hâlid b. Velîd'in dâhiyane çekilme taktiği, sahabenin cesaret ve strateji üstünlüğünü ortaya koydu.",
    37: "Mekke'nin kansız fethi, tarihte eşine az rastlanan bir merhamet zaferidir. Yıllarca işkence edenlere 'Bugün size kınama yoktur, hepiniz serbestsiniz' buyurarak intikam yerine affı seçti ve gönülleri fethetti.",
    38: "Huneyn'de ilk anda yaşanan sarsıntı, zaferin çokluktan değil Allah'ın yardımından geldiğini hatırlattı; ardından gelen Tâif ve ganimetlerin gönül kazanmak için dağıtılmasıyla bütün Hicaz İslam'a ısındı.",
    39: "Tebük Seferi, kavurucu yaz sıcağında ve kıtlık yılında samimiyet imtihanı oldu. Hz. Ebû Bekir'in malının tamamını, Hz. Ömer'in yarısını, Hz. Osman'ın ise yüzlerce deveyi infak etmesi cömertliğin zirvesi oldu.",
    40: "Heyetler Yılı'nda (Hicri 9) Arabistan'ın dört bir yanından Medine'ye gelen kabileler İslam'ı kabul etti; yirmi üç yıllık sabırlı tebliğ artık bütün yarımadayı kuşatan bir barış iklimine dönüştü.",
    41: "Veda Haccı ve yüz binden fazla sahabeye hitaben okunan Veda Hutbesi; can, mal, namus emniyeti, kadın hakları, faiz ve kan davasının kaldırılması ile ırkçılığın reddi gibi evrensel insan haklarının ebedî beyannamesidir.",
    42: "Refîk-i A'lâ'ya (Yüce Dost'a) yürüyüşü, ümmet için en büyük hüzün anıydı; fakat Hz. Ebû Bekir'in 'Kim Muhammed'e tapıyorsa bilsin ki o vefat etti; kim Allah'a kulluk ediyorsa bilsin ki Allah diridir, asla ölmez' hitabı ümmeti yeniden ayağa kaldırdı."
  };

  const ERA_HIKMET = {
    oncesi: "Peygamberlik öncesi tertemiz geçmişi ('el-Emîn'), hakikati anlatacak kişinin önce kendi ahlakı ve dürüstlüğüyle güven kazanması gerektiğini öğretir.",
    mekke: "Mekke dönemi; iman, sabır, ahlak inşası ve zorluklar karşısında istikameti koruma mektebidir.",
    hicret: "Hicret ve Medine kuruluş dönemi; kardeşlik, ortak hukuk, istişare ve adalet temelli bir toplum kurmanın yol haritasıdır.",
    savunma: "Savunma ve barış yılları; tedbir, disiplin, ahde vefa ve barış ortamının davet için ne büyük bir nimet olduğunu gösterir.",
    fetih: "Fetih ve Veda dönemi; güç elde edildiğinde bile merhameti, affı, tevazuyu ve evrensel insan haklarını korumanın zirvesidir."
  };

  S_APPLY();
  function S_APPLY() {
    const events = window.SIYER_ATLASI.events;
    events.forEach((ev, idx) => {
      const no = ev.no || (idx + 1);
      const extra = DEEP_NOTES[no];
      if (extra) {
        if (!ev.detayEk) {
          ev.detayEk = extra;
        } else if (!ev.detayEk.includes(extra.slice(0, 30))) {
          ev.detayEk = ev.detayEk + " " + extra;
        }
      }
      if (!ev.hikmet) {
        ev.hikmet = ERA_HIKMET[ev.era] || "Bu tarihî olay, sabır, adalet, istişare ve Allah'a tevekkülün müminin hayatındaki kalıcı yerini hatırlatır.";
      }
    });
  }
})();
