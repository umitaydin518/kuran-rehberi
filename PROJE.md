# Kur'an Rehberi

- **Amaç:** 114 sure ve 6.236 ayeti tamamen çevrimdışı sunan; 604 sayfalık Mushaf, Sadece Meal, İniş Sırası (1-2-3... Vahiy Akışı), 610–632 Tarihsel/Resimli/Sesli Esbab-ı Nüzul Belgesel Hikayeleri ve Günlük Öğrenme rehberi içeren web uygulaması (sonraki adım: Android APK).
- **Teknoloji Yığını:** Saf HTML5 + CSS3 + Vanilla JavaScript (60 FPS Canvas belgesel oynatıcı, sıfır dış bağımlılık, `file://` ve Android WebView/Capacitor uyumlu), Python veri/ses paketleme araçları.
- **Veri & Medya Dosyaları:**
  - `fonts/` (`ScheherazadeNew-Regular.ttf`, `ScheherazadeNew-Bold.ttf`, `AmiriQuran-Regular.ttf` — yerel çevrimdışı Mushaf hattı)
  - `images/` (32 adet çevrimdışı konuya özel tarihi/tematik mekan tablosu — Hira, Kâbe, Safa, Habeşistan, Kudüs, Sevr, Bedir, Uhud, Kıbleteyn, Medine, Hudeybiye, Arafat, Fil Vakası, Şam Kervanı, Tâif Bağları, Hendek, Kuba, Mekke Fethi, Tebük, Ravza + Kadir Gecesi, Ay'ın Yarılması, Ramazan Hilali, İnfak Başakları, Adalet Terazisi, Ashâb-ı Kehf Mağarası, Mısır/Şam Revakları, Nahle Ay Işığı, Kalem & Parşömen, Mescid Kemerleri, Kızıldeniz Yelkenlisi, Zeytin Barış Vadisi)
  - `audio/hikaye/` (140 adet çevrimdışı, Türkçe kilitli telaffuz + `+8%` akıcı hız + `ffmpeg` stüdyo master ile tek tip optimize edilmiş yeni nesil sıcak erkek spiker MP3'ü — `en-US-BrianMultilingualNeural`, 47.51 MB)
  - `data/quran-data.js` (4.30 MB — 114 sure, 6.236 ayet, 604 sayfa, 30 cüz: Kolay Hat/İmla + Medine Mushafı + Türkçe okunuş + Elmalılı Muhammed Hamdi Yazır meali) + `data/meal-diyanet-vakfi.js` (892 KB — Türkiye Diyanet Vakfı TDV meali, tek tıkla seçilebilir)
  - `data/nuzul-hikayeleri.js` + `data/esbab-kaynakli.js` + `data/esbab-ek21.js` + `data/esbab-ek40.js` + `data/hikaye-kronoloji.js` + `data/vahiy-sirasi.js` + `data/siyer-atlasi.js` + `data/siyer-detay.js` + `data/siyer-ek13.js` + `data/ana-sayfa-veri.js`
- **Çalıştırma:** `kuran-rehberi\index.html` dosyasına çift tıklayarak tarayıcıda doğrudan açılır.
- **Özellikler:**
  - **Ana Sayfa (Karşılama Ekranı):** Uygulama açılışında günün saatine göre selamlama + Miladi/Hicrî tarih, tek tıkla 🔖 Kaldığın Yerden Devam Et, Günün Ayeti (60 seçkin ayet), Günün Sahîh Hadisi (60 Buhârî/Müslim/Riyâzü's-Sâlihîn hadisi), 99 Esmâü'l-Hüsnâ, 30 Kur'an Duası, Günün Siyer & İniş Hikayesi hatırlatması ve 5 ana bölüme hızlı giriş kartları
  - **Mushaf (604 Sayfa) & Sadece Meal:** 6 sekmeli sade menü (Ana Sayfa + 5 bölüm), AMOLED gece modu, yakınlaştırma, 14 Tilavet Secdesi işareti, her okuma sayfasında üstte sabit sürükle-bırak 🔖 Yer İşareti çubuğu
  - **İniş Sırası (117 Vahiy Adımı):** Kart tıklanınca yerinde açılıp küçülen (akordeon) toplu Arapça Mushaf + hemen altında Diyanet Meali; her adımda tarih ve Efendimizin (s.a.v.) yaşı
  - **Siyer Atlası (450–632 · 60 Derin Bölüm):** Harita içi sabit `+`/`−`/`⟲` butonlu, iki parmakla yakınlaşabilir (pinch-zoom) ve zoom'a duyarlı renkli Hicaz/Şam/Habeşistan SVG haritası (21 mekan + rota), 20 farklı tarihi görsel, bölüm özeti maddeleri, klasik naat beyitleri, öne çıkan şahsiyetler, tarihsel önem ve kesin 1–60 Yıl Yıl Kronoloji Tablosu
  - **Tilavet & Kelime Seslendirme:** Üst sabit çubukta varsayılan kapalı `🔇 Seslendir` aç/kapa butonu, tek tık gerçek hafız kelime sesi, basılı tutunca kaldığı yerden peş peşe tecvidli Hafız Mahmûd Halîl el-Husarî tilaveti
  - **Tarihsel İniş Hikayeleri (610–632 · 140 Sahîh Olay):** Tümü / Mekke Dönemi / Medine Dönemi filtreli, Arapça+Meal detay kutulu, 20 farklı görselli 60 FPS belgesel oynatıcı, Brian Stüdyo Master seslendirme
- **Son Durum:** Web sürümü ve imzalı Release Android APK (`Kuran-Rehberi-v1.6.5.apk`, `versionCode: 38`, İniş Sırası'nda ses butonu/ipucu ve meal sahibi yazısı kaldırıldı, Meal başlıkları sadeleştirildi, Siyer'de üst `Haritayı Aç` butonu ve dönem filtreleri kaldırılarak tüm 60 bölüm doğrudan listelendi, `apksigner` v1+v2 doğrulamalı) hazırlandı.
- **Açık İşler:** Telefon testi sonrası gerekirse yeni iyileştirmeler veya Google Play Store için AAB çıktısı alınabilir.
