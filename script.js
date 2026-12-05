const SURAHS = [
  [1,"الفاتحة",7,"m",1],[2,"البقرة",286,"d",2],[3,"آل عمران",200,"d",50],[4,"النساء",176,"d",77],
  [5,"المائدة",120,"d",106],[6,"الأنعام",165,"m",128],[7,"الأعراف",206,"m",151],[8,"الأنفال",75,"d",177],
  [9,"التوبة",129,"d",187],[10,"يونس",109,"m",208],[11,"هود",123,"m",221],[12,"يوسف",111,"m",235],
  [13,"الرعد",43,"d",249],[14,"إبراهيم",52,"m",255],[15,"الحجر",99,"m",262],[16,"النحل",128,"m",267],
  [17,"الإسراء",111,"m",282],[18,"الكهف",110,"m",293],[19,"مريم",98,"m",305],[20,"طه",135,"m",312],
  [21,"الأنبياء",112,"m",322],[22,"الحج",78,"d",332],[23,"المؤمنون",118,"m",342],[24,"النور",64,"d",350],
  [25,"الفرقان",77,"m",359],[26,"الشعراء",227,"m",367],[27,"النمل",93,"m",377],[28,"القصص",88,"m",385],
  [29,"العنكبوت",69,"m",396],[30,"الروم",60,"m",404],[31,"لقمان",34,"m",411],[32,"السجدة",30,"m",415],
  [33,"الأحزاب",73,"d",418],[34,"سبأ",54,"m",428],[35,"فاطر",45,"m",434],[36,"يس",83,"m",440],
  [37,"الصافات",182,"m",446],[38,"ص",88,"m",453],[39,"الزمر",75,"m",458],[40,"غافر",85,"m",467],
  [41,"فصلت",54,"m",477],[42,"الشورى",53,"m",483],[43,"الزخرف",89,"m",489],[44,"الدخان",59,"m",496],
  [45,"الجاثية",37,"m",499],[46,"الأحقاف",35,"m",502],[47,"محمد",38,"d",507],[48,"الفتح",29,"d",511],
  [49,"الحجرات",18,"d",515],[50,"ق",45,"m",518],[51,"الذاريات",60,"m",520],[52,"الطور",49,"m",523],
  [53,"النجم",62,"m",526],[54,"القمر",55,"m",528],[55,"الرحمن",78,"d",531],[56,"الواقعة",96,"m",534],
  [57,"الحديد",29,"d",537],[58,"المجادلة",22,"d",542],[59,"الحشر",24,"d",545],[60,"الممتحنة",13,"d",549],
  [61,"الصف",14,"d",551],[62,"الجمعة",11,"d",553],[63,"المنافقون",11,"d",554],[64,"التغابن",18,"d",556],
  [65,"الطلاق",12,"d",558],[66,"التحريم",12,"d",560],[67,"الملك",30,"m",562],[68,"القلم",52,"m",564],
  [69,"الحاقة",52,"m",566],[70,"المعارج",44,"m",568],[71,"نوح",28,"m",570],[72,"الجن",28,"m",572],
  [73,"المزمل",20,"m",574],[74,"المدثر",56,"m",575],[75,"القيامة",40,"m",577],[76,"الإنسان",31,"d",578],
  [77,"المرسلات",50,"m",580],[78,"النبأ",40,"m",582],[79,"النازعات",46,"m",583],[80,"عبس",42,"m",585],
  [81,"التكوير",29,"m",586],[82,"الانفطار",19,"m",587],[83,"المطففين",36,"m",587],[84,"الانشقاق",25,"m",589],
  [85,"البروج",22,"m",590],[86,"الطارق",17,"m",591],[87,"الأعلى",19,"m",591],[88,"الغاشية",26,"m",592],
  [89,"الفجر",30,"m",593],[90,"البلد",20,"m",594],[91,"الشمس",15,"m",595],[92,"الليل",21,"m",595],
  [93,"الضحى",11,"m",596],[94,"الشرح",8,"m",596],[95,"التين",8,"m",597],[96,"العلق",19,"m",597],
  [97,"القدر",5,"m",598],[98,"البينة",8,"d",598],[99,"الزلزلة",8,"d",599],[100,"العاديات",11,"m",599],
  [101,"القارعة",11,"m",600],[102,"التكاثر",8,"m",600],[103,"العصر",3,"m",601],[104,"الهمزة",9,"m",601],
  [105,"الفيل",5,"m",601],[106,"قريش",4,"m",602],[107,"الماعون",7,"m",602],[108,"الكوثر",3,"m",602],
  [109,"الكافرون",6,"m",603],[110,"النصر",3,"d",603],[111,"المسد",5,"m",603],[112,"الإخلاص",4,"m",604],
  [113,"الفلق",5,"m",604],[114,"الناس",6,"m",604]
];

const JUZ = [
  [1,"الجزء الأول",1],[2,"الجزء الثاني",22],[3,"الجزء الثالث",42],[4,"الجزء الرابع",62],[5,"الجزء الخامس",82],
  [6,"الجزء السادس",102],[7,"الجزء السابع",121],[8,"الجزء الثامن",142],[9,"الجزء التاسع",162],[10,"الجزء العاشر",182],
  [11,"الجزء الحادي عشر",202],[12,"الجزء الثاني عشر",222],[13,"الجزء الثالث عشر",242],[14,"الجزء الرابع عشر",262],[15,"الجزء الخامس عشر",282],
  [16,"الجزء السادس عشر",302],[17,"الجزء السابع عشر",322],[18,"الجزء الثامن عشر",342],[19,"الجزء التاسع عشر",362],[20,"الجزء العشرون",382],
  [21,"الجزء الحادي والعشرون",402],[22,"الجزء الثاني والعشرون",422],[23,"الجزء الثالث والعشرون",442],[24,"الجزء الرابع والعشرون",462],[25,"الجزء الخامس والعشرون",482],
  [26,"الجزء السادس والعشرون",502],[27,"الجزء السابع والعشرون",522],[28,"الجزء الثامن والعشرون",542],[29,"الجزء التاسع والعشرون",562],[30,"الجزء الثلاثون",582]
];

const KAABA_SVG = `<svg width="30" height="30" viewBox="0 0 32 32"><rect x="6" y="7" width="20" height="20" rx="2" fill="#1a1a1a"/><rect x="6" y="12" width="20" height="3.2" fill="#d4af37"/><rect x="14" y="17" width="4" height="6" fill="#d4af37"/></svg>`;
const DOME_SVG = `<svg width="30" height="30" viewBox="0 0 32 32"><path d="M7 19c0-6 4-11 9-13 5 2 9 7 9 13H7Z" fill="#2e8b57"/><rect x="5" y="19" width="22" height="7" rx="1" fill="#dcdcdc"/><rect x="15" y="3" width="2" height="3" fill="#d4af37"/></svg>`;

let currentPage = Number(localStorage.getItem("quran_last_page")) || 1;
let quranVerses = [];
let introTimer = null;
let startX = 0;
let startY = 0;
let lastTouchTime = 0;

const introScreen = document.getElementById("introScreen");
const introImg = document.getElementById("introImg");
const introFallback = document.getElementById("introFallback");
const readerView = document.getElementById("readerView");
const pageStage = document.getElementById("pageStage");
const mushafImg = document.getElementById("mushafImg");
const pageFallback = document.getElementById("pageFallback");
const fallbackText = document.getElementById("fallbackText");
const hud = document.getElementById("hud");
const toastEl = document.getElementById("toast");

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => (toastEl.hidden = true), 2200);
}

function enterApp() {
  if (!readerView.hidden) return;
  clearTimeout(introTimer);
  introScreen.hidden = true;
  readerView.hidden = false;
  goToPage(currentPage);
}

introImg.onerror = () => {
  introImg.style.display = "none";
  introFallback.hidden = false;
};

introScreen.addEventListener("click", enterApp);
introTimer = setTimeout(enterApp, 5000);

function getSurahForPage(page) {
  const exact = SURAHS.find((s) => s[4] === page);
  if (exact) return exact;
  let found = SURAHS[0];
  for (const s of SURAHS) {
    if (s[4] <= page) found = s;
    else break;
  }
  return found;
}

function getJuzForPage(page) {
  let found = JUZ[0];
  for (const j of JUZ) {
    if (j[2] <= page) found = j;
    else break;
  }
  return found;
}

function goToPage(page) {
  if (page < 1) page = 1;
  if (page > 604) page = 604;
  currentPage = page;
  localStorage.setItem("quran_last_page", String(page));

  mushafImg.style.display = "block";
  pageFallback.hidden = true;
  mushafImg.src = `pages/${page}.png`;

  const surah = getSurahForPage(page);
  const juz = getJuzForPage(page);
  document.getElementById("topJuz").textContent = juz[1];
  document.getElementById("topPage").textContent = page;
  document.getElementById("topSurah").textContent = `سورة ${surah[1]}`;

  if (page < 604) new Image().src = `pages/${page + 1}.png`;
  if (page > 1) new Image().src = `pages/${page - 1}.png`;
}

mushafImg.onerror = () => {
  mushafImg.style.display = "none";
  pageFallback.hidden = false;
  fallbackText.textContent = `صفحة ${currentPage} (ضع الصورة في: pages/${currentPage}.png)`;
};

pageStage.addEventListener("touchstart", (e) => {
  startX = e.changedTouches[0].clientX;
  startY = e.changedTouches[0].clientY;
}, { passive: true });

pageStage.addEventListener("touchend", (e) => {
  lastTouchTime = Date.now();
  const dx = e.changedTouches[0].clientX - startX;
  const dy = e.changedTouches[0].clientY - startY;

  if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
    if (dx > 0) goToPage(currentPage + 1);
    else goToPage(currentPage - 1);
  } else if (Math.abs(dx) < 12 && Math.abs(dy) < 12) {
    hud.hidden = !hud.hidden;
  }
});

pageStage.addEventListener("click", () => {
  if (Date.now() - lastTouchTime < 400) return;
  hud.hidden = !hud.hidden;
});

document.addEventListener("keydown", (e) => {
  if (readerView.hidden) return;
  if (e.key === "ArrowLeft") goToPage(currentPage + 1);
  if (e.key === "ArrowRight") goToPage(currentPage - 1);
});

document.getElementById("btnSaveMark").addEventListener("click", () => {
  localStorage.setItem("quran_bookmark", String(currentPage));
  showToast(`تم حفظ العلامة عند صفحة ${currentPage}`);
});

document.getElementById("btnGoMark").addEventListener("click", () => {
  const saved = Number(localStorage.getItem("quran_bookmark"));
  if (!saved) {
    showToast("لم تقم بحفظ أي علامة بعد");
    return;
  }
  goToPage(saved);
  hud.hidden = true;
  showToast(`تم الانتقال إلى العلامة (صفحة ${saved})`);
});

if (localStorage.getItem("quran_night") === "1") {
  document.body.classList.add("night-mode");
}

document.getElementById("btnNight").addEventListener("click", () => {
  document.body.classList.toggle("night-mode");
  const isNight = document.body.classList.contains("night-mode");
  localStorage.setItem("quran_night", isNight ? "1" : "0");
});

function openScreen(id) {
  hud.hidden = true;
  document.getElementById(id).hidden = false;
}

document.querySelectorAll(".back-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.getElementById(btn.dataset.close).hidden = true;
  });
});

function normalizeArabic(text) {
  return (text || "")
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06ED]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .trim();
}

function renderSurahs(filter = "") {
  const list = document.getElementById("surahList");
  const q = normalizeArabic(filter);
  const items = SURAHS.filter((s) => normalizeArabic(s[1]).includes(q));

  list.innerHTML = items.map((s) => `
    <div class="surah-row" data-page="${s[4]}">
      <div class="surah-num">${s[0]}</div>
      <div class="surah-mid">
        <span class="surah-name">${s[1]}</span>
        <div class="surah-info">
          <div class="surah-ayat">آياتها<br>${s[2]}</div>
          ${s[3] === "m" ? KAABA_SVG : DOME_SVG}
        </div>
      </div>
      <div class="surah-page">${s[4]}</div>
    </div>
  `).join("");

  list.querySelectorAll(".surah-row").forEach((row) => {
    row.addEventListener("click", () => {
      goToPage(Number(row.dataset.page));
      document.getElementById("indexScreen").hidden = true;
    });
  });
}

document.getElementById("surahSearchInput").addEventListener("input", (e) => {
  renderSurahs(e.target.value);
});

document.getElementById("btnIndex").addEventListener("click", () => {
  renderSurahs();
  openScreen("indexScreen");
});
document.getElementById("topBookBtn").addEventListener("click", () => {
  renderSurahs();
  openScreen("indexScreen");
});

function renderJuz() {
  const list = document.getElementById("juzList");
  list.innerHTML = JUZ.map((j) => `
    <div class="juz-row" data-page="${j[2]}">
      <span>${j[1]}</span>
      <span>صفحة ${j[2]}</span>
    </div>
  `).join("");

  list.querySelectorAll(".juz-row").forEach((row) => {
    row.addEventListener("click", () => {
      goToPage(Number(row.dataset.page));
      document.getElementById("juzScreen").hidden = true;
    });
  });
}

document.getElementById("btnJuz").addEventListener("click", () => {
  renderJuz();
  openScreen("juzScreen");
});

function renderPagesGrid() {
  const grid = document.getElementById("pagesGrid");
  let html = "";
  for (let p = 1; p <= 604; p++) {
    html += `<div class="page-chip ${p === currentPage ? "active" : ""}" data-page="${p}">${p}</div>`;
  }
  grid.innerHTML = html;
  grid.querySelectorAll(".page-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      goToPage(Number(chip.dataset.page));
      document.getElementById("pagesScreen").hidden = true;
    });
  });
}

document.getElementById("btnPages").addEventListener("click", () => {
  document.getElementById("pageInput").value = currentPage;
  renderPagesGrid();
  openScreen("pagesScreen");
});

document.getElementById("pageJumpBtn").addEventListener("click", () => {
  const val = Number(document.getElementById("pageInput").value);
  if (val >= 1 && val <= 604) {
    goToPage(val);
    document.getElementById("pagesScreen").hidden = true;
  } else {
    showToast("أدخل رقم صفحة صحيح من 1 إلى 604");
  }
});

async function loadOfflineQuran() {
  if (quranVerses.length > 0) return;
  try {
    const res = await fetch("quran.json");
    if (!res.ok) return;
    const json = await res.json();
    const surahs = json?.data?.surahs || [];
    const list = [];
    for (const su of surahs) {
      for (const ay of su.ayahs || []) {
        list.push({
          surah: su.name,
          ayah: ay.numberInSurah,
          page: ay.page,
          text: ay.text,
          clean: normalizeArabic(ay.text)
        });
      }
    }
    quranVerses = list;
  } catch (e) {}
}

document.getElementById("btnSearch").addEventListener("click", () => {
  loadOfflineQuran();
  openScreen("searchScreen");
});

document.getElementById("verseSearchInput").addEventListener("input", (e) => {
  const container = document.getElementById("searchResults");
  const query = normalizeArabic(e.target.value);

  if (!query) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="big-search-ico">🔍</div>
        <h2>لا يوجد نتائج حالية</h2>
        <p>يمكنك البحث عن أي كلمة في القرآن الكريم</p>
      </div>`;
    return;
  }

  if (quranVerses.length === 0) {
    const surahMatches = SURAHS.filter((s) => normalizeArabic(s[1]).includes(query));
    if (surahMatches.length === 0) {
      container.innerHTML = `<div class="empty-state"><h2>لا توجد نتائج</h2></div>`;
      return;
    }
    container.innerHTML = surahMatches.map((s) => `
      <div class="search-item" data-page="${s[4]}">
        <div class="search-item-meta"><span>سورة ${s[1]}</span><span>صفحة ${s[4]}</span></div>
        <div class="search-item-text">آياتها: ${s[2]}</div>
      </div>`).join("");
  } else {
    const matches = quranVerses.filter((v) => v.clean.includes(query)).slice(0, 60);
    if (matches.length === 0) {
      container.innerHTML = `<div class="empty-state"><h2>لا توجد نتائج مطابقة</h2></div>`;
      return;
    }
    container.innerHTML = matches.map((v) => `
      <div class="search-item" data-page="${v.page}">
        <div class="search-item-meta"><span>${v.surah} - آية ${v.ayah}</span><span>صفحة ${v.page}</span></div>
        <div class="search-item-text">${v.text}</div>
      </div>`).join("");
  }

  container.querySelectorAll(".search-item").forEach((item) => {
    item.addEventListener("click", () => {
      goToPage(Number(item.dataset.page));
      document.getElementById("searchScreen").hidden = true;
    });
  });
});

const duaImg = document.getElementById("duaImg");
duaImg.onerror = () => {
  duaImg.style.display = "none";
  document.getElementById("duaFallback").hidden = false;
};

document.getElementById("btnDua").addEventListener("click", () => {
  openScreen("duaScreen");
});

document.getElementById("btnShare").addEventListener("click", async () => {
  const shareData = {
    title: "تطبيق القرآن الكريم",
    text: "حمّل تطبيق القرآن الكريم - تطوير: هتشان سهيل",
    url: window.location.href
  };
  try {
    if (navigator.share) {
      await navigator.share(shareData);
    } else if (navigator.clipboard) {
      await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
      showToast("تم نسخ رابط المشاركة");
    }
  } catch (e) {}
});
