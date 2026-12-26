(() => {
  "use strict";

  const PLAY_SAFE_MODE = Boolean(window.PLAY_SAFE_MODE);
  function uiIcon(id, cls = "") { return `<svg class="ui-ico${cls ? " " + cls : ""}" aria-hidden="true"><use href="#${id}"></use></svg>`; }
  const QURAN = window.QURAN_DATA || [];
  const MEAL_VAKFI = window.MEAL_VAKFI || {};
  const MEAL_YILDIRIM = window.MEAL_YILDIRIM || {};
  const NUZUL = window.NUZUL_DATA || { surahStories: {}, ayahStories: [], dailyPlan: [] };
  const VAHIY = window.VAHIY_SIRASI || [];
  const SIYER = window.SIYER_ATLASI || { places: {}, events: [] };
  const HOME_DATA = window.ANA_SAYFA_VERI || { gununAyetleri: [], hadisler: [], esma: [], dualar: [] };
  const STORAGE_KEY = "kuran_rehberi_state_v1";

  // Durum (LocalStorage'da saklanır)
  const defaultState = {
    theme: "light",
    showArabic: true,
    showTranslit: true,
    showMeal: true,
    scriptMode: "simple", // "simple" (Kolay Hat - Yeni Başlayan) | "uthmani" (Medine Hattı)
    audioMode: "ayah",    // "ayah" (Tecvidli Tam Ayet — Hafız Husarî) | "word" (Hafız Kelime)
    audioEnabled: false,  // Üst çubuktaki Seslendir butonu — varsayılan KAPALI
    audioSlow: false,     // true -> 0.82x yavaş öğretici hız
    fontScale: 1,
    mushafFontScale: 1,   // Sadece Mushaf ayetlerini yakınlaştırır (arayüzü büyütmez)
    learned: {},          // { "96:1": true }
    bookmarks: {},        // { "2:255": { note: "...", ts: 123 } }
    dailyDone: {},        // { "2026-12-15": true }
    lastRead: null,       // { surahId: 1, mode: "mushaf" }
    mushafPage: 1,        // Son açılan Mushaf sayfası (1-604)
    mushafBookmark: null, // { page: 1, label: "...", ts: 123 }
    mealSurah: 1,         // Sadece Meal sekmesinde son okunan sure
    mealOrder: "mushaf",  // "mushaf" | "nuzul" (İniş Sıralı)
    mealSource: "elmalili", // "elmalili" (Elmalılı Hamdi Yazır) | "vakfi" (Diyanet Vakfı TDV)
    mealBookmark: null,   // Sadece Meal (Mushaf Sıralı) yer işareti
    mealNuzulBookmark: null, // Sadece Meal (İniş Sıralı) ayrı yer işareti
    inisBookmark: null,   // { no: 1, label: "Alak 1-5" }
    hikayeBookmark: null, // { kno: 1, label: "İlk Vahiy" }
    siyerBookmark: null   // { no: 1, label: "Fil Vakası" }
  };

  // Diyanet Mushafı 14 Tilavet Secdesi Ayeti (Hanefî / Standart Mushaf)
  const SECDE_LIST = [
    { surah: 7, ayah: 206 },
    { surah: 13, ayah: 15 },
    { surah: 16, ayah: 50 },
    { surah: 17, ayah: 109 },
    { surah: 19, ayah: 58 },
    { surah: 22, ayah: 18 },
    { surah: 25, ayah: 60 },
    { surah: 27, ayah: 26 },
    { surah: 32, ayah: 15 },
    { surah: 38, ayah: 24 },
    { surah: 41, ayah: 38 },
    { surah: 53, ayah: 62 },
    { surah: 84, ayah: 21 },
    { surah: 96, ayah: 19 }
  ];
  const SECDE_SET = new Set(SECDE_LIST.map((x) => `${x.surah}:${x.ayah}`));
  function isSecdeAyah(surahId, ayahNum) {
    return SECDE_SET.has(`${surahId}:${ayahNum}`);
  }

  let state = loadState();
  if (PLAY_SAFE_MODE) {
    state.mealSource = "elmalili";
    state.audioEnabled = false;
    document.body.classList.add("play-safe-mode");
  }
  let currentTab = "anasayfa";
  let currentSurahId = null;
  let currentReadMode = "mushaf"; // "mushaf" | "nuzul"
  let currentSurahPeriod = "all";
  let currentNuzulPeriod = "all";
  let currentStoryEra = "all";
  let currentSiyerEra = "all";
  let activeSiyerPlace = null;
  let dailyPlanOffset = 0;

  // Hızlı erişim haritaları (Sure, Sayfa 1-604 ve Cüz 1-30)
  const surahById = new Map();
  const pagesMap = new Map(); // pageNo -> [ { surah, ayahTuple } ]
  const juzStartPage = new Map(); // juzNo -> first pageNo

  QURAN.forEach((s) => {
    surahById.set(s.id, s);
    s.ayahs.forEach((a) => {
      const pageNo = a[5] || 1;
      const juzNo = a[6] || 1;
      if (!pagesMap.has(pageNo)) pagesMap.set(pageNo, []);
      pagesMap.get(pageNo).push({ surah: s, ayah: a });
      if (!juzStartPage.has(juzNo)) juzStartPage.set(juzNo, pageNo);
    });
  });
  const surahsByNuzul = [...QURAN].sort((a, b) => a.nuzul - b.nuzul);

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { ...defaultState };
      const parsed = JSON.parse(raw);
      return { ...defaultState, ...parsed, scriptMode: "simple" };
    } catch {
      return { ...defaultState };
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Depolama doluysa sessizce geç
    }
  }

  function normTR(str) {
    return (str || "")
      .toLocaleLowerCase("tr-TR")
      .replace(/[âÂ]/g, "a")
      .replace(/[îÎ]/g, "i")
      .replace(/[ûÛ]/g, "u")
      .replace(/['’`]/g, "");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function toArabicDigits(num) {
    const digits = ["٠", "١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩"];
    return String(num).replace(/\d/g, (d) => digits[Number(d)]);
  }

  function getAyahArabicText(ayahTuple) {
    // [num, uthmaniAr, trRead, trMeal, simpleAr, page, juz, globalNo]
    // Daima net, harekeleri ve harfleri açık Kolay Hat (İmlâî / Diyanet uyumlu) metni kullanır
    return ayahTuple[4] || ayahTuple[1];
  }

  function getAyahMealText(surahId, ayahTuple) {
    const idx = (ayahTuple[0] || 1) - 1;
    if (state.mealSource === "yildirim" && MEAL_YILDIRIM[String(surahId)]) {
      const sy = MEAL_YILDIRIM[String(surahId)][idx];
      if (sy) return sy;
    }
    if (state.mealSource === "vakfi" && MEAL_VAKFI[String(surahId)]) {
      const alt = MEAL_VAKFI[String(surahId)][idx];
      if (alt) return alt;
    }
    return ayahTuple[3] || "";
  }

  function getMealSourceLabel() {
    if (state.mealSource === "yildirim") return "Prof. Dr. Suat Yıldırım Meali (Sesli Birebir)";
    if (state.mealSource === "vakfi") return "Türkiye Diyanet Vakfı (TDV) Meali";
    return "Elmalılı Muhammed Hamdi Yazır Meali";
  }

  // İmlâî (Kolay Hat) kelime indekslerini Osmanî (WBW ses kaynağı) kelime indeksleriyle hizalar (363 ayetteki "يَا أَيُّهَا" vb. kaymayı sıfırlar)
  const _wbwNorm = (s) =>
    String(s || "")
      .replace(/[\u064B-\u065F\u0670\u06D6-\u06ED\u0640\uFEFF]/g, "")
      .replace(/[أإآٱ]/g, "ا")
      .replace(/ى/g, "ي")
      .replace(/ؤ/g, "و")
      .replace(/ئ/g, "ي")
      .replace(/ة/g, "ه");

  function mapImlaToUthWordIndices(imlaWords, uthWords) {
    const M = imlaWords.length;
    const N = uthWords.length;
    if (!N || M === N) return imlaWords.map((_, i) => i + 1);
    const ni = imlaWords.map(_wbwNorm);
    const nu = uthWords.map(_wbwNorm);
    const map = new Array(M);
    let i = 0, j = 0;
    while (i < M && j < N) {
      const remI = M - i;
      const remJ = N - j;
      if (remI === remJ) {
        map[i] = j + 1;
        i++; j++;
        continue;
      }
      if (remI - remJ >= 2 && i + 2 < M && (ni[i] + ni[i + 1] + ni[i + 2]).length <= nu[j].length + 3 && nu[j].startsWith(ni[i][0])) {
        if (i + 3 < M && j + 1 < N && ni[i + 3] === nu[j + 1]) {
          map[i] = map[i + 1] = map[i + 2] = j + 1;
          i += 3; j += 1;
          continue;
        }
      }
      if (remI > remJ && i + 1 < M) {
        const nextMatches = (i + 2 < M && j + 1 < N && ni[i + 2] === nu[j + 1]) || (i + 2 === M && j + 1 === N);
        if (ni[i] !== nu[j] && (nextMatches || nu[j].includes(ni[i + 1].slice(-2)))) {
          map[i] = map[i + 1] = j + 1;
          i += 2; j += 1;
          continue;
        }
      }
      if (remJ > remI && j + 1 < N) {
        const nextMatches = (i + 1 < M && j + 2 < N && ni[i + 1] === nu[j + 2]) || (i + 1 === M && j + 2 === N);
        if (ni[i] !== nu[j] && nextMatches) {
          map[i] = j + 1;
          i += 1; j += 2;
          continue;
        }
      }
      map[i] = j + 1;
      i++; j++;
    }
    while (i < M) { map[i] = N; i++; }
    return map;
  }

  // Arapça metnin tek bir harfine veya harekesine dokunmadan tıklanabilir kelime + Lafzatullah rengi + ayet gülü + secde işareti ekler
  function formatArabicMushaf(arText, ayahNum, surahId, globalNo) {
    const cleanText = String(arText || "").replace(/\uFEFF/g, "").trim();
    const tokens = cleanText.split(/\s+/);
    const isMarkOnlyRe = /^[\u06D6-\u06ED\u06DE\u06E9]+$/;
    let wbwMap = null;
    if (surahId && ayahNum) {
      const sObj = surahById.get(surahId);
      const aTuple = sObj && sObj.ayahs ? sObj.ayahs[ayahNum - 1] : null;
      if (aTuple && aTuple[1]) {
        const imlaWords = tokens.filter((t) => t && !isMarkOnlyRe.test(t));
        const uthWords = String(aTuple[1]).replace(/\uFEFF/g, "").trim().split(/\s+/).filter((t) => t && !isMarkOnlyRe.test(t));
        if (imlaWords.length !== uthWords.length) {
          wbwMap = mapImlaToUthWordIndices(imlaWords, uthWords);
        }
      }
    }
    let wordCounter = 0;
    const htmlTokens = tokens.map((tok) => {
      const safe = escapeHtml(tok);
      const isLafzatullah = /^(?:(?:وَ|فَ|بِ|تَ|أَ|أَبِ|وَتَ)?(?:ٱ|ا|آ)للَّ(?:هُ|هِ|هَ|هُمَّ)|(?:وَ|فَ)?لِلَّهِ)$/.test(tok);
      const colored = isLafzatullah ? `<span class="lafzatullah">${safe}</span>` : safe;
      const isMarkOnly = isMarkOnlyRe.test(tok);
      if (isMarkOnly || !surahId || !ayahNum) return colored;
      const wbwIdx = wbwMap ? (wbwMap[wordCounter] || (wordCounter + 1)) : (wordCounter + 1);
      wordCounter++;
      return `<span class="ar-word" data-s="${surahId}" data-a="${ayahNum}" data-w="${wbwIdx}" data-g="${globalNo || 0}" title="Tek tık: kelime | Basılı tut: ayeti oku">${colored}</span>`;
    });

    const secdeTag = (surahId && ayahNum && isSecdeAyah(surahId, ayahNum))
      ? ` <span class="secde-inline-badge" title="Tilavet Secdesi Ayeti">SECDE</span>`
      : "";
    const imaleTag = (surahId === 11 && ayahNum === 41)
      ? ` <span class="secde-inline-badge" title="Hafs kıraatinde İmâle ile 'mecrêhâ' okunur">İmâle: mecrêhâ</span>`
      : "";
    const medal = ayahNum
      ? ` <span class="ayah-medallion" aria-label="${ayahNum}. Ayet">${toArabicDigits(ayahNum)}</span>`
      : "";
    return htmlTokens.join(" ") + secdeTag + imaleTag + medal;
  }

  // Seslendirme Motoru — KESİNLİKLE robot TTS kullanılmaz; yalnızca gerçek Hafız tilaveti (Şedde/Cezm/Tecvid tam kurallı)
  let currentAudio = null;
  let lastWordEl = null;
  let lastAyahEl = null;
  let continuousQueue = [];

  function setStopBtnVisible(visible) {
    const btn = document.getElementById("btnAudioStop");
    if (btn) btn.classList.toggle("hidden", !visible);
  }

  function stopCurrentAudio() {
    continuousQueue = [];
    if (currentAudio) {
      currentAudio.onended = null;
      currentAudio.onerror = null;
      currentAudio.pause();
      currentAudio = null;
    }
    if (lastWordEl) {
      lastWordEl.classList.remove("speaking-word");
      lastWordEl = null;
    }
    if (lastAyahEl) {
      lastAyahEl.classList.remove("playing-ayah");
      lastAyahEl = null;
    }
    setStopBtnVisible(false);
  }

  function playAudioWithFallback(urls, rate, onEnded, onFail) {
    let idx = 0;
    const tryNext = () => {
      if (idx >= urls.length) {
        stopCurrentAudio();
        if (onFail) onFail();
        return;
      }
      const url = urls[idx++];
      const audio = new Audio(url);
      audio.playbackRate = rate;
      currentAudio = audio;
      setStopBtnVisible(true);

      audio.onended = () => {
        if (currentAudio !== audio) return;
        if (onEnded) onEnded();
        else stopCurrentAudio();
      };
      audio.onerror = () => {
        if (currentAudio !== audio) return;
        tryNext();
      };
      const p = audio.play();
      if (p && typeof p.catch === "function") {
        p.catch((err) => {
          if (currentAudio !== audio) return;
          if (err && err.name === "AbortError") return; // Kullanıcı durdurduysa uyarı verme
          tryNext();
        });
      }
    };
    tryNext();
  }

  function playFullAyah(globalNo, label, ayahContainerEl = null, onFinishNext = null, surahId = 0, ayahNum = 0) {
    if (!globalNo && (!surahId || !ayahNum)) return;
    if (currentAudio) {
      currentAudio.onended = null;
      currentAudio.onerror = null;
      currentAudio.pause();
      currentAudio = null;
    }
    if (lastWordEl) {
      lastWordEl.classList.remove("speaking-word");
      lastWordEl = null;
    }
    if (lastAyahEl) {
      lastAyahEl.classList.remove("playing-ayah");
      lastAyahEl = null;
    }
    if (ayahContainerEl) {
      ayahContainerEl.classList.add("playing-ayah");
      lastAyahEl = ayahContainerEl;
      ayahContainerEl.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }

    const urls = [];
    if (surahId && ayahNum) {
      const s3 = String(surahId).padStart(3, "0");
      const a3 = String(ayahNum).padStart(3, "0");
      urls.push(`https://everyayah.com/data/Husary_128kbps/${s3}${a3}.mp3`);
    }
    if (globalNo) {
      urls.push(`https://cdn.islamic.network/quran/audio/128/ar.husary/${globalNo}.mp3`);
    }
    if (label) showToast(`Hafız Husarî: ${label}`);
    playAudioWithFallback(
      urls,
      state.audioSlow ? 0.82 : 1.0,
      onFinishNext || stopCurrentAudio,
      () => showToast("Tilavet şu an yüklenemedi.")
    );
  }

  // Basılı tutunca kaldığı ayetten başlayarak sayfadaki / suredeki ayetleri peş peşe tecvidli okur
  function playContinuousFromAyah(startEl) {
    const scope = startEl.closest("#mushafPageBody, #ayahList, #dailyVerseBox");
    if (!scope) return;
    const allSpans = [...scope.querySelectorAll(".mushaf-ayah-span, .ayah-card")];
    const startIdx = allSpans.indexOf(startEl);
    if (startIdx < 0) return;

    continuousQueue = allSpans.slice(startIdx);
    const playNext = () => {
      if (!continuousQueue.length) {
        stopCurrentAudio();
        return;
      }
      const el = continuousQueue.shift();
      let sId = Number(el.dataset.s || 0);
      let aNum = Number(el.dataset.a || 0);
      let gNo = Number(el.dataset.g || 0);
      if (!gNo) {
        const firstWord = el.querySelector(".ar-word");
        if (firstWord) {
          sId = Number(firstWord.dataset.s || 0);
          aNum = Number(firstWord.dataset.a || 0);
          gNo = Number(firstWord.dataset.g || 0);
        }
      }
      const s = surahById.get(sId);
      if (!gNo && s && s.ayahs[aNum - 1]) gNo = s.ayahs[aNum - 1][7];
      const label = s ? `${s.name} ${aNum}. Ayet` : `${sId}:${aNum}`;
      playFullAyah(gNo, label, el, playNext, sId, aNum);
    };
    playNext();
  }

  function speakSingleWord(surahId, ayahNum, wordIdx, wordEl) {
    stopCurrentAudio();
    if (wordEl) {
      wordEl.classList.add("speaking-word");
      lastWordEl = wordEl;
    }
    const s3 = String(surahId).padStart(3, "0");
    const a3 = String(ayahNum).padStart(3, "0");
    const w3 = String(wordIdx).padStart(3, "0");
    const urls = [
      `https://audio.qurancdn.com/wbw/${s3}_${a3}_${w3}.mp3`,
      `https://verses.quran.foundation/wbw/${s3}_${a3}_${w3}.mp3`,
      `https://everyayah.com/data/Husary_128kbps/${s3}${a3}.mp3`
    ];
    playAudioWithFallback(
      urls,
      state.audioSlow ? 0.85 : 1.0,
      stopCurrentAudio,
      () => showToast("Bu ses şu an yüklenemedi.")
    );
  }

  function renderParagraphs(textOrArray) {
    if (Array.isArray(textOrArray)) {
      return `<div class="story-paragraphs">${textOrArray.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}</div>`;
    }
    return `<div class="story-paragraphs"><p>${escapeHtml(textOrArray || "")}</p></div>`;
  }

  function renderSourcesBox(sources, extraInnerHtml = "", customTitle = "") {
    const hasSrc = sources && sources.length;
    if (!hasSrc && !extraInnerHtml) return "";
    const titleTxt = customTitle || `Kaynaklar (${sources.length})`;
    return `
      <details class="sources-toggle">
        <summary>
          <span>${uiIcon("ico-book")} ${escapeHtml(titleTxt)}</span>
          <span>▾</span>
        </summary>
        <div class="sources-toggle-body">
          ${hasSrc ? `<ul class="sources-list">${sources.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}</ul>` : ""}
          ${extraInnerHtml || ""}
        </div>
      </details>
    `;
  }

  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getDayOfYear() {
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = now - start;
    return Math.floor(diff / 86400000);
  }

  function calcStreak() {
    let streak = 0;
    const d = new Date();
    for (let i = 0; i < 365; i++) {
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      if (state.dailyDone[key]) {
        streak++;
      } else if (i > 0) {
        break;
      }
      d.setDate(d.getDate() - 1);
    }
    return streak;
  }

  function findAyahStory(surahId, ayahNum) {
    return NUZUL.ayahStories.find(
      (st) => st.surah === surahId && ayahNum >= st.from && ayahNum <= st.to
    ) || null;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add("hidden"), 2300);
  }

  // Tema & Font Ayarı
  function applyPreferences() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const mScale = Number(state.mushafFontScale) || 1;
    const arSize = (2.15 * state.fontScale).toFixed(2);
    const mushafArSize = (2.15 * mScale).toFixed(2);
    const mealSize = (1.03 * state.fontScale).toFixed(2);
    document.documentElement.style.setProperty("--ar-size", `${arSize}rem`);
    document.documentElement.style.setProperty("--mushaf-ar-size", `${mushafArSize}rem`);
    document.documentElement.style.setProperty("--meal-size", `${mealSize}rem`);

    const tAr = document.getElementById("toggleArabic");
    const tTr = document.getElementById("toggleTranslit");
    const tMe = document.getElementById("toggleMeal");
    const tSc = document.getElementById("toggleScriptReader");
    const bSim = document.getElementById("btnScriptSimple");
    const bUth = document.getElementById("btnScriptUthmani");
    if (tAr) tAr.classList.toggle("active", state.showArabic);
    if (tTr) tTr.classList.toggle("active", state.showTranslit);
    if (tMe) tMe.classList.toggle("active", state.showMeal);
    if (tSc) {
      tSc.classList.toggle("active", state.scriptMode === "simple");
      tSc.textContent = state.scriptMode === "simple" ? "Kolay Hat" : "Medine Hattı";
    }
    if (bSim) bSim.classList.toggle("active", state.scriptMode === "simple");
    if (bUth) bUth.classList.toggle("active", state.scriptMode === "uthmani");
    document.body.classList.toggle("script-kolay", state.scriptMode === "simple");

    const bAS = document.getElementById("btnAudioSlow");
    const bNight = document.getElementById("btnMushafNight");
    const zoomLbl = document.getElementById("mushafZoomLabel");
    const mealZoomLbl = document.getElementById("mealZoomLabel");
    const bFsTop = document.getElementById("btnGlobalFullscreen");
    if (bFsTop) {
      bFsTop.classList.toggle("hidden", currentTab !== "mushaf" && currentTab !== "meal");
    }
    const bAudTog = document.getElementById("btnGlobalAudioToggle");
    if (bAS) bAS.classList.toggle("active", Boolean(state.audioSlow));
    if (bNight) {
      bNight.classList.toggle("active", state.theme === "dark");
      bNight.innerHTML = state.theme === "dark" ? `${uiIcon("ico-sun")} Gündüz Modu` : `${uiIcon("ico-moon")} Gece Modu`;
    }
    if (zoomLbl) zoomLbl.textContent = `${Math.round(mScale * 100)}%`;
    if (mealZoomLbl) mealZoomLbl.textContent = `${Math.round(state.fontScale * 100)}%`;
    if (bAudTog) {
      const on = Boolean(state.audioEnabled);
      bAudTog.classList.toggle("active", on);
      bAudTog.innerHTML = on ? `${uiIcon("ico-vol-on")} Ses` : `${uiIcon("ico-vol-off")} Ses`;
      bAudTog.setAttribute("aria-pressed", on ? "true" : "false");
    }
    const bFsAud = document.getElementById("btnFsAudioToggle");
    if (bFsAud) {
      const on = Boolean(state.audioEnabled);
      bFsAud.classList.toggle("active", on);
      bFsAud.innerHTML = on ? uiIcon("ico-vol-on") : uiIcon("ico-vol-off");
      bFsAud.setAttribute("aria-pressed", on ? "true" : "false");
    }
  }

  // 0. ANA SAYFA (GÜNLÜK MANEVİ KARŞILAMA EKRANI)
  function getGreetingByHour() {
    const h = new Date().getHours();
    if (h >= 5 && h < 12) return "Hayırlı Sabahlar";
    if (h >= 12 && h < 18) return "Hayırlı Günler";
    if (h >= 18 && h < 22) return "Hayırlı Akşamlar";
    return "Hayırlı Geceler";
  }

  function formatHijriDateTR(dateObj) {
    // Android WebView ICU farklılıklarına (ör. "MÖ Temmuz") hiç bağlı kalmayan saf matematiksel Hicrî takvim hesabı
    const HIJRI_MONTHS = [
      "Muharrem", "Safer", "Rebîülevvel", "Rebîülâhir",
      "Cemâziyelevvel", "Cemâziyelâhir", "Receb", "Şaban",
      "Ramazan", "Şevval", "Zilkade", "Zilhicce"
    ];
    const gY = dateObj.getFullYear();
    const gM = dateObj.getMonth() + 1;
    const gD = dateObj.getDate();
    const a = Math.floor((14 - gM) / 12);
    const y = gY + 4800 - a;
    const m = gM + 12 * a - 3;
    const jdn = gD + Math.floor((153 * m + 2) / 5) + 365 * y + Math.floor(y / 4) - Math.floor(y / 100) + Math.floor(y / 400) - 32045;
    let l = jdn - 1948440 + 10632;
    const n = Math.floor((l - 1) / 10631);
    l = l - 10631 * n + 354;
    const j = Math.floor((10985 - l) / 5316) * Math.floor((50 * l) / 17719) + Math.floor(l / 5670) * Math.floor((43 * l) / 15238);
    l = l - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) - Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
    const hMonth = Math.floor((24 * l) / 709);
    const hDay = l - Math.floor((709 * hMonth) / 24);
    const hYear = 30 * n + j - 30;
    const mName = HIJRI_MONTHS[Math.max(0, Math.min(11, hMonth - 1))] || "Muharrem";
    return `Hicri ${hDay} ${mName} ${hYear}`;
  }

  function jumpToBookmarkScope(scope) {
    if (scope === "mushaf" && state.mushafBookmark) {
      switchTab("mushaf");
      renderMushafPage(state.mushafBookmark.page || 1);
      setTimeout(() => {
        const el = document.querySelector("#mushafPageBody .mushaf-ayah-span.has-ribbon");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 120);
      return;
    }
    if (scope === "meal" && state.mealBookmark) {
      state.mealOrder = "mushaf";
      saveState();
      populateMealSelect();
      switchTab("meal");
      renderMealSurah(state.mealBookmark.surahId || 1);
      setTimeout(() => {
        const el = document.querySelector("#mealBookBody .meal-row.has-ribbon");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 140);
      return;
    }
    if (scope === "mealNuzul" && state.mealNuzulBookmark) {
      state.mealOrder = "nuzul";
      saveState();
      populateMealSelect();
      switchTab("meal");
      const targetV = state.mealNuzulBookmark.vahiyNo || 1;
      renderMealNuzulStream(targetV, false);
      setTimeout(() => {
        const el = document.querySelector("#mealBookBody .meal-row.has-ribbon");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 140);
      return;
    }
    if (scope === "inis" && state.inisBookmark) {
      switchTab("inis");
      setTimeout(() => {
        const el = document.querySelector(`#nuzulTimeline .timeline-card[data-vno="${state.inisBookmark.no}"]`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 120);
      return;
    }
    if (scope === "hikayeler") {
      switchTab("inis");
      return;
    }
    if (scope === "siyer" && state.siyerBookmark) {
      switchTab("siyer");
      setTimeout(() => {
        const el = document.querySelector(`#siyerGrid .story-card[data-sno="${state.siyerBookmark.no}"]`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 120);
      return;
    }
    switchTab("mushaf");
  }

  function renderAnaSayfa() {
    const now = new Date();
    const dayIdx = getDayOfYear() + now.getFullYear() * 366;

    // 1. Selamlama & Tarihler
    const greetEl = document.getElementById("homeGreeting");
    const miladiEl = document.getElementById("homeMiladiDate");
    const hicriEl = document.getElementById("homeHicriDate");
    if (greetEl) greetEl.textContent = getGreetingByHour();
    if (miladiEl) {
      try {
        miladiEl.textContent = new Intl.DateTimeFormat("tr-TR", {
          day: "numeric", month: "long", year: "numeric", weekday: "long"
        }).format(now);
      } catch {
        miladiEl.textContent = now.toLocaleDateString("tr-TR");
      }
    }
    if (hicriEl) hicriEl.textContent = formatHijriDateTR(now);

    // 2. Kaldığın Yerden Devam Et (Kompakt 5 Kutulu Sabit Izgara)
    const resumeEl = document.getElementById("homeResumeCard");
    if (resumeEl) {
      const slots = [
        {
          scope: "mushaf",
          label: "Mushaf", ico: "ico-book",
          saved: Boolean(state.mushafBookmark),
          ts: state.mushafBookmark ? (state.mushafBookmark.ts || 1) : 0,
          val: state.mushafBookmark ? `Sf. ${state.mushafBookmark.page}` : "Başla",
          fullTitle: state.mushafBookmark ? `Mushaf • Sf. ${state.mushafBookmark.page}` : ""
        },
        {
          scope: "meal",
          label: "Meal", ico: "ico-scroll",
          saved: Boolean(state.mealBookmark),
          ts: state.mealBookmark ? (state.mealBookmark.ts || 1) : 0,
          val: state.mealBookmark
            ? `${state.mealBookmark.name}${state.mealBookmark.ayahNum ? " " + state.mealBookmark.ayahNum : ""}`
            : "Başla",
          fullTitle: state.mealBookmark
            ? `Meal • ${state.mealBookmark.name}${state.mealBookmark.ayahNum ? " " + state.mealBookmark.ayahNum + ". Ayet" : ""}`
            : ""
        },
        {
          scope: "mealNuzul",
          label: "Meal İniş", ico: "ico-clock",
          saved: Boolean(state.mealNuzulBookmark),
          ts: state.mealNuzulBookmark ? (state.mealNuzulBookmark.ts || 1) : 0,
          val: state.mealNuzulBookmark ? `#${state.mealNuzulBookmark.vahiyNo || 1} ${state.mealNuzulBookmark.name}` : "Başla",
          fullTitle: state.mealNuzulBookmark ? `Meal (İniş) • #${state.mealNuzulBookmark.vahiyNo || 1} ${state.mealNuzulBookmark.name}` : ""
        },
        {
          scope: "inis",
          label: "İniş", ico: "ico-clock",
          saved: Boolean(state.inisBookmark),
          ts: state.inisBookmark ? (state.inisBookmark.ts || 1) : 0,
          val: state.inisBookmark ? `#${state.inisBookmark.no}` : "Başla",
          fullTitle: state.inisBookmark ? `İniş Sırası • #${state.inisBookmark.no} ${state.inisBookmark.label || ""}` : ""
        },
        {
          scope: "siyer",
          label: "Siyer", ico: "ico-map",
          saved: Boolean(state.siyerBookmark),
          ts: state.siyerBookmark ? (state.siyerBookmark.ts || 1) : 0,
          val: state.siyerBookmark ? `#${state.siyerBookmark.no}` : "Başla",
          fullTitle: state.siyerBookmark ? `Siyer • #${state.siyerBookmark.no} ${state.siyerBookmark.label || ""}` : ""
        }
      ];

      const savedSlots = slots.filter((x) => x.saved).sort((a, b) => b.ts - a.ts);
      const latest = savedSlots[0] || null;

      resumeEl.innerHTML = `
        <div class="home-resume-top">
          <div class="home-resume-top-title">
            ${uiIcon("ico-bookmark")}
            <span>${latest ? escapeHtml(latest.fullTitle) : "Kaldığın Yerler"}</span>
          </div>
          <button class="btn btn-primary" type="button" data-resume-scope="${latest ? latest.scope : "mushaf"}">${latest ? "Devam Et →" : "Başla →"}</button>
        </div>
        <div class="home-resume-grid-5">
          ${slots.map((s) => `
            <button class="home-resume-box ${s.saved ? "has-saved" : ""} ${latest && latest.scope === s.scope ? "is-latest" : ""}" type="button" data-resume-scope="${s.scope}" title="${escapeHtml(s.fullTitle || s.label)}">
              <span class="hrb-label">${uiIcon(s.ico)} ${escapeHtml(s.label)}</span>
              <span class="hrb-val">${escapeHtml(s.val)}</span>
            </button>
          `).join("")}
        </div>
      `;

      resumeEl.querySelectorAll("[data-resume-scope]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const sc = btn.dataset.resumeScope;
          if (sc === "mushaf" && !state.mushafBookmark) { switchTab("mushaf"); return; }
          if (sc === "meal" && !state.mealBookmark) { state.mealOrder = "mushaf"; switchTab("meal"); return; }
          if (sc === "mealNuzul" && !state.mealNuzulBookmark) { state.mealOrder = "nuzul"; switchTab("meal"); return; }
          if (sc === "inis" && !state.inisBookmark) { switchTab("inis"); return; }
          if (sc === "siyer" && !state.siyerBookmark) { switchTab("siyer"); return; }
          jumpToBookmarkScope(sc);
        });
      });
    }

    // 3. Günün Ayeti
    const ayahEl = document.getElementById("homeAyahCard");
    if (ayahEl && HOME_DATA.gununAyetleri.length) {
      const [sId, aNo, tema] = HOME_DATA.gununAyetleri[dayIdx % HOME_DATA.gununAyetleri.length];
      const surah = surahById.get(sId);
      const ayah = surah && surah.ayahs ? surah.ayahs[aNo - 1] : null;
      if (surah && ayah) {
        const arText = getAyahArabicText(ayah);
        const meal = getAyahMealText(sId, ayah);
        const pageNo = ayah[5] || 1;
        ayahEl.innerHTML = `
          <div class="home-card-head">
            <span class="home-card-tag">${uiIcon("ico-book")} Günün Ayeti</span>
            <span class="home-card-sub">${escapeHtml(tema)} • ${escapeHtml(surah.name)} ${sId}:${aNo}</span>
          </div>
          <div class="home-ayah-ar">${escapeHtml(arText)}</div>
          <p class="home-ayah-meal">“${escapeHtml(meal)}”</p>
          <div class="home-card-head" style="margin-bottom:0;">
            <span class="home-source-line">${escapeHtml(surah.name)} Suresi, ${aNo}. Ayet • ${surah.period} • Sayfa ${pageNo}</span>
            <button class="btn btn-soft" type="button" id="btnHomeOpenAyah">Mushafta Aç →</button>
          </div>
        `;
        const openBtn = document.getElementById("btnHomeOpenAyah");
        if (openBtn) {
          openBtn.addEventListener("click", () => {
            switchTab("mushaf");
            renderMushafPage(pageNo);
          });
        }
      }
    }

    // 4. Günün Sahîh Hadis-i Şerifi (Sahîh-i Buhârî, Sahîh-i Müslim, Riyâzü's-Sâlihîn)
    const hadithEl = document.getElementById("homeHadithCard");
    if (hadithEl && HOME_DATA.hadisler.length) {
      const h = HOME_DATA.hadisler[dayIdx % HOME_DATA.hadisler.length];
      hadithEl.innerHTML = `
        <div class="home-card-head">
          <span class="home-card-tag">${uiIcon("ico-feather")} Günün Hadisi</span>
          <span class="home-card-sub">${escapeHtml(h.konu)}</span>
        </div>
        <p class="home-hadith-quote">“${escapeHtml(h.metin)}”</p>
        <div class="home-hadith-badge">— ${escapeHtml(h.kaynak)}</div>
      `;
    }

    // 4.5 Günün Takvim Yaprağı (Arka Yüz Yazısı)
    const takvimEl = document.getElementById("homeTakvimCard");
    const takvimList = Array.isArray(window.TAKVIM_YAPRAGI_DATA) ? window.TAKVIM_YAPRAGI_DATA : [];
    if (takvimEl && takvimList.length) {
      const t = takvimList[dayIdx % takvimList.length];
      const miladiTxt = miladiEl ? miladiEl.textContent : "";
      const hicriTxt = hicriEl ? hicriEl.textContent : "";
      const paras = Array.isArray(t.yazi) ? t.yazi : [String(t.yazi || "")];
      takvimEl.innerHTML = `
        <div class="home-card-head">
          <span class="home-card-tag">${uiIcon("ico-calendar")} Takvim Yaprağı</span>
          <span class="home-card-sub">${escapeHtml(t.kategori || "Günün Yazısı")}</span>
        </div>
        <div class="takvim-leaf-meta">
          <span>${escapeHtml(miladiTxt)}</span>
          <span>${escapeHtml(hicriTxt)}</span>
        </div>
        <h4 class="takvim-leaf-title">${escapeHtml(t.baslik)}</h4>
        <div class="takvim-leaf-body">${paras.map((p) => `<p>${escapeHtml(p)}</p>`).join("")}</div>
        ${t.soz ? `<div class="takvim-leaf-soz">${escapeHtml(t.soz)}</div>` : ""}
      `;
    }

    // 5. Günün Esmâü'l-Hüsnâ'sı & Kur'an Duası
    const esmaEl = document.getElementById("homeEsmaCard");
    if (esmaEl && HOME_DATA.esma.length) {
      const eIdx = dayIdx % HOME_DATA.esma.length;
      const e = HOME_DATA.esma[eIdx];
      esmaEl.innerHTML = `
        <div class="home-card-head">
          <span class="home-card-tag">${uiIcon("ico-spark")} Günün Esmâsı</span>
          <span class="home-card-sub">${eIdx + 1} / 99</span>
        </div>
        <div class="home-esma-ar">${escapeHtml(e.ar)}</div>
        <div class="home-esma-name">${escapeHtml(e.ad)}</div>
        <p class="home-esma-meaning">${escapeHtml(e.anlam)}</p>
      `;
    }

    const duaEl = document.getElementById("homeDuaCard");
    if (duaEl && HOME_DATA.dualar.length) {
      const d = HOME_DATA.dualar[dayIdx % HOME_DATA.dualar.length];
      duaEl.innerHTML = `
        <div class="home-card-head">
          <span class="home-card-tag">${uiIcon("ico-feather")} Kur'an Duası</span>
          <span class="home-card-sub">${escapeHtml(d.kaynak)}</span>
        </div>
        <div class="home-dua-ar">${escapeHtml(d.ar)}</div>
        <p class="home-dua-read">${escapeHtml(d.okunus)}</p>
        <p class="home-dua-meal">“${escapeHtml(d.meal)}”</p>
      `;
    }

    // 6. Günün Siyer & Nüzûl Hatırlatması
    const siyerEl = document.getElementById("homeSiyerCard");
    if (siyerEl && SIYER.events && SIYER.events.length) {
      const ev = SIYER.events[dayIdx % SIYER.events.length];
      const firstPara = Array.isArray(ev.anlatim) ? (ev.anlatim[0] || "") : String(ev.anlatim || "");
      const snippet = firstPara.length > 165 ? firstPara.slice(0, 165).trim() + "…" : firstPara;
      siyerEl.innerHTML = `
        <div class="home-card-head">
          <span class="home-card-tag">${uiIcon("ico-map")} Siyer Notu</span>
          <span class="home-card-sub">#${ev.no} • ${escapeHtml(ev.tarih)}</span>
        </div>
        <h4 class="home-spotlight-title">${escapeHtml(ev.baslik)}</h4>
        <p class="home-spotlight-desc">${escapeHtml(snippet)}</p>
        <button class="btn btn-outline" type="button" id="btnHomeGoSiyer">Siyerde Oku →</button>
      `;
      const sBtn = document.getElementById("btnHomeGoSiyer");
      if (sBtn) {
        sBtn.addEventListener("click", () => {
          switchTab("siyer");
          setSiyerSubtab("harita");
          setTimeout(() => {
            const card = document.querySelector(`#siyerGrid .story-card[data-sno="${ev.no}"]`);
            if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 120);
        });
      }
    }

    const hikayeEl = document.getElementById("homeHikayeCard");
    if (hikayeEl && NUZUL.ayahStories && NUZUL.ayahStories.length) {
      const st = NUZUL.ayahStories[dayIdx % NUZUL.ayahStories.length];
      const firstPara = Array.isArray(st.olay) ? (st.olay[0] || "") : String(st.olay || "");
      const snippet = firstPara.length > 165 ? firstPara.slice(0, 165).trim() + "…" : firstPara;
      hikayeEl.innerHTML = `
        <div class="home-card-head">
          <span class="home-card-tag">${uiIcon("ico-clock")} Nüzûl Notu</span>
          <span class="home-card-sub">#${st.kronolojiNo || 1} • ${escapeHtml(st.tarih || "")}</span>
        </div>
        <h4 class="home-spotlight-title">${escapeHtml(st.baslik)}</h4>
        <p class="home-spotlight-desc">${escapeHtml(snippet)}</p>
        <button class="btn btn-outline" type="button" id="btnHomeGoHikaye">Hikayeyi Aç →</button>
      `;
      const hBtn = document.getElementById("btnHomeGoHikaye");
      if (hBtn) {
        hBtn.addEventListener("click", () => {
          switchTab("hikayeler");
          setTimeout(() => {
            const card = document.querySelector(`#storiesGrid .story-card[data-kno="${st.kronolojiNo || 1}"]`);
            if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
          }, 120);
        });
      }
    }
  }

  const renderedTabs = { anasayfa: false, mushaf: false, meal: false, inis: false, hikayeler: false, siyer: false };

  // Sekme Değiştirme (Tembel / Lazy Yükleme ile Anında Açılış)
  function switchTab(tabName) {
    currentTab = tabName;
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    const target = document.getElementById(`view-${tabName}`);
    if (target) target.classList.add("active");

    document.querySelectorAll(".nav-tab, .bnav-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });

    const gBar = document.getElementById("globalRibbonBar");
    if (gBar) {
      gBar.classList.toggle("hidden", tabName === "anasayfa" || tabName === "okuma");
    }
    const bFsTop = document.getElementById("btnGlobalFullscreen");
    if (bFsTop) {
      bFsTop.classList.toggle("hidden", currentTab !== "mushaf" && currentTab !== "meal");
    }
    const bAudTog = document.getElementById("btnGlobalAudioToggle");
    if (bAudTog) {
      const showAudioBtn = tabName === "mushaf" || (tabName === "meal" && state.mealOrder !== "nuzul") || tabName === "hikayeler" || tabName === "okuma";
      bAudTog.classList.toggle("hidden", !showAudioBtn);
    }
    const bFsAud = document.getElementById("btnFsAudioToggle");
    if (bFsAud) {
      bFsAud.classList.toggle("hidden", tabName === "meal" && state.mealOrder === "nuzul");
    }
    if (tabName !== "meal" && window.stopMealTts) window.stopMealTts();

    if (tabName === "anasayfa") { renderAnaSayfa(); renderedTabs.anasayfa = true; }
    if (tabName === "gunluk") renderDailyView();
    if (tabName === "mushaf") {
      if (!renderedTabs.mushaf) {
        initMushafControls();
        const p0 = (state.mushafBookmark && state.mushafBookmark.page) ? state.mushafBookmark.page : (state.mushafPage || 1);
        renderMushafPage(p0);
        renderedTabs.mushaf = true;
      } else {
        renderMushafPage(state.mushafPage || 1);
      }
    }
    if (tabName === "meal") {
      if (!renderedTabs.meal) {
        initMealTab();
        const s0 = (state.mealBookmark && state.mealBookmark.surahId) ? state.mealBookmark.surahId : (state.mealSurah || 1);
        renderMealSurah(s0);
        renderedTabs.meal = true;
      } else {
        renderMealSurah(state.mealSurah || 1);
      }
    }
    if (tabName === "inis" && !renderedTabs.inis) {
      renderNuzulTimeline();
      renderedTabs.inis = true;
    }
    if (tabName === "hikayeler" && !renderedTabs.hikayeler) {
      renderStoriesGrid();
      renderedTabs.hikayeler = true;
    }
    if (tabName === "siyer" && !renderedTabs.siyer) {
      renderSiyerMap();
      renderSiyerGrid();
      renderSiyerExtras();
      renderedTabs.siyer = true;
    }
    if (tabName === "arama") updateSavedCounters();
    updateGlobalRibbonUI();
    if (window.updateSideFastScroller) window.updateSideFastScroller();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // 1.5 MUSHAF (604 SAYFA SADECE ARAPÇA KUR'AN)
  function initMushafControls() {
    const juzSel = document.getElementById("mushafJuzSelect");
    if (juzSel && !juzSel.options.length) {
      for (let j = 1; j <= 30; j++) {
        const opt = document.createElement("option");
        opt.value = String(j);
        opt.textContent = `${j}. Cüz (Sf. ${juzStartPage.get(j) || 1})`;
        juzSel.appendChild(opt);
      }
    }
    renderMushafFihrist();
    renderSecdeDrawer();
  }

  function renderSecdeDrawer() {
    const grid = document.getElementById("mushafSecdeGrid");
    if (!grid) return;
    grid.innerHTML = SECDE_LIST.map((item, idx) => {
      const s = surahById.get(item.surah);
      const a = s ? s.ayahs[item.ayah - 1] : null;
      const pNo = a ? (a[5] || 1) : 1;
      return `
        <button class="fihrist-item" type="button" data-page="${pNo}">
          <span><strong>${idx + 1}.</strong> ${escapeHtml(s ? s.name : "")} ${item.ayah}. Ayet</span>
          <span class="surah-meta-mini">Sf. ${pNo}</span>
        </button>
      `;
    }).join("");
    grid.querySelectorAll(".fihrist-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderMushafPage(Number(btn.dataset.page));
        document.getElementById("mushafSecdeDrawer").classList.add("hidden");
      });
    });
  }

  // 1.8 SADECE MEAL (TÜRKÇE KUR'AN OKUMA — MUSHAF veya KESİNTİSİZ İNİŞ SIRALI VAHİY AKIŞI)
  let mealNuzulLoadedCount = 12;
  let mealNuzulActiveNo = 1;

  function getMealOrderedSurahs() {
    if (state.mealOrder === "nuzul") {
      return QURAN.slice().sort((a, b) => (a.nuzul || 999) - (b.nuzul || 999));
    }
    return QURAN.slice().sort((a, b) => a.id - b.id);
  }

  function populateMealSelect() {
    const sel = document.getElementById("mealSurahSelect");
    if (!sel) return;
    sel.innerHTML = "";
    if (state.mealOrder === "nuzul" && VAHIY.length) {
      VAHIY.forEach((v) => {
        const s = surahById.get(v.surah);
        const rLbl = v.from === v.to ? `${v.from}` : `${v.from}–${v.to}`;
        const opt = document.createElement("option");
        opt.value = String(v.no);
        opt.textContent = `#${v.no} • ${s ? s.name : ""} (${rLbl}. Ayet)`;
        sel.appendChild(opt);
      });
      sel.value = String(mealNuzulActiveNo || 1);
    } else {
      QURAN.forEach((s) => {
        const opt = document.createElement("option");
        opt.value = String(s.id);
        opt.textContent = `${s.id}. ${s.name} Suresi (${s.count} ayet)`;
        sel.appendChild(opt);
      });
      sel.value = String(state.mealSurah || 1);
    }
    document.querySelectorAll("#mealOrderBar .chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.mealOrder === (state.mealOrder || "mushaf"));
    });
    const srcSel = document.getElementById("mealSourceSelect");
    if (srcSel) srcSel.value = state.mealSource || "elmalili";
    if (state.mealOrder === "nuzul" && window.stopMealTts) window.stopMealTts();
    if (currentTab === "meal") {
      const bAud = document.getElementById("btnGlobalAudioToggle");
      if (bAud) bAud.classList.toggle("hidden", state.mealOrder === "nuzul");
      const bFsAud = document.getElementById("btnFsAudioToggle");
      if (bFsAud) bFsAud.classList.toggle("hidden", state.mealOrder === "nuzul");
    }
  }

  function buildMealVahiyChunkHtml(v) {
    const surah = surahById.get(v.surah);
    if (!surah) return "";
    const rangeLbl = v.from === v.to ? `${v.from}. Ayet` : `${v.from}–${v.to}. Ayetler`;
    const slice = surah.ayahs.filter((a) => a[0] >= v.from && a[0] <= v.to);
    const nb = state.mealNuzulBookmark;
    const savedS = nb ? nb.surahId : 0;
    const savedA = nb ? (nb.ayahNum || 0) : 0;

    const headerHtml = `
      <div class="meal-vahiy-divider" data-vno="${v.no}" data-vlabel="#${v.no} ${escapeHtml(surah.name)} (${rangeLbl})">
        <span>#${v.no} • ${escapeHtml(surah.name)} Suresi (${rangeLbl})</span>
        <small>${escapeHtml(v.period || surah.period || "")}${v.yer ? " • " + escapeHtml(v.yer) : ""}</small>
      </div>
    `;
    const rowsHtml = slice
      .map((a) => {
        const aNum = a[0];
        const meal = getAyahMealText(surah.id, a);
        const secde = isSecdeAyah(surah.id, aNum);
        const hasRibbon = savedS === surah.id && savedA === aNum;
        return `
          <div class="meal-row ${secde ? "is-secde" : ""} ${hasRibbon ? "has-ribbon" : ""}" data-s="${surah.id}" data-a="${aNum}" data-vno="${v.no}">
            ${hasRibbon ? `<span class="ribbon-marker-tag" title="Basılı tut: Kaldır">${uiIcon("ico-bookmark")}</span>` : ""}
            <span class="meal-row-num">${aNum}.</span>
            <span>${escapeHtml(meal)}</span>
            ${secde ? ` <span class="pill pill-gold" style="margin-left:6px;">Tilavet Secdesi</span>` : ""}
          </div>
        `;
      })
      .join("");
    return headerHtml + rowsHtml;
  }

  function renderMealNuzulStream(targetVahiyNo = null, appendOnly = false) {
    const bodyEl = document.getElementById("mealBookBody");
    const headEl = document.getElementById("mealBookHeader");
    const prevBtn = document.getElementById("btnMealPrev");
    const nextBtn = document.getElementById("btnMealNext");
    const footerCounter = document.getElementById("mealFooterCounter");
    const mTitle = document.getElementById("mealCompactTitle");
    const mSub = document.getElementById("mealCompactSub");
    if (!bodyEl || !VAHIY.length) return;

    const total = VAHIY.length;
    if (targetVahiyNo) {
      mealNuzulActiveNo = Math.max(1, Math.min(total, Number(targetVahiyNo) || 1));
      if (mealNuzulActiveNo + 6 > mealNuzulLoadedCount) {
        mealNuzulLoadedCount = Math.min(total, mealNuzulActiveNo + 8);
      }
    }

    if (!appendOnly) {
      if (headEl) {
        headEl.innerHTML = `
          <h3>İniş Sırasına Göre Kur'an Meali (Ayet Ayet Vahiy Akışı)</h3>
          <p>Alak 1–5'ten başlayarak ${total} vahiy adımı</p>
        `;
      }
      const sliceBlocks = VAHIY.slice(0, mealNuzulLoadedCount);
      bodyEl.innerHTML = sliceBlocks.map(buildMealVahiyChunkHtml).join("") +
        (mealNuzulLoadedCount < total
          ? `<div class="meal-nuzul-more-wrap" id="mealNuzulMoreWrap"><button class="btn btn-outline" type="button" id="btnMealLoadMore">Devamını Yükle (${mealNuzulLoadedCount} / ${total} Vahiy) ↓</button></div>`
          : `<div class="meal-nuzul-more-wrap"><span class="surah-meta-mini">✦ Tüm ${total} Vahiy Adımı (6.236 Ayet) tamamlandı</span></div>`);
    } else {
      const oldWrap = document.getElementById("mealNuzulMoreWrap");
      if (oldWrap) oldWrap.remove();
      const prevCount = Math.max(0, mealNuzulLoadedCount - 12);
      const nextBlocks = VAHIY.slice(prevCount, mealNuzulLoadedCount);
      bodyEl.insertAdjacentHTML(
        "beforeend",
        nextBlocks.map(buildMealVahiyChunkHtml).join("") +
        (mealNuzulLoadedCount < total
          ? `<div class="meal-nuzul-more-wrap" id="mealNuzulMoreWrap"><button class="btn btn-outline" type="button" id="btnMealLoadMore">Devamını Yükle (${mealNuzulLoadedCount} / ${total} Vahiy) ↓</button></div>`
          : `<div class="meal-nuzul-more-wrap"><span class="surah-meta-mini">✦ Tüm ${total} Vahiy Adımı (6.236 Ayet) tamamlandı</span></div>`)
      );
    }

    const loadMoreBtn = document.getElementById("btnMealLoadMore");
    if (loadMoreBtn) {
      loadMoreBtn.addEventListener("click", () => {
        mealNuzulLoadedCount = Math.min(total, mealNuzulLoadedCount + 12);
        renderMealNuzulStream(null, true);
      });
    }

    const curV = VAHIY[mealNuzulActiveNo - 1] || VAHIY[0];
    const curS = curV ? surahById.get(curV.surah) : null;
    if (mTitle) mTitle.textContent = `İniş Sıralı Meal — #${mealNuzulActiveNo} ${curS ? curS.name : ""}`;
    if (mSub) mSub.textContent = `Ayet Ayet Vahiy Akışı • ${mealNuzulLoadedCount} / ${total} Bölüm Yüklü`;
    if (footerCounter) footerCounter.textContent = `İniş Akışı (${mealNuzulLoadedCount} / ${total})`;
    if (prevBtn) prevBtn.classList.add("hidden");
    if (nextBtn) nextBtn.classList.add("hidden");
    const sel = document.getElementById("mealSurahSelect");
    if (sel) sel.value = String(mealNuzulActiveNo);
    updateMealBookmarkStrip();
    if (window.updateGlobalRibbonUI) window.updateGlobalRibbonUI();

    if (targetVahiyNo) {
      requestAnimationFrame(() => {
        const divEl = bodyEl.querySelector(`.meal-vahiy-divider[data-vno="${mealNuzulActiveNo}"]`);
        if (divEl) divEl.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

  function initMealTab() {
    populateMealSelect();
    updateMealBookmarkStrip();
  }

  function updateMealBookmarkStrip() {
    const strip = document.getElementById("mealBookmarkStrip");
    const btnGo = document.getElementById("btnMealGoBookmark");
    const btnGoRibbon = document.getElementById("btnMealGoRibbon");
    const activeBm = state.mealOrder === "nuzul" ? state.mealNuzulBookmark : state.mealBookmark;
    const modeTag = state.mealOrder === "nuzul" ? "İniş Sıralı Meal" : "Mushaf Sıralı Meal";
    if (activeBm) {
      const aPart = activeBm.ayahNum ? ` • ${activeBm.ayahNum}. Ayet` : "";
      if (strip) strip.textContent = `Kayıtlı ${modeTag} Ayracı: ${activeBm.name}${aPart}`;
      if (btnGo) btnGo.textContent = `Kaldığım Yer (${activeBm.name})`;
      if (btnGoRibbon) btnGoRibbon.textContent = `Kaldığım Yer (${activeBm.name}${aPart})`;
    } else {
      if (strip) strip.textContent = `Henüz ${modeTag} ayracı yok. Yukarıdaki simgesini bir satıra sürükle.`;
      if (btnGo) btnGo.textContent = "Kaldığım Yere Git";
      if (btnGoRibbon) btnGoRibbon.textContent = "Kaldığım Yere Git";
    }
  }

  function renderMealSurah(surahId) {
    if (state.mealOrder === "nuzul") {
      renderMealNuzulStream(null, false);
      return;
    }
    const id = Math.max(1, Math.min(114, Number(surahId) || 1));
    const surah = surahById.get(id);
    if (!surah) return;
    state.mealSurah = id;
    saveState();

    const prevBtn = document.getElementById("btnMealPrev");
    const nextBtn = document.getElementById("btnMealNext");
    if (prevBtn) prevBtn.classList.remove("hidden");
    if (nextBtn) nextBtn.classList.remove("hidden");

    const ordered = getMealOrderedSurahs();
    const posIdx = Math.max(0, ordered.findIndex((x) => x.id === id));
    const isNuzul = state.mealOrder === "nuzul";
    const sel = document.getElementById("mealSurahSelect");
    if (sel) sel.value = String(id);
    document.getElementById("mealFooterCounter").textContent = isNuzul ? `İniş ${posIdx + 1} / 114` : `${id} / 114`;
    const mTitle = document.getElementById("mealCompactTitle");
    const mSub = document.getElementById("mealCompactSub");
    if (mTitle) {
      mTitle.textContent = isNuzul
        ? `Kur'an Meali — İniş #${posIdx + 1} ${surah.name} Suresi`
        : `Kur'an Meali — ${id}. ${surah.name} Suresi`;
    }
    if (mSub) {
      mSub.textContent = `${surah.count} Ayet • ${id} / 114`;
    }

    document.getElementById("mealBookHeader").innerHTML = `
      <h3>${id}. ${escapeHtml(surah.name)} Suresi</h3>
      <p>${escapeHtml(surah.meaning)} • ${surah.period} • ${surah.count} Ayet • İniş Sırası: ${surah.nuzul}. Sure</p>
      ${id !== 1 && id !== 9 ? `<p style="margin-top:8px; font-style:italic;">Rahmân ve Rahîm olan Allah'ın adıyla</p>` : ""}
    `;

    const savedMealAyah = (state.mealBookmark && state.mealBookmark.surahId === id)
      ? (state.mealBookmark.ayahNum || 0)
      : 0;

    document.getElementById("mealBookBody").innerHTML = surah.ayahs
      .map((a) => {
        const aNum = a[0];
        const meal = getAyahMealText(id, a);
        const secde = isSecdeAyah(id, aNum);
        const hasRibbon = savedMealAyah === aNum;
        return `
          <div class="meal-row ${secde ? "is-secde" : ""} ${hasRibbon ? "has-ribbon" : ""}" data-s="${id}" data-a="${aNum}">
            ${hasRibbon ? `<span class="ribbon-marker-tag" title="Kaldığın yer">${uiIcon("ico-bookmark")}</span>` : ""}
            <span class="meal-row-num">${aNum}.</span>
            <span>${escapeHtml(meal)}</span>
            ${secde ? ` <span class="pill pill-gold" style="margin-left:6px;">Tilavet Secdesi</span>` : ""}
          </div>
        `;
      })
      .join("");

    document.getElementById("btnMealPrev").disabled = posIdx <= 0;
    document.getElementById("btnMealNext").disabled = posIdx >= ordered.length - 1;
    updateMealBookmarkStrip();
    if (window.updateGlobalRibbonUI) window.updateGlobalRibbonUI();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderMushafFihrist() {
    const grid = document.getElementById("mushafFihristGrid");
    const input = document.getElementById("fihristSearchInput");
    if (!grid) return;
    const q = normTR(input ? input.value.trim() : "");
    const list = QURAN.filter((s) => {
      if (!q) return true;
      return normTR(s.name).includes(q) || String(s.id) === q || normTR(s.meaning).includes(q);
    });
    grid.innerHTML = list
      .map(
        (s) => `
      <button class="fihrist-item" type="button" data-page="${s.startPage || 1}">
        <span><strong>${s.id}.</strong> ${escapeHtml(s.name)}</span>
        <span class="surah-meta-mini">Sf. ${s.startPage || 1}</span>
      </button>
    `
      )
      .join("");
    grid.querySelectorAll(".fihrist-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderMushafPage(Number(btn.dataset.page));
        document.getElementById("mushafFihristDrawer").classList.add("hidden");
      });
    });
  }

  function updateMushafBookmarkStrip() {
    const strip = document.getElementById("mushafBookmarkStrip");
    const btnGo = document.getElementById("btnMushafGoBookmark");
    const btnGoRibbon = document.getElementById("btnMushafGoRibbon");
    if (state.mushafBookmark) {
      const aInfo = state.mushafBookmark.ayahKey ? ` (${state.mushafBookmark.ayahKey})` : "";
      if (strip) strip.textContent = `Kayıtlı Ayraç: Sayfa ${state.mushafBookmark.page}${aInfo} — ${state.mushafBookmark.label}`;
      if (btnGo) btnGo.textContent = `Kaldığım Sayfa (${state.mushafBookmark.page})`;
      if (btnGoRibbon) btnGoRibbon.textContent = `Kaldığım Yer (Sf. ${state.mushafBookmark.page}${aInfo})`;
    } else {
      if (strip) strip.textContent = "Yukarıdaki kırmızı ayracı tutup istediğin ayetin başına sürükle.";
      if (btnGo) btnGo.textContent = "Kaldığım Sayfaya Git";
      if (btnGoRibbon) btnGoRibbon.textContent = "Kaldığım Yere Git";
    }
  }

  function renderMushafPage(pageNum, animDir = "") {
    const prevPage = state.mushafPage || 0;
    const p = Math.max(1, Math.min(604, Number(pageNum) || 1));
    state.mushafPage = p;
    saveState();

    if (animDir === "next" || animDir === "prev") {
      const frameEl = document.querySelector("#view-mushaf .mushaf-page-frame");
      if (frameEl) {
        frameEl.classList.remove("page-turn-next", "page-turn-prev");
        void frameEl.offsetWidth;
        frameEl.classList.add(animDir === "next" ? "page-turn-next" : "page-turn-prev");
      }
    }

    const items = pagesMap.get(p) || [];
    const pageInput = document.getElementById("mushafPageInput");
    if (pageInput) pageInput.value = String(p);

    const surahNames = [...new Set(items.map((x) => `${x.surah.name} Suresi`))];
    const juzNo = items.length ? (items[0].ayah[6] || 1) : 1;

    document.getElementById("mushafMetaSurah").textContent = `${surahNames.join(" • ") || "Kur'an-ı Kerim"} • ${juzNo}. Cüz`;
    document.getElementById("mushafMetaPage").textContent = `Kur'an-ı Kerim — ${p} / 604`;
    document.getElementById("mushafMetaJuz").textContent = `${juzNo}. Cüz`;
    document.getElementById("mushafFooterPage").textContent = `${p} / 604`;

    const juzSel = document.getElementById("mushafJuzSelect");
    if (juzSel) juzSel.value = String(juzNo);

    const body = document.getElementById("mushafPageBody");
    let html = "";
    let flowOpen = false;

    items.forEach(({ surah, ayah }) => {
      const aNum = ayah[0];
      if (aNum === 1) {
        if (flowOpen) {
          html += `</div>`;
          flowOpen = false;
        }
        html += `
          <div class="mushaf-surah-header">
            <strong>${escapeHtml(surah.arName)}</strong>
            <small>${escapeHtml(surah.name)} Suresi • ${surah.period} • ${surah.count} Ayet</small>
          </div>
        `;
        if (surah.id !== 1 && surah.id !== 9) {
          html += `<div class="mushaf-bismillah">بِسْمِ <span class="lafzatullah">اللَّهِ</span> الرَّحْمَٰنِ الرَّحِيمِ</div>`;
        }
      }
      if (!flowOpen) {
        html += `<div class="mushaf-text-flow">`;
        flowOpen = true;
      }
      const aKey = `${surah.id}:${aNum}`;
      const hasRibbon = Boolean(state.mushafBookmark && state.mushafBookmark.page === p && state.mushafBookmark.ayahKey === aKey);
      const secdeCls = isSecdeAyah(surah.id, aNum) ? " is-secde" : "";
      const ribbonCls = hasRibbon ? " has-ribbon" : "";
      const ribbonHtml = hasRibbon ? `<span class="ribbon-marker-tag" title="Kaldığın yer">${uiIcon("ico-bookmark")}</span>` : "";
      html += `<span class="mushaf-ayah-span${secdeCls}${ribbonCls}" data-s="${surah.id}" data-a="${aNum}" data-g="${ayah[7] || 0}">${ribbonHtml}${formatArabicMushaf(getAyahArabicText(ayah), aNum, surah.id, ayah[7] || 0)}</span> `;
    });
    if (flowOpen) html += `</div>`;

    body.innerHTML = html;
    updateMushafBookmarkStrip();
    if (window.updateGlobalRibbonUI) window.updateGlobalRibbonUI();

    const prevBtn = document.getElementById("btnMushafPrev");
    const nextBtn = document.getElementById("btnMushafNext");
    if (prevBtn) prevBtn.disabled = p <= 1;
    if (nextBtn) nextBtn.disabled = p >= 604;
    if (animDir === "next" || animDir === "prev" || prevPage !== p) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  // 1. GÜNLÜK ÖĞRENME
  function renderDailyView() {
    const plan = NUZUL.dailyPlan;
    if (!plan.length) return;

    const baseIdx = (getDayOfYear() - 1) % plan.length;
    const idx = ((baseIdx + dailyPlanOffset) % plan.length + plan.length) % plan.length;
    const item = plan[idx];
    const surah = surahById.get(item.surah);
    if (!surah) return;
    const ayahTuple = surah.ayahs[item.ayah - 1] || surah.ayahs[0];
    const [aNum, aAr, aTrRead, aMeal] = ayahTuple;

    const todayKey = getTodayKey();
    const isToday = dailyPlanOffset === 0;
    const isDoneToday = Boolean(state.dailyDone[todayKey]);

    document.getElementById("dailyDateLabel").textContent = isToday
      ? "Bugünün Dersi"
      : `${idx + 1}. Gün Dersi`;
    document.getElementById("dailyTitle").textContent = item.baslik;
    document.getElementById("streakCount").textContent = String(calcStreak());
    document.getElementById("dailyIndexLabel").textContent = `${idx + 1} / ${plan.length}`;

    document.getElementById("dailyVerseBox").innerHTML = `
      <div class="verse-ref-line">
        <span class="pill pill-emerald">${escapeHtml(surah.name)} Suresi • ${aNum}. Ayet</span>
        <span class="pill pill-gold">İniş Sırası: ${surah.nuzul}. Sure (${surah.period})</span>
      </div>
      <div class="ar-text">${formatArabicMushaf(getAyahArabicText(ayahTuple), aNum, surah.id, ayahTuple[7] || 0)}</div>
      <div class="tr-read">${escapeHtml(aTrRead)}</div>
      <div class="tr-meal">${escapeHtml(aMeal)}</div>
    `;

    const specificStory = findAyahStory(surah.id, aNum);
    const surahStory = NUZUL.surahStories[surah.id];
    const storyHtml = specificStory
      ? `<h3>İniş Hikayesi (Esbâbü'n-Nüzûl): ${escapeHtml(specificStory.baslik)}</h3>
         ${renderParagraphs(specificStory.olay)}
         ${renderSourcesBox(specificStory.kaynaklar)}`
      : `<h3>Surenin İniş Bağlamı (${escapeHtml(surah.name)})</h3>
         ${renderParagraphs(surahStory ? surahStory.hikaye : "")}
         <p style="margin-top:8px;"><strong>İniş Amacı:</strong> ${escapeHtml(surahStory ? surahStory.amac : "")}</p>
         ${renderSourcesBox(surahStory ? surahStory.kaynaklar : [])}`;
    document.getElementById("dailyStoryBox").innerHTML = storyHtml;

    const btnDone = document.getElementById("btnCompleteDaily");
    if (isToday && isDoneToday) {
      btnDone.textContent = "✓ Bugünün Dersi Tamamlandı";
      btnDone.classList.add("btn-soft");
      btnDone.classList.remove("btn-primary");
    } else {
      btnDone.textContent = isToday ? "Bugünün Dersini Tamamladım" : "Bu Ayeti Öğrendim İşaretle";
      btnDone.classList.add("btn-primary");
      btnDone.classList.remove("btn-soft");
    }

    btnDone.onclick = () => {
      const aKey = `${surah.id}:${aNum}`;
      state.learned[aKey] = true;
      if (isToday) {
        state.dailyDone[todayKey] = true;
      }
      saveState();
      renderDailyView();
      showToast("Harika! Günlük öğrenme kaydedildi.");
    };

    document.getElementById("btnOpenDailySurah").onclick = () => {
      openSurah(surah.id, "mushaf", aNum);
    };

    // İlerleme ve Kaldığın Yer
    const learnedCount = Object.keys(state.learned).length;
    document.getElementById("learnedCountLabel").textContent = `${learnedCount} / 6236 ayet`;
    const pct = Math.min(100, (learnedCount / 6236) * 100);
    document.getElementById("learnedProgress").style.width = `${Math.max(pct, learnedCount > 0 ? 1.5 : 0)}%`;

    const lastReadText = document.getElementById("lastReadText");
    const lastReadBadge = document.getElementById("lastReadBadge");
    const btnResume = document.getElementById("btnResumeRead");

    if (state.lastRead && surahById.has(state.lastRead.surahId)) {
      const ls = surahById.get(state.lastRead.surahId);
      lastReadBadge.textContent = state.lastRead.mode === "nuzul" ? "İniş Sırası" : "Mushaf Sırası";
      lastReadText.textContent = `En son ${ls.name} Suresi (${ls.count} ayet, İniş sırası: ${ls.nuzul}) açıktı.`;
      btnResume.textContent = `${ls.name} Suresi'ne Devam Et`;
      btnResume.onclick = () => openSurah(ls.id, state.lastRead.mode || "mushaf");
    } else {
      lastReadBadge.textContent = "Başlangıç";
      lastReadText.textContent = "Henüz bir sure açmadın. İstersen Fâtiha ile ya da ilk inen Alak Suresi ile başlayabilirsin.";
      btnResume.textContent = "Fâtiha Suresi'ni Aç";
      btnResume.onclick = () => openSurah(1, "mushaf");
    }
  }

  // 2. SURELER LİSTESİ (MUSHAF)
  function renderSurahList() {
    const q = normTR(document.getElementById("surahFilterInput").value.trim());
    const grid = document.getElementById("surahGrid");
    const filtered = QURAN.filter((s) => {
      if (currentSurahPeriod !== "all" && s.period !== currentSurahPeriod) return false;
      if (!q) return true;
      return (
        normTR(s.name).includes(q) ||
        normTR(s.meaning).includes(q) ||
        String(s.id) === q
      );
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">Aramana uygun sure bulunamadı.</div>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (s) => `
      <button class="surah-card" type="button" data-surah="${s.id}">
        <div class="surah-left">
          <div class="surah-num">${s.id}</div>
          <div class="surah-info">
            <strong>${escapeHtml(s.name)}</strong>
            <small>${escapeHtml(s.meaning)} • ${s.count} ayet • İniş: ${s.nuzul}.</small>
          </div>
        </div>
        <div class="surah-right">
          <span class="surah-ar">${escapeHtml(s.arName)}</span>
          <span class="surah-meta-mini">${s.period}</span>
        </div>
      </button>
    `
      )
      .join("");

    grid.querySelectorAll(".surah-card").forEach((card) => {
      card.addEventListener("click", () => openSurah(Number(card.dataset.surah), "mushaf"));
    });
  }

  // 3. İNİŞ SIRASI (1, 2, 3, 4... VAHİY ADIMLARI)
  function updateInisBookmarkBtn() {
    const btn = document.getElementById("btnInisGoRibbon");
    if (!btn) return;
    btn.textContent = state.inisBookmark
      ? `Kaldığım Yer (#${state.inisBookmark.no} ${state.inisBookmark.label})`
      : "Kaldığım Yere Git";
  }

  const expandedVahiyModes = new Map();

  function getVahiyMode(vNo) {
    return expandedVahiyModes.get(vNo) || { mushaf: false, meal: false, hikaye: false };
  }

  function getStoriesForVahiy(v) {
    return (NUZUL.ayahStories || []).filter(
      (st) => st.surah === v.surah && st.from <= v.to && st.to >= v.from
    );
  }

  function pickFallbackVahiyImage(v) {
    const txt = normTR(`${v.yer || ""} ${v.eklenmeNotu || ""}`);
    if (txt.includes("hira")) return "images/hira.jpg";
    if (txt.includes("bedir")) return "images/bedir.jpg";
    if (txt.includes("uhud")) return "images/uhud.jpg";
    if (txt.includes("hendek") || txt.includes("ahzab")) return "images/hendek-medine.jpg";
    if (txt.includes("hudeybiye")) return "images/hudeybiye.jpg";
    if (txt.includes("fetih") || txt.includes("feth")) return "images/mekke-fetih.jpg";
    if (txt.includes("taif")) return "images/taif-baglari.jpg";
    if (txt.includes("habes")) return "images/habesistan.jpg";
    if (txt.includes("kudus") || txt.includes("isra") || txt.includes("mirac")) return "images/isra-kudus.jpg";
    if (txt.includes("sevr") || txt.includes("hicret")) return "images/sevr-hicret.jpg";
    if (txt.includes("tebuk")) return "images/tebuk-col.jpg";
    if (txt.includes("arafat") || txt.includes("veda")) return "images/arafat-veda.jpg";
    if (txt.includes("safa")) return "images/safa-tepesi.jpg";
    if (txt.includes("kible")) return "images/kibleteyn.jpg";
    if (txt.includes("kuba")) return "images/kuba-mescid.jpg";
    if (txt.includes("ramazan") || txt.includes("oruc") || txt.includes("kadir")) return "images/hilal-oruc.jpg";
    if (txt.includes("kehf") || txt.includes("magara")) return "images/kehf-magara.jpg";
    if (txt.includes("yusuf") || txt.includes("misir")) return "images/yusuf-misir.jpg";
    if (txt.includes("deniz") || txt.includes("gemi") || txt.includes("nuh")) return "images/deniz-firtina.jpg";
    if (txt.includes("fil")) return "images/fil-vakasi.jpg";
    return v.donem === "Medeni" ? "images/medine-mescid.jpg" : "images/mekke-kabe.jpg";
  }

  function buildFallbackStoryForVahiy(v, surah) {
    const surahNote = (NUZUL.surahStories && NUZUL.surahStories[v.surah]) || null;
    const fallbackImg = pickFallbackVahiyImage(v);
    const paras = [];
    if (v.eklenmeNotu) paras.push(v.eklenmeNotu);
    if (surahNote && surahNote.context && !(v.eklenmeNotu || "").includes(surahNote.context.slice(0, 25))) {
      paras.push(surahNote.context);
    }
    if (surahNote && surahNote.summary) paras.push(surahNote.summary);
    if (!paras.length) {
      paras.push(`${surah.name} Suresi'nin ${v.from}–${v.to}. ayetleri ${v.donem} döneminde, ${v.yer || "Hicaz"}'da nazil olmuştur.`);
    }
    return {
      kronolojiNo: v.no,
      surah: v.surah,
      from: v.from,
      to: v.to,
      ayetSayisi: (v.to - v.from) + 1,
      baslik: `${surah.name} Suresi — Nüzûl Ortamı ve Hikayesi`,
      tarih: v.tarih || "",
      yas: v.yas || "",
      yer: v.yer || "",
      gorsel: fallbackImg,
      gorseller: [fallbackImg, v.donem === "Medeni" ? "images/medine-mescid.jpg" : "images/mekke-kabe.jpg"],
      olay: paras,
      kaynaklar: v.kaynak ? [v.kaynak] : [],
      audioFile: ""
    };
  }

  function buildVahiyHikayeHtml(v, surah) {
    const matched = getStoriesForVahiy(v);
    if (matched.length) {
      return `
        <div class="vahiy-inline-hikaye-wrap">
          ${matched.map((st) => {
            const rLbl = st.from === st.to ? `${st.from}. Ayet` : `${st.from}–${st.to}. Ayetler`;
            return `
              <div class="vahiy-hikaye-card">
                <div class="vahiy-hikaye-cover">
                  <img src="${escapeHtml(st.gorsel || "images/hira.jpg")}" alt="${escapeHtml(st.yer || st.baslik)}" loading="lazy" decoding="async" />
                  <div class="vahiy-hikaye-cover-overlay">
                    <strong>${escapeHtml(st.baslik)}</strong>
                    <small>${escapeHtml(st.tarih || v.tarih || "")} · ${escapeHtml(st.yer || v.yer || "")} · ${escapeHtml(surah.name)} ${rLbl}</small>
                  </div>
                </div>
                <div class="vahiy-hikaye-body">
                  ${renderParagraphs(st.olay)}
                  ${!PLAY_SAFE_MODE ? `<div style="margin:8px 0;"><button class="btn btn-primary vahiy-story-cinema-btn" type="button" data-kno="${st.kronolojiNo || 0}">${uiIcon("ico-film")} Canlandırma İzle</button></div>` : ""}
                  ${renderSourcesBox(st.kaynaklar)}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    }
    const fb = buildFallbackStoryForVahiy(v, surah);
    return `
      <div class="vahiy-inline-hikaye-wrap">
        <div class="vahiy-hikaye-card">
          <div class="vahiy-hikaye-cover">
            <img src="${escapeHtml(fb.gorsel)}" alt="${escapeHtml(fb.yer || surah.name)}" loading="lazy" decoding="async" />
            <div class="vahiy-hikaye-cover-overlay">
              <strong>${escapeHtml(fb.baslik)}</strong>
              <small>${escapeHtml(fb.tarih)} · ${escapeHtml(fb.yas)} · ${escapeHtml(fb.yer)}</small>
            </div>
          </div>
          <div class="vahiy-hikaye-body">
            ${renderParagraphs(fb.olay)}
            ${!PLAY_SAFE_MODE ? `<div style="margin:8px 0;"><button class="btn btn-primary vahiy-story-cinema-btn" type="button" data-fallback-vno="${v.no}">${uiIcon("ico-film")} Canlandırma İzle</button></div>` : ""}
            ${v.kaynak ? `<div class="vahiy-source-mini" style="margin-top:8px;"><strong>Kaynak:</strong> ${escapeHtml(v.kaynak)}</div>` : ""}
          </div>
        </div>
      </div>
    `;
  }

  function buildVahiyInlineHtml(v, surah, mode) {
    const m = mode || { mushaf: true, meal: true, hikaye: false };
    if (!m.mushaf && !m.meal && !m.hikaye) return "";
    const ayahCount = (v.to - v.from) + 1;
    const slice = surah.ayahs.slice(v.from - 1, v.to);
    const showBismillah = v.from === 1 && surah.id !== 1 && surah.id !== 9;
    const arBlock = m.mushaf
      ? (() => {
          const arHtml = slice
            .map((ayah) => {
              const aNum = ayah[0];
              const secdeCls = isSecdeAyah(surah.id, aNum) ? " is-secde" : "";
              return `<span class="mushaf-ayah-span${secdeCls}" data-s="${surah.id}" data-a="${aNum}" data-g="${ayah[7] || 0}">${formatArabicMushaf(getAyahArabicText(ayah), aNum, surah.id, ayah[7] || 0)}</span> `;
            })
            .join("");
          return `
            <div class="mushaf-page-frame vahiy-mushaf-frame">
              ${showBismillah ? `<div class="mushaf-bismillah">بِسْمِ <span class="lafzatullah">اللَّهِ</span> الرَّحْمَٰنِ الرَّحِيمِ</div>` : ""}
              <div class="mushaf-text-flow" dir="rtl">${arHtml}</div>
            </div>
          `;
        })()
      : "";
    const mealBlock = m.meal
      ? (() => {
          const mealHtml = slice
            .map((ayah) => {
              const aNum = ayah[0];
              const secde = isSecdeAyah(surah.id, aNum);
              return `
                <div class="meal-row ${secde ? "is-secde" : ""}">
                  <span class="meal-row-num">${aNum}.</span>
                  <span>${escapeHtml(getAyahMealText(surah.id, ayah))}</span>
                  ${secde ? ` <span class="pill pill-gold" style="margin-left:6px;">Tilavet Secdesi</span>` : ""}
                </div>
              `;
            })
            .join("");
          return `
            <div class="vahiy-inline-meal-head">${uiIcon("ico-scroll")} Türkçe Meal (${ayahCount} Ayet)</div>
            <div class="meal-book-body vahiy-inline-meal">${mealHtml}</div>
          `;
        })()
      : "";
    const hikayeBlock = m.hikaye ? buildVahiyHikayeHtml(v, surah) : "";

    return `
      <div class="vahiy-inline-detail" data-vno="${v.no}">
        ${arBlock}
        ${mealBlock}
        ${hikayeBlock}
        <div class="vahiy-inline-footer">
          <button class="btn btn-outline vahiy-collapse-btn" type="button" data-vno="${v.no}">▲ Kapat ve Aşağı Devam Et</button>
        </div>
      </div>
    `;
  }

  function applyVahiyCardState(card, v, surah, mode) {
    const existing = card.querySelector(".vahiy-inline-detail");
    if (existing) existing.remove();
    const isAnyOpen = Boolean(mode.mushaf || mode.meal || mode.hikaye);
    if (isAnyOpen) {
      expandedVahiyModes.set(v.no, {
        mushaf: Boolean(mode.mushaf),
        meal: Boolean(mode.meal),
        hikaye: Boolean(mode.hikaye)
      });
      card.insertAdjacentHTML("beforeend", buildVahiyInlineHtml(v, surah, mode));
      card.classList.add("is-expanded");
      bindVahiyInlineEvents(card);
    } else {
      expandedVahiyModes.delete(v.no);
      card.classList.remove("is-expanded");
    }
    const mBtn = card.querySelector('.btn-vahiy-mode[data-mode="mushaf"]');
    const lBtn = card.querySelector('.btn-vahiy-mode[data-mode="meal"]');
    const hBtn = card.querySelector('.btn-vahiy-mode[data-mode="hikaye"]');
    const sCount = Number((hBtn && hBtn.dataset.scount) || 0);
    if (mBtn) {
      mBtn.classList.toggle("active", Boolean(mode.mushaf));
      mBtn.innerHTML = mode.mushaf ? `${uiIcon("ico-book")} Mushafı Kapat` : `${uiIcon("ico-book")} Mushaf Oku`;
    }
    if (lBtn) {
      lBtn.classList.toggle("active", Boolean(mode.meal));
      lBtn.innerHTML = mode.meal ? `${uiIcon("ico-scroll")} Meali Kapat` : `${uiIcon("ico-scroll")} Meal Oku`;
    }
    if (hBtn) {
      hBtn.classList.toggle("active", Boolean(mode.hikaye));
      hBtn.innerHTML = mode.hikaye
        ? `${uiIcon("ico-feather")} Kapat`
        : (sCount > 1 ? `${uiIcon("ico-feather")} Hikayesi (${sCount})` : `${uiIcon("ico-feather")} Hikayesi`);
    }
  }

  function toggleVahiyMode(card, which) {
    if (!card) return;
    const vNo = Number(card.dataset.vno);
    const v = VAHIY.find((x) => x.no === vNo);
    if (!v) return;
    const surah = surahById.get(v.surah);
    if (!surah) return;
    const cur = getVahiyMode(vNo);
    const next = { mushaf: cur.mushaf, meal: cur.meal, hikaye: cur.hikaye };
    if (which === "mushaf") next.mushaf = !cur.mushaf;
    else if (which === "meal") next.meal = !cur.meal;
    else if (which === "hikaye") next.hikaye = !cur.hikaye;
    applyVahiyCardState(card, v, surah, next);
  }

  function toggleVahiyCard(card, forceOpen = false) {
    if (!card) return;
    const vNo = Number(card.dataset.vno);
    const v = VAHIY.find((x) => x.no === vNo);
    if (!v) return;
    const surah = surahById.get(v.surah);
    if (!surah) return;
    const cur = getVahiyMode(vNo);
    const isAnyOpen = cur.mushaf || cur.meal || cur.hikaye;
    if (isAnyOpen && !forceOpen) {
      applyVahiyCardState(card, v, surah, { mushaf: false, meal: false, hikaye: false });
    } else {
      applyVahiyCardState(card, v, surah, { mushaf: true, meal: true, hikaye: false });
    }
  }

  function bindVahiyInlineEvents(card) {
    const detail = card.querySelector(".vahiy-inline-detail");
    if (!detail) return;
    detail.addEventListener("click", (e) => {
      const cinBtn = e.target.closest(".vahiy-story-cinema-btn");
      if (cinBtn) {
        e.stopPropagation();
        const fbVno = Number(cinBtn.dataset.fallbackVno || 0);
        if (fbVno) {
          const vObj = VAHIY.find((x) => x.no === fbVno);
          const sObj = vObj ? surahById.get(vObj.surah) : null;
          if (vObj && sObj && typeof openCinemaStory === "function") {
            openCinemaStory(buildFallbackStoryForVahiy(vObj, sObj));
          }
          return;
        }
        const kno = Number(cinBtn.dataset.kno || 0);
        const st = (NUZUL.ayahStories || []).find((x) => x.kronolojiNo === kno);
        if (st && typeof openCinemaStory === "function") openCinemaStory(st);
        return;
      }
      const colBtn = e.target.closest(".vahiy-collapse-btn");
      if (colBtn) {
        e.stopPropagation();
        toggleVahiyCard(card, false);
        card.scrollIntoView({ behavior: "smooth", block: "nearest" });
        return;
      }
      e.stopPropagation();
    });
  }

  function renderNuzulTimeline() {
    const input = document.getElementById("nuzulFilterInput");
    const q = normTR(input ? input.value.trim() : "");
    const list = document.getElementById("nuzulTimeline");
    if (!list) return;

    const filtered = VAHIY.filter((v) => {
      if (currentNuzulPeriod !== "all" && v.donem !== currentNuzulPeriod) return false;
      if (!q) return true;
      const s = surahById.get(v.surah);
      return (
        String(v.no) === q ||
        normTR(v.yer).includes(q) ||
        normTR(v.eklenmeNotu).includes(q) ||
        normTR(v.kaynak).includes(q) ||
        (s && (normTR(s.name).includes(q) || normTR(s.meaning).includes(q)))
      );
    });

    if (!filtered.length) {
      list.innerHTML = `<div class="empty-state">İniş sırasında eşleşen vahiy kaydı bulunamadı.</div>`;
      return;
    }

    const savedNo = state.inisBookmark ? state.inisBookmark.no : 0;

    list.innerHTML = filtered
      .map((v) => {
        const s = surahById.get(v.surah);
        if (!s) return "";
        const isMedeni = v.donem === "Medeni";
        const ayahRange = v.from === v.to ? `${v.from}. Ayet` : `${v.from}–${v.to}. Ayetler`;
        const hasRibbon = savedNo === v.no;
        const mode = getVahiyMode(v.no);
        const isOpen = Boolean(mode.mushaf || mode.meal || mode.hikaye);
        const sCount = getStoriesForVahiy(v).length;
        const hikayeLabel = mode.hikaye
          ? `${uiIcon("ico-feather")} Kapat`
          : (sCount > 1 ? `${uiIcon("ico-feather")} Hikayesi (${sCount})` : `${uiIcon("ico-feather")} Hikayesi`);
        return `
        <article class="timeline-card ${isMedeni ? "medeni" : ""} ${hasRibbon ? "has-ribbon" : ""} ${isOpen ? "is-expanded" : ""}" data-vno="${v.no}" data-label="${escapeHtml(s.name)} ${ayahRange}">
          <div class="timeline-card-summary">
            <div class="timeline-head">
              <div class="timeline-title-wrap">
                ${hasRibbon ? `<span class="ribbon-marker-tag">${uiIcon("ico-bookmark")}</span>` : ""}
                <span class="nuzul-badge">#${v.no}</span>
                <strong>${escapeHtml(s.name)} Suresi — ${ayahRange}</strong>
              </div>
              <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <span class="pill ${isMedeni ? "pill-gold" : "pill-emerald"}">
                  ${v.donem} • ${(v.to - v.from) + 1} Ayet
                </span>
              </div>
            </div>
            <div class="vahiy-meta-row">
              <span class="vahiy-place">${uiIcon("ico-calendar")} ${escapeHtml(v.tarih || "")} · Yaş: ${escapeHtml(v.yas || "")} · ${uiIcon("ico-pin")} ${escapeHtml(v.yer)}</span>
            </div>
            <p class="timeline-desc">${escapeHtml(v.eklenmeNotu)}</p>
            <div class="vahiy-source-mini"><strong>Kaynak:</strong> ${escapeHtml(v.kaynak)}</div>
            <div class="vahiy-mode-actions">
              <button class="btn-vahiy-mode ${mode.mushaf ? "active" : ""}" type="button" data-mode="mushaf">${mode.mushaf ? `${uiIcon("ico-book")} Mushafı Kapat` : `${uiIcon("ico-book")} Mushaf Oku`}</button>
              <button class="btn-vahiy-mode ${mode.meal ? "active" : ""}" type="button" data-mode="meal">${mode.meal ? `${uiIcon("ico-scroll")} Meali Kapat` : `${uiIcon("ico-scroll")} Meal Oku`}</button>
              <button class="btn-vahiy-mode ${mode.hikaye ? "active" : ""}" type="button" data-mode="hikaye" data-scount="${sCount}">${hikayeLabel}</button>
            </div>
          </div>
          ${isOpen ? buildVahiyInlineHtml(v, s, mode) : ""}
        </article>
      `;
      })
      .join("");

    list.querySelectorAll(".timeline-card").forEach((card) => {
      card.querySelectorAll(".btn-vahiy-mode").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          toggleVahiyMode(card, btn.dataset.mode);
        });
      });
      if (card.classList.contains("is-expanded")) {
        bindVahiyInlineEvents(card);
      }
    });
    updateInisBookmarkBtn();
  }

  // Fallback helper: belirli bir vahiy adımını yerinde aç ve kaydır
  function openVahiyStep(stepNo) {
    const card = document.querySelector(`#nuzulTimeline .timeline-card[data-vno="${stepNo}"]`);
    if (card) {
      toggleVahiyCard(card, true);
      card.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function updateHikayeBookmarkBtn() {
    const btn = document.getElementById("btnHikayeGoRibbon");
    if (!btn) return;
    btn.textContent = state.hikayeBookmark
      ? `Kaldığım Yer (#${state.hikayeBookmark.kno})`
      : "Kaldığım Yere Git";
  }

  // 4. HİKAYELER (TARİHSEL İNİŞ SIRASI — 610 → 632, RESİMLİ VE KAYNAKLI)
  function renderStoriesGrid() {
    const input = document.getElementById("storyFilterInput");
    const q = normTR(input ? input.value.trim() : "");
    const grid = document.getElementById("storyGrid");
    if (!grid) return;

    const filtered = NUZUL.ayahStories.filter((st) => {
      if (currentStoryEra === "mekke" && st.evre !== "ilk-vahiy" && st.evre !== "mekke") return false;
      if (currentStoryEra === "medine" && st.evre !== "medine" && st.evre !== "fetih-veda") return false;
      if (!q) return true;
      const surah = surahById.get(st.surah);
      const olayStr = Array.isArray(st.olay) ? st.olay.join(" ") : (st.olay || "");
      const srcStr = (st.kaynaklar || []).join(" ");
      return (
        String(st.kronolojiNo) === q ||
        normTR(st.baslik).includes(q) ||
        normTR(st.tarih || "").includes(q) ||
        normTR(st.yer || "").includes(q) ||
        normTR(olayStr).includes(q) ||
        normTR(srcStr).includes(q) ||
        (surah && normTR(surah.name).includes(q))
      );
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">Aramana uygun iniş hikayesi bulunamadı.</div>`;
      return;
    }

    const savedKno = state.hikayeBookmark ? state.hikayeBookmark.kno : 0;

    grid.innerHTML = filtered
      .map((st) => {
        const surah = surahById.get(st.surah);
        const rangeLabel = st.from === st.to ? `${st.from}. Ayet` : `${st.from}–${st.to}. Ayetler`;
        const countLabel = `${st.ayetSayisi || 1} Ayet`;
        const hasRibbon = savedKno === st.kronolojiNo;
        const donemLabel = (st.evre === "ilk-vahiy" || st.evre === "mekke") ? "Mekke Dönemi" : "Medine Dönemi";
        const ayahSlice = surah ? surah.ayahs.slice(Math.max(0, st.from - 1), Math.min(surah.ayahs.length, st.to)) : [];
        const ayahsDetailHtml = ayahSlice.length
          ? `
          <details class="siyer-linked-box">
            <summary>
              <span>İlgili Ayetlerin Arapçası ve ${escapeHtml(getMealSourceLabel())} (${escapeHtml(surah.name)} ${rangeLabel})</span>
              <span>▾</span>
            </summary>
            <div class="siyer-linked-list">
              ${ayahSlice
                .map((ayah) => {
                  const aNum = ayah[0];
                  return `
                  <div class="siyer-linked-item">
                    <div class="mushaf-page-frame" style="padding:10px 12px; margin-bottom:8px;">
                      <div class="mushaf-text-flow" dir="rtl" style="font-size:1.55rem; line-height:2.1;">
                        <span class="mushaf-ayah-span" data-s="${surah.id}" data-a="${aNum}" data-g="${ayah[7] || 0}">${formatArabicMushaf(getAyahArabicText(ayah), aNum, surah.id, ayah[7] || 0)}</span>
                      </div>
                    </div>
                    <p style="margin:0; font-size:0.9rem; line-height:1.6;"><strong>${aNum}.</strong> ${escapeHtml(getAyahMealText(surah.id, ayah))}</p>
                  </div>`;
                })
                .join("")}
            </div>
          </details>
          `
          : "";

        return `
        <article class="story-card ${hasRibbon ? "has-ribbon" : ""}" data-kno="${st.kronolojiNo || 1}" data-label="${escapeHtml(st.baslik)}">
          <div class="story-cover">
            <img src="${escapeHtml(st.gorsel || "images/hira.jpg")}" alt="${escapeHtml(st.yer || st.baslik)}" loading="lazy" />
            <div class="story-cover-overlay">
              <div class="story-cover-top">
                <span class="story-order-badge">${hasRibbon ? `<span class="ribbon-marker-tag" title="Basılı tut: Kaldır">${uiIcon("ico-bookmark")}</span> ` : ""}#${st.kronolojiNo || 1} • ${donemLabel}</span>
                <span class="story-count-badge">${escapeHtml(surah ? surah.name : "")} • ${rangeLabel} (${countLabel})</span>
              </div>
              <div class="story-cover-meta">
                <span>${escapeHtml(st.tarih || "")}</span>
                <span>${escapeHtml(st.yas || "")}</span>
                <span>${escapeHtml(st.yer || "")}</span>
              </div>
            </div>
            <button class="story-play-fab" type="button" data-kno="${st.kronolojiNo || 1}">▶ Canlandırmayı İzle</button>
          </div>
          <div class="story-card-body">
            <h3>${escapeHtml(st.baslik)}</h3>
            ${renderParagraphs(st.olay)}
            ${ayahsDetailHtml}
            ${renderSourcesBox(st.kaynaklar)}
            <div class="story-card-footer">
              <span class="surah-meta-mini">Mushaf: ${st.surah}. Sure • ${rangeLabel} • ${donemLabel}</span>
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    grid.querySelectorAll(".story-play-fab").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const kno = Number(btn.dataset.kno);
        const st = NUZUL.ayahStories.find((x) => x.kronolojiNo === kno);
        if (st) openCinemaStory(st);
      });
    });
    updateHikayeBookmarkBtn();
  }

  function updateSiyerBookmarkBtn() {
    const btn = document.getElementById("btnSiyerGoRibbon");
    if (!btn) return;
    btn.textContent = state.siyerBookmark
      ? `Kaldığım Yer (#${state.siyerBookmark.no})`
      : "Kaldığım Yere Git";
  }

  // Siyer Haritası Yakınlaştırma & Sürükleyerek Gezme (SVG viewBox + Zoom Seviyesine Göre Detay Mekanlar)
  let mapZoom = 1;
  let mapPanX = 0;
  let mapPanY = 0;
  let lastMapHighlightEvent = null;
  let lastMapDetailMode = false;

  const DETAIL_PLACES = new Set([
    "uhud", "kuba", "hira", "hudeybiye", "sevr",
    "akabe", "arafat", "nahle", "huneyn", "ukaz"
  ]);

  function applySiyerMapViewBox() {
    const svg = document.getElementById("siyerMapSvg");
    const lbl = document.getElementById("mapZoomLabel");
    const flbl = document.getElementById("mapFloatZoomLabel");
    if (!svg) return;
    const vw = 800 / mapZoom;
    const vh = 560 / mapZoom;
    const maxX = 800 - vw;
    const maxY = 560 - vh;
    mapPanX = Math.max(0, Math.min(maxX, mapPanX));
    mapPanY = Math.max(0, Math.min(maxY, mapPanY));
    svg.setAttribute("viewBox", `${mapPanX.toFixed(1)} ${mapPanY.toFixed(1)} ${vw.toFixed(1)} ${vh.toFixed(1)}`);
    const pct = `${Math.round(mapZoom * 100)}%`;
    if (lbl) lbl.textContent = pct;
    if (flbl) flbl.textContent = pct;

    const detailMode = mapZoom >= 1.55;
    if (detailMode !== lastMapDetailMode) {
      lastMapDetailMode = detailMode;
      renderSiyerMap(lastMapHighlightEvent);
    } else {
      const inv = 1 / Math.pow(mapZoom, 0.72);
      svg.style.setProperty("--pin-inv", inv.toFixed(3));
    }
  }

  function zoomSiyerMap(delta, focusPlace = null) {
    const oldW = 800 / mapZoom;
    const oldH = 560 / mapZoom;
    const cx = focusPlace ? focusPlace.x : (mapPanX + oldW / 2);
    const cy = focusPlace ? focusPlace.y : (mapPanY + oldH / 2);
    mapZoom = Math.max(1, Math.min(4.5, +(mapZoom + delta).toFixed(2)));
    const newW = 800 / mapZoom;
    const newH = 560 / mapZoom;
    mapPanX = cx - newW / 2;
    mapPanY = cy - newH / 2;
    applySiyerMapViewBox();
  }

  function resetSiyerMapZoom() {
    mapZoom = 1;
    mapPanX = 0;
    mapPanY = 0;
    lastMapHighlightEvent = null;
    applySiyerMapViewBox();
  }

  // 4.5 SİYER ATLASI — İNTERAKTİF HARİTA VE KRONOLOJİK KARTLAR (450 – 632)
  function renderSiyerMap(highlightEvent = null) {
    lastMapHighlightEvent = highlightEvent;
    const pinsLayer = document.getElementById("siyerPinsLayer");
    const routeLayer = document.getElementById("siyerRouteLayer");
    const statusEl = document.getElementById("siyerMapStatus");
    const svg = document.getElementById("siyerMapSvg");
    if (!pinsLayer || !routeLayer) return;

    const places = SIYER.places || {};
    const activePlaceId = highlightEvent ? highlightEvent.placeId : activeSiyerPlace;
    const routeSet = new Set((highlightEvent && highlightEvent.route) || []);
    const showDetails = mapZoom >= 1.55;
    const inv = 1 / Math.pow(mapZoom, 0.72);
    if (svg) svg.style.setProperty("--pin-inv", inv.toFixed(3));

    // Rota çizimi (ör. Hicret, Habeşistan, Bedir, İsrâ, Mekke Fethi...)
    if (highlightEvent && highlightEvent.route && highlightEvent.route.length >= 2) {
      const pts = highlightEvent.route
        .map((pid) => places[pid])
        .filter(Boolean)
        .map((p) => `${p.x},${p.y}`)
        .join(" ");
      routeLayer.innerHTML = `<polyline points="${pts}" class="map-route-line" />`;
    } else {
      routeLayer.innerHTML = "";
    }

    // Yakınlaşma seviyesine göre mekan pinleri (uzaktan ana merkezler, yakından tüm detay mekanlar)
    const leftLabelIds = new Set(["habesistan", "bedir", "kudus", "hudeybiye", "sevr", "kuba"]);
    pinsLayer.innerHTML = Object.entries(places)
      .filter(([pid]) => {
        if (showDetails) return true;
        if (!DETAIL_PLACES.has(pid)) return true;
        return pid === activePlaceId || routeSet.has(pid);
      })
      .map(([pid, p]) => {
        const isAct = pid === activePlaceId;
        const isLeft = leftLabelIds.has(pid);
        const labelOffsetX = isLeft ? -10 : 10;
        const anchor = isLeft ? "end" : "start";
        const dy = pid === "hira" ? -4 : (pid === "sevr" ? 6 : 4);
        return `
          <g class="map-pin ${isAct ? "active" : ""}" data-place="${pid}" transform="translate(${p.x}, ${p.y})">
            <g class="map-pin-inner">
              ${isAct ? `<circle cx="0" cy="0" r="14" class="map-pin-pulse" />` : ""}
              <circle cx="0" cy="0" r="${isAct ? 6.5 : 4.8}" class="map-pin-dot" />
              <text x="${labelOffsetX}" y="${dy}" text-anchor="${anchor}" class="map-pin-label">${escapeHtml(p.name)}</text>
            </g>
          </g>
        `;
      })
      .join("");

    if (highlightEvent && statusEl) {
      statusEl.textContent = `#${highlightEvent.no} ${highlightEvent.baslik} — ${highlightEvent.yer} (${highlightEvent.tarih})`;
    } else if (activeSiyerPlace && places[activeSiyerPlace] && statusEl) {
      statusEl.textContent = `Seçili Mekan: ${places[activeSiyerPlace].name} (bu mekanla ilgili siyer olayları filtrelendi)`;
    } else if (statusEl) {
      statusEl.textContent = showDetails
        ? "Detay görünüm aktif: Hira, Sevr, Uhud, Arafat, Huneyn ve tüm mekanlara tıklayabilirsin."
        : "Detay mekanları (Hira, Sevr, Uhud, Arafat...) görmek için haritayı yakınlaştır (+ veya iki parmak).";
    }

    pinsLayer.querySelectorAll(".map-pin").forEach((pin) => {
      pin.addEventListener("click", () => {
        const pid = pin.dataset.place;
        activeSiyerPlace = activeSiyerPlace === pid ? null : pid;
        renderSiyerMap();
        renderSiyerGrid();
      });
    });
  }

  let currentSiyerSubtab = "harita";
  let siyerReturnCtx = null;

  function updateSiyerBackBtn() {
    const btn = document.getElementById("btnSiyerBackToOrigin");
    if (btn) btn.classList.toggle("hidden", !siyerReturnCtx);
  }

  function returnFromSiyerMap() {
    if (!siyerReturnCtx) return false;
    const ctx = siyerReturnCtx;
    siyerReturnCtx = null;
    updateSiyerBackBtn();
    setSiyerSubtab(ctx.subtab);
    requestAnimationFrame(() => {
      window.scrollTo({ top: ctx.scrollY, behavior: "smooth" });
      const sel = ctx.subtab === "kronoloji"
        ? `#siyerChronoBody tr[data-sno="${ctx.evNo}"]`
        : `#siyerGrid .story-card[data-sno="${ctx.evNo}"]`;
      const el = document.querySelector(sel);
      if (el) {
        el.classList.add("ribbon-drop-hover");
        setTimeout(() => el.classList.remove("ribbon-drop-hover"), 1400);
      }
    });
    return true;
  }

  function openSiyerMapModal(ev = null) {
    const modal = document.getElementById("siyerMapModal");
    if (!modal) return;
    modal.classList.remove("hidden");
    resetSiyerMapZoom();
    renderSiyerMap(ev);
    if (ev) {
      const placeObj = SIYER.places && ev.placeId ? SIYER.places[ev.placeId] : null;
      if (placeObj && DETAIL_PLACES.has(ev.placeId)) {
        zoomSiyerMap(2.2 - mapZoom, placeObj);
      }
    }
  }

  function closeSiyerMapModal() {
    const modal = document.getElementById("siyerMapModal");
    if (modal) modal.classList.add("hidden");
  }

  function jumpToSiyerMapFrom(ev, fromSubtab) {
    openSiyerMapModal(ev);
  }

  function renderSiyerGrid() {
    const grid = document.getElementById("siyerGrid");
    const input = document.getElementById("siyerFilterInput");
    if (!grid) return;
    const q = normTR(input ? input.value.trim() : "");

    const filtered = (SIYER.events || [])
      .slice()
      .sort((a, b) => (a.no || 0) - (b.no || 0))
      .filter((ev) => {
      if (currentSiyerEra !== "all" && ev.evre !== currentSiyerEra) return false;
      if (activeSiyerPlace) {
        const inPlace = ev.placeId === activeSiyerPlace || (ev.route && ev.route.includes(activeSiyerPlace));
        if (!inPlace) return false;
      }
      if (!q) return true;
      const bodyStr = (ev.anlatim || []).join(" ");
      const kisilerStr = (ev.kisiler || []).join(" ");
      return (
        String(ev.no) === q ||
        normTR(ev.baslik).includes(q) ||
        normTR(ev.tarih).includes(q) ||
        normTR(ev.yer).includes(q) ||
        normTR(kisilerStr).includes(q) ||
        normTR(bodyStr).includes(q)
      );
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">Seçili filtreye uygun siyer olayı bulunamadı. 'Haritayı Sıfırla' ile tümüne dönebilirsin.</div>`;
      return;
    }

    const savedSiyerNo = state.siyerBookmark ? state.siyerBookmark.no : 0;

    grid.innerHTML = filtered
      .map((ev) => {
        const hasRibbon = savedSiyerNo === ev.no;
        const linkedKeys = (SIYER.eventStoriesMap && SIYER.eventStoriesMap[ev.no]) || [];
        const linkedStories = linkedKeys
          .map((k) => {
            const [sId, fNo] = k.split(":").map(Number);
            return NUZUL.ayahStories.find((st) => st.surah === sId && st.from === fNo);
          })
          .filter(Boolean);

        const linkedHtml = linkedStories.length
          ? `
          <details class="siyer-linked-box">
            <summary>
              <span>✦ Bu Dönemde İnen Ayetler (${linkedStories.length} kayıt)</span>
              <span>▾</span>
            </summary>
            <div class="siyer-linked-list">
              ${linkedStories
                .map((st) => {
                  const s = surahById.get(st.surah);
                  const rLabel = st.from === st.to ? `${st.from}. Ayet` : `${st.from}–${st.to}. Ayetler`;
                  const bodyHtml = renderParagraphs(st.olay);
                  return `
                    <div class="siyer-linked-item">
                      <div class="siyer-linked-item-head">
                        <strong>#${st.kronolojiNo} ${escapeHtml(st.baslik)}</strong>
                        <span class="pill pill-gold">${escapeHtml(s ? s.name : "")} • ${rLabel}</span>
                      </div>
                      <div style="color:var(--text-muted); font-size:0.88rem; line-height:1.58;">${bodyHtml}</div>
                    </div>
                  `;
                })
                .join("")}
            </div>
          </details>
          `
          : "";

        const kisilerHtml = ev.kisiler && ev.kisiler.length
          ? `<div class="siyer-people-row"><strong>${uiIcon("ico-users")} Öne Çıkan Şahsiyetler:</strong> ${ev.kisiler.map((k) => `<span class="siyer-person-chip">${escapeHtml(k)}</span>`).join("")}</div>`
          : "";

        const ozetHtml = ev.ozetMaddeler && ev.ozetMaddeler.length
          ? `<div class="siyer-summary-box"><strong>Bu Bölümde Neler Var?</strong><ul>${ev.ozetMaddeler.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}</ul></div>`
          : "";

        const onemHtml = ev.onem
          ? `<div class="siyer-onem-box"><strong>Tarihsel Önemi:</strong> ${escapeHtml(ev.onem)}</div>`
          : "";

        const beyitHtml = ev.beyit
          ? `<div class="siyer-beyit-box"><div class="siyer-beyit-lines">“${escapeHtml(ev.beyit.dize1)}<br>${escapeHtml(ev.beyit.dize2)}”</div><div class="siyer-beyit-meta">— ${escapeHtml(ev.beyit.sair || "")}${ev.beyit.anlam ? ` • ${escapeHtml(ev.beyit.anlam)}` : ""}</div></div>`
          : "";

        const detayEkHtml = ev.detayEk
          ? `<div class="siyer-deep-box"><strong>Tarihî Arka Plan:</strong>${escapeHtml(ev.detayEk)}</div>`
          : "";

        const hikmetHtml = ev.hikmet
          ? `<div class="siyer-hikmet-box"><strong>Ders ve Hikmet:</strong>${escapeHtml(ev.hikmet)}</div>`
          : "";

        return `
        <article class="story-card ${hasRibbon ? "has-ribbon" : ""}" data-sno="${ev.no}" data-label="${escapeHtml(ev.baslik)}">
          <div class="story-cover">
            <img src="${escapeHtml(ev.gorsel || "images/mekke-kabe.jpg")}" alt="${escapeHtml(ev.yer)}" loading="lazy" decoding="async" />
            <div class="story-cover-overlay">
              <div class="story-cover-top">
                <span class="story-order-badge">${hasRibbon ? `<span class="ribbon-marker-tag" title="Basılı tut: Kaldır">${uiIcon("ico-bookmark")}</span> ` : ""}#${ev.no} Siyer</span>
                <span class="story-count-badge">${escapeHtml(ev.tarih)}</span>
              </div>
              <div class="story-cover-meta">
                ${ev.yas ? `<span>Yaş: ${escapeHtml(ev.yas)}</span>` : ""}
                <span>${uiIcon("ico-pin")} ${escapeHtml(ev.yer)}</span>
              </div>
            </div>
          </div>
          <div class="story-card-body">
            <h3>${escapeHtml(ev.baslik)}</h3>
            ${ozetHtml}
            ${onemHtml}
            ${renderParagraphs(ev.anlatim)}
            ${detayEkHtml}
            ${hikmetHtml}
            ${beyitHtml}
            ${linkedHtml}
            ${renderSourcesBox(ev.kaynaklar, kisilerHtml, `Kaynakça ve Öne Çıkan Şahsiyetler (${(ev.kaynaklar || []).length})`)}
            <div class="story-card-footer" style="flex-wrap:wrap; gap:8px;">
              <button class="btn btn-outline siyer-map-btn" type="button" data-ev="${ev.no}">${uiIcon("ico-map")} Haritada Gör</button>
            </div>
          </div>
        </article>
      `;
      })
      .join("");

    grid.querySelectorAll(".siyer-map-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ev = (SIYER.events || []).find((x) => x.no === Number(btn.dataset.ev));
        if (!ev) return;
        jumpToSiyerMapFrom(ev, "harita");
      });
    });

    updateSiyerBookmarkBtn();
  }

  function renderSiyerExtras() {
    const tbody = document.getElementById("siyerChronoBody");
    const savedSiyerNo = state.siyerBookmark ? state.siyerBookmark.no : 0;
    if (tbody) {
      tbody.innerHTML = (SIYER.events || [])
        .slice()
        .sort((a, b) => (a.no || 0) - (b.no || 0))
        .map((ev) => `
          <tr data-sno="${ev.no}" data-label="${escapeHtml(ev.baslik)}" class="${savedSiyerNo === ev.no ? "has-ribbon" : ""}">
            <td><strong>${savedSiyerNo === ev.no ? `<span class="ribbon-marker-tag" title="Basılı tut: Kaldır">${uiIcon("ico-bookmark")}</span> ` : ""}#${ev.no}</strong></td>
            <td>${escapeHtml(ev.tarih)}${ev.yas ? `<br><small style="color:var(--text-muted);">${escapeHtml(ev.yas)}</small>` : ""}</td>
            <td><strong>${escapeHtml(ev.baslik)}</strong></td>
            <td>${escapeHtml(ev.yer)}</td>
            <td><button class="btn btn-soft chrono-map-btn" data-ev="${ev.no}" type="button">Gör</button></td>
          </tr>
        `)
        .join("");
      tbody.querySelectorAll(".chrono-map-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const ev = (SIYER.events || []).find((x) => x.no === Number(btn.dataset.ev));
          if (!ev) return;
          jumpToSiyerMapFrom(ev, "kronoloji");
        });
      });
    }
  }

  function setSiyerSubtab(which) {
    currentSiyerSubtab = which;
    ["harita", "kronoloji"].forEach((k) => {
      const panel = document.getElementById(`siyerSub-${k}`);
      if (panel) panel.classList.toggle("hidden", k !== which);
    });
    document.querySelectorAll("#siyerSubtabs .chip").forEach((c) => {
      c.classList.toggle("active", c.dataset.ssub === which);
    });
  }

  // SİNEMATİK MİNİ BELGESEL OYNATICI (60 FPS CANVAS + DOĞAL NEURAL TÜRKÇE SPİKER + HAFIZ HUSARÎ)
  let cinemaScenes = [];
  let cinemaIndex = 0;
  let cinemaPaused = false;
  let cinemaMuted = false;
  let cinemaTimer = null;
  let cinemaTick = null;
  let cinemaAudio = null;
  let cinemaRaf = null;
  let cinemaBgImages = [];
  let cinemaParticles = [];
  let cinemaStartTime = 0;

  function stopCinemaCanvas() {
    if (cinemaRaf) {
      cancelAnimationFrame(cinemaRaf);
      cinemaRaf = null;
    }
  }

  function startCinemaCanvas(imgList, mood = "sanctuary") {
    stopCinemaCanvas();
    const canvas = document.getElementById("cinemaCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const srcs = Array.isArray(imgList) && imgList.length ? imgList : ["images/hira.jpg"];
    cinemaBgImages = srcs.map((src) => {
      const im = new Image();
      im.src = src;
      return im;
    });

    const pCount = mood === "night" ? 75 : (mood === "desert" ? 65 : 50);
    cinemaParticles = Array.from({ length: pCount }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: mood === "night" ? (0.6 + Math.random() * 1.9) : (0.9 + Math.random() * 2.2),
      vx: mood === "desert"
        ? (0.00045 + Math.random() * 0.00065)
        : (mood === "sea" ? (0.00025 + Math.random() * 0.0003) : (Math.random() - 0.5) * 0.00018),
      vy: mood === "desert"
        ? ((Math.random() - 0.45) * 0.00015)
        : (mood === "night" ? (-0.00005 - Math.random() * 0.00012) : (-0.00014 - Math.random() * 0.00026)),
      phase: Math.random() * Math.PI * 2,
      speed: 0.0014 + Math.random() * 0.0028,
      twinkle: Math.random() > 0.45
    }));
    cinemaStartTime = performance.now();

    // Her sahne için farklı sinematik kamera hareketi (0: dolly-in, 1: yatay pan, 2: yukarı yükseliş)
    const drawImgChoreographed = (im, w, h, localT, shotIdx, alpha) => {
      if (!im || !im.complete || im.naturalWidth <= 0 || alpha <= 0.01) return;
      const iw = im.naturalWidth;
      const ih = im.naturalHeight;
      const baseScale = Math.max(w / iw, h / ih);
      const prog = Math.max(0, Math.min(1, localT));
      let zoom = 1.05;
      let panFracX = 0;
      let panFracY = 0;
      if (shotIdx % 3 === 0) {
        zoom = 1.04 + prog * 0.14;
        panFracX = (prog - 0.5) * 0.25;
        panFracY = (0.35 - prog * 0.35) * 0.2;
      } else if (shotIdx % 3 === 1) {
        zoom = 1.15 - prog * 0.05;
        panFracX = -0.65 + prog * 1.3;
        panFracY = Math.sin(prog * Math.PI) * 0.18;
      } else {
        zoom = 1.12 + prog * 0.08;
        panFracX = (0.5 - prog) * 0.3;
        panFracY = 0.55 - prog * 1.1;
      }
      const scale = baseScale * zoom;
      const dw = iw * scale;
      const dh = ih * scale;
      const maxPanX = Math.max(0, (dw - w) * 0.48);
      const maxPanY = Math.max(0, (dh - h) * 0.48);
      const panX = panFracX * maxPanX;
      const panY = panFracY * maxPanY;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.filter = mood === "night"
        ? "brightness(0.86) contrast(1.1) saturate(1.12)"
        : "brightness(0.86) contrast(1.07) saturate(1.1)";
      ctx.drawImage(im, (w - dw) / 2 + panX, (h - dh) / 2 + panY, dw, dh);
      ctx.restore();
    };

    const draw = (now) => {
      cinemaRaf = requestAnimationFrame(draw);
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(320, Math.round(rect.width * dpr));
      const h = Math.max(200, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      if (cinemaPaused) return;
      const t = (now - cinemaStartTime) / 1000;
      ctx.clearRect(0, 0, w, h);

      // 1. Ses ilerlemesine senkronize 3 sahneli sinematik video akışı (0..33%, 33..66%, 66..100%)
      const count = cinemaBgImages.length;
      if (count > 0) {
        let globalProg = (t % 24) / 24;
        if (cinemaAudio && cinemaAudio.duration && isFinite(cinemaAudio.duration) && cinemaAudio.duration > 2) {
          globalProg = Math.max(0, Math.min(0.999, cinemaAudio.currentTime / cinemaAudio.duration));
        }
        const scaled = globalProg * count;
        const idxA = Math.min(count - 1, Math.floor(scaled));
        const idxB = Math.min(count - 1, idxA + 1);
        const localProg = scaled - idxA;
        const fadeStart = 0.8;
        if (idxB !== idxA && localProg > fadeStart) {
          const blend = (localProg - fadeStart) / (1 - fadeStart);
          const smooth = blend * blend * (3 - 2 * blend);
          drawImgChoreographed(cinemaBgImages[idxA], w, h, localProg, idxA, 1 - smooth);
          drawImgChoreographed(cinemaBgImages[idxB], w, h, 0, idxB, smooth);
        } else {
          drawImgChoreographed(cinemaBgImages[idxA], w, h, localProg, idxA, 1);
        }
      } else {
        ctx.fillStyle = "#08140F";
        ctx.fillRect(0, 0, w, h);
      }

      // 2. Konuya özel canlı volümetrik atmosfer ışıkları
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      if (mood === "night") {
        const cx = w * (0.5 + 0.08 * Math.sin(t * 0.22));
        const grad = ctx.createRadialGradient(cx, h * 0.12, w * 0.02, cx, h * 0.45, w * 0.65);
        grad.addColorStop(0, "rgba(255, 232, 165, 0.22)");
        grad.addColorStop(0.5, "rgba(130, 175, 255, 0.08)");
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, w, h);
      } else {
        const rayOriginX = w * (0.28 + 0.16 * Math.sin(t * 0.16));
        const rayOriginY = -h * 0.1;
        const rayColor = mood === "sea" ? "180, 230, 255" : "250, 222, 148";
        for (let i = 0; i < 3; i++) {
          const angle = 0.22 + i * 0.24 + Math.sin(t * 0.22 + i) * 0.07;
          const grad = ctx.createLinearGradient(rayOriginX, rayOriginY, rayOriginX + Math.sin(angle) * h * 1.3, h * 1.1);
          grad.addColorStop(0, `rgba(${rayColor}, 0.16)`);
          grad.addColorStop(0.55, `rgba(${rayColor}, 0.05)`);
          grad.addColorStop(1, `rgba(${rayColor}, 0)`);
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(rayOriginX - w * 0.04, rayOriginY);
          ctx.lineTo(rayOriginX + w * 0.05, rayOriginY);
          ctx.lineTo(rayOriginX + Math.sin(angle + 0.15) * h * 1.4, h * 1.2);
          ctx.lineTo(rayOriginX + Math.sin(angle - 0.08) * h * 1.4, h * 1.2);
          ctx.closePath();
          ctx.fill();
        }
      }
      ctx.restore();

      // 3. Canlı rüzgar / yıldız / nur parçacıkları
      ctx.save();
      cinemaParticles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -0.02) { p.y = 1.02; p.x = Math.random(); }
        if (p.y > 1.02) { p.y = -0.02; p.x = Math.random(); }
        if (p.x < -0.02) p.x = 1.02;
        if (p.x > 1.02) p.x = -0.02;
        const alpha = (mood === "night" ? 0.3 : 0.2) + 0.55 * (0.5 + 0.5 * Math.sin(now * p.speed + p.phase));
        const px = p.x * w;
        const py = p.y * h;
        const rad = p.r * dpr;
        if (mood === "desert") {
          ctx.strokeStyle = `rgba(255, 220, 150, ${(alpha * 0.55).toFixed(2)})`;
          ctx.lineWidth = rad * 0.65;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.lineTo(px - 12 * dpr, py + 2 * dpr);
          ctx.stroke();
        } else {
          ctx.fillStyle = mood === "night" && p.twinkle
            ? `rgba(255, 245, 210, ${alpha.toFixed(2)})`
            : `rgba(255, 232, 168, ${(alpha * 0.85).toFixed(2)})`;
          ctx.beginPath();
          ctx.arc(px, py, rad, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.restore();

      // 4. Sinematik belgesel vinyet
      const vig = ctx.createRadialGradient(w * 0.5, h * 0.46, w * 0.22, w * 0.5, h * 0.5, w * 0.72);
      vig.addColorStop(0, "rgba(0,0,0,0)");
      vig.addColorStop(1, "rgba(4,12,9,0.58)");
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, w, h);
    };

    cinemaRaf = requestAnimationFrame(draw);
  }

  function stopCinemaMedia() {
    clearTimeout(cinemaTimer);
    clearInterval(cinemaTick);
    cinemaTimer = null;
    cinemaTick = null;
    if (cinemaAudio) {
      cinemaAudio.ontimeupdate = null;
      cinemaAudio.onended = null;
      cinemaAudio.onerror = null;
      cinemaAudio.pause();
      cinemaAudio = null;
    }
  }

  function closeCinema() {
    stopCinemaMedia();
    stopCinemaCanvas();
    document.getElementById("cinemaModal").classList.add("hidden");
  }

  function openCinemaStory(st) {
    if (PLAY_SAFE_MODE) return;
    stopCurrentAudio();
    stopCinemaMedia();
    const surah = surahById.get(st.surah);
    const rangeLabel = st.from === st.to ? `${st.from}. Ayet` : `${st.from}–${st.to}. Ayetler`;
    const ayahTuple = surah ? (surah.ayahs[st.from - 1] || surah.ayahs[0]) : null;
    const paragraphs = Array.isArray(st.olay) ? st.olay : [st.olay || ""];
    const knoPad = String(st.kronolojiNo || 1).padStart(2, "0");

    // Paragrafları cümlelere ayırarak belgesel altyazısı gibi akıcı göster
    const sentences = paragraphs
      .join(" ")
      .split(/(?<=[.!?])\s+/)
      .filter((s) => s.trim().length > 2);

    cinemaScenes = [
      {
        type: "narration",
        tag: `Belgesel Anlatım • #${st.kronolojiNo || 1}`,
        title: st.baslik,
        sentences: [
          `${surah ? surah.name : ""} Suresi • ${rangeLabel} (${st.ayetSayisi || 1} Ayet) — ${st.tarih || ""}, ${st.yer || ""}`,
          ...sentences
        ],
        audioUrl: st.audioFile === "" ? "" : (st.audioFile || `audio/hikaye/h${knoPad}.mp3`),
        durationMs: Math.max(12000, sentences.length * 4200)
      }
    ];

    if (ayahTuple && surah) {
      cinemaScenes.push({
        type: "ayah",
        tag: `İnen Ayet • ${surah.name} ${st.from}. Ayet`,
        title: "Hafız Mahmûd Halîl el-Husarî Tilaveti",
        html: `<div class="cinema-scene-tag">İnen Ayet • ${escapeHtml(surah.name)} ${st.from}. Ayet</div>
               <div class="ar-text">${formatArabicMushaf(getAyahArabicText(ayahTuple), st.from, surah.id, ayahTuple[7] || 0)}</div>
               <p style="margin:0; font-size:1.02rem; line-height:1.65;">${escapeHtml(ayahTuple[3])}</p>`,
        globalNo: ayahTuple[7] || 0,
        durationMs: 9000
      });
    }

    if (st.kaynaklar && st.kaynaklar.length) {
      cinemaScenes.push({
        type: "sources",
        tag: "Muteber Kaynakça",
        title: "Bu Anlatımın Dayandığı Kaynaklar",
        html: `<div class="cinema-scene-tag">Muteber Kaynakça</div>
               <h3 style="margin:6px 0 10px; font-family:var(--font-serif); color:#F6DFAD;">Bu Anlatımın Kaynakları</h3>
               <ul>${st.kaynaklar.map((k) => `<li>${escapeHtml(k)}</li>`).join("")}</ul>`,
        durationMs: 6500
      });
    }

    document.getElementById("cinemaOrderBadge").textContent = `#${st.kronolojiNo || 1}`;
    document.getElementById("cinemaMetaText").textContent = `${st.tarih || ""} • ${st.yas || ""} • ${st.yer || ""}`;

    const progRow = document.getElementById("cinemaProgressRow");
    progRow.innerHTML = cinemaScenes
      .map((_, i) => `<div class="cinema-seg" data-seg="${i}"><div class="cinema-seg-fill"></div></div>`)
      .join("");

    cinemaIndex = 0;
    cinemaPaused = false;
    document.getElementById("btnCinemaPlayPause").innerHTML = uiIcon("ico-pause");
    document.getElementById("cinemaModal").classList.remove("hidden");
    startCinemaCanvas(
      st.gorseller && st.gorseller.length ? st.gorseller : [st.gorsel || "images/hira.jpg"],
      st.atmosfer || "sanctuary"
    );
    playCinemaScene(0);
  }

  function setLowerThirdText(text) {
    const el = document.getElementById("cinemaSubtitle");
    if (!el || el.dataset.lastTxt === text) return;
    el.dataset.lastTxt = text;
    el.style.animation = "none";
    void el.offsetWidth;
    el.style.animation = "subtitleRise 0.45s ease-out";
    el.textContent = text;
  }

  function playCinemaScene(idx) {
    stopCinemaMedia();
    if (idx < 0) idx = 0;
    if (idx >= cinemaScenes.length) {
      cinemaPaused = true;
      document.getElementById("btnCinemaPlayPause").textContent = "↻";
      return;
    }

    cinemaIndex = idx;
    const sc = cinemaScenes[idx];
    const centerOverlay = document.getElementById("cinemaCenterOverlay");
    const lowerThird = document.getElementById("cinemaLowerThird");

    document.getElementById("cinemaSceneTag").textContent = sc.tag;
    document.getElementById("cinemaTitle").textContent = sc.title;
    document.getElementById("cinemaSceneCounter").textContent = `${idx + 1} / ${cinemaScenes.length}`;

    if (sc.type === "narration") {
      centerOverlay.classList.add("hidden");
      lowerThird.classList.remove("hidden");
      setLowerThirdText(sc.sentences[0] || "");
    } else {
      lowerThird.classList.add("hidden");
      centerOverlay.classList.remove("hidden");
      centerOverlay.innerHTML = sc.html;
    }

    const segs = document.querySelectorAll("#cinemaProgressRow .cinema-seg");
    segs.forEach((seg, i) => {
      seg.classList.toggle("done", i < idx);
      const fill = seg.querySelector(".cinema-seg-fill");
      if (fill) fill.style.width = i < idx ? "100%" : "0%";
    });

    if (cinemaPaused) return;
    const currentFill = segs[idx] ? segs[idx].querySelector(".cinema-seg-fill") : null;

    const startAutoAdvance = (ms, sentencesList = null) => {
      const started = Date.now();
      cinemaTick = setInterval(() => {
        if (cinemaPaused) return;
        const frac = Math.min(1, (Date.now() - started) / ms);
        if (currentFill) currentFill.style.width = `${frac * 100}%`;
        if (sentencesList && sentencesList.length) {
          const sIdx = Math.min(sentencesList.length - 1, Math.floor(frac * sentencesList.length));
          setLowerThirdText(sentencesList[sIdx]);
        }
      }, 120);
      cinemaTimer = setTimeout(() => {
        if (!cinemaPaused) playCinemaScene(idx + 1);
      }, ms);
    };

    // 1. Doğal Neural Türkçe Spiker MP3 (Asla robot Windows TTS kullanılmaz!)
    if (sc.type === "narration" && !cinemaMuted && sc.audioUrl) {
      const audio = new Audio(sc.audioUrl);
      cinemaAudio = audio;
      audio.ontimeupdate = () => {
        if (!audio.duration) return;
        const frac = Math.min(1, audio.currentTime / audio.duration);
        if (currentFill) currentFill.style.width = `${frac * 100}%`;
        const sIdx = Math.min(sc.sentences.length - 1, Math.floor(frac * sc.sentences.length));
        setLowerThirdText(sc.sentences[sIdx]);
      };
      audio.onended = () => {
        if (currentFill) currentFill.style.width = "100%";
        if (!cinemaPaused) {
          cinemaTimer = setTimeout(() => playCinemaScene(idx + 1), 400);
        }
      };
      audio.onerror = () => startAutoAdvance(sc.durationMs, sc.sentences);
      audio.play().catch(() => startAutoAdvance(sc.durationMs, sc.sentences));
      return;
    }

    // 2. İnen Ayet Sahnesi: Gerçek Hafız Husarî Tilaveti
    if (sc.type === "ayah" && !cinemaMuted && sc.globalNo) {
      const audio = new Audio(`https://cdn.islamic.network/quran/audio/128/ar.husary/${sc.globalNo}.mp3`);
      cinemaAudio = audio;
      audio.ontimeupdate = () => {
        if (currentFill && audio.duration) {
          currentFill.style.width = `${Math.min(100, (audio.currentTime / audio.duration) * 100)}%`;
        }
      };
      audio.onended = () => {
        if (!cinemaPaused) playCinemaScene(idx + 1);
      };
      audio.onerror = () => startAutoAdvance(sc.durationMs);
      audio.play().catch(() => startAutoAdvance(sc.durationMs));
      return;
    }

    startAutoAdvance(sc.durationMs, sc.type === "narration" ? sc.sentences : null);
  }

  // 5. SURE OKUMA EKRANI (READER)
  function openSurah(surahId, mode = "mushaf", targetAyah = null) {
    const surah = surahById.get(surahId);
    if (!surah) return;

    currentSurahId = surahId;
    currentReadMode = mode;
    state.lastRead = { surahId, mode };
    saveState();

    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.getElementById("view-okuma").classList.add("active");

    document.getElementById("readerOrderBadge").textContent =
      mode === "nuzul"
        ? `İniş Sırası: ${surah.nuzul} / 114`
        : `Mushaf Sırası: ${surah.id} / 114`;

    document.getElementById("surahBanner").innerHTML = `
      <div class="ar-title">${escapeHtml(surah.arName)}</div>
      <h1>${escapeHtml(surah.name)} Suresi</h1>
      <p>${escapeHtml(surah.meaning)} • ${surah.period} • ${surah.count} Ayet • İniş Sırası: ${surah.nuzul}.</p>
    `;

    const st = NUZUL.surahStories[surah.id];
    const topicsHtml = st && st.konular
      ? `<div class="topic-chips">${st.konular.map((k) => `<span class="pill pill-gold">${escapeHtml(k)}</span>`).join("")}</div>`
      : "";

    document.getElementById("surahContextBody").innerHTML = st
      ? `<p><strong>Dönem:</strong> ${escapeHtml(st.donem)}</p>
         <p><strong>İniş Amacı:</strong> ${escapeHtml(st.amac)}</p>
         <p><strong>İniş Hikayesi:</strong> ${escapeHtml(st.hikaye)}</p>
         ${topicsHtml}
         ${renderSourcesBox(st.kaynaklar)}`
      : `<p>Bu sure ${surah.period} döneminde, iniş sırasına göre ${surah.nuzul}. sure olarak nazil olmuştur.</p>`;

    // Besmele (Tevbe ve Fatiha hariç üstte gösterilir)
    const bismillahBox = document.getElementById("bismillahBox");
    bismillahBox.classList.toggle("hidden", surah.id === 1 || surah.id === 9);

    renderAyahs(surah, targetAyah);
    updatePrevNextSurahButtons(surah, mode);

    if (targetAyah) {
      setTimeout(() => {
        const el = document.getElementById(`ayah-${surah.id}-${targetAyah}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.classList.add("highlight-ayah");
          setTimeout(() => el.classList.remove("highlight-ayah"), 2600);
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function renderAyahs(surah, targetAyah) {
    const container = document.getElementById("ayahList");
    const html = surah.ayahs
      .map((ayahTuple) => {
        const [num, , trRead, meal, , pageNo, juzNo, globalNo] = ayahTuple;
        const key = `${surah.id}:${num}`;
        const isLearned = Boolean(state.learned[key]);
        const isBookmarked = Boolean(state.bookmarks[key]);
        const specificStory = findAyahStory(surah.id, num);

        return `
        <article class="ayah-card ${isLearned ? "is-learned" : ""}" id="ayah-${surah.id}-${num}">
          <div class="ayah-head">
            <span class="ayah-num-badge">${surah.id}:${num} • Sf. ${pageNo || "-"} • ${juzNo || "-"}. Cüz</span>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${isSecdeAyah(surah.id, num) ? `<span class="pill pill-emerald">Tilavet Secdesi</span>` : ""}
              ${specificStory ? `<span class="pill pill-gold">★ Özel İniş Hikayesi</span>` : ""}
            </div>
          </div>
          ${state.showArabic ? `<div class="ar-text">${formatArabicMushaf(getAyahArabicText(ayahTuple), num, surah.id, globalNo || 0)}</div>` : ""}
          ${state.showTranslit ? `<div class="tr-read">${escapeHtml(trRead)}</div>` : ""}
          ${state.showMeal ? `<div class="tr-meal">${escapeHtml(meal)}</div>` : ""}
          <div class="ayah-actions">
            <button class="ayah-btn" data-act="listen" data-a="${num}" data-g="${globalNo || 0}" type="button">Dinle</button>
            ${specificStory ? `<button class="ayah-btn has-story" data-act="story" data-a="${num}" type="button">✦ İniş Hikayesi</button>` : ""}
            <button class="ayah-btn" data-act="copy" data-a="${num}" type="button">Kopyala</button>
          </div>
        </article>
      `;
      })
      .join("");

    container.innerHTML = html;

    container.querySelectorAll(".ayah-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const ayahNum = Number(btn.dataset.a);
        const act = btn.dataset.act;
        handleAyahAction(surah, ayahNum, act, btn);
      });
    });
  }

  function handleAyahAction(surah, ayahNum, act, btnEl) {
    const key = `${surah.id}:${ayahNum}`;
    const ayahTuple = surah.ayahs[ayahNum - 1];

    if (act === "listen") {
      playFullAyah(Number(btnEl.dataset.g), `${surah.name} ${ayahNum}. Ayet`, null, null, surah.id, ayahNum);
    } else if (act === "story") {
      openAyahStoryModal(surah, ayahTuple);
    } else if (act === "learn") {
      if (state.learned[key]) {
        delete state.learned[key];
        showToast("Öğrenildi işareti kaldırıldı.");
      } else {
        state.learned[key] = true;
        showToast(`${surah.name} ${ayahNum}. ayet öğrenildi!`);
      }
      saveState();
      const card = document.getElementById(`ayah-${surah.id}-${ayahNum}`);
      const on = Boolean(state.learned[key]);
      if (card) card.classList.toggle("is-learned", on);
      btnEl.classList.toggle("active-state", on);
      btnEl.textContent = on ? "✓ Öğrendim" : "Öğrendim";
    } else if (act === "bookmark") {
      if (state.bookmarks[key]) {
        delete state.bookmarks[key];
        showToast("Kayıtlılardan çıkarıldı.");
      } else {
        state.bookmarks[key] = { note: "", ts: Date.now() };
        showToast("Ayet kaydedildi!");
      }
      saveState();
      const on = Boolean(state.bookmarks[key]);
      btnEl.classList.toggle("active-state", on);
      btnEl.textContent = on ? "★ Kayıtlı" : "☆ Kaydet";
    } else if (act === "copy") {
      const text = `${ayahTuple[3]} (${surah.name} Suresi, ${ayahNum}. Ayet)`;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast("Ayet panoya kopyalandı!"));
      } else {
        showToast("Kopyalama desteklenmiyor.");
      }
    }
  }

  function updatePrevNextSurahButtons(surah, mode) {
    const list = mode === "nuzul" ? surahsByNuzul : QURAN;
    const idx = list.findIndex((s) => s.id === surah.id);
    const prev = idx > 0 ? list[idx - 1] : null;
    const next = idx < list.length - 1 ? list[idx + 1] : null;

    const btnPrev = document.getElementById("btnPrevSurah");
    const btnNext = document.getElementById("btnNextSurah");

    if (prev) {
      btnPrev.disabled = false;
      btnPrev.textContent = `← ${prev.name}`;
      btnPrev.onclick = () => openSurah(prev.id, mode);
    } else {
      btnPrev.disabled = true;
      btnPrev.textContent = "← İlk Sure";
    }

    if (next) {
      btnNext.disabled = false;
      btnNext.textContent = `${next.name} →`;
      btnNext.onclick = () => openSurah(next.id, mode);
    } else {
      btnNext.disabled = true;
      btnNext.textContent = "Son Sure →";
    }
  }

  // Modal: Ayet İniş Hikayesi + Kişisel Not
  function openAyahStoryModal(surah, ayahTuple) {
    const [num, ar, trRead, meal] = ayahTuple;
    const key = `${surah.id}:${num}`;
    const specific = findAyahStory(surah.id, num);
    const surahSt = NUZUL.surahStories[surah.id];
    const savedNote = state.bookmarks[key] ? state.bookmarks[key].note || "" : "";

    document.getElementById("modalBadge").textContent = `${surah.name} • ${num}. Ayet (İniş: ${surah.nuzul}. Sure)`;
    document.getElementById("modalTitle").textContent = specific
      ? specific.baslik
      : `${surah.name} Suresi Bağlamı`;

    let bodyHtml = `
      <div class="modal-block">
        <h4>Ayetin Meali</h4>
        <p>${escapeHtml(meal)}</p>
      </div>
    `;

    if (specific) {
      bodyHtml += `
        <div class="modal-block">
          <h4>İniş Sebebi ve Hikayesi (Esbâbü'n-Nüzûl)</h4>
          ${renderParagraphs(specific.olay)}
          ${renderSourcesBox(specific.kaynaklar)}
        </div>
      `;
    } else {
      bodyHtml += `
        <div class="modal-block">
          <h4>Ayetin İniş Bağlamı</h4>
          <p>Bu ayet için klasik <em>Esbâbü'n-Nüzûl</em> kaynaklarında (Vâhidî, Süyûtî) müstakil bir iniş olayı rivayeti yer almamaktadır; <strong>${escapeHtml(surah.name)} Suresi</strong>'nin genel nüzul bağlamı içinde nazil olmuştur. Şahsi yorum veya rivayet dışı bilgi eklenmemiştir.</p>
        </div>
      `;
    }

    if (surahSt) {
      bodyHtml += `
        <div class="modal-block">
          <h4>Surenin İniş Hikayesi ve Amacı (${escapeHtml(surahSt.donem)})</h4>
          <p><strong>Amacı:</strong> ${escapeHtml(surahSt.amac)}</p>
          <p style="margin-top:6px;"><strong>Hikayesi:</strong> ${escapeHtml(surahSt.hikaye)}</p>
          ${renderSourcesBox(surahSt.kaynaklar)}
        </div>
      `;
    }

    bodyHtml += `
      <div class="modal-block">
        <h4>Kişisel Notum</h4>
        <textarea id="modalNoteInput" class="note-textarea" placeholder="Bu ayetle ilgili kendi notunu buraya yazabilirsin...">${escapeHtml(savedNote)}</textarea>
        <div style="margin-top:8px; text-align:right;">
          <button class="btn btn-primary" id="btnSaveNote" type="button">Notu Kaydet</button>
        </div>
      </div>
    `;

    document.getElementById("modalBody").innerHTML = bodyHtml;
    document.getElementById("storyModal").classList.remove("hidden");

    document.getElementById("btnSaveNote").onclick = () => {
      const noteText = document.getElementById("modalNoteInput").value.trim();
      state.bookmarks[key] = { note: noteText, ts: Date.now() };
      saveState();
      showToast("Notun ve ayet kaydedildi!");
      closeModal();
    };
  }

  function closeModal() {
    document.getElementById("storyModal").classList.add("hidden");
  }

  // 6. TÜM 6.236 AYETTE ARAMA + KAYITLILAR
  function runGlobalSearch() {
    const raw = document.getElementById("globalSearchInput").value.trim();
    const meta = document.getElementById("searchMeta");
    const resultsEl = document.getElementById("searchResults");

    if (!raw || raw.length < 2) {
      meta.textContent = "Aramak için en az 2 harf veya sure:ayet (ör. 2:255) yaz.";
      resultsEl.innerHTML = "";
      return;
    }

    // Doğrudan sure:ayet formatı (ör. 2:255 veya 96:1)
    const refMatch = raw.match(/^(\d{1,3})\s*[:.\-/]\s*(\d{1,3})$/);
    if (refMatch) {
      const sId = Number(refMatch[1]);
      const aNo = Number(refMatch[2]);
      const surah = surahById.get(sId);
      if (surah && surah.ayahs[aNo - 1]) {
        const [num, ar, trRead, meal] = surah.ayahs[aNo - 1];
        meta.textContent = `Doğrudan ayet bulundu: ${surah.name} ${num}. Ayet`;
        resultsEl.innerHTML = renderSearchResultCard(surah, num, meal, "");
        bindSearchCardButtons(resultsEl);
        return;
      }
    }

    const qNorm = normTR(raw);
    const hits = [];
    const MAX_HITS = 80;

    for (let i = 0; i < QURAN.length; i++) {
      const s = QURAN[i];
      for (let j = 0; j < s.ayahs.length; j++) {
        const [num, , , meal] = s.ayahs[j];
        if (normTR(meal).includes(qNorm)) {
          hits.push({ surah: s, num, meal });
          if (hits.length >= MAX_HITS) break;
        }
      }
      if (hits.length >= MAX_HITS) break;
    }

    if (!hits.length) {
      meta.textContent = `"${raw}" için ayet bulunamadı.`;
      resultsEl.innerHTML = `<div class="empty-state">Farklı bir kelime deneyebilirsin (ör. merhamet, sabır, yetim, dua).</div>`;
      return;
    }

    meta.textContent = hits.length >= MAX_HITS
      ? `"${raw}" için ilk ${MAX_HITS} sonuç gösteriliyor:`
      : `"${raw}" için ${hits.length} ayet bulundu:`;

    resultsEl.innerHTML = hits
      .map((h) => renderSearchResultCard(h.surah, h.num, h.meal, raw))
      .join("");
    bindSearchCardButtons(resultsEl);
  }

  function highlightMatch(text, query) {
    const safe = escapeHtml(text);
    if (!query || query.length < 2) return safe;
    try {
      const escapedQ = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      return safe.replace(new RegExp(`(${escapedQ})`, "gi"), "<mark>$1</mark>");
    } catch {
      return safe;
    }
  }

  function renderSearchResultCard(surah, num, meal, query, note = "") {
    return `
      <article class="result-card">
        <div class="verse-ref-line">
          <span class="pill pill-emerald">${escapeHtml(surah.name)} • ${surah.id}:${num}</span>
          <span class="surah-meta-mini">İniş: ${surah.nuzul}. Sure (${surah.period})</span>
        </div>
        <div class="tr-meal" style="margin-bottom:10px;">${highlightMatch(meal, query)}</div>
        ${note ? `<div class="story-hikmet" style="margin-bottom:10px;"><strong>Notun:</strong> ${escapeHtml(note)}</div>` : ""}
        <button class="btn btn-soft go-ayah-btn" data-surah="${surah.id}" data-ayah="${num}" type="button">Surede Aç →</button>
      </article>
    `;
  }

  function bindSearchCardButtons(container) {
    container.querySelectorAll(".go-ayah-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        openSurah(Number(btn.dataset.surah), "mushaf", Number(btn.dataset.ayah));
      });
    });
  }

  function updateSavedCounters() {
    const b = document.getElementById("bookmarkCount");
    const l = document.getElementById("learnedTabCount");
    if (b) b.textContent = String(Object.keys(state.bookmarks).length);
    if (l) l.textContent = String(Object.keys(state.learned).length);
  }

  function renderBookmarksList() {
    const el = document.getElementById("bookmarksList");
    const keys = Object.keys(state.bookmarks);
    if (!keys.length) {
      el.innerHTML = `<div class="empty-state">Henüz kaydettiğin bir ayet yok. Ayetlerin altındaki "Kaydet" butonuna basarak buraya ekleyebilirsin.</div>`;
      return;
    }
    el.innerHTML = keys
      .map((k) => {
        const [sId, aNo] = k.split(":").map(Number);
        const s = surahById.get(sId);
        if (!s || !s.ayahs[aNo - 1]) return "";
        return renderSearchResultCard(s, aNo, s.ayahs[aNo - 1][3], "", state.bookmarks[k].note || "");
      })
      .join("");
    bindSearchCardButtons(el);
  }

  function renderLearnedList() {
    const el = document.getElementById("learnedList");
    const keys = Object.keys(state.learned);
    if (!keys.length) {
      el.innerHTML = `<div class="empty-state">Henüz "Öğrendim" işaretli ayet yok. Günlük öğrenme ekranından başlayabilirsin.</div>`;
      return;
    }
    el.innerHTML = keys
      .slice(-100)
      .reverse()
      .map((k) => {
        const [sId, aNo] = k.split(":").map(Number);
        const s = surahById.get(sId);
        if (!s || !s.ayahs[aNo - 1]) return "";
        return renderSearchResultCard(s, aNo, s.ayahs[aNo - 1][3], "");
      })
      .join("");
    bindSearchCardButtons(el);
  }

  // Olay Dinleyicileri
  function bindEvents() {
    document.getElementById("btnHome").addEventListener("click", () => switchTab("anasayfa"));
    document.querySelectorAll(".home-shortcut-btn[data-go-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.goTab));
    });
    const btnQuickSearch = document.getElementById("btnQuickSearch");
    if (btnQuickSearch) {
      btnQuickSearch.addEventListener("click", () => {
        switchTab("arama");
        setTimeout(() => {
          const inp = document.getElementById("globalSearchInput");
          if (inp) inp.focus();
        }, 50);
      });
    }

    document.getElementById("btnTheme").addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      saveState();
      applyPreferences();
    });

    document.querySelectorAll(".nav-tab, .bnav-btn").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });

    // Günlük gün gezintisi (kaldırıldı — eleman varsa bağla)
    const btnPrevDay = document.getElementById("btnPrevDay");
    const btnNextDay = document.getElementById("btnNextDay");
    const btnStartAlak = document.getElementById("btnStartAlak");
    if (btnPrevDay) btnPrevDay.addEventListener("click", () => { dailyPlanOffset--; renderDailyView(); });
    if (btnNextDay) btnNextDay.addEventListener("click", () => { dailyPlanOffset++; renderDailyView(); });
    if (btnStartAlak) btnStartAlak.addEventListener("click", () => openSurah(96, "nuzul"));

    // Sureler filtre (kaldırıldı — eleman varsa bağla)
    const surahFilterInput = document.getElementById("surahFilterInput");
    if (surahFilterInput) surahFilterInput.addEventListener("input", renderSurahList);
    document.querySelectorAll("#surahPeriodChips .chip").forEach((c) => {
      c.addEventListener("click", () => {
        currentSurahPeriod = c.dataset.period;
        document.querySelectorAll("#surahPeriodChips .chip").forEach((x) => x.classList.remove("active"));
        c.classList.add("active");
        renderSurahList();
      });
    });

    // İniş sırası filtre
    const nuzulFilterInput = document.getElementById("nuzulFilterInput");
    if (nuzulFilterInput) nuzulFilterInput.addEventListener("input", renderNuzulTimeline);
    document.querySelectorAll("#nuzulPeriodChips .chip").forEach((c) => {
      c.addEventListener("click", () => {
        currentNuzulPeriod = c.dataset.period;
        document.querySelectorAll("#nuzulPeriodChips .chip").forEach((x) => x.classList.remove("active"));
        c.classList.add("active");
        renderNuzulTimeline();
      });
    });

    // Hikayeler filtre ve tarihsel evre seçimi
    const storyFilterInput = document.getElementById("storyFilterInput");
    if (storyFilterInput) storyFilterInput.addEventListener("input", renderStoriesGrid);
    document.querySelectorAll("#storyEraChips .chip").forEach((c) => {
      c.addEventListener("click", () => {
        currentStoryEra = c.dataset.era;
        document.querySelectorAll("#storyEraChips .chip").forEach((x) => x.classList.remove("active"));
        c.classList.add("active");
        renderStoriesGrid();
      });
    });

    // Siyer Atlası alt sekmeleri, filtre, harita zoom/pan ve sıfırlama
    document.querySelectorAll("#siyerSubtabs .chip").forEach((c) => {
      c.addEventListener("click", () => setSiyerSubtab(c.dataset.ssub));
    });
    const siyerInput = document.getElementById("siyerFilterInput");
    if (siyerInput) siyerInput.addEventListener("input", renderSiyerGrid);
    document.querySelectorAll("#siyerEraChips .chip").forEach((c) => {
      c.addEventListener("click", () => {
        currentSiyerEra = c.dataset.era;
        document.querySelectorAll("#siyerEraChips .chip").forEach((x) => x.classList.remove("active"));
        c.classList.add("active");
        renderSiyerGrid();
      });
    });

    const btnMapZoomIn = document.getElementById("btnMapZoomIn");
    const btnMapZoomOut = document.getElementById("btnMapZoomOut");
    const btnMapFloatIn = document.getElementById("btnMapFloatIn");
    const btnMapFloatOut = document.getElementById("btnMapFloatOut");
    const btnMapFloatReset = document.getElementById("btnMapFloatReset");
    if (btnMapZoomIn) btnMapZoomIn.addEventListener("click", () => zoomSiyerMap(0.4));
    if (btnMapZoomOut) btnMapZoomOut.addEventListener("click", () => zoomSiyerMap(-0.4));
    if (btnMapFloatIn) {
      btnMapFloatIn.addEventListener("pointerdown", (e) => e.stopPropagation());
      btnMapFloatIn.addEventListener("click", (e) => { e.stopPropagation(); zoomSiyerMap(0.4); });
    }
    if (btnMapFloatOut) {
      btnMapFloatOut.addEventListener("pointerdown", (e) => e.stopPropagation());
      btnMapFloatOut.addEventListener("click", (e) => { e.stopPropagation(); zoomSiyerMap(-0.4); });
    }
    if (btnMapFloatReset) {
      btnMapFloatReset.addEventListener("pointerdown", (e) => e.stopPropagation());
      btnMapFloatReset.addEventListener("click", (e) => {
        e.stopPropagation();
        resetSiyerMapZoom();
      });
    }

    const svgWrap = document.getElementById("siyerSvgWrap");
    if (svgWrap) {
      const activePointers = new Map();
      let draggingMap = false;
      let lastMX = 0;
      let lastMY = 0;
      let lastPinchDist = 0;

      const getPinchDist = () => {
        const pts = Array.from(activePointers.values());
        if (pts.length < 2) return 0;
        const dx = pts[0].x - pts[1].x;
        const dy = pts[0].y - pts[1].y;
        return Math.hypot(dx, dy);
      };

      svgWrap.addEventListener("pointerdown", (e) => {
        if (e.target.closest(".map-pin") || e.target.closest(".map-float-controls")) return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        try { svgWrap.setPointerCapture(e.pointerId); } catch {}
        if (activePointers.size === 2) {
          draggingMap = false;
          lastPinchDist = getPinchDist();
        } else if (activePointers.size === 1 && mapZoom > 1) {
          draggingMap = true;
          lastMX = e.clientX;
          lastMY = e.clientY;
        }
      });

      svgWrap.addEventListener("pointermove", (e) => {
        if (!activePointers.has(e.pointerId)) return;
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
        if (activePointers.size === 2) {
          const dist = getPinchDist();
          if (lastPinchDist > 0 && dist > 0) {
            const diff = (dist - lastPinchDist) * 0.008;
            if (Math.abs(diff) > 0.02) {
              zoomSiyerMap(diff);
              lastPinchDist = dist;
            }
          }
          return;
        }
        if (!draggingMap) return;
        const rect = svgWrap.getBoundingClientRect();
        const scaleX = (800 / mapZoom) / Math.max(1, rect.width);
        const scaleY = (560 / mapZoom) / Math.max(1, rect.height);
        mapPanX -= (e.clientX - lastMX) * scaleX;
        mapPanY -= (e.clientY - lastMY) * scaleY;
        lastMX = e.clientX;
        lastMY = e.clientY;
        applySiyerMapViewBox();
      });

      const stopMapDrag = (e) => {
        activePointers.delete(e.pointerId);
        if (activePointers.size < 2) lastPinchDist = 0;
        if (activePointers.size === 0) draggingMap = false;
      };
      svgWrap.addEventListener("pointerup", stopMapDrag);
      svgWrap.addEventListener("pointercancel", stopMapDrag);

      svgWrap.addEventListener("wheel", (e) => {
        if (e.target.closest(".map-float-controls")) return;
        e.preventDefault();
        zoomSiyerMap(e.deltaY < 0 ? 0.25 : -0.25);
      }, { passive: false });
    }

    const btnResetMap = document.getElementById("btnResetSiyerMap");
    if (btnResetMap) {
      btnResetMap.addEventListener("click", () => {
        activeSiyerPlace = null;
        currentSiyerEra = "all";
        if (siyerInput) siyerInput.value = "";
        document.querySelectorAll("#siyerEraChips .chip").forEach((x) => x.classList.toggle("active", x.dataset.era === "all"));
        resetSiyerMapZoom();
        renderSiyerMap();
        renderSiyerGrid();
      });
    }

    // Okuyucu geri butonu (İniş Sırasına döner)
    const btnReaderBack = document.getElementById("btnReaderBack");
    if (btnReaderBack) btnReaderBack.addEventListener("click", () => switchTab("inis"));

    const toggleSetting = (prop) => {
      state[prop] = !state[prop];
      if (!state.showArabic && !state.showTranslit && !state.showMeal) {
        state.showMeal = true;
        showToast("En az bir görünüm açık kalmalıdır.");
      }
      saveState();
      applyPreferences();
      if (currentSurahId) renderAyahs(surahById.get(currentSurahId));
    };

    const tArBtn = document.getElementById("toggleArabic");
    const tTrBtn = document.getElementById("toggleTranslit");
    const tMeBtn = document.getElementById("toggleMeal");
    if (tArBtn) tArBtn.addEventListener("click", () => toggleSetting("showArabic"));
    if (tTrBtn) tTrBtn.addEventListener("click", () => toggleSetting("showTranslit"));
    if (tMeBtn) tMeBtn.addEventListener("click", () => toggleSetting("showMeal"));

    const setScriptMode = (mode) => {
      state.scriptMode = mode;
      saveState();
      applyPreferences();
      if (currentSurahId) renderAyahs(surahById.get(currentSurahId));
      if (currentTab === "mushaf") renderMushafPage(state.mushafPage || 1);
      if (currentTab === "gunluk") renderDailyView();
      showToast(mode === "simple" ? "Kolay Hat (Yeni Başlayan) seçildi." : "Klasik Medine Hattı seçildi.");
    };

    const btnScriptReader = document.getElementById("toggleScriptReader");
    if (btnScriptReader) {
      btnScriptReader.addEventListener("click", () => {
        setScriptMode(state.scriptMode === "simple" ? "uthmani" : "simple");
      });
    }
    const btnScriptSimple = document.getElementById("btnScriptSimple");
    const btnScriptUthmani = document.getElementById("btnScriptUthmani");
    if (btnScriptSimple) btnScriptSimple.addEventListener("click", () => setScriptMode("simple"));
    if (btnScriptUthmani) btnScriptUthmani.addEventListener("click", () => setScriptMode("uthmani"));

    // Kompakt Mushaf Üst Şerit Butonları
    const btnMushafMenuToggle = document.getElementById("btnMushafMenuToggle");
    if (btnMushafMenuToggle) {
      btnMushafMenuToggle.addEventListener("click", () => {
        const tb = document.getElementById("mushafToolbar");
        const arr = document.getElementById("mushafMenuArrow");
        if (!tb) return;
        const hidden = tb.classList.toggle("hidden");
        if (arr) arr.textContent = hidden ? "▾" : "▴";
      });
    }
    const btnMushafNightQuick = document.getElementById("btnMushafNightQuick");
    if (btnMushafNightQuick) {
      btnMushafNightQuick.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        saveState();
        applyPreferences();
      });
    }
    const btnMushafBookmarkQuick = document.getElementById("btnMushafBookmarkQuick");
    if (btnMushafBookmarkQuick) {
      btnMushafBookmarkQuick.addEventListener("click", () => {
        const b = document.getElementById("btnMushafBookmark");
        if (b) b.click();
      });
    }
    const btnMushafFihristQuick = document.getElementById("btnMushafFihristQuick");
    if (btnMushafFihristQuick) {
      btnMushafFihristQuick.addEventListener("click", () => {
        const tb = document.getElementById("mushafToolbar");
        const arr = document.getElementById("mushafMenuArrow");
        if (tb) tb.classList.remove("hidden");
        if (arr) arr.textContent = "▴";
        const secdeDr = document.getElementById("mushafSecdeDrawer");
        if (secdeDr) secdeDr.classList.add("hidden");
        document.getElementById("mushafFihristDrawer").classList.toggle("hidden");
      });
    }

    // Sabit Sürükle-Bırak Ayraç (Mushaf & Meal — hem dokunmatik sürükleme hem tek tıkla yerleştirme)
    let ribbonPlacingScope = null;

    function placeRibbonOnTarget(scope, targetEl) {
      if (!targetEl) return false;

      if (scope === "mushaf" || scope === "meal") {
        const sId = Number(targetEl.dataset.s || 0);
        const aNum = Number(targetEl.dataset.a || 0);
        if (!sId || !aNum) return false;
        const s = surahById.get(sId);

        if (scope === "mushaf") {
          const p = state.mushafPage || 1;
          state.mushafBookmark = {
            page: p,
            ayahKey: `${sId}:${aNum}`,
            label: s ? `${s.name} Suresi` : `Sayfa ${p}`,
            ts: Date.now()
          };
          saveState();
          renderMushafPage(p);
          showToast(`Ayraç yerleştirildi: Sayfa ${p} (${s ? s.name : sId} ${aNum}. Ayet)`);
          return true;
        }

        const vNo = Number(targetEl.dataset.vno || 0);
        if (state.mealOrder === "nuzul") {
          state.mealNuzulBookmark = {
            surahId: sId,
            ayahNum: aNum,
            vahiyNo: vNo || 1,
            name: s ? s.name : `${sId}. Sure`,
            ts: Date.now()
          };
          saveState();
          const prevY = window.scrollY;
          renderMealNuzulStream(null, false);
          window.scrollTo({ top: prevY, behavior: "instant" });
          showToast(`İniş Sıralı Meal ayracı: #${vNo || 1} ${s ? s.name : sId} ${aNum}. Ayet`);
        } else {
          state.mealBookmark = {
            surahId: sId,
            ayahNum: aNum,
            name: s ? s.name : `${sId}. Sure`,
            ts: Date.now()
          };
          saveState();
          renderMealSurah(sId);
          showToast(`Mushaf Sıralı Meal ayracı: ${s ? s.name : sId} ${aNum}. Ayet`);
        }
        return true;
      }

      if (scope === "inis") {
        const vNo = Number(targetEl.dataset.vno || 0);
        if (!vNo) return false;
        state.inisBookmark = { no: vNo, label: targetEl.dataset.label || `#${vNo}` };
        saveState();
        renderNuzulTimeline();
        showToast(`İniş Sırası ayracı koyuldu: #${vNo}`);
        return true;
      }

      if (scope === "hikayeler") {
        const kNo = Number(targetEl.dataset.kno || 0);
        if (!kNo) return false;
        state.hikayeBookmark = { kno: kNo, label: targetEl.dataset.label || `#${kNo}` };
        saveState();
        renderStoriesGrid();
        showToast(`Hikaye ayracı koyuldu: #${kNo}`);
        return true;
      }

      if (scope === "siyer") {
        const sNo = Number(targetEl.dataset.sno || 0);
        if (!sNo) return false;
        state.siyerBookmark = { no: sNo, label: targetEl.dataset.label || `#${sNo}` };
        saveState();
        renderSiyerGrid();
        renderSiyerExtras();
        showToast(`Siyer ayracı koyuldu: #${sNo}`);
        return true;
      }
      return false;
    }

    function setupDraggableRibbon(handleId, scope, selector) {
      const handle = document.getElementById(handleId);
      if (!handle) return;

      let ghost = null;
      let hoveredEl = null;
      let startX = 0;
      let startY = 0;
      let isDragging = false;

      const clearHover = () => {
        if (hoveredEl) {
          hoveredEl.classList.remove("ribbon-drop-hover");
          hoveredEl = null;
        }
      };

      handle.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        startX = e.clientX;
        startY = e.clientY;
        isDragging = false;
        try { handle.setPointerCapture(e.pointerId); } catch {}
      });

      handle.addEventListener("pointermove", (e) => {
        if (!startX && !startY) return;
        const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
        if (!isDragging && dist > 8) {
          isDragging = true;
          ribbonPlacingScope = null;
          handle.classList.remove("placing-mode");
          ghost = document.createElement("div");
          ghost.className = "ribbon-ghost";
          ghost.textContent = "Bırakmak istediğin yere getir";
          document.body.appendChild(ghost);
        }
        if (isDragging && ghost) {
          ghost.style.left = `${e.clientX}px`;
          ghost.style.top = `${e.clientY}px`;
          const elUnder = document.elementFromPoint(e.clientX, e.clientY);
          const candidate = elUnder ? elUnder.closest(selector) : null;
          if (candidate !== hoveredEl) {
            clearHover();
            if (candidate) {
              candidate.classList.add("ribbon-drop-hover");
              hoveredEl = candidate;
            }
          }
        }
      });

      const finishDrag = (e) => {
        if (ghost) {
          ghost.remove();
          ghost = null;
        }
        if (isDragging) {
          const dropTarget = hoveredEl;
          clearHover();
          if (dropTarget) {
            placeRibbonOnTarget(scope, dropTarget);
          } else {
            showToast("Ayracı bir ayetin veya satırın üzerine bırak.");
          }
        } else {
          // Sürüklemeden tek tıklandıysa "dokunup yerleştirme" moduna al
          if (ribbonPlacingScope === scope) {
            ribbonPlacingScope = null;
            handle.classList.remove("placing-mode");
          } else {
            ribbonPlacingScope = scope;
            handle.classList.add("placing-mode");
            showToast("Ayraç koymak istediğin ayete/satıra dokun.");
          }
        }
        isDragging = false;
        startX = 0;
        startY = 0;
      };

      handle.addEventListener("pointerup", finishDrag);
      handle.addEventListener("pointercancel", () => {
        if (ghost) { ghost.remove(); ghost = null; }
        clearHover();
        isDragging = false;
        startX = 0;
        startY = 0;
      });
    }

    setupDraggableRibbon("mushafRibbonHandle", "mushaf", ".mushaf-ayah-span");
    setupDraggableRibbon("mealRibbonHandle", "meal", ".meal-row");
    setupDraggableRibbon("inisRibbonHandle", "inis", ".timeline-card");
    setupDraggableRibbon("hikayeRibbonHandle", "hikayeler", "#storyGrid .story-card");
    setupDraggableRibbon("siyerRibbonHandle", "siyer", "#siyerGrid .story-card");

    // Global Her Sayfada Üstte Sabit Kalan Yer İşareti (Sürükle-Bırak + Tek Tıkla En Üstteki Satırı İşaretle)
    function getActiveRibbonScope() {
      if (currentTab === "mushaf") return { scope: "mushaf", sel: "#mushafPageBody .mushaf-ayah-span" };
      if (currentTab === "meal") return { scope: "meal", sel: "#mealBookBody .meal-row" };
      if (currentTab === "inis") return { scope: "inis", sel: "#nuzulTimeline .timeline-card" };
      if (currentTab === "hikayeler") return { scope: "hikayeler", sel: "#storyGrid .story-card" };
      if (currentTab === "siyer") {
        return currentSiyerSubtab === "kronoloji"
          ? { scope: "siyer", sel: "#siyerChronoBody tr[data-sno]" }
          : { scope: "siyer", sel: "#siyerGrid .story-card" };
      }
      return null;
    }

    function findTopVisibleElement(selector) {
      const topbar = document.querySelector(".topbar");
      const threshold = topbar ? topbar.getBoundingClientRect().bottom + 4 : 110;
      const nodes = [...document.querySelectorAll(selector)];
      for (let i = 0; i < nodes.length; i++) {
        const r = nodes[i].getBoundingClientRect();
        if (r.bottom > threshold) return nodes[i];
      }
      return nodes[0] || null;
    }

    window.updateGlobalRibbonUI = function updateGlobalRibbonUI() {
      const btn = document.getElementById("btnGlobalGoRibbon");
      const posPill = document.getElementById("globalPosPill");
      if (posPill) {
        if (currentTab === "mushaf") {
          const p = state.mushafPage || 1;
          const items = pagesMap.get(p) || [];
          const names = [...new Set(items.map((x) => x.surah.name))];
          const surahShort = names.length > 1 ? `${names[0]}–${names[names.length - 1]}` : (names[0] || "Kur'an");
          posPill.textContent = `${surahShort} · Sf. ${p}`;
          posPill.classList.remove("hidden");
        } else if (currentTab === "meal") {
          if (state.mealOrder === "nuzul" && VAHIY.length) {
            const v = VAHIY[mealNuzulActiveNo - 1] || VAHIY[0];
            const s = v ? surahById.get(v.surah) : null;
            const rLbl = v ? (v.from === v.to ? `${v.from}` : `${v.from}–${v.to}`) : "";
            posPill.textContent = s ? `#${v.no} ${s.name} (${rLbl})` : `İniş #${mealNuzulActiveNo}`;
          } else {
            const sId = state.mealSurah || 1;
            const s = surahById.get(sId);
            posPill.textContent = s ? `${sId}. ${s.name} · ${sId}/114` : `Sure ${sId}/114`;
          }
          posPill.classList.remove("hidden");
        } else {
          posPill.classList.add("hidden");
        }
      }
      if (window.updateFullscreenBars) window.updateFullscreenBars();
      if (!btn) return;
      if (currentTab === "mushaf") {
        btn.innerHTML = state.mushafBookmark
          ? `${uiIcon("ico-pin")} Sf. ${state.mushafBookmark.page}`
          : `${uiIcon("ico-pin")} Kaldığım Yer`;
      } else if (currentTab === "meal") {
        const bm = state.mealOrder === "nuzul" ? state.mealNuzulBookmark : state.mealBookmark;
        if (bm) {
          btn.innerHTML = state.mealOrder === "nuzul"
            ? `${uiIcon("ico-pin")} #${bm.vahiyNo || 1} ${escapeHtml(bm.name)}`
            : `${uiIcon("ico-pin")} ${escapeHtml(bm.name)}${bm.ayahNum ? " · " + bm.ayahNum : ""}`;
        } else {
          btn.innerHTML = `${uiIcon("ico-pin")} Kaldığım Yer`;
        }
      } else if (currentTab === "inis") {
        btn.innerHTML = state.inisBookmark
          ? `${uiIcon("ico-pin")} İniş #${state.inisBookmark.no}`
          : `${uiIcon("ico-pin")} Kaldığım Yer`;
      } else if (currentTab === "hikayeler") {
        btn.innerHTML = state.hikayeBookmark
          ? `${uiIcon("ico-pin")} #${state.hikayeBookmark.kno}`
          : `${uiIcon("ico-pin")} Kaldığım Yer`;
      } else if (currentTab === "siyer") {
        btn.innerHTML = state.siyerBookmark
          ? `${uiIcon("ico-pin")} Siyer #${state.siyerBookmark.no}`
          : `${uiIcon("ico-pin")} Kaldığım Yer`;
      }
    };

    function bindRibbonDragHandle(handleEl) {
      if (!handleEl) return;
      let gGhost = null;
      let gHovered = null;
      let gStartX = 0;
      let gStartY = 0;
      let gDrag = false;
      const gClear = () => {
        if (gHovered) { gHovered.classList.remove("ribbon-drop-hover"); gHovered = null; }
      };

      handleEl.addEventListener("pointerdown", (e) => {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        gStartX = e.clientX;
        gStartY = e.clientY;
        gDrag = false;
        try { handleEl.setPointerCapture(e.pointerId); } catch {}
      });

      handleEl.addEventListener("pointermove", (e) => {
        if (!gStartX && !gStartY) return;
        const info = getActiveRibbonScope();
        if (!info) return;
        const dist = Math.hypot(e.clientX - gStartX, e.clientY - gStartY);
        if (!gDrag && dist > 8) {
          gDrag = true;
          gGhost = document.createElement("div");
          gGhost.className = "ribbon-ghost";
          gGhost.textContent = "Bırakmak istediğin yere getir";
          document.body.appendChild(gGhost);
        }
        if (gDrag && gGhost) {
          gGhost.style.left = `${e.clientX}px`;
          gGhost.style.top = `${e.clientY}px`;
          const elUnder = document.elementFromPoint(e.clientX, e.clientY);
          const cand = elUnder ? elUnder.closest(info.sel) : null;
          if (cand !== gHovered) {
            gClear();
            if (cand) { cand.classList.add("ribbon-drop-hover"); gHovered = cand; }
          }
        }
      });

      handleEl.addEventListener("pointerup", () => {
        const info = getActiveRibbonScope();
        if (gGhost) { gGhost.remove(); gGhost = null; }
        if (gDrag) {
          const drop = gHovered;
          gClear();
          if (drop && info) {
            placeRibbonOnTarget(info.scope, drop);
            window.updateGlobalRibbonUI();
          } else {
            showToast("Ayracı bir ayetin veya kartın üzerine bırak.");
          }
        } else if (info) {
          // Tek tık: O an ekranın en üstünde görünen satıra/ayete ayracı koy
          const topEl = findTopVisibleElement(info.sel);
          if (topEl) {
            placeRibbonOnTarget(info.scope, topEl);
            window.updateGlobalRibbonUI();
          }
        }
        gDrag = false;
        gStartX = 0;
        gStartY = 0;
      });

      handleEl.addEventListener("pointercancel", () => {
        if (gGhost) { gGhost.remove(); gGhost = null; }
        gClear();
        gDrag = false;
        gStartX = 0;
        gStartY = 0;
      });
    }

    bindRibbonDragHandle(document.getElementById("globalRibbonHandle"));
    bindRibbonDragHandle(document.getElementById("fsRibbonHandle"));

    function clearBookmarkForScope(scope) {
      let cleared = false;
      if (scope === "mushaf" && state.mushafBookmark) {
        state.mushafBookmark = null;
        saveState();
        renderMushafPage(state.mushafPage || 1);
        cleared = true;
      } else if (scope === "meal") {
        if (state.mealOrder === "nuzul" && state.mealNuzulBookmark) {
          state.mealNuzulBookmark = null;
          saveState();
          renderMealNuzulStream(null, false);
          cleared = true;
        } else if (state.mealOrder !== "nuzul" && state.mealBookmark) {
          state.mealBookmark = null;
          saveState();
          renderMealSurah(state.mealSurah || 1);
          cleared = true;
        }
      } else if (scope === "inis" && state.inisBookmark) {
        state.inisBookmark = null;
        saveState();
        renderNuzulTimeline();
        cleared = true;
      } else if (scope === "hikayeler" && state.hikayeBookmark) {
        state.hikayeBookmark = null;
        saveState();
        renderStoriesGrid();
        cleared = true;
      } else if (scope === "siyer" && state.siyerBookmark) {
        state.siyerBookmark = null;
        saveState();
        renderSiyerGrid();
        renderSiyerExtras();
        cleared = true;
      }
      if (cleared) {
        if (window.updateGlobalRibbonUI) window.updateGlobalRibbonUI();
        showToast("Yer işareti kaldırıldı.");
      }
      return cleared;
    }

    // Sayfa üzerindeki yer işareti okuna basılı tutunca yer işaretini kaldır
    let tagHoldTimer = null;
    document.addEventListener("pointerdown", (e) => {
      const tag = e.target.closest(".ribbon-marker-tag");
      if (!tag) return;
      e.stopPropagation();
      clearTimeout(tagHoldTimer);
      tagHoldTimer = setTimeout(() => {
        tagHoldTimer = null;
        clearBookmarkForScope(currentTab);
      }, 480);
    }, true);

    const cancelTagHold = () => {
      if (tagHoldTimer) {
        clearTimeout(tagHoldTimer);
        tagHoldTimer = null;
      }
    };
    document.addEventListener("pointerup", cancelTagHold, true);
    document.addEventListener("pointercancel", cancelTagHold, true);
    document.addEventListener("pointermove", cancelTagHold, true);

    const btnGlobalGo = document.getElementById("btnGlobalGoRibbon");
    if (btnGlobalGo) {
      let goHoldTimer = null;
      let goWasLong = false;
      btnGlobalGo.addEventListener("pointerdown", () => {
        goWasLong = false;
        clearTimeout(goHoldTimer);
        goHoldTimer = setTimeout(() => {
          goHoldTimer = null;
          goWasLong = true;
          clearBookmarkForScope(currentTab);
        }, 550);
      });
      const stopGoHold = () => {
        if (goHoldTimer) { clearTimeout(goHoldTimer); goHoldTimer = null; }
      };
      btnGlobalGo.addEventListener("pointerup", stopGoHold);
      btnGlobalGo.addEventListener("pointercancel", stopGoHold);
      btnGlobalGo.addEventListener("pointerleave", stopGoHold);

      btnGlobalGo.addEventListener("click", (e) => {
        if (goWasLong) { e.preventDefault(); goWasLong = false; return; }
        if (currentTab === "mushaf") {
          goToSavedMushaf();
        } else if (currentTab === "meal") {
          goToSavedMeal();
        } else if (currentTab === "inis") {
          if (!state.inisBookmark) { showToast("Henüz İniş Sırası ayracı koymadın."); return; }
          const el = document.querySelector(`#nuzulTimeline .timeline-card[data-vno="${state.inisBookmark.no}"]`);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
          showToast(`İniş Sırası #${state.inisBookmark.no}`);
        } else if (currentTab === "hikayeler") {
          if (!state.hikayeBookmark) { showToast("Henüz Hikaye ayracı koymadın."); return; }
          const el = document.querySelector(`#storyGrid .story-card[data-kno="${state.hikayeBookmark.kno}"]`);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
          showToast(`İniş Hikayesi #${state.hikayeBookmark.kno}`);
        } else if (currentTab === "siyer") {
          if (!state.siyerBookmark) { showToast("Henüz Siyer ayracı koymadın."); return; }
          setSiyerSubtab("harita");
          const el = document.querySelector(`#siyerGrid .story-card[data-sno="${state.siyerBookmark.no}"]`);
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
          showToast(`Siyer #${state.siyerBookmark.no}`);
        }
      });
    }

    // Tek tıkla yerleştirme modu aktifken hedefe dokununca ayracı koy
    document.addEventListener("click", (e) => {
      if (!ribbonPlacingScope) return;
      if (e.target.closest(".ribbon-drag-pill")) return;
      const selMap = {
        mushaf: ".mushaf-ayah-span",
        meal: ".meal-row",
        inis: ".timeline-card",
        hikayeler: "#storyGrid .story-card",
        siyer: "#siyerGrid .story-card"
      };
      const target = e.target.closest(selMap[ribbonPlacingScope]);
      if (target) {
        e.preventDefault();
        e.stopPropagation();
        const sc = ribbonPlacingScope;
        ribbonPlacingScope = null;
        document.querySelectorAll(".ribbon-drag-pill").forEach((b) => b.classList.remove("placing-mode"));
        placeRibbonOnTarget(sc, target);
      }
    }, true);

    const btnInisGoRibbon = document.getElementById("btnInisGoRibbon");
    if (btnInisGoRibbon) {
      btnInisGoRibbon.addEventListener("click", () => {
        if (!state.inisBookmark) { showToast("Henüz İniş Sırası ayracı koymadın."); return; }
        const el = document.querySelector(`#nuzulTimeline .timeline-card[data-vno="${state.inisBookmark.no}"]`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        showToast(`İniş Sırası #${state.inisBookmark.no}`);
      });
    }
    const btnHikayeGoRibbon = document.getElementById("btnHikayeGoRibbon");
    if (btnHikayeGoRibbon) {
      btnHikayeGoRibbon.addEventListener("click", () => {
        if (!state.hikayeBookmark) { showToast("Henüz Hikaye ayracı koymadın."); return; }
        const el = document.querySelector(`#storyGrid .story-card[data-kno="${state.hikayeBookmark.kno}"]`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        showToast(`İniş Hikayesi #${state.hikayeBookmark.kno}`);
      });
    }
    const btnSiyerGoRibbon = document.getElementById("btnSiyerGoRibbon");
    if (btnSiyerGoRibbon) {
      btnSiyerGoRibbon.addEventListener("click", () => {
        if (!state.siyerBookmark) { showToast("Henüz Siyer ayracı koymadın."); return; }
        setSiyerSubtab("harita");
        const el = document.querySelector(`#siyerGrid .story-card[data-sno="${state.siyerBookmark.no}"]`);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        showToast(`Siyer #${state.siyerBookmark.no}`);
      });
    }

    // Sabit "Kaldığım Yere Git" butonları (Mushaf & Meal)
    const goToSavedMushaf = () => {
      if (!state.mushafBookmark || !state.mushafBookmark.page) {
        showToast("Henüz Mushaf ayracı koymadın; kırmızı ayracı bir ayete sürükle.");
        return;
      }
      renderMushafPage(state.mushafBookmark.page);
      if (state.mushafBookmark.ayahKey) {
        setTimeout(() => {
          const el = document.querySelector("#mushafPageBody .mushaf-ayah-span.has-ribbon");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 80);
      }
      showToast(`Kaldığın yer açıldı: Sayfa ${state.mushafBookmark.page}`);
    };
    const btnMushafGoRibbon = document.getElementById("btnMushafGoRibbon");
    if (btnMushafGoRibbon) btnMushafGoRibbon.addEventListener("click", goToSavedMushaf);

    const goToSavedMeal = () => {
      if (state.mealOrder === "nuzul") {
        if (!state.mealNuzulBookmark || !state.mealNuzulBookmark.surahId) {
          showToast("Henüz İniş Sıralı Meal ayracı koymadın; simgesini bir satıra sürükle.");
          return;
        }
        const targetV = state.mealNuzulBookmark.vahiyNo || 1;
        renderMealNuzulStream(targetV, false);
        setTimeout(() => {
          const el = document.querySelector("#mealBookBody .meal-row.has-ribbon");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 120);
        showToast(`Kaldığın İniş Sıralı Meal açıldı: #${targetV} ${state.mealNuzulBookmark.name}`);
      } else {
        if (!state.mealBookmark || !state.mealBookmark.surahId) {
          showToast("Henüz Mushaf Sıralı Meal ayracı koymadın; simgesini bir satıra sürükle.");
          return;
        }
        renderMealSurah(state.mealBookmark.surahId);
        setTimeout(() => {
          const el = document.querySelector("#mealBookBody .meal-row.has-ribbon");
          if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 120);
        showToast(`Kaldığın Mushaf Sıralı Meal açıldı: ${state.mealBookmark.name}`);
      }
    };
    const btnMealGoRibbon = document.getElementById("btnMealGoRibbon");
    if (btnMealGoRibbon) btnMealGoRibbon.addEventListener("click", goToSavedMeal);

    // Mushaf (604 Sayfa) kontrolleri
    const btnMushafBookmark = document.getElementById("btnMushafBookmark");
    if (btnMushafBookmark) {
      btnMushafBookmark.addEventListener("click", () => {
        const p = state.mushafPage || 1;
        const label = document.getElementById("mushafMetaSurah").textContent;
        state.mushafBookmark = { page: p, label, ts: Date.now() };
        saveState();
        updateMushafBookmarkStrip();
        showToast(`Sayfa ${p} kaldığın yer olarak kaydedildi!`);
      });
    }
    const btnMushafGoBookmark = document.getElementById("btnMushafGoBookmark");
    if (btnMushafGoBookmark) {
      btnMushafGoBookmark.addEventListener("click", () => {
        if (state.mushafBookmark && state.mushafBookmark.page) {
          renderMushafPage(state.mushafBookmark.page);
          showToast(`Kayıtlı Sayfa ${state.mushafBookmark.page} açıldı.`);
        } else {
          showToast("Henüz kayıtlı bir sayfa yok.");
        }
      });
    }
    const btnMushafFihrist = document.getElementById("btnMushafFihrist");
    if (btnMushafFihrist) {
      btnMushafFihrist.addEventListener("click", () => {
        const secdeDr = document.getElementById("mushafSecdeDrawer");
        if (secdeDr) secdeDr.classList.add("hidden");
        document.getElementById("mushafFihristDrawer").classList.toggle("hidden");
      });
    }
    const btnMushafSecde = document.getElementById("btnMushafSecde");
    if (btnMushafSecde) {
      btnMushafSecde.addEventListener("click", () => {
        document.getElementById("mushafFihristDrawer").classList.add("hidden");
        document.getElementById("mushafSecdeDrawer").classList.toggle("hidden");
      });
    }

    // Sadece Meal E-Book kompakt üst şerit kontrolleri
    const btnMealMenuToggle = document.getElementById("btnMealMenuToggle");
    if (btnMealMenuToggle) {
      btnMealMenuToggle.addEventListener("click", () => {
        const tb = document.getElementById("mealToolbar");
        const arr = document.getElementById("mealMenuArrow");
        if (!tb) return;
        const hidden = tb.classList.toggle("hidden");
        if (arr) arr.textContent = hidden ? "▾" : "▴";
      });
    }
    const btnMealNightQuick = document.getElementById("btnMealNightQuick");
    if (btnMealNightQuick) {
      btnMealNightQuick.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        saveState();
        applyPreferences();
      });
    }
    const btnMealBookmarkQuick = document.getElementById("btnMealBookmarkQuick");
    if (btnMealBookmarkQuick) {
      btnMealBookmarkQuick.addEventListener("click", () => {
        const b = document.getElementById("btnMealBookmark");
        if (b) b.click();
      });
    }
    const btnMealFihristQuick = document.getElementById("btnMealFihristQuick");
    if (btnMealFihristQuick) {
      btnMealFihristQuick.addEventListener("click", () => {
        const tb = document.getElementById("mealToolbar");
        const arr = document.getElementById("mealMenuArrow");
        if (tb) tb.classList.toggle("hidden");
        if (arr && tb) arr.textContent = tb.classList.contains("hidden") ? "▾" : "▴";
      });
    }

    // Sadece Meal sekmesi kontrolleri (Mushaf Sıralı / Kesintisiz Ayet-Ayet İniş Sıralı)
    document.querySelectorAll("#mealOrderBar .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        const nextOrder = chip.dataset.mealOrder === "nuzul" ? "nuzul" : "mushaf";
        if (state.mealOrder === nextOrder) return;
        state.mealOrder = nextOrder;
        if (nextOrder === "nuzul") {
          mealNuzulActiveNo = 1;
          mealNuzulLoadedCount = 12;
          saveState();
          populateMealSelect();
          renderMealNuzulStream(null, false);
          window.scrollTo({ top: 0, behavior: "instant" });
          showToast("İniş Sıralı Meal: #1 Alak (1–5) ile başladı.");
        } else {
          state.mealSurah = 1;
          saveState();
          populateMealSelect();
          renderMealSurah(1);
          showToast("Mushaf Sıralı Meal: 1. Fâtiha açıldı.");
        }
      });
    });

    const mealSourceSel = document.getElementById("mealSourceSelect");
    if (mealSourceSel) {
      mealSourceSel.value = state.mealSource || "elmalili";
      mealSourceSel.addEventListener("change", () => {
        const val = mealSourceSel.value;
        state.mealSource = (val === "vakfi" || val === "yildirim") ? val : "elmalili";
        saveState();
        if (state.mealOrder === "nuzul") {
          const prevY = window.scrollY;
          renderMealNuzulStream(null, false);
          window.scrollTo({ top: prevY, behavior: "instant" });
        } else {
          renderMealSurah(state.mealSurah || 1);
        }
        renderAnaSayfa();
        showToast(`Meal kaynağı: ${getMealSourceLabel()}`);
      });
    }

    const mealSel = document.getElementById("mealSurahSelect");
    if (mealSel) {
      mealSel.addEventListener("change", () => {
        if (state.mealOrder === "nuzul") {
          renderMealNuzulStream(Number(mealSel.value), false);
        } else {
          renderMealSurah(Number(mealSel.value));
        }
      });
    }

    // İniş Sıralı Meal'de aşağı kaydırdıkça otomatik devamını yükle ve üstteki Sure/Ayet göstergesini canlı güncelle
    window.addEventListener("scroll", () => {
      if (currentTab !== "meal" || state.mealOrder !== "nuzul" || !VAHIY.length) return;
      const bodyEl = document.getElementById("mealBookBody");
      if (!bodyEl) return;
      // Canlı görünür vahiy bloğunu tespit et
      const divs = bodyEl.querySelectorAll(".meal-vahiy-divider");
      let activeV = mealNuzulActiveNo;
      for (let i = 0; i < divs.length; i++) {
        const r = divs[i].getBoundingClientRect();
        if (r.top <= 165) {
          activeV = Number(divs[i].dataset.vno) || activeV;
        } else {
          break;
        }
      }
      if (activeV !== mealNuzulActiveNo) {
        mealNuzulActiveNo = activeV;
        if (window.updateGlobalRibbonUI) window.updateGlobalRibbonUI();
      }
      // Sayfanın altına yaklaşınca sonraki 12 vahiy bloğunu kesintisiz ekle
      if (mealNuzulLoadedCount < VAHIY.length) {
        const distBottom = document.documentElement.scrollHeight - (window.scrollY + window.innerHeight);
        if (distBottom < 700) {
          mealNuzulLoadedCount = Math.min(VAHIY.length, mealNuzulLoadedCount + 12);
          renderMealNuzulStream(null, true);
        }
      }
    }, { passive: true });
    const btnMealPrev = document.getElementById("btnMealPrev");
    const btnMealNext = document.getElementById("btnMealNext");
    if (btnMealPrev) {
      btnMealPrev.addEventListener("click", () => {
        const ordered = getMealOrderedSurahs();
        const curIdx = ordered.findIndex((x) => x.id === (state.mealSurah || 1));
        if (curIdx > 0) renderMealSurah(ordered[curIdx - 1].id);
      });
    }
    if (btnMealNext) {
      btnMealNext.addEventListener("click", () => {
        const ordered = getMealOrderedSurahs();
        const curIdx = ordered.findIndex((x) => x.id === (state.mealSurah || 1));
        if (curIdx >= 0 && curIdx < ordered.length - 1) renderMealSurah(ordered[curIdx + 1].id);
      });
    }
    const btnMealBookmark = document.getElementById("btnMealBookmark");
    if (btnMealBookmark) {
      btnMealBookmark.addEventListener("click", () => {
        const s = surahById.get(state.mealSurah || 1);
        if (!s) return;
        state.mealBookmark = { surahId: s.id, name: s.name, ts: Date.now() };
        saveState();
        updateMealBookmarkStrip();
        showToast(`${s.name} Suresi Meal ayracı olarak kaydedildi!`);
      });
    }
    const btnMealGoBookmark = document.getElementById("btnMealGoBookmark");
    if (btnMealGoBookmark) {
      btnMealGoBookmark.addEventListener("click", () => {
        if (state.mealBookmark && state.mealBookmark.surahId) {
          renderMealSurah(state.mealBookmark.surahId);
          showToast(`Kayıtlı ${state.mealBookmark.name} Suresi açıldı.`);
        } else {
          showToast("Henüz kayıtlı Meal ayracı yok.");
        }
      });
    }
    const btnMealFontUp = document.getElementById("btnMealFontUp");
    const btnMealFontDown = document.getElementById("btnMealFontDown");
    if (btnMealFontUp) btnMealFontUp.addEventListener("click", () => { state.fontScale = Math.min(1.6, +(state.fontScale + 0.1).toFixed(2)); saveState(); applyPreferences(); });
    if (btnMealFontDown) btnMealFontDown.addEventListener("click", () => { state.fontScale = Math.max(0.8, +(state.fontScale - 0.1).toFixed(2)); saveState(); applyPreferences(); });
    const fihristSearchInput = document.getElementById("fihristSearchInput");
    if (fihristSearchInput) fihristSearchInput.addEventListener("input", renderMushafFihrist);

    const goPageFn = () => {
      const val = Number(document.getElementById("mushafPageInput").value);
      if (val >= 1 && val <= 604) {
        renderMushafPage(val);
      } else {
        showToast("Lütfen 1 ile 604 arasında bir sayfa numarası gir.");
      }
    };
    const btnMushafGoPage = document.getElementById("btnMushafGoPage");
    if (btnMushafGoPage) btnMushafGoPage.addEventListener("click", goPageFn);
    const mushafPageInput = document.getElementById("mushafPageInput");
    if (mushafPageInput) {
      mushafPageInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") goPageFn();
      });
    }
    const mushafJuzSelect = document.getElementById("mushafJuzSelect");
    if (mushafJuzSelect) {
      mushafJuzSelect.addEventListener("change", () => {
        const j = Number(mushafJuzSelect.value);
        renderMushafPage(juzStartPage.get(j) || 1);
      });
    }
    const btnMushafPrev = document.getElementById("btnMushafPrev");
    const btnMushafNext = document.getElementById("btnMushafNext");
    if (btnMushafPrev) btnMushafPrev.addEventListener("click", () => renderMushafPage((state.mushafPage || 1) - 1, "prev"));
    if (btnMushafNext) btnMushafNext.addEventListener("click", () => renderMushafPage((state.mushafPage || 1) + 1, "next"));

    const changeMushafZoom = (delta) => {
      const cur = Number(state.mushafFontScale) || 1;
      state.mushafFontScale = Math.max(0.75, Math.min(2.2, +(cur + delta).toFixed(2)));
      saveState();
      applyPreferences();
    };

    const btnMushafFontUp = document.getElementById("btnMushafFontUp");
    const btnMushafFontDown = document.getElementById("btnMushafFontDown");
    const btnMushafZoomQuickIn = document.getElementById("btnMushafZoomQuickIn");
    const btnMushafZoomQuickOut = document.getElementById("btnMushafZoomQuickOut");
    if (btnMushafFontUp) btnMushafFontUp.addEventListener("click", () => changeMushafZoom(0.14));
    if (btnMushafFontDown) btnMushafFontDown.addEventListener("click", () => changeMushafZoom(-0.14));
    if (btnMushafZoomQuickIn) btnMushafZoomQuickIn.addEventListener("click", () => changeMushafZoom(0.14));
    if (btnMushafZoomQuickOut) btnMushafZoomQuickOut.addEventListener("click", () => changeMushafZoom(-0.14));

    const btnGlobalAudioToggle = document.getElementById("btnGlobalAudioToggle");
    if (btnGlobalAudioToggle) {
      btnGlobalAudioToggle.addEventListener("click", () => {
        state.audioEnabled = !state.audioEnabled;
        saveState();
        applyPreferences();
        if (!state.audioEnabled) {
          stopCurrentAudio();
          if (window.stopMealTts) window.stopMealTts();
          showToast("Seslendir kapatıldı.");
        } else {
          showToast(currentTab === "meal"
            ? "Meal Seslendir açıldı — Başlamak istediğin ayete dokun."
            : "Seslendir açıldı — Tek tık: kelime, Basılı tut: ayet.");
        }
      });
    }

    const btnMushafNight = document.getElementById("btnMushafNight");
    if (btnMushafNight) {
      btnMushafNight.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        saveState();
        applyPreferences();
      });
    }

    // Mobil / APK için iki parmakla SADECE ayetleri yakınlaştırma + Gerçekçi 3D Kitap Sayfa Çevirme (Yarısından fazlası çevrilince geçer, yoksa geri döner)
    const mushafFrame = document.querySelector("#view-mushaf .mushaf-page-frame");
    const mushafBodyEl = document.getElementById("mushafPageBody");
    if (mushafFrame && mushafBodyEl) {
      let peekEl = mushafFrame.querySelector(".mushaf-turn-peek");
      if (!peekEl) {
        peekEl = document.createElement("div");
        peekEl.className = "mushaf-turn-peek";
        mushafFrame.insertBefore(peekEl, mushafBodyEl);
      }
      let shadowEl = mushafFrame.querySelector(".mushaf-turn-shadow");
      if (!shadowEl) {
        shadowEl = document.createElement("div");
        shadowEl.className = "mushaf-turn-shadow";
        mushafFrame.appendChild(shadowEl);
      }

      let pinchStartDist = 0;
      let pinchStartScale = 1;
      let swipeStartX = 0;
      let swipeStartY = 0;
      let swipeActive = false;
      let dragAxis = ""; // "x" | "y" | ""
      let lastDx = 0;
      let turnBusy = false;

      const resetPageTransform = (animated = true) => {
        mushafBodyEl.style.transition = animated ? "transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)" : "none";
        mushafBodyEl.style.transform = "rotateY(0deg)";
        peekEl.style.opacity = "0";
        shadowEl.style.opacity = "0";
        if (animated) {
          setTimeout(() => {
            if (!swipeActive && !turnBusy) {
              mushafBodyEl.style.transition = "";
              mushafBodyEl.style.transform = "";
              mushafBodyEl.style.transformOrigin = "";
            }
          }, 300);
        }
      };

      mushafFrame.addEventListener("touchstart", (e) => {
        if (turnBusy) return;
        if (e.touches.length === 2) {
          swipeActive = false;
          dragAxis = "";
          resetPageTransform(false);
          pinchStartDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          pinchStartScale = Number(state.mushafFontScale) || 1;
        } else if (e.touches.length === 1) {
          swipeActive = true;
          dragAxis = "";
          lastDx = 0;
          swipeStartX = e.touches[0].clientX;
          swipeStartY = e.touches[0].clientY;
        }
      }, { passive: true });

      mushafFrame.addEventListener("touchmove", (e) => {
        if (turnBusy) return;
        if (e.touches.length === 2 && pinchStartDist > 0) {
          swipeActive = false;
          e.preventDefault();
          const dist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          const ratio = dist / pinchStartDist;
          state.mushafFontScale = Math.max(0.75, Math.min(2.2, +(pinchStartScale * ratio).toFixed(2)));
          applyPreferences();
          return;
        }
        if (!swipeActive || e.touches.length !== 1) return;

        const dx = e.touches[0].clientX - swipeStartX;
        const dy = e.touches[0].clientY - swipeStartY;
        if (!dragAxis) {
          if (Math.abs(dx) < 10 && Math.abs(dy) < 10) return;
          dragAxis = Math.abs(dx) > Math.abs(dy) * 1.15 ? "x" : "y";
        }
        if (dragAxis !== "x") return;

        const curP = state.mushafPage || 1;
        // RTL Kur'an yönü: soldan sağa (dx > 0) = Sonraki Sayfa, sağdan sola (dx < 0) = Önceki Sayfa
        const canNext = dx > 0 && curP < 604;
        const canPrev = dx < 0 && curP > 1;
        if (!canNext && !canPrev) {
          lastDx = 0;
          return;
        }

        e.preventDefault();
        lastDx = dx;
        const w = Math.max(240, mushafFrame.clientWidth || window.innerWidth);
        const progress = Math.min(1, Math.abs(dx) / w);
        const deg = progress * 88;

        mushafBodyEl.style.transition = "none";
        if (dx > 0) {
          mushafBodyEl.style.transformOrigin = "right center";
          mushafBodyEl.style.transform = `rotateY(${deg.toFixed(1)}deg)`;
          peekEl.textContent = progress >= 0.5 ? `Sayfa ${curP + 1} (Bırak: Geç)` : `Sayfa ${curP + 1} →`;
          shadowEl.style.background = `linear-gradient(90deg, rgba(0,0,0,0) ${Math.round((1 - progress) * 60)}%, rgba(0,0,0,${(progress * 0.34).toFixed(2)}) 100%)`;
        } else {
          mushafBodyEl.style.transformOrigin = "left center";
          mushafBodyEl.style.transform = `rotateY(${(-deg).toFixed(1)}deg)`;
          peekEl.textContent = progress >= 0.5 ? `Sayfa ${curP - 1} (Bırak: Geç)` : `← Sayfa ${curP - 1}`;
          shadowEl.style.background = `linear-gradient(270deg, rgba(0,0,0,0) ${Math.round((1 - progress) * 60)}%, rgba(0,0,0,${(progress * 0.34).toFixed(2)}) 100%)`;
        }
        peekEl.style.opacity = String(Math.min(1, progress * 1.4).toFixed(2));
        shadowEl.style.opacity = "1";
      }, { passive: false });

      mushafFrame.addEventListener("touchend", () => {
        if (pinchStartDist > 0) {
          pinchStartDist = 0;
          saveState();
          swipeActive = false;
          dragAxis = "";
          return;
        }
        if (!swipeActive) return;
        swipeActive = false;
        if (dragAxis !== "x" || lastDx === 0) {
          dragAxis = "";
          return;
        }
        dragAxis = "";

        const curP = state.mushafPage || 1;
        const w = Math.max(240, mushafFrame.clientWidth || window.innerWidth);
        const progress = Math.abs(lastDx) / w;
        const goNext = lastDx > 0 && curP < 604;
        const goPrev = lastDx < 0 && curP > 1;

        // Yarısından fazlası çevrildiyse (progress >= 0.5) yeni sayfaya geç, değilse eski sayfaya geri dön
        if (progress >= 0.5 && (goNext || goPrev)) {
          turnBusy = true;
          const targetPage = goNext ? curP + 1 : curP - 1;
          mushafBodyEl.style.transition = "transform 0.2s ease-in";
          mushafBodyEl.style.transform = goNext ? "rotateY(92deg)" : "rotateY(-92deg)";
          setTimeout(() => {
            renderMushafPage(targetPage);
            mushafBodyEl.style.transition = "none";
            mushafBodyEl.style.transformOrigin = goNext ? "left center" : "right center";
            mushafBodyEl.style.transform = goNext ? "rotateY(-32deg)" : "rotateY(32deg)";
            peekEl.style.opacity = "0";
            shadowEl.style.opacity = "0";
            requestAnimationFrame(() => {
              mushafBodyEl.style.transition = "transform 0.26s cubic-bezier(0.22, 1, 0.36, 1)";
              mushafBodyEl.style.transform = "rotateY(0deg)";
              setTimeout(() => {
                mushafBodyEl.style.transition = "";
                mushafBodyEl.style.transform = "";
                mushafBodyEl.style.transformOrigin = "";
                turnBusy = false;
              }, 270);
            });
          }, 200);
        } else {
          resetPageTransform(true);
        }
      }, { passive: true });
    }

    // Ses hızı ve Durdur kontrolleri
    const btnAudioSlow = document.getElementById("btnAudioSlow");
    const btnAudioStop = document.getElementById("btnAudioStop");
    if (btnAudioSlow) {
      btnAudioSlow.addEventListener("click", () => {
        state.audioSlow = !state.audioSlow;
        saveState();
        applyPreferences();
        if (currentAudio) currentAudio.playbackRate = state.audioSlow ? 0.82 : 1.0;
        showToast(state.audioSlow ? "Yavaş okuma (0.82x) açıldı." : "Normal okuma hızı (1.0x) seçildi.");
      });
    }
    if (btnAudioStop) btnAudioStop.addEventListener("click", stopCurrentAudio);

    // Tek Tık = Kelimeyi Oku | Basılı Tut (420ms) = Kaldığı Yerden Ayeti (ve Devamını) Oku | Kaydırma = Sesi Kesmeden Devam Et!
    let pressTimer = null;
    let pressWordEl = null;
    let pressStartX = 0;
    let pressStartY = 0;
    let movedTooMuch = false;
    let longPressFired = false;

    const clearPress = () => {
      if (pressTimer) {
        clearTimeout(pressTimer);
        pressTimer = null;
      }
      pressWordEl = null;
    };

    document.addEventListener("pointerdown", (e) => {
      const wordEl = e.target.closest(".ar-word");
      if (!wordEl) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;

      longPressFired = false;
      movedTooMuch = false;
      pressStartX = e.clientX;
      pressStartY = e.clientY;

      // Ses çalarken ekrana dokunup aşağı/yukarı kaydırınca ses KESİLMESİN; sadece parmak hareket etmeden tek tık yapılırsa pointerup'ta durdur!
      if (currentAudio) {
        pressWordEl = wordEl;
        return;
      }

      // Üst çubuktaki "Seslendir" butonu kapalıysa yanlışlıkla ses çalmasın (varsayılan KAPALI)
      if (!state.audioEnabled) return;

      pressWordEl = wordEl;
      pressTimer = setTimeout(() => {
        if (movedTooMuch) return;
        longPressFired = true;
        pressTimer = null;
        const ayahEl = wordEl.closest(".mushaf-ayah-span, .ayah-card, #dailyVerseBox");
        if (ayahEl) {
          playContinuousFromAyah(ayahEl);
        } else {
          const sId = Number(wordEl.dataset.s);
          const aNum = Number(wordEl.dataset.a);
          const gNo = Number(wordEl.dataset.g);
          playFullAyah(gNo, `${sId}:${aNum}`);
        }
      }, 420);
    });

    document.addEventListener("pointermove", (e) => {
      if (!pressWordEl) return;
      if (Math.hypot(e.clientX - pressStartX, e.clientY - pressStartY) > 10) {
        movedTooMuch = true;
        clearPress();
      }
    }, { passive: true });

    document.addEventListener("pointerup", () => {
      const targetWord = pressWordEl;
      const wasMoved = movedTooMuch;
      clearPress();
      if (!targetWord || wasMoved || longPressFired) return;

      // Parmağını kaydırmadan bilerek tek tık yaptıysa ve ses çalıyorsa durdur
      if (currentAudio) {
        stopCurrentAudio();
        showToast("Tilavet durduruldu.");
        return;
      }

      if (!state.audioEnabled) return;
      speakSingleWord(
        Number(targetWord.dataset.s),
        Number(targetWord.dataset.a),
        Number(targetWord.dataset.w),
        targetWord
      );
    });

    document.addEventListener("pointercancel", clearPress);
    document.addEventListener("pointerleave", (e) => {
      if (pressWordEl && e.target === pressWordEl) clearPress();
    });
    document.addEventListener("contextmenu", (e) => {
      if (e.target.closest(".ar-word")) e.preventDefault();
    });

    const btnFontUp = document.getElementById("btnFontUp");
    const btnFontDown = document.getElementById("btnFontDown");
    if (btnFontUp) {
      btnFontUp.addEventListener("click", () => {
        state.fontScale = Math.min(1.45, +(state.fontScale + 0.1).toFixed(2));
        saveState();
        applyPreferences();
      });
    }
    if (btnFontDown) {
      btnFontDown.addEventListener("click", () => {
        state.fontScale = Math.max(0.8, +(state.fontScale - 0.1).toFixed(2));
        saveState();
        applyPreferences();
      });
    }

    // Arama & Alt sekmeler (kaldırıldı — eleman varsa bağla)
    const btnRunSearch = document.getElementById("btnRunSearch");
    const globalSearchInput = document.getElementById("globalSearchInput");
    if (btnRunSearch) btnRunSearch.addEventListener("click", runGlobalSearch);
    if (globalSearchInput) {
      globalSearchInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") runGlobalSearch();
      });
    }
    document.querySelectorAll(".tag-btn").forEach((t) => {
      t.addEventListener("click", () => {
        if (globalSearchInput) globalSearchInput.value = t.dataset.q;
        runGlobalSearch();
      });
    });

    const subtabSearchBtn = document.getElementById("subtabSearchBtn");
    const subtabBookmarksBtn = document.getElementById("subtabBookmarksBtn");
    const subtabLearnedBtn = document.getElementById("subtabLearnedBtn");
    if (subtabSearchBtn && subtabBookmarksBtn && subtabLearnedBtn) {
      const setSearchSubtab = (which) => {
        subtabSearchBtn.classList.toggle("active", which === "search");
        subtabBookmarksBtn.classList.toggle("active", which === "bookmarks");
        subtabLearnedBtn.classList.toggle("active", which === "learned");
        document.getElementById("searchPanel").classList.toggle("hidden", which !== "search");
        document.getElementById("bookmarksPanel").classList.toggle("hidden", which !== "bookmarks");
        document.getElementById("learnedPanel").classList.toggle("hidden", which !== "learned");
        if (which === "bookmarks") renderBookmarksList();
        if (which === "learned") renderLearnedList();
      };
      subtabSearchBtn.addEventListener("click", () => setSearchSubtab("search"));
      subtabBookmarksBtn.addEventListener("click", () => setSearchSubtab("bookmarks"));
      subtabLearnedBtn.addEventListener("click", () => setSearchSubtab("learned"));
    }

    // Modal kapatma
    document.getElementById("btnCloseModal").addEventListener("click", closeModal);
    document.getElementById("storyModal").addEventListener("click", (e) => {
      if (e.target.id === "storyModal") closeModal();
    });

    // Sinematik Belgesel Oynatıcı Kontrolleri
    document.getElementById("btnCloseCinema").addEventListener("click", closeCinema);
    document.getElementById("cinemaModal").addEventListener("click", (e) => {
      if (e.target.id === "cinemaModal") closeCinema();
    });
    document.getElementById("btnCinemaPrev").addEventListener("click", () => {
      cinemaPaused = false;
      document.getElementById("btnCinemaPlayPause").innerHTML = uiIcon("ico-pause");
      document.getElementById("cinemaStage").classList.remove("is-paused");
      playCinemaScene(Math.max(0, cinemaIndex - 1));
    });
    document.getElementById("btnCinemaNext").addEventListener("click", () => {
      cinemaPaused = false;
      document.getElementById("btnCinemaPlayPause").innerHTML = uiIcon("ico-pause");
      document.getElementById("cinemaStage").classList.remove("is-paused");
      playCinemaScene(cinemaIndex + 1);
    });
    document.getElementById("btnCinemaPlayPause").addEventListener("click", () => {
      if (cinemaIndex >= cinemaScenes.length - 1 && cinemaPaused) {
        cinemaPaused = false;
        document.getElementById("btnCinemaPlayPause").innerHTML = uiIcon("ico-pause");
        document.getElementById("cinemaStage").classList.remove("is-paused");
        playCinemaScene(0);
        return;
      }
      cinemaPaused = !cinemaPaused;
      document.getElementById("btnCinemaPlayPause").innerHTML = cinemaPaused ? uiIcon("ico-play") : uiIcon("ico-pause");
      document.getElementById("cinemaStage").classList.toggle("is-paused", cinemaPaused);
      if (cinemaPaused) {
        stopCinemaMedia();
      } else {
        playCinemaScene(cinemaIndex);
      }
    });
    document.getElementById("btnCinemaMute").addEventListener("click", () => {
      cinemaMuted = !cinemaMuted;
      document.getElementById("btnCinemaMute").innerHTML = cinemaMuted ? `${uiIcon("ico-vol-off")} Sessiz` : `${uiIcon("ico-vol-on")} Ses Açık`;
      if (!cinemaPaused) playCinemaScene(cinemaIndex);
    });

    const btnOpenMapFree = document.getElementById("btnOpenSiyerMapFree");
    if (btnOpenMapFree) btnOpenMapFree.addEventListener("click", () => openSiyerMapModal(null));
    const btnCloseSiyerMap = document.getElementById("btnCloseSiyerMap");
    if (btnCloseSiyerMap) btnCloseSiyerMap.addEventListener("click", closeSiyerMapModal);
    const siyerMapModal = document.getElementById("siyerMapModal");
    if (siyerMapModal) {
      siyerMapModal.addEventListener("click", (e) => {
        if (e.target === siyerMapModal) closeSiyerMapModal();
      });
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        if (document.body.classList.contains("reading-fullscreen")) {
          exitReadingFullscreen();
          return;
        }
        closeModal();
        closeCinema();
        closeSiyerMapModal();
      }
    });

    const btnBottomMore = document.getElementById("btnBottomMore");
    const btnDesktopMore = document.getElementById("btnDesktopMore");
    const moreModal = document.getElementById("moreModal");
    const btnCloseMoreModal = document.getElementById("btnCloseMoreModal");
    const openMoreModal = () => {
      if (!moreModal) return;
      if (btnBottomMore) {
        document.querySelectorAll(".bnav-btn").forEach((b) => b.classList.remove("active"));
        btnBottomMore.classList.add("active");
      }
      if (PLAY_SAFE_MODE) {
        const body = moreModal.querySelector(".more-modal-body");
        if (body && !body.dataset.safeApplied) {
          body.dataset.safeApplied = "1";
          body.innerHTML = `
            <details class="more-section" open>
              <summary>Kullanım Kılavuzu &amp; İpuçları</summary>
              <div class="more-content">
                <p>• <strong>Mushaf Sayfa Çevirme:</strong> Gerçek Kur'an-ı Kerim düzeninde parmağınızı <em>soldan sağa</em> kaydırarak sonraki sayfaya, <em>sağdan sola</em> kaydırarak önceki sayfaya geçebilirsiniz.</p>
                <p>• <strong>Yer İşareti ():</strong> Üst sabit çubuktaki butonuna tek dokunarak ekrandaki ilk ayete ayraç koyabilir veya sürükleyip istediğiniz ayete bırakabilirsiniz. Kaldırmak için işaretine basılı tutun.</p>
                <p>• <strong>Tam Ekran Okuma (⛶):</strong> Mushaf ve Sadece Meal'de sağ üstteki <code>⛶</code> ikonuyla tam ekrana geçebilirsiniz.</p>
                <p>• <strong>14 Tilavet Secdesi:</strong> Diyanet/Hanefî Mushafı'ndaki 14 secde ayeti <code>SECDE</code> rozetiyle işaretlidir.</p>
                <p>• <strong>İniş Sırası &amp; Siyer Atlası:</strong> 123 vahiy adımı ve 60 bölümlük haritalı Siyer Atlası tamamen çevrimdışı çalışır.</p>
                <p>• <strong>iPhone / iPad'e Uygulama Olarak Ekleme:</strong> Safari'de alt ortadaki <em>Paylaş</em> (⬆) düğmesine basıp <em>"Ana Ekrana Ekle"</em> seçeneğini seçerseniz tam ekran ve internetsiz çalışan bir iOS uygulaması olarak telefonunuza eklenir.</p>
              </div>
            </details>
            <details class="more-section">
              <summary>Gizlilik Politikası</summary>
              <div class="more-content">
                <p><strong>Kur'an Rehberi</strong> uygulaması kullanıcılarından hiçbir kişisel veri (ad, e-posta, telefon, konum, cihaz kimliği veya kullanım analitiği) toplamaz, saklamaz ve üçüncü taraflarla paylaşmaz.</p>
                <p>• <strong>%100 Çevrimdışı:</strong> Tüm içerik cihaz içinde yer alır; internet bağlantısı, reklam ağı veya takip çerezi kullanılmaz.</p>
                <p>• <strong>Yerel Depolama:</strong> Kaldığınız sayfa, yer işaretleri ve tema tercihi yalnızca kendi cihazınızda saklanır.</p>
              </div>
            </details>
            <details class="more-section">
              <summary>Kaynaklar &amp; Açık Lisanslar</summary>
              <div class="more-content">
                <p>• <strong>Kur'an-ı Kerim Arapça Metni:</strong> <a href="https://tanzil.net" target="_blank" rel="noopener">Tanzil Project (tanzil.net)</a> — <em>Creative Commons Attribution 3.0 (CC BY 3.0)</em>.</p>
                <p>• <strong>Yazı Tipleri:</strong> <em>Scheherazade New</em> (SIL International) ve <em>Amiri Quran</em> türevi yerel Bilgisayar Hattı — <em>SIL Open Font License (OFL) 1.1</em>.</p>
                <p>• <strong>Türkçe Meal:</strong> Elmalılı Muhammed Hamdi Yazır Meali (kamu malı).</p>
                <p>• <strong>Esbâb-ı Nüzûl, Hadis &amp; Siyer Kaynakları:</strong> Sahîh-i Buhârî, Sahîh-i Müslim, Riyâzü's-Sâlihîn, Vâhidî, Süyûtî (<em>el-İtkân</em>), İbn Hişâm, İbn Sa'd ve TDV İslâm Ansiklopedisi.</p>
              </div>
            </details>
            <details class="more-section">
              <summary>ℹUygulama Hakkında</summary>
              <div class="more-content">
                <p><strong>Kur'an Rehberi</strong>, Kur'an-ı Kerim'i kolay hatla okumak, Türkçe mealiyle anlamak, 123 vahiy adımıyla iniş sırasını, 140 sahîh iniş hikayesini ve 60 bölümlük Siyer Atlası'nı sade ve %100 çevrimdışı arayüzle sunan ücretsiz, reklamsız bir eğitim/ibadet rehberidir.</p>
                <p><strong>Sürüm:</strong> v2.2.0</p>
              </div>
            </details>`;
        }
      }
      moreModal.classList.remove("hidden");
    };
    const closeMoreModal = () => {
      if (moreModal) moreModal.classList.add("hidden");
      switchTab("anasayfa");
      window.scrollTo({ top: 0, behavior: "instant" });
    };
    if (btnBottomMore) btnBottomMore.addEventListener("click", openMoreModal);
    if (btnDesktopMore) btnDesktopMore.addEventListener("click", openMoreModal);
    if (btnCloseMoreModal) btnCloseMoreModal.addEventListener("click", closeMoreModal);
    if (moreModal) {
      moreModal.addEventListener("click", (e) => {
        if (e.target === moreModal) closeMoreModal();
      });
    }

    // Tam Ekran Okuma Modu (Mushaf ve Meal — üst sabit çubuktan tek tıkla)
    const btnGlobalFs = document.getElementById("btnGlobalFullscreen");
    const btnMushafFs = document.getElementById("btnMushafFullscreen");
    const btnMealFs = document.getElementById("btnMealFullscreen");
    const btnFsExit = document.getElementById("btnFsExit");
    const btnFsPrev = document.getElementById("btnFsPrev");
    const btnFsNext = document.getElementById("btnFsNext");
    const btnFsGoRibbon = document.getElementById("btnFsGoRibbon");
    const btnFsAudioToggle = document.getElementById("btnFsAudioToggle");
    if (btnGlobalFs) btnGlobalFs.addEventListener("click", enterReadingFullscreen);
    if (btnMushafFs) btnMushafFs.addEventListener("click", enterReadingFullscreen);
    if (btnMealFs) btnMealFs.addEventListener("click", enterReadingFullscreen);
    if (btnFsExit) btnFsExit.addEventListener("click", exitReadingFullscreen);
    if (btnFsGoRibbon) {
      btnFsGoRibbon.addEventListener("click", () => {
        const mainGo = document.getElementById("btnGlobalGoRibbon");
        if (mainGo) mainGo.click();
      });
    }
    if (btnFsAudioToggle) {
      btnFsAudioToggle.addEventListener("click", () => {
        const mainAud = document.getElementById("btnGlobalAudioToggle");
        if (mainAud) mainAud.click();
      });
    }
    if (btnFsPrev) {
      btnFsPrev.addEventListener("click", () => {
        if (currentTab === "mushaf") {
          // Mushaf sağdan sola kitap olduğu için soldaki buton Sonraki Sayfa (+1)
          renderMushafPage((state.mushafPage || 1) + 1, "next");
        } else if (currentTab === "meal") {
          if (state.mealOrder === "nuzul") {
            renderMealNuzulStream(Math.max(1, mealNuzulActiveNo - 1), false);
          } else {
            renderMealSurah((state.mealSurah || 1) - 1);
          }
        }
      });
    }
    if (btnFsNext) {
      btnFsNext.addEventListener("click", () => {
        if (currentTab === "mushaf") {
          // Mushaf sağdan sola kitap olduğu için sağdaki buton Önceki Sayfa (-1)
          renderMushafPage((state.mushafPage || 1) - 1, "prev");
        } else if (currentTab === "meal") {
          if (state.mealOrder === "nuzul") {
            renderMealNuzulStream(Math.min(VAHIY.length, mealNuzulActiveNo + 1), false);
          } else {
            renderMealSurah((state.mealSurah || 1) + 1);
          }
        }
      });
    }
  }

  // Başlat (Yalnızca Ana Sayfa anında çizilir; diğer sekmeler ilk açılışta tembel yüklenir)
  function init() {
    applyPreferences();
    bindEvents();
    renderAnaSayfa();
    renderedTabs.anasayfa = true;
    if (window.updateGlobalRibbonUI) window.updateGlobalRibbonUI();
    initSideFastScroller();
  }

  // Hikaye & Siyer için Sağ Kenar Hızlı Kaydırma Çubuğu
  function initSideFastScroller() {
    const scroller = document.getElementById("sideFastScroller");
    const track = document.getElementById("sfsTrack");
    const thumb = document.getElementById("sfsThumb");
    const bubble = document.getElementById("sfsBubble");
    if (!scroller || !track || !thumb || !bubble) return;

    let dragging = false;

    const getScrollRatio = () => {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      return Math.max(0, Math.min(1, window.scrollY / maxScroll));
    };

    const updateThumbPos = () => {
      const show = currentTab === "hikayeler" || currentTab === "siyer";
      scroller.classList.toggle("hidden", !show);
      if (!show) return;
      const trackH = track.clientHeight || 1;
      const thumbH = thumb.offsetHeight || 44;
      const ratio = getScrollRatio();
      thumb.style.top = `${Math.round(ratio * Math.max(0, trackH - thumbH))}px`;
    };

    const getVisibleCardLabel = (ratio) => {
      if (currentTab === "hikayeler") {
        const total = (NUZUL.ayahStories || []).length || 140;
        const idx = Math.max(1, Math.min(total, Math.round(ratio * (total - 1)) + 1));
        return `✦ Hikaye #${idx} / ${total}`;
      }
      if (currentTab === "siyer") {
        const total = (SIYER.events || []).length || 60;
        const idx = Math.max(1, Math.min(total, Math.round(ratio * (total - 1)) + 1));
        return `Siyer #${idx} / ${total}`;
      }
      return "";
    };

    const scrollToClientY = (clientY) => {
      const rect = track.getBoundingClientRect();
      const thumbH = thumb.offsetHeight || 44;
      const usable = Math.max(1, rect.height - thumbH);
      const ratio = Math.max(0, Math.min(1, (clientY - rect.top - thumbH / 2) / usable));
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      window.scrollTo({ top: Math.round(ratio * maxScroll), behavior: "instant" });
      thumb.style.top = `${Math.round(ratio * usable)}px`;
      bubble.textContent = getVisibleCardLabel(ratio);
      bubble.style.top = `${Math.max(110, Math.min(window.innerHeight - 90, clientY))}px`;
      bubble.classList.remove("hidden");
    };

    scroller.addEventListener("pointerdown", (e) => {
      dragging = true;
      try { scroller.setPointerCapture(e.pointerId); } catch {}
      scrollToClientY(e.clientY);
    });
    scroller.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      scrollToClientY(e.clientY);
    });
    const stopDrag = () => {
      if (!dragging) return;
      dragging = false;
      setTimeout(() => bubble.classList.add("hidden"), 350);
    };
    scroller.addEventListener("pointerup", stopDrag);
    scroller.addEventListener("pointercancel", stopDrag);

    window.addEventListener("scroll", () => {
      if (!dragging) updateThumbPos();
    }, { passive: true });
    window.addEventListener("resize", updateThumbPos, { passive: true });
    window.updateSideFastScroller = updateThumbPos;
    updateThumbPos();
  }

  const btnSiyerBack = document.getElementById("btnSiyerBackToOrigin");
  if (btnSiyerBack) {
    btnSiyerBack.addEventListener("click", () => {
      returnFromSiyerMap();
    });
  }
  window.addEventListener("popstate", () => {
    if (currentTab === "siyer" && siyerReturnCtx) {
      returnFromSiyerMap();
    }
  });

  // Sadece Meal Sürekli Seslendirme Motoru — YALNIZCA Mushaf Sıralı'da Hayri Küçükdeniz Gerçek İnsan Sesi (Tahmini yanlış vurgu yok, üst sabit şeritte mini oynatıcı)
  let mealTtsActive = false;
  let mealTtsRowEl = null;
  let mealTtsSessionId = 0;
  let hayriAudio = null;
  let hayriSurahId = 0;

  function formatMmSs(sec) {
    const s = Math.max(0, Math.floor(Number(sec) || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${String(r).padStart(2, "0")}`;
  }

  function updateMealMiniBar(show) {
    const bar = document.getElementById("mealAudioMiniBar");
    if (!bar) return;
    bar.classList.toggle("hidden", !show);
    if (!show) return;
    const tmEl = document.getElementById("mamTime");
    const ppBtn = document.getElementById("btnMamPlayPause");
    if (tmEl && hayriAudio) {
      const curSec = hayriAudio.currentTime || 0;
      const durSec = hayriAudio.duration || (window.HAYRI_MEAL_MAP && window.HAYRI_MEAL_MAP[String(hayriSurahId)] ? window.HAYRI_MEAL_MAP[String(hayriSurahId)].dur : 0);
      tmEl.textContent = `${formatMmSs(curSec)}/${formatMmSs(durSec)}`;
    }
    if (ppBtn && hayriAudio) {
      ppBtn.innerHTML = hayriAudio.paused ? uiIcon("ico-play") : uiIcon("ico-pause");
    }
  }

  function clearMealTtsHighlight() {
    document.querySelectorAll("#mealBookBody .meal-row.reading-meal-active").forEach((el) => {
      el.classList.remove("reading-meal-active");
    });
    mealTtsRowEl = null;
  }

  function stopMealTts() {
    mealTtsActive = false;
    mealTtsSessionId++;
    hayriSurahId = 0;
    clearMealTtsHighlight();
    updateMealMiniBar(false);
    if (hayriAudio) {
      try {
        hayriAudio.onerror = null;
        hayriAudio.onloadedmetadata = null;
        hayriAudio.pause();
        hayriAudio.removeAttribute("src");
        hayriAudio.load();
      } catch {}
    }
    try { if (window.AndroidMealTTS && window.AndroidMealTTS.stop) window.AndroidMealTTS.stop(); } catch {}
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch {}
  }
  window.stopMealTts = stopMealTts;
  window.onNativeMealTtsDone = function () {};

  function ensureHayriAudio() {
    if (hayriAudio) return hayriAudio;
    hayriAudio = new Audio();
    hayriAudio.preload = "auto";
    hayriAudio.addEventListener("timeupdate", () => {
      if (!mealTtsActive || !hayriSurahId) return;
      updateMealMiniBar(true);
    });
    hayriAudio.addEventListener("ended", () => {
      if (!mealTtsActive) return;
      if (state.mealOrder !== "nuzul" && hayriSurahId < 114) {
        const nextS = hayriSurahId + 1;
        renderMealSurah(nextS);
        setTimeout(() => {
          if (!mealTtsActive) return;
          const firstRow = document.querySelector(`#mealBookBody .meal-row[data-s="${nextS}"]`);
          if (firstRow) speakMealRowEl(firstRow);
          else stopMealTts();
        }, 220);
        return;
      }
      stopMealTts();
      showToast("Sure sesli meali tamamlandı.");
    });
    return hayriAudio;
  }

  function speakMealRowEl(rowEl) {
    if (PLAY_SAFE_MODE) return;
    if (!rowEl) { stopMealTts(); return; }
    // Sesli meal yalnızca Mushaf Sıralı modunda çalışır
    if (state.mealOrder === "nuzul") return;

    const sId = Number(rowEl.dataset.s || 0);
    const hayriMap = window.HAYRI_MEAL_MAP || null;
    const entry = hayriMap ? hayriMap[String(sId)] : null;

    if (!entry || !entry.file) {
      showToast("Bu sure için Hayri Küçükdeniz kaydı bulunamadı.");
      return;
    }

    // Hayri Küçükdeniz birebir Suat Yıldırım mealini okuduğu için ekrandaki metni otomatik eşitle
    if (state.mealSource !== "yildirim" && MEAL_YILDIRIM["1"]) {
      state.mealSource = "yildirim";
      saveState();
      const srcSel = document.getElementById("mealSourceSelect");
      if (srcSel) srcSel.value = "yildirim";
      renderMealSurah(sId);
      showToast("Sesli okuma ile birebir Suat Yıldırım meali açıldı.");
    }

    stopCurrentAudio();
    try { if (window.AndroidMealTTS && window.AndroidMealTTS.stop) window.AndroidMealTTS.stop(); } catch {}
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch {}

    mealTtsActive = true;
    mealTtsSessionId++;
    const mySess = mealTtsSessionId;
    clearMealTtsHighlight();

    const audio = ensureHayriAudio();
    const mp3Url = `https://archive.org/download/HayriKucukdeniz/${encodeURIComponent(entry.file)}`;
    updateMealMiniBar(true);

    // Aynı sure zaten çalıyorsa duraklat/devam et
    if (hayriSurahId === sId && audio.src === mp3Url && audio.readyState >= 1) {
      if (audio.paused) audio.play().catch(() => {});
      else audio.pause();
      updateMealMiniBar(true);
      return;
    }

    hayriSurahId = sId;
    audio.onerror = () => {
      if (mealTtsSessionId !== mySess || !mealTtsActive) return;
      stopMealTts();
      showToast("Hayri Küçükdeniz sesli meal için internet bağlantısı gerekiyor.");
    };
    audio.onloadedmetadata = () => {
      if (mealTtsSessionId !== mySess || !mealTtsActive) return;
      updateMealMiniBar(true);
    };
    audio.src = mp3Url;
    audio.play().then(() => {
      if (mealTtsSessionId === mySess) updateMealMiniBar(true);
    }).catch((err) => {
      if (mealTtsSessionId === mySess && mealTtsActive && (!err || err.name !== "AbortError")) {
        stopMealTts();
        showToast("Hayri Küçükdeniz sesli meal için internet bağlantısı gerekiyor.");
      }
    });
  }

  // Üst sabit şeritteki ufak Mini Oynatıcı butonları
  (function bindMealMiniBar() {
    const barEl = document.getElementById("mealAudioMiniBar");
    if (!barEl) return;
    barEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-mam]");
      if (!btn) return;
      const act = btn.dataset.mam;
      if (act === "back" && hayriAudio && isFinite(hayriAudio.duration)) {
        hayriAudio.currentTime = Math.max(0, (hayriAudio.currentTime || 0) - 10);
        updateMealMiniBar(true);
      } else if (act === "fwd" && hayriAudio && isFinite(hayriAudio.duration)) {
        hayriAudio.currentTime = Math.min(hayriAudio.duration - 0.5, (hayriAudio.currentTime || 0) + 10);
        updateMealMiniBar(true);
      } else if (act === "pp" && hayriAudio) {
        if (hayriAudio.paused) hayriAudio.play().catch(() => {});
        else hayriAudio.pause();
        updateMealMiniBar(true);
      } else if (act === "close") {
        stopMealTts();
        showToast("Meal seslendirme durduruldu.");
      }
    });
  })();

  // Meal satırına kaydırmadan tek tıkla seslendirmeyi başlat / durdur
  (function bindMealRowAudioTap() {
    const bodyEl = document.getElementById("mealBookBody");
    if (!bodyEl) return;
    let sx = 0, sy = 0, moved = false, downRow = null;
    bodyEl.addEventListener("pointerdown", (e) => {
      const row = e.target.closest(".meal-row");
      if (!row) return;
      if (e.pointerType === "mouse" && e.button !== 0) return;
      downRow = row;
      sx = e.clientX;
      sy = e.clientY;
      moved = false;
    });
    bodyEl.addEventListener("pointermove", (e) => {
      if (!downRow) return;
      if (Math.hypot(e.clientX - sx, e.clientY - sy) > 10) moved = true;
    }, { passive: true });
    bodyEl.addEventListener("pointerup", () => {
      const targetRow = downRow;
      const wasMoved = moved;
      downRow = null;
      if (!targetRow || wasMoved) return;
      if (!state.audioEnabled) return;
      if (mealTtsActive && mealTtsRowEl === targetRow) {
        stopMealTts();
        showToast("Meal seslendirme durduruldu.");
        return;
      }
      speakMealRowEl(targetRow);
    });
  })();

  function updateFullscreenBars() {
    const topBar = document.getElementById("fsTopBar");
    const botBar = document.getElementById("fsBottomBar");
    const infoEl = document.getElementById("fsTopInfo");
    const cntEl = document.getElementById("fsPageCounter");
    const prevBtn = document.getElementById("btnFsPrev");
    const nextBtn = document.getElementById("btnFsNext");
    const isFs = document.body.classList.contains("reading-fullscreen");
    if (topBar) topBar.classList.toggle("hidden", !isFs);
    if (botBar) botBar.classList.toggle("hidden", !isFs);
    if (!isFs) return;

    if (currentTab === "mushaf") {
      const p = state.mushafPage || 1;
      const items = pagesMap.get(p) || [];
      const firstSurah = items.length ? items[0].surah : surahById.get(1);
      const juzNo = items.length ? (items[0].ayah[6] || 1) : 1;
      const sName = firstSurah ? firstSurah.name : "Kur'an";
      const nuzulNo = firstSurah ? firstSurah.nuzul : 1;
      if (infoEl) infoEl.textContent = `${sName} · Sf. ${p} · ${juzNo}. Cüz · İniş: ${nuzulNo}`;
      if (cntEl) cntEl.textContent = `${p} / 604`;
      if (prevBtn) { prevBtn.textContent = "← Sonraki"; prevBtn.disabled = p >= 604; }
      if (nextBtn) { nextBtn.textContent = "Önceki →"; nextBtn.disabled = p <= 1; }
    } else if (currentTab === "meal") {
      if (prevBtn) prevBtn.textContent = "← Önceki";
      if (nextBtn) nextBtn.textContent = "Sonraki →";
      if (state.mealOrder === "nuzul" && VAHIY.length) {
        const v = VAHIY[mealNuzulActiveNo - 1] || VAHIY[0];
        const s = v ? surahById.get(v.surah) : null;
        const rLbl = v ? (v.from === v.to ? `${v.from}` : `${v.from}–${v.to}`) : "";
        if (infoEl) infoEl.textContent = `İniş #${v.no} · ${s ? s.name : ""} (${rLbl}. Ayet)`;
        if (cntEl) cntEl.textContent = `Vahiy ${v.no} / ${VAHIY.length}`;
        if (prevBtn) prevBtn.disabled = v.no <= 1;
        if (nextBtn) nextBtn.disabled = v.no >= VAHIY.length;
      } else {
        const sId = state.mealSurah || 1;
        const s = surahById.get(sId);
        if (infoEl) infoEl.textContent = s ? `${sId}. ${s.name} · İniş: ${s.nuzul}. Sure · ${s.period}` : `Sure ${sId}`;
        if (cntEl) cntEl.textContent = `${sId} / 114`;
        if (prevBtn) prevBtn.disabled = sId <= 1;
        if (nextBtn) nextBtn.disabled = sId >= 114;
      }
    }
  }
  window.updateFullscreenBars = updateFullscreenBars;

  function enterReadingFullscreen() {
    document.body.classList.add("reading-fullscreen");
    updateFullscreenBars();
    try {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } catch {}
  }

  function exitReadingFullscreen() {
    document.body.classList.remove("reading-fullscreen");
    updateFullscreenBars();
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {}
  }

  // Android APK geri tuşu entegrasyonu (true = uygulama içinde işlendi, false = çıkılabilir)
  window.handleAndroidBack = function () {
    if (document.body.classList.contains("reading-fullscreen")) {
      exitReadingFullscreen();
      return true;
    }
    const moreM = document.getElementById("moreModal");
    if (moreM && !moreM.classList.contains("hidden")) {
      moreM.classList.add("hidden");
      switchTab("anasayfa");
      window.scrollTo({ top: 0, behavior: "instant" });
      return true;
    }
    const mapModal = document.getElementById("siyerMapModal");
    if (mapModal && !mapModal.classList.contains("hidden")) {
      closeSiyerMapModal();
      return true;
    }
    const cinema = document.getElementById("cinemaModal");
    if (cinema && !cinema.classList.contains("hidden")) {
      closeCinema();
      return true;
    }
    const modal = document.getElementById("storyModal");
    if (modal && !modal.classList.contains("hidden")) {
      closeModal();
      return true;
    }
    if (currentTab === "siyer" && siyerReturnCtx) {
      returnFromSiyerMap();
      return true;
    }
    const okumaView = document.getElementById("view-okuma");
    if (okumaView && okumaView.classList.contains("active")) {
      switchTab("inis");
      return true;
    }
    if (currentTab !== "anasayfa") {
      switchTab("anasayfa");
      return true;
    }
    return false;
  };

  // Çevrimdışı PWA Service Worker kaydı (yalnızca https veya localhost üzerinde)
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }

  init();
})();
