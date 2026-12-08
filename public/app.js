"use strict";
const tg = window.Telegram?.WebApp;
tg?.ready();
tg?.expand();
try {
  tg?.setHeaderColor?.("#183b31");
  tg?.setBackgroundColor?.("#15342b");
} catch {}

const initData = tg?.initData || "";
const demo = !initData;
const tgFirstName = (tg?.initDataUnsafe?.user?.first_name || "").trim().slice(0, 40);
const DEMO_KEY = "ministry-warm-letters-demo-v1";
const TITLE_KEY = "ministry-pass-title-v1";
const GATE_KEY = "ministry-gate-open-v1";
const ONBOARD_KEY = "ministry-pass-onboarded-v1";

const resources = window.MinistryResources || [];

const entranceRiddle = {
  text: "Оно не боится ни вьюги, ни расстояний, приходит без почты на зимний урок, не прячется в ящик и в яркую бумагу — но дарит крылья и тёплый огонёк. Чем щедрее им делятся, тем больше его становится. Что открывает двери Министерства?",
  options: [
    { id: "snow", label: "❄ Снежинка на варежке", hint: "Красиво, но на тёплой ладони снежинка растает, а наш ключ только крепнет!" },
    { id: "kindness", label: "✨ Доброе слово и участие" },
    { id: "gift", label: "📦 Подарок под ёлкой", hint: "Коробку открывают один раз, а этот подарок умножается, когда им делятся через экран!" },
    { id: "chimes", label: "🕰 Бой курантов", hint: "Куранты бьют в полночь, а этот ключ согревает уроки круглый год." }
  ]
};

const roleMeta = {
  "Хранитель тепла": { key: "warm", emoji: "🕯️", desc: "Зажигает на онлайн-уроках уютный свет, к которому хочется возвращаться даже в самую вьюжную неделю." },
  "Архивариус чудес": { key: "wonder", emoji: "✨", desc: "Находит маленькие открытия в каждой теме и превращает обычный пример в зимнее чудо." },
  "Мастер тёплых писем": { key: "letter", emoji: "🪶", desc: "Превращает слова, открытки и заметки в настоящую поддержку через экран." },
  "Маяк поддержки": { key: "care", emoji: "🧭", desc: "Помогает не потеряться в сложной теме и спокойно дойти до цели." },
  "Дежурный по ночным идеям": { key: "owl", emoji: "🦉", desc: "Придумывает лучшие разминки и ходы, когда город уже укутан снегом." },
  "Хранитель тайных подарков": { key: "gift", emoji: "🎁", desc: "Умеет спрятать в занятии сюрприз, который запомнится ученикам надолго." },
  "Алхимик зимнего какао": { key: "tea", emoji: "☕", desc: "Смешивает терпение, юмор и знания в идеальный согревающий рецепт урока." },
  "Смотритель морозных узоров": { key: "crystal", emoji: "❄️", desc: "Замечает тонкую красоту в деталях и бережно собирает её в систему." }
};

const roleTitleByKey = Object.fromEntries(
  Object.entries(roleMeta).map(([title, meta]) => [meta.key, title])
);

const quizQuestions = [
  {
    q: "Утро перед зимним уроком. С чего начинается ваше настроение?",
    options: [
      { label: "Зажигаю свечу или тёплую настольную лампу", role: "warm" },
      { label: "Готовлю горячий напиток по особому рецепту", role: "tea" },
      { label: "Перелистываю идеи, которые пришли ночью", role: "owl" },
      { label: "Любуюсь морозным узором на окне", role: "crystal" }
    ]
  },
  {
    q: "До праздника две недели, а ученик устал. Как вы его поддержите?",
    options: [
      { label: "Спрячу в уроке маленький игровой сюрприз", role: "gift" },
      { label: "Дам спокойный и понятный ориентир на сегодня", role: "care" },
      { label: "Покажу деталь, от которой загорятся глаза", role: "wonder" },
      { label: "Оставлю тёплую записку с искренней похвалой", role: "letter" }
    ]
  },
  {
    q: "На вашем столе в Министерстве лежит один особый предмет. Какой?",
    options: [
      { label: "Перьевая ручка с золотыми чернилами", role: "letter" },
      { label: "Старинный компас для трудных тем", role: "care" },
      { label: "Калейдоскоп, собирающий редкие идеи", role: "crystal" },
      { label: "Медная кружка, которая не остывает", role: "tea" }
    ]
  },
  {
    q: "В какой момент к вам приходят самые удачные задумки?",
    options: [
      { label: "Поздним вечером, когда за окном тишина и снег", role: "owl" },
      { label: "В разгар тёплого и живого разговора", role: "warm" },
      { label: "Внезапно — как искра среди обычного дела", role: "wonder" },
      { label: "Когда хочется порадовать кого-то без повода", role: "gift" }
    ]
  },
  {
    q: "Какой подарок вы бы передали коллеге через экран?",
    options: [
      { label: "Конверт с письмом, от которого становится легче", role: "letter" },
      { label: "Секретную коробочку с подсказкой для урока", role: "gift" },
      { label: "Термос уюта на самую загруженную неделю", role: "tea" },
      { label: "Карту Министерства, где отмечены тихие гавани", role: "care" }
    ]
  },
  {
    q: "Если бы на вашей двери в Министерстве висела табличка, что там было бы написано?",
    options: [
      { label: "«Здесь тепло даже в январе»", role: "warm" },
      { label: "«Ночная смена волшебных идей»", role: "owl" },
      { label: "«Каждая мелочь складывается в узор»", role: "crystal" },
      { label: "«Обычное — только до первого взгляда»", role: "wonder" }
    ]
  }
];

function getRoleMeta(title) {
  return roleMeta[title] || roleMeta["Хранитель тепла"];
}

const ICONS = {
  map: `<svg class="ico" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20V6.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><path d="M9 4v13.5M15 6.5V20" stroke="currentColor" stroke-width="1.9"/></svg>`,
  book: `<svg class="ico" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22V5.5Zm16 0A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 2V5.5Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
  spark: `<svg class="ico" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m12 3 1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4L12 3Z" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`,
  mail: `<svg class="ico" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" stroke-width="1.9"/><path d="m4 7 8 6 8-6" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/></svg>`
};

let state = { name: tgFirstName || "Гость", saved: [], completed: [], title: loadSavedTitle() };
let loaded = demo;
let loadError = false;
let gateOpen = loadGateOpen();
let passOnboarded = loadPassOnboarded();
let onboardStep = "intro";
let passBgImg = null;
let passDeskImg = null;
let gateHint = "";
let filter = "Все";
let onlyRf = false;
let search = "";
let quizStep = null;
let quizAnswers = [];
let toastTimer;

function loadGateOpen() {
  try { return localStorage.getItem(GATE_KEY) === "1"; } catch { return false; }
}

function saveGateOpen() {
  gateOpen = true;
  try { localStorage.setItem(GATE_KEY, "1"); } catch {}
}

function loadPassOnboarded() {
  try { return localStorage.getItem(ONBOARD_KEY) === "1"; } catch { return false; }
}

function savePassOnboarded() {
  passOnboarded = true;
  try { localStorage.setItem(ONBOARD_KEY, "1"); } catch {}
}

function loadSavedTitle() {
  try {
    const val = localStorage.getItem(TITLE_KEY);
    return val && roleMeta[val] ? val : "Хранитель тепла";
  } catch {
    return "Хранитель тепла";
  }
}

function saveTitleLocal(title) {
  try { localStorage.setItem(TITLE_KEY, title); } catch {}
}

if (demo) {
  try {
    const data = JSON.parse(localStorage.getItem(DEMO_KEY) || "null");
    if (data && typeof data.name === "string") {
      state.name = data.name.slice(0, 40) || "Гость";
      if (Array.isArray(data.saved)) state.saved = data.saved.filter(x => typeof x === "string");
      if (Array.isArray(data.completed)) state.completed = data.completed.filter(x => typeof x === "string");
    }
  } catch {}
}

const main = document.querySelector("#main");
const mode = document.querySelector("#mode");
const modal = document.querySelector("#png-modal");

function esc(value) {
  return String(value).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function toast(message) {
  const el = document.querySelector("#toast");
  el.textContent = message;
  el.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("visible"), 4000);
}

function persistDemo() {
  try {
    localStorage.setItem(DEMO_KEY, JSON.stringify({
      name: state.name,
      saved: state.saved,
      completed: state.completed
    }));
    return true;
  } catch {
    toast("Браузер не разрешает хранение.");
    return false;
  }
}

async function api(path, method = "GET", body = undefined) {
  const headers = { "X-Telegram-Init-Data": initData };
  if (body !== undefined) headers["content-type"] = "application/json";
  const response = await fetch(path, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined
  });
  if (!response.ok) {
    const err = new Error(
      response.status === 401
        ? "Откройте приложение заново через Telegram."
        : "Не удалось выполнить запрос. Попробуйте ещё раз."
    );
    err.status = response.status;
    throw err;
  }
  return response.json();
}

function route() {
  const candidate = location.hash.slice(1).split("?")[0];
  return ["hall", "map", "library", "workshop", "bureau", "saved", "pass"].includes(candidate) ? candidate : "hall";
}

function pageHeader(title, subtitle, showBack = true) {
  return `<div class="page-head">
    ${showBack ? '<a class="back" href="#map">← На карту Министерства</a>' : ""}
    ${decorImg("gold-star-ornament", "decor-star")}
    <h1>${title}</h1>
    ${subtitle ? `<p class="intro">${subtitle}</p>` : ""}
  </div>`;
}

function passNumber() {
  const tgId = tg?.initDataUnsafe?.user?.id;
  if (!tgId) return "№ 001024";
  return `№ ${String(tgId).slice(-6).padStart(6, "0")}`;
}

function sceneImg(primary, fallback, alt, cls = "", priority = false) {
  return `<img${cls ? ` class="${cls}"` : ""} src="${primary}" alt="${esc(alt)}"${priority ? ' fetchpriority="high"' : ""} onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='${fallback}';}">`;
}

function roomHeroHtml(primaryImg, fallbackImg, alt, title, subtitle, actionHtml = "") {
  return `<section class="room-hero">
    <div class="room-hero-media">
      ${sceneImg(primaryImg, fallbackImg, alt, "room-hero-img", true)}
    </div>
    <a class="room-back" href="#map">← На карту</a>
    <div class="room-hero-copy">
      <h1>${title}</h1>
      ${subtitle ? `<p class="intro">${subtitle}</p>` : ""}
      ${actionHtml ? `<div class="room-hero-actions">${actionHtml}</div>` : ""}
    </div>
  </section>`;
}

function decorImg(name, cls) {
  return `<img class="${cls}" src="assets/decorations/${name}.png" alt="" hidden onload="this.hidden=false" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='assets/decorations/${name}.webp';}else{this.remove();}">`;
}

function snowflakeSvg() {
  return `<svg class="gate-snowflake" viewBox="0 0 48 48" fill="none" aria-hidden="true">
    <path d="M24 4v40M6.7 14l34.6 20M41.3 14L6.7 34" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M19 8l5 5 5-5M19 40l5-5 5 5M9.5 21l6-3.5-1-6.5M38.5 27l-6 3.5 1 6.5M38.5 21l-6-3.5 1-6.5M9.5 27l6 3.5-1 6.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="24" cy="24" r="3.5" fill="currentColor"/>
  </svg>`;
}

function laurelSvg(extraClass = "") {
  return `<svg class="pass-laurel ${extraClass}" viewBox="0 0 40 72" fill="none" aria-hidden="true">
    <path d="M32 64C18 52 14 34 22 10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
    <ellipse cx="14" cy="50" rx="6" ry="3.2" transform="rotate(-25 14 50)" fill="currentColor"/>
    <ellipse cx="11" cy="37" rx="6" ry="3.2" transform="rotate(-15 11 37)" fill="currentColor"/>
    <ellipse cx="12" cy="24" rx="6" ry="3.2" transform="rotate(-5 12 24)" fill="currentColor"/>
    <ellipse cx="18" cy="12" rx="5.5" ry="3" transform="rotate(20 18 12)" fill="currentColor"/>
    <ellipse cx="26" cy="44" rx="5.5" ry="3" transform="rotate(25 26 44)" fill="currentColor"/>
    <ellipse cx="24" cy="30" rx="5.5" ry="3" transform="rotate(20 24 30)" fill="currentColor"/>
  </svg>`;
}

function postmarkSvg() {
  return `<svg class="pass-postmark" viewBox="0 0 110 74" fill="none" aria-hidden="true">
    <path d="M6 28 Q 20 22, 34 28 T 62 28" stroke="#9d3443" stroke-width="2" stroke-linecap="round"/>
    <path d="M6 38 Q 20 32, 34 38 T 62 38" stroke="#9d3443" stroke-width="2" stroke-linecap="round"/>
    <path d="M6 48 Q 20 42, 34 48 T 62 48" stroke="#9d3443" stroke-width="2" stroke-linecap="round"/>
    <circle cx="76" cy="37" r="28" stroke="#9d3443" stroke-width="2" stroke-dasharray="5 4"/>
    <circle cx="76" cy="37" r="21" stroke="#9d3443" stroke-width="1.2"/>
    <text x="76" y="45" text-anchor="middle" fill="#9d3443" font-size="24" font-family="Georgia,serif">❄</text>
  </svg>`;
}

function passCardHtml() {
  const meta = getRoleMeta(state.title);
  const nameLen = (state.name || "").trim().length;
  const nameCls = nameLen > 24 ? " is-xlong" : nameLen > 15 ? " is-long" : "";
  return `
  <article class="pass-card${passBgImg ? " has-pass-bg" : ""}">
    <div class="pass-slot" aria-hidden="true"></div>
    <div class="pass-title-main">ПРОПУСК</div>
    <div class="pass-subtitle">МИНИСТЕРСТВО ДОБРЫХ ДЕЛ</div>
    <div class="pass-portrait-row">
      ${laurelSvg()}
      <div class="pass-arch" aria-hidden="true">
        <img class="pass-avatar" src="avatars/${esc(meta.key)}.png" alt="" hidden onload="this.hidden=false;this.parentElement.classList.add('has-avatar')" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='avatars/${esc(meta.key)}.webp';}else{this.remove();}">
        <span class="pass-emoji">${esc(meta.emoji)}</span>
      </div>
      ${laurelSvg("right")}
    </div>
    <h2 class="pass-name${nameCls}">${esc(state.name)}</h2>
    <span class="rank-ribbon">${esc(meta.emoji)} ${esc(state.title)}</span>
    <p class="pass-role-desc">${esc(meta.desc)}</p>
    <p class="pass-num">${esc(passNumber())}</p>
    <p class="pass-season">ЗИМА · 2026/2027</p>
    <img class="pass-wax-img" src="assets/decorations/wax-seal-snowflake.png" alt="" hidden onload="this.hidden=false;this.nextElementSibling.setAttribute('hidden','')" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='assets/decorations/wax-seal-snowflake.webp';}else{this.remove();}">
    ${postmarkSvg()}
  </article>`;
}

function roundRectPath(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loadImageOptional(url) {
  return new Promise(resolve => {
    const img = new Image();
    let done = false;
    const finish = res => {
      if (!done) { done = true; resolve(res); }
    };
    img.onload = () => finish(img);
    img.onerror = () => finish(null);
    setTimeout(() => finish(null), 8000);
    img.src = url;
  });
}

async function loadImageAny(paths) {
  for (const p of paths) {
    const img = await loadImageOptional(p);
    if (img) return img;
  }
  return null;
}

async function preloadPassAssets() {
  const [cardBg, deskBg] = await Promise.all([
    loadImageAny(["assets/pass/pass-card-bg.webp", "assets/pass/pass-card-bg.png"]),
    loadImageAny(["assets/pass/pass-desk-bg.webp", "assets/pass/pass-desk-bg.png"])
  ]);
  passBgImg = cardBg;
  passDeskImg = deskBg;
  if (cardBg) {
    document.querySelectorAll(".pass-card").forEach(el => el.classList.add("has-pass-bg"));
  }
}

function closePngModal() {
  modal.hidden = true;
  modal.innerHTML = "";
}

function openPngModal(dataUrl, blob) {
  const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);
  const canShare = typeof navigator.share === "function" && typeof File === "function";
  modal.innerHTML = `<div class="modal-card">
    <h2 id="png-modal-title">Ваш пропуск готов</h2>
    <img src="${dataUrl}" alt="Пропуск в Министерство добрых дел" style="user-select:auto;-webkit-user-select:auto;">
    <p class="note">${isMobile ? "Зажмите картинку пальцем → «Сохранить в Фото», либо нажмите кнопку ниже:" : "Нажмите правой кнопкой на картинку → «Сохранить изображение»."}</p>
    <div class="modal-actions">
      ${canShare ? '<button type="button" class="button red" id="share-pass-btn">Сохранить в Фото / Поделиться</button>' : ""}
      <button type="button" class="button secondary" id="close-modal-btn">Закрыть</button>
    </div>
  </div>`;
  modal.hidden = false;

  const shareBtn = document.querySelector("#share-pass-btn");
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      try {
        const file = new File([blob], "ministry-pass.png", { type: "image/png" });
        if (navigator.canShare && !navigator.canShare({ files: [file] })) {
          toast("Удерживайте картинку выше, чтобы сохранить.");
          return;
        }
        await navigator.share({ files: [file], title: "Мой пропуск · Министерство добрых дел" });
      } catch (err) {
        if (err?.name !== "AbortError") toast("Удерживайте картинку выше, чтобы сохранить.");
      }
    });
  }
  document.querySelector("#close-modal-btn").addEventListener("click", closePngModal);
}

async function downloadPassPng() {
  const btn = document.querySelector("#download-pass");
  if (btn) btn.disabled = true;
  try {
    toast("Готовим пропуск…");
    const meta = getRoleMeta(state.title);
    const [avatarImg, waxSealImg, cardBg, deskBg] = await Promise.all([
      loadImageAny([`avatars/${meta.key}.png`, `avatars/${meta.key}.webp`]),
      loadImageAny(["assets/decorations/wax-seal-snowflake.png", "assets/decorations/wax-seal-snowflake.webp"]),
      passBgImg ? Promise.resolve(passBgImg) : loadImageAny(["assets/pass/pass-card-bg.webp", "assets/pass/pass-card-bg.png"]),
      passDeskImg ? Promise.resolve(passDeskImg) : loadImageAny(["assets/pass/pass-desk-bg.webp", "assets/pass/pass-desk-bg.png"])
    ]);

    const canvas = document.createElement("canvas");
    canvas.width = 900;
    canvas.height = 1240;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Canvas context is unavailable");

    if (deskBg) {
      const scale = Math.max(900 / deskBg.width, 1240 / deskBg.height);
      const dw = deskBg.width * scale;
      const dh = deskBg.height * scale;
      ctx.drawImage(deskBg, (900 - dw) / 2, (1240 - dh) / 2, dw, dh);
    } else {
      const bg = ctx.createRadialGradient(450, 180, 60, 450, 620, 760);
      bg.addColorStop(0, "#215042");
      bg.addColorStop(1, "#122c24");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 900, 1240);
    }

    ctx.save();
    roundRectPath(ctx, 110, 118, 680, 1030, 46);
    if (cardBg) {
      ctx.clip();
      ctx.drawImage(cardBg, 110, 118, 680, 1030);
    } else {
      const cardGrad = ctx.createLinearGradient(0, 118, 0, 1150);
      cardGrad.addColorStop(0, "#fdf9f0");
      cardGrad.addColorStop(1, "#f4e8d1");
      ctx.fillStyle = cardGrad;
      ctx.fill();
    }
    ctx.restore();

    roundRectPath(ctx, 110, 118, 680, 1030, 46);
    ctx.strokeStyle = "#cfa96e";
    ctx.lineWidth = 4;
    ctx.stroke();

    if (!cardBg) {
      ctx.strokeStyle = "rgba(181,142,83,0.45)";
      ctx.lineWidth = 2;
      roundRectPath(ctx, 134, 142, 632, 982, 32);
      ctx.stroke();
      ctx.fillStyle = "#1c3d32";
      roundRectPath(ctx, 386, 174, 128, 22, 11);
      ctx.fill();
    }

    ctx.textAlign = "center";
    ctx.fillStyle = "#1e3a31";
    ctx.font = "600 42px Georgia, serif";
    ctx.fillText("ПРОПУСК", 450, 294);

    ctx.fillStyle = "#665b4c";
    ctx.font = "bold 17px sans-serif";
    ctx.fillText("МИНИСТЕРСТВО ДОБРЫХ ДЕЛ", 450, 326);

    if (avatarImg) {
      const s = Math.min(280 / avatarImg.width, 290 / avatarImg.height);
      const aw = avatarImg.width * s;
      const ah = avatarImg.height * s;
      ctx.save();
      ctx.shadowColor = "rgba(42, 30, 18, 0.18)";
      ctx.shadowBlur = 16;
      ctx.shadowOffsetY = 6;
      ctx.drawImage(avatarImg, 450 - aw / 2, 482 - ah / 2, aw, ah);
      ctx.restore();
    } else {
      ctx.save();
      roundRectPath(ctx, 336, 345, 228, 255, 114);
      const archGrad = ctx.createLinearGradient(0, 345, 0, 600);
      archGrad.addColorStop(0, "#ebe0c8");
      archGrad.addColorStop(1, "#dfd0af");
      ctx.fillStyle = archGrad;
      ctx.fill();
      ctx.strokeStyle = "#c9a366";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.restore();
      ctx.font = "108px sans-serif";
      ctx.fillText(meta.emoji, 450, 505);
    }

    const rawName = (state.name || "Гость").trim().slice(0, 40);
    let nameLines = [rawName];
    let nameSize = 56;
    ctx.fillStyle = "#1e3a31";
    ctx.textAlign = "center";
    ctx.font = `${nameSize}px Georgia, serif`;
    while (ctx.measureText(rawName).width > 550 && nameSize > 38) {
      nameSize -= 2;
      ctx.font = `${nameSize}px Georgia, serif`;
    }
    if (ctx.measureText(rawName).width > 550 && rawName.includes(" ")) {
      const parts = rawName.split(/\s+/);
      let bestIdx = 1, bestDiff = Infinity;
      for (let i = 1; i < parts.length; i++) {
        const diff = Math.abs(parts.slice(0, i).join(" ").length - parts.slice(i).join(" ").length);
        if (diff < bestDiff) { bestDiff = diff; bestIdx = i; }
      }
      nameLines = [parts.slice(0, bestIdx).join(" "), parts.slice(bestIdx).join(" ")];
      nameSize = 40;
      ctx.font = `${nameSize}px Georgia, serif`;
      while (Math.max(ctx.measureText(nameLines[0]).width, ctx.measureText(nameLines[1]).width) > 550 && nameSize > 24) {
        nameSize -= 2;
        ctx.font = `${nameSize}px Georgia, serif`;
      }
    } else {
      while (ctx.measureText(rawName).width > 550 && nameSize > 22) {
        nameSize -= 2;
        ctx.font = `${nameSize}px Georgia, serif`;
      }
    }
    const yOff = nameLines.length > 1 ? 20 : 0;
    if (nameLines.length > 1) {
      ctx.fillText(nameLines[0], 450, 650);
      ctx.fillText(nameLines[1], 450, 692);
    } else {
      ctx.fillText(nameLines[0], 450, 670);
    }

    ctx.fillStyle = "#9d3443";
    roundRectPath(ctx, 165, 705 + yOff, 570, 68, 34);
    ctx.fill();

    ctx.fillStyle = "#fff9ee";
    let rankSize = 26;
    ctx.font = `bold ${rankSize}px sans-serif`;
    while (ctx.measureText(state.title).width > 450 && rankSize > 18) {
      rankSize -= 1;
      ctx.font = `bold ${rankSize}px sans-serif`;
    }
    const titleW = ctx.measureText(state.title).width;
    ctx.textAlign = "center";
    ctx.fillText(meta.emoji, 450 - titleW / 2 - 14, 748 + yOff);
    ctx.fillText(state.title, 450 + 16, 748 + yOff);

    ctx.fillStyle = "#5f5445";
    ctx.font = "20px Georgia, serif";
    const words = (meta.desc || "").split(" ");
    let line = "", descY = 812 + yOff;
    for (const w of words) {
      const test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > 480) {
        ctx.fillText(line, 450, descY);
        line = w;
        descY += 28;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 450, descY);

    ctx.fillStyle = "#665b4c";
    ctx.font = "bold 26px Georgia, serif";
    ctx.fillText(passNumber(), 450, Math.max(descY + 44, 915 + yOff));

    ctx.fillStyle = "#665b4c";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("ЗИМА · 2026/2027", 450, 1080);

    if (waxSealImg) {
      ctx.save();
      ctx.translate(645, 1005);
      ctx.rotate(-0.12);
      ctx.drawImage(waxSealImg, -72, -72, 144, 144);
      ctx.restore();
    }

    const dataUrl = canvas.toDataURL("image/png");
    canvas.toBlob(blob => {
      if (!blob) {
        toast("Не удалось сформировать PNG.");
        return;
      }
      if (!tg?.initData && !/iPhone|iPad|iPod|Android/i.test(navigator.userAgent)) {
        try {
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "ministry-pass.png";
          document.body.append(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(url), 4000);
          toast("Пропуск сохранён в Загрузки!");
          return;
        } catch {}
      }
      openPngModal(dataUrl, blob);
    }, "image/png");
  } catch (err) {
    console.error("PNG export error:", err);
    toast("Ошибка создания PNG: " + (err.message || err));
  } finally {
    if (btn) btn.disabled = false;
  }
}

function renderQuizMarkup(stepIdx, skipId = "skip-quiz") {
  const item = quizQuestions[stepIdx];
  const dots = quizQuestions.map((_, i) =>
    `<span class="quiz-dot ${i < stepIdx ? "done" : i === stepIdx ? "active" : ""}"></span>`
  ).join("");
  return `<div class="quiz-head">
    <span class="eyebrow-dark">Вопрос ${stepIdx + 1} из ${quizQuestions.length}</span>
    <div class="quiz-dots" aria-hidden="true">${dots}</div>
  </div>
  <p class="quiz-q">${esc(item.q)}</p>
  <div class="quiz-options">
    ${item.options.map((opt, idx) => `<button type="button" class="quiz-option" data-quiz-choice="${idx}">${esc(opt.label)}</button>`).join("")}
  </div>
  <div class="actions" style="justify-content:center"><button type="button" class="button secondary" id="${skipId}">Пропустить</button></div>`;
}

function renderQuizSection() {
  const meta = getRoleMeta(state.title);
  if (quizStep === null) {
    return `<div class="quiz-box">
      <div class="quiz-result">
        <span class="eyebrow-dark">Ваше звание · 8 вариантов</span>
        <p style="margin-top:6px"><strong>${esc(meta.emoji)} ${esc(state.title)}</strong></p>
        <p class="note" style="margin-top:6px">${esc(meta.desc)}</p>
      </div>
      <p class="note">Ответьте на 6 зимних вопросов, чтобы узнать своё звание в Министерстве и получить значок на пропуск.</p>
      <div class="actions"><button type="button" class="button red" id="start-quiz">Пройти викторину (6 вопросов)</button></div>
    </div>`;
  }
  return `<div class="quiz-box">${renderQuizMarkup(quizStep)}</div>`;
}

function computeQuizWinner(answers) {
  const scores = {};
  const lastIndex = {};
  answers.forEach((role, stepIdx) => {
    scores[role] = (scores[role] || 0) + 1;
    lastIndex[role] = stepIdx;
  });
  const winner = Object.keys(scores).sort((a, b) =>
    (scores[b] - scores[a]) || (lastIndex[b] - lastIndex[a])
  )[0] || "warm";
  return roleTitleByKey[winner] || "Хранитель тепла";
}

function shouldShowGate() {
  if (gateOpen || state.completed.includes("first-riddle")) return false;
  if (!demo && !loaded && !loadError) return "loading";
  return true;
}

function renderGate() {
  document.body.classList.add("is-gated");
  document.body.classList.remove("is-pass");
  main.innerHTML = `<div class="shell">
    <div class="gate-frame">
      ${decorImg("evergreen-sprig", "hero-branch tl")}
      ${decorImg("evergreen-sprig", "hero-branch tr")}
      <section class="gate-stage">
        <div class="gate-banner">
          ${sceneImg("assets/scenes/hall.jpg", "hall.jpg", "Волшебные двери приёмной Министерства добрых дел", "gate-bg", true)}
          <span class="gate-key-badge">Ключ от дверей Министерства</span>
        </div>
        <div class="gate-body">
          ${snowflakeSvg()}
          <h1>Тайна зимнего входа</h1>
          <p class="intro">Чтобы зажечь огни в Холле и открыть двери, разгадайте зимний секрет.</p>
          <blockquote class="gate-riddle">${esc(entranceRiddle.text)}</blockquote>
          <div class="gate-options">
            ${entranceRiddle.options.map(opt => `<button type="button" class="gate-option" data-gate-choice="${esc(opt.id)}">${esc(opt.label)}</button>`).join("")}
          </div>
          ${gateHint ? `<p class="gate-hint" role="status">${esc(gateHint)}</p>` : ""}
          <button type="button" class="gate-skip" id="gate-skip-btn">Пропустить загадку и войти</button>
        </div>
      </section>
    </div>
  </div>`;

  document.querySelectorAll("[data-gate-choice]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const id = btn.dataset.gateChoice;
      const picked = entranceRiddle.options.find(o => o.id === id);
      if (!picked) return;
      if (id !== "kindness") {
        gateHint = picked.hint || "Попробуйте другой вариант!";
        render();
        return;
      }
      btn.disabled = true;
      btn.textContent = "Открываем двери…";
      if (!demo) {
        try { await api("/api/riddle", "POST", { choice: "kindness" }); } catch {}
      }
      if (!state.completed.includes("first-riddle")) state.completed.push("first-riddle");
      if (demo) persistDemo();
      gateHint = "";
      saveGateOpen();
      render();
      toast("Двери открыты! Оформите свой пропуск ✨");
    });
  });

  const skipBtn = document.querySelector("#gate-skip-btn");
  if (skipBtn) {
    skipBtn.addEventListener("click", () => {
      gateHint = "";
      saveGateOpen();
      render();
    });
  }
}

function renderOnboarding() {
  document.body.classList.add("is-gated");
  document.body.classList.toggle("is-pass", onboardStep === "done");

  if (onboardStep === "quiz") {
    main.innerHTML = `<div class="shell">
      <section class="card-panel onboard-card">
        <div class="section-head">
          <div class="section-title-row">${decorImg("vintage-lantern", "decor-inline")}<h2>Ваше звание</h2></div>
          <span class="eyebrow-dark">Пропуск</span>
        </div>
        ${renderQuizMarkup(quizStep ?? 0, "onboard-skip-quiz")}
      </section>
    </div>`;

    document.querySelector("#onboard-skip-quiz").addEventListener("click", () => {
      quizStep = null;
      quizAnswers = [];
      onboardStep = "done";
      render();
    });

    document.querySelectorAll("[data-quiz-choice]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const idx = Number(btn.dataset.quizChoice);
        const picked = quizQuestions[quizStep ?? 0]?.options[idx]?.role;
        if (picked) quizAnswers.push(picked);
        if ((quizStep ?? 0) + 1 < quizQuestions.length) {
          quizStep = (quizStep ?? 0) + 1;
          render();
        } else {
          const newTitle = computeQuizWinner(quizAnswers);
          const meta = getRoleMeta(newTitle);
          state.title = newTitle;
          saveTitleLocal(newTitle);
          quizStep = null;
          quizAnswers = [];
          onboardStep = "done";
          render();
          if (!demo) {
            try { await api("/api/profile", "POST", { rank: newTitle }); } catch {}
          }
          toast(`Вы получили звание: ${meta.emoji} ${newTitle}`);
        }
      });
    });
    return;
  }

  if (onboardStep === "done") {
    main.innerHTML = `<div class="shell">
      <div class="page-head">
        ${decorImg("gold-star-ornament", "decor-star")}
        <h1>Ваш пропуск готов!</h1>
        <p class="intro">Сохраните карточку на память или откройте карту Министерства.</p>
      </div>
      <div class="pass-wrap">
        ${passCardHtml()}
        <div class="onboard-actions">
          <button type="button" class="button red" id="onboard-enter-map">${ICONS.map} На карту Министерства</button>
          <button type="button" class="button cream" id="download-pass">⬇ Сохранить PNG</button>
          <button type="button" class="button secondary" id="onboard-enter-hall">В Главный холл</button>
        </div>
      </div>
    </div>`;

    document.querySelector("#download-pass").addEventListener("click", downloadPassPng);
    document.querySelector("#onboard-enter-map").addEventListener("click", () => {
      savePassOnboarded();
      location.hash = "#map";
      render();
    });
    document.querySelector("#onboard-enter-hall").addEventListener("click", () => {
      savePassOnboarded();
      location.hash = "#hall";
      render();
    });
    return;
  }

  main.innerHTML = `<div class="shell">
    <div class="gate-frame">
      ${decorImg("evergreen-sprig", "hero-branch tl")}
      ${decorImg("evergreen-sprig", "hero-branch tr")}
      <section class="gate-stage">
        <div class="gate-banner">
          ${sceneImg("assets/scenes/hall.jpg", "hall.jpg", "Приёмная Министерства добрых дел", "gate-bg", true)}
          <span class="gate-key-badge">Личный пропуск · ${esc(passNumber())}</span>
        </div>
        <div class="gate-body">
          ${decorImg("vintage-lantern", "decor-star")}
          <h1>Оформите свой пропуск</h1>
          <p class="intro">Добро пожаловать! Ответьте на 6 коротких вопросов, чтобы узнать своё звание в Министерстве и получить именной значок. Если спешите, этот шаг можно пропустить.</p>
          <form id="onboard-name-form" class="onboard-form">
            <label for="onboard-name">Как подписать пропуск?</label>
            <input id="onboard-name" type="text" maxlength="40" required value="${esc(state.name)}">
            <div class="onboard-actions">
              <button type="submit" class="button red">${ICONS.spark} Пройти викторину и получить пропуск</button>
              <button type="button" class="button secondary" id="onboard-skip-all">Пропустить и войти в Холл</button>
            </div>
          </form>
        </div>
      </section>
    </div>
  </div>`;

  document.querySelector("#onboard-name-form").addEventListener("submit", async e => {
    e.preventDefault();
    const name = document.querySelector("#onboard-name").value.trim().slice(0, 40);
    if (!name) {
      toast("Введите имя для пропуска.");
      return;
    }
    state.name = name;
    if (demo) {
      persistDemo();
    } else {
      try { await api("/api/profile", "POST", { displayName: name }); } catch {}
    }
    quizStep = 0;
    quizAnswers = [];
    onboardStep = "quiz";
    render();
  });

  document.querySelector("#onboard-skip-all").addEventListener("click", () => {
    const inputName = document.querySelector("#onboard-name")?.value.trim().slice(0, 40);
    if (inputName) {
      state.name = inputName;
      if (demo) persistDemo();
    }
    savePassOnboarded();
    location.hash = "#hall";
    render();
  });
}

function render() {
  const gateState = shouldShowGate();
  if (gateState === "loading") {
    document.body.classList.add("is-gated");
    document.body.classList.remove("is-pass");
    main.innerHTML = `<div class="shell"><div class="card-panel"><p class="intro">Приоткрываем двери Министерства…</p></div></div>`;
    return;
  }
  if (gateState === true) {
    renderGate();
    return;
  }
  if (!passOnboarded) {
    renderOnboarding();
    return;
  }

  document.body.classList.remove("is-gated");
  const page = route();
  document.body.classList.toggle("is-pass", page === "pass");
  const active = ["library", "workshop", "bureau"].includes(page) ? "map" : page;
  document.querySelectorAll("[data-nav]").forEach(a => a.setAttribute("aria-current", a.dataset.nav === active ? "page" : "false"));

  if (page === "hall") {
    const greetingName = state.name && state.name !== "Гость" ? esc(state.name) : "коллега";
    main.innerHTML = `<div class="shell">
      <div class="hero-frame">
        ${decorImg("evergreen-sprig", "hero-branch tl")}
        ${decorImg("evergreen-sprig", "hero-branch tr")}
        <section class="hero-stage">
          ${sceneImg("assets/scenes/hall.jpg", "hall.jpg", "Уютная приёмная Министерства: письма на столе, свет лампы и снег за окном", "hero-bg", true)}
          <div class="hero-scrim">
            <span class="eyebrow">Бюро тёплых писем</span>
            <h1>Добро пожаловать,<br>${greetingName}!</h1>
            <p class="intro">${resources.length || 64} полезных ресурса для уроков, идеи к празднику и тёплые дела.</p>
            <div class="hero-actions">
              <a class="button red" href="#map">${ICONS.map} Карта</a>
              <a class="button cream" href="#pass">Мой пропуск</a>
            </div>
          </div>
        </section>
      </div>
      ${window.MinistryAdvent ? window.MinistryAdvent.renderHtml() : ""}
    </div>`;
  } else if (page === "map") {
    main.innerHTML = `<div class="shell">
      <div class="map-head-wrap">
        <p class="map-subtitle">Выберите дверь — все пространства открыты без обязательных заданий</p>
        <div class="map-title-wrap">
          <img class="map-title-img" src="assets/scenes/map-title.png" alt="Карта Министерства" onerror="if(!this.dataset.fb){this.dataset.fb=1;this.src='assets/scenes/map-title.webp';}else{this.hidden=true;}">
        </div>
      </div>

      <div class="map-doors-stage">
        <div class="map-doors-inner">
          ${sceneImg("assets/scenes/map-doors.webp", "assets/scenes/map-doors.png", "Три волшебные двери: Библиотека, Мастерская и Бюро добрых дел", "map-doors-img", true)}
          <a class="door-touch door-lib" href="#library" aria-label="Войти в Библиотеку находок"></a>
          <a class="door-touch door-work" href="#workshop" aria-label="Войти в Мастерскую праздника"></a>
          <a class="door-touch door-bureau" href="#bureau" aria-label="Войти в Бюро добрых дел"></a>
        </div>
      </div>

      <div class="room-list">
        <a class="room-card" href="#library">
          <span class="door-mini door-mini-lib" aria-hidden="true"></span>
          <div class="room-card-body"><h2>Библиотека находок</h2><p>${resources.length || 64} проверенных сервиса для уроков</p></div>
          <span class="room-arrow" aria-hidden="true">›</span>
        </a>
        <a class="room-card" href="#workshop">
          <span class="door-mini door-mini-work" aria-hidden="true"></span>
          <div class="room-card-body"><h2>Мастерская праздника</h2><p>Занятия, открытки и челлендж</p></div>
          <span class="room-arrow" aria-hidden="true">›</span>
        </a>
        <a class="room-card" href="#bureau">
          <span class="door-mini door-mini-bureau" aria-hidden="true"></span>
          <div class="room-card-body"><h2>Бюро добрых дел</h2><p>Тёплые инициативы и поддержка</p></div>
          <span class="room-arrow" aria-hidden="true">›</span>
        </a>
      </div>
    </div>`;
  } else if (page === "library") {
    main.innerHTML = `<div class="shell">
      ${roomHeroHtml(
        "assets/scenes/library-interior.png",
        "library.jpg",
        "Книжные полки, зелёная книга и золотая лампа в библиотеке",
        "Библиотека находок",
        `${resources.length || 64} интерактивных веб-ресурса по школьным предметам и языкам — с заметками о лицензиях и доступе из РФ.`,
        `<button class="button red" id="open-book">${ICONS.book} Открыть книгу находок</button>`
      )}
      <section class="card-panel" id="catalog">
        <label class="search-label" for="search">Найти ресурс</label>
        <input id="search" type="search" placeholder="Название, предмет, язык, «бесплатно» или «РФ»" value="${esc(search)}">
        <div class="filters" aria-label="Разделы библиотеки">
          ${["Все", "Языки", "Школьные предметы", "Дошкольникам и младшим", "Для разных уроков"].map(f => `<button class="filter" data-filter="${esc(f)}" aria-pressed="${filter === f}">${esc(f)}</button>`).join("")}
        </div>
        <div class="catalog-meta">
          <span id="result-count"></span>
          <div class="catalog-meta-actions">
            <button type="button" class="random-pill rf-toggle" id="rf-only-btn" aria-pressed="${onlyRf}">Только РФ</button>
            <button type="button" class="random-pill" id="random-resource">✨ Случайная находка</button>
          </div>
        </div>
        <div id="results" class="resource-grid"></div>
        <div class="license-callout"><strong>О лицензиях и доступе:</strong> для регулярных уроков в России удобнее начинать с ресурсов с меткой <strong>«РФ»</strong>. Сервисы с меткой <strong>«Риск доступа в РФ»</strong> (YouTube, Lichess и др.) сохраняйте для учеников из других стран, а для платных занятий проверяйте коммерческие лицензии (например, у <strong>PhET</strong>, <strong>GeoGebra</strong>, <strong>Mathigon Polypad</strong> и <strong>Forvo</strong>).</div>
      </section>
    </div>`;
    renderResults();
    document.querySelector("#search").addEventListener("input", e => {
      search = e.target.value;
      renderResults();
    });
    document.querySelector("#rf-only-btn").addEventListener("click", e => {
      onlyRf = !onlyRf;
      e.currentTarget.setAttribute("aria-pressed", String(onlyRf));
      renderResults();
    });
    document.querySelector("#open-book").addEventListener("click", () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const input = document.querySelector("#search");
      document.querySelector("#catalog").scrollIntoView({ behavior: reduced ? "auto" : "smooth", block: "start" });
      input.classList.remove("is-pulsing");
      void input.offsetWidth;
      input.classList.add("is-pulsing");
      input.focus({ preventScroll: true });
    });
    document.querySelector("#random-resource").addEventListener("click", () => {
      const pool = onlyRf ? resources.filter(r => r.region === "ru") : resources;
      const r = pool[Math.floor(Math.random() * pool.length)];
      if (!r) return;
      modal.innerHTML = `<div class="modal-card advent-modal">
        <button type="button" class="modal-close" id="close-rand-x" aria-label="Закрыть">×</button>
        <div class="advent-modal-scroll">
          <span class="eyebrow-dark">${esc(r.tag)} · ${esc(r.access)}${r.regionLabel ? ` · ${esc(r.regionLabel)}` : ""}</span>
          <h2 id="png-modal-title" style="margin-top:6px">${esc(r.title)}</h2>
          <p style="margin-top:12px;text-align:left">${esc(r.description)}</p>
          <p class="terms" style="margin-top:10px;text-align:left">${esc(r.terms)}</p>
          <div class="modal-actions">
            <a class="button red" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Открыть ресурс ↗</a>
            <button type="button" class="button secondary" id="another-rand-btn">Другая ↻</button>
          </div>
        </div>
      </div>`;
      modal.hidden = false;
      document.querySelector("#close-rand-x").addEventListener("click", closePngModal);
      document.querySelector("#another-rand-btn").addEventListener("click", () => {
        document.querySelector("#random-resource").click();
      });
    });
  } else if (page === "saved") {
    main.innerHTML = `<div class="shell">
      ${pageHeader("Сохранённое", demo ? "В демо подборка хранится в этом браузере." : "Материалы, сохранённые в вашем профиле Telegram.")}
      <section class="card-panel"><div id="results" class="resource-grid"></div></section>
    </div>`;
    renderResults(true);
  } else if (page === "pass") {
    main.innerHTML = `<div class="shell">
      ${pageHeader("Личный пропуск", "Ваша карта сотрудника Министерства.")}
      <div class="pass-layout">
        <div class="pass-wrap">
          ${passCardHtml()}
          <div class="actions">
            <button type="button" class="button cream" id="download-pass">⬇ Сохранить PNG</button>
          </div>
        </div>
        <div class="card-panel">
          <form id="name-form" class="form-box">
            <label for="display-name">Как к вам обращаться?</label>
            <input id="display-name" type="text" maxlength="40" required value="${esc(state.name)}" ${!loaded ? "disabled" : ""}>
            <div class="form-row">
              <button class="button" ${!loaded ? "disabled" : ""}>Сохранить имя</button>
            </div>
          </form>
          ${renderQuizSection()}
        </div>
      </div>
    </div>`;
  } else if (page === "workshop") {
    main.innerHTML = `<div class="shell">
      ${roomHeroHtml(
        "assets/scenes/workshop-interior.webp",
        "assets/scenes/hall.jpg",
        "Новогодняя мастерская Министерства с лентами, подарками и лампой",
        "Мастерская праздника",
        "Новогодние занятия, разминки и активности для ваших учеников."
      )}
      <section class="card-panel">
        <article class="soon">
          <div class="soon-head"><span class="status">Работает сейчас</span>${decorImg("burgundy-bow", "decor-inline")}</div>
          <h2>Мастерская тёплых открыток</h2>
          <p>Создайте праздничную открытку для учеников и коллег прямо в браузере.</p>
          <div class="actions" style="margin-top:12px">
            <a class="button red" href="postcards.html">✨ Открыть мастерскую открыток</a>
          </div>
        </article>
        <article class="soon">
          <div class="soon-head"><span class="status">Доступно сейчас</span>${decorImg("paper-snowflake", "decor-inline")}</div>
          <h2>Фоны и расписание встреч</h2>
          <p>Новогодние обои для телефона и компьютера (включая серию с козликом — символом 2027) и календарь декабрьских встреч.</p>
          <div class="actions" style="margin-top:12px">
            <button type="button" class="button red" id="workshop-wallpapers-btn">Открыть обои</button>
            <button type="button" class="button secondary" id="workshop-schedule-btn">Расписание встреч</button>
          </div>
        </article>
        <article class="soon"><span class="status">С 1 декабря · начальная школа</span><h2>Комиксы, распечатки и раскраски</h2><p>Тематический поиск подарков и комиксов внутри уроков и карточки с распечатками для праздничных занятий.</p></article>
        <article class="soon"><span class="status">7 декабря · IT и хоумскулинг</span><h2>Урок-викторина и челлендж Скайхаба</h2><p>Интерактивная викторина по компьютерной грамотности и алгоритмам, а также новогодний челлендж цифровых подарков и Python-проектов до конца января.</p></article>
      </section>
    </div>`;
  } else if (page === "bureau") {
    main.innerHTML = `<div class="shell">
      ${roomHeroHtml(
        "assets/scenes/bureau-interior.webp",
        "assets/scenes/hall.jpg",
        "Бюро тёплых писем с почтовыми ячейками, пером и подарками",
        "Бюро добрых дел",
        "Можно подарить не только вещь, но и внимание, время и поддержку."
      )}
      <section class="card-panel">
        <article class="soon">
          <div class="soon-head"><span class="status">Новогодний интерактив</span>${decorImg("burgundy-bow", "decor-inline")}</div>
          <h2>27 подарков</h2>
          <p>Праздничная коллекция новогодних подарков и сюрпризов к 2027 году — откройте и выберите свой.</p>
          <div class="actions" style="margin-top:12px">
            <a class="button red" href="27-podarkov">🎁 Открыть 27 подарков</a>
          </div>
        </article>
        <article class="soon">
          <div class="soon-head"><span class="status">Зимняя почта</span>${decorImg("gold-star-ornament", "decor-inline")}</div>
          <h2>Мешок чудес: новогодние предсказания</h2>
          <p>Тот самый волшебный мешок из приёмной Министерства! Загляните внутрь и достаньте своё тёплое предсказание или напутствие к праздникам.</p>
          <div class="actions" style="margin-top:12px">
            <a class="button red" href="zimnyaya-pochta.html">✨ Достать предсказание</a>
          </div>
        </article>
        <article class="soon">
          <div class="soon-head"><span class="status">Проверенная инициатива</span>${decorImg("evergreen-sprig", "decor-inline")}</div>
          <h2>Ёлка желаний</h2>
          <p>Всероссийская акция, где можно выбрать открытку и исполнить новогоднюю мечту ребёнка из уязвимой категории.</p>
          <div class="actions"><a class="button" href="https://xn--80aanbeohciex.xn--p1ai/" target="_blank" rel="noopener noreferrer">Открыть проект</a></div>
        </article>
        <article class="soon">
          <div class="soon-head"><span class="status">Проверенная инициатива</span>${decorImg("sealed-envelope", "decor-inline")}</div>
          <h2>Подари Подарок</h2>
          <p>Публикуют реальные истории и списки необходимых вещей для семей, оказавшихся в тяжёлой ситуации.</p>
          <div class="actions"><a class="button" href="https://podaripodarok.org/families" target="_blank" rel="noopener noreferrer">Посмотреть истории</a></div>
        </article>
        <article class="soon">
          <div class="soon-head"><span class="status">Добровольное участие</span>${decorImg("wax-seal-snowflake", "decor-inline")}</div>
          <h2>Поделиться своей инициативой</h2>
          <p>Мы собираем проверенные проекты в разных странах, где живут преподаватели. Участие полностью добровольное — без баллов и рейтингов.</p>
          <div class="actions"><a class="button" href="https://t.me/+AMZz9UX5grkzZDY6" target="_blank" rel="noopener noreferrer" data-tg-link="https://t.me/+AMZz9UX5grkzZDY6">Поделиться в чате ↗</a></div>
        </article>
      </section>
    </div>`;
  } else {
    main.innerHTML = `<div class="shell">${pageHeader("Такой комнаты пока нет", "Вернитесь на карту и выберите одну из трёх дверей.")}</div>`;
  }

  bindActions();
  window.MinistryAdvent?.bind();
}

function card(r, savedOnly = false) {
  const saved = state.saved.includes(r.id);
  const actionBtn = saved
    ? `<button class="button secondary" data-unsave="${esc(r.id)}" aria-pressed="true" ${!loaded ? "disabled" : ""}>${!loaded ? "Загрузка…" : savedOnly ? "Убрать" : "✓ Сохранено"}</button>`
    : `<button class="button" data-save="${esc(r.id)}" ${!loaded ? "disabled" : ""}>${!loaded ? "Загрузка…" : "Сохранить"}</button>`;

  const termsLink = r.termsUrl && r.termsUrl !== r.url
    ? `<a class="terms-link" href="${esc(r.termsUrl)}" target="_blank" rel="noopener noreferrer">Условия и лицензия →</a>`
    : "";

  return `<article class="resource">
    <div class="resource-meta">
      <span class="tag">${esc(r.tag)}</span>
      <span class="access-badge ${esc(r.accessTone)}">${esc(r.access)}</span>
      ${r.regionLabel ? `<span class="region-badge ${esc(r.region)}">${esc(r.regionLabel)}</span>` : ""}
    </div>
    <h3>${esc(r.title)}</h3>
    <p>${esc(r.description)}</p>
    <p class="terms">${esc(r.terms)}</p>
    ${termsLink}
    <div class="resource-foot">
      <a class="button secondary" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Открыть</a>
      ${actionBtn}
    </div>
  </article>`;
}

function renderResults(savedOnly = false) {
  const target = document.querySelector("#results");
  if (!target) return;

  if (savedOnly && !loaded) {
    target.innerHTML = loadError
      ? `<div class="empty"><h2>Не удалось загрузить подборку</h2><p>Нажмите «Повторить» на верхней панели или откройте приложение снова из Telegram.</p></div>`
      : `<div class="empty"><h2>Загружаем вашу подборку</h2><p>Ожидаем ответ сервера.</p></div>`;
    return;
  }

  const query = search.trim().toLocaleLowerCase("ru-RU");
  const list = resources.filter(r =>
    (!savedOnly || state.saved.includes(r.id)) &&
    (savedOnly || !onlyRf || r.region === "ru") &&
    (savedOnly || filter === "Все" || r.category === filter) &&
    (savedOnly || !query || `${r.title} ${r.description} ${r.tag} ${r.access} ${r.regionLabel || ""} ${r.terms}`.toLocaleLowerCase("ru-RU").includes(query))
  );

  const countEl = document.querySelector("#result-count");
  if (countEl) countEl.textContent = `Показано ${list.length} из ${resources.length}`;

  target.innerHTML = list.length
    ? list.map(r => card(r, savedOnly)).join("")
    : `<div class="empty"><h2>${savedOnly ? "Пока ни одной находки" : "Ничего не нашлось"}</h2><p>${savedOnly ? "Загляните в библиотеку и сохраните то, что пригодится на уроках." : "Попробуйте изменить запрос, отключить «Только РФ» или выбрать раздел «Все»."}</p>${savedOnly ? '<div class="actions"><a class="button" href="#library">В библиотеку</a></div>' : ""}</div>`;
}

function bindActions() {
  const form = document.querySelector("#name-form");
  if (form) {
    form.addEventListener("submit", async e => {
      e.preventDefault();
      const name = document.querySelector("#display-name").value.trim().slice(0, 40);
      if (!name) {
        toast("Введите имя.");
        return;
      }
      const b = form.querySelector("button");
      b.disabled = true;
      try {
        if (!demo) await api("/api/profile", "POST", { displayName: name });
        state.name = name;
        if (demo) persistDemo();
        render();
        toast("Имя сохранено");
      } catch (err) {
        toast(err.message);
        b.disabled = false;
      }
    });
  }

  const dlBtn = document.querySelector("#download-pass");
  if (dlBtn) dlBtn.addEventListener("click", downloadPassPng);

  const wsWp = document.querySelector("#workshop-wallpapers-btn");
  if (wsWp) wsWp.addEventListener("click", () => window.MinistryAdvent?.openDay(3));
  const wsSch = document.querySelector("#workshop-schedule-btn");
  if (wsSch) wsSch.addEventListener("click", () => window.MinistryAdvent?.openDay(2));

  const startQuiz = document.querySelector("#start-quiz");
  if (startQuiz) {
    startQuiz.addEventListener("click", () => {
      quizStep = 0;
      quizAnswers = [];
      render();
    });
  }

  const skipQuiz = document.querySelector("#skip-quiz");
  if (skipQuiz) {
    skipQuiz.addEventListener("click", () => {
      quizStep = null;
      quizAnswers = [];
      render();
    });
  }

  document.querySelectorAll("[data-quiz-choice]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const idx = Number(btn.dataset.quizChoice);
      const picked = quizQuestions[quizStep]?.options[idx]?.role;
      if (picked) quizAnswers.push(picked);
      if (quizStep + 1 < quizQuestions.length) {
        quizStep += 1;
        render();
      } else {
        const newTitle = computeQuizWinner(quizAnswers);
        const meta = getRoleMeta(newTitle);
        state.title = newTitle;
        saveTitleLocal(newTitle);
        quizStep = null;
        quizAnswers = [];
        render();
        if (!demo) {
          try { await api("/api/profile", "POST", { rank: newTitle }); } catch {}
        }
        toast(`Ваше звание: ${meta.emoji} ${newTitle}`);
      }
    });
  });
}

modal.addEventListener("click", e => {
  if (e.target === modal) closePngModal();
});
window.addEventListener("keydown", e => {
  if (e.key === "Escape" && !modal.hidden) closePngModal();
});

main.addEventListener("click", async event => {
  const dlTarget = event.target.closest("#download-pass");
  if (dlTarget) {
    downloadPassPng();
    return;
  }

  const tgLink = event.target.closest("[data-tg-link]");
  if (tgLink && tg?.openTelegramLink) {
    event.preventDefault();
    try { tg.openTelegramLink(tgLink.dataset.tgLink); } catch { window.open(tgLink.href, "_blank"); }
    return;
  }

  const category = event.target.closest("[data-filter]");
  if (category) {
    filter = category.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(el => el.setAttribute("aria-pressed", el.dataset.filter === filter));
    renderResults();
    return;
  }

  const save = event.target.closest("[data-save]");
  if (save && !save.disabled) {
    const id = save.dataset.save;
    save.disabled = true;
    save.textContent = "Сохраняем…";
    try {
      if (!demo) await api("/api/save", "POST", { materialId: id });
      if (!state.saved.includes(id)) state.saved.push(id);
      if (demo) persistDemo();
      renderResults(route() === "saved");
      toast(demo ? "Добавлено в демо-подборку" : "Добавлено в сохранённое");
    } catch (err) {
      save.disabled = false;
      save.textContent = "Повторить";
      toast(err.message);
    }
    return;
  }

  const unsave = event.target.closest("[data-unsave]");
  if (unsave && !unsave.disabled) {
    const id = unsave.dataset.unsave;
    unsave.disabled = true;
    unsave.textContent = "Убираем…";
    try {
      if (!demo) await api(`/api/save?materialId=${encodeURIComponent(id)}`, "DELETE");
      state.saved = state.saved.filter(x => x !== id);
      if (demo) persistDemo();
      renderResults(route() === "saved");
      toast("Убрано из сохранённого");
    } catch (err) {
      unsave.disabled = false;
      unsave.textContent = route() === "saved" ? "Убрать" : "✓ Сохранено";
      toast(err.message);
    }
  }
});

async function loadProfile() {
  if (demo) {
    mode.textContent = "Демо-режим · сохранения остаются только в этом браузере";
    render();
    return;
  }
  loadError = false;
  mode.textContent = "Загружаем ваш профиль…";
  try {
    const data = await api("/api/me");
    const dbRank = data.profile?.rank;
    const validRank = dbRank && roleMeta[dbRank] ? dbRank : state.title;
    const completed = Array.isArray(data.completed) ? data.completed : [];
    if (completed.includes("first-riddle")) saveGateOpen();
    state = {
      ...state,
      name: data.profile?.display_name || tgFirstName || "Гость",
      title: validRank,
      saved: Array.isArray(data.saved) ? data.saved : [],
      completed
    };
    loaded = true;
    loadError = false;
    mode.textContent = "";
    if (document.activeElement?.id === "search") {
      renderResults(false);
    } else {
      render();
    }
  } catch (err) {
    loadError = true;
    mode.textContent = "";
    const msg = document.createElement("span");
    msg.textContent = err.message;
    const retry = document.createElement("button");
    retry.type = "button";
    retry.className = "mode-retry";
    retry.textContent = "Повторить";
    retry.addEventListener("click", loadProfile);
    mode.append(msg, retry);
    render();
    toast(err.message);
  }
}

window.addEventListener("hashchange", () => {
  closePngModal();
  render();
  window.scrollTo(0, 0);
  main.focus({ preventScroll: true });
});

try {
  preloadPassAssets();
  render();
  loadProfile();
} catch (err) {
  mode.textContent = "Ошибка запуска: " + (err?.message || err);
}
// END OF APP.JS
