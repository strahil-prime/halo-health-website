// Card four copy. English is the client's text, verbatim. Serbian (Latin script), Russian and Bulgarian are
// our translations and still need a native speaker's check.
// Strings with <em> are set as HTML; everything else as text.
export const LANGS = [
  { code: "en", name: "English" },
  { code: "sr", name: "Srpski" },
  { code: "ru", name: "Русский" },
  { code: "bg", name: "Български" },
];

const T = {
  en: {
    docTitle: "Put yourself on the list · CADIEUX",
    open: "You’ve thought of everyone. <em>Now put yourself on the list.</em>",
    orn: [
      ["Nutrition", "A breakfast you <em>sit down for.</em>"],
      ["Movement", "A walk that goes <em>nowhere in particular.</em>"],
      ["Sleep", "A night that ends <em>before midnight.</em>"],
      ["Stress", "A pause between <em>one thing and the next.</em>"],
      ["Connection", "People who <em>keep you going.</em>"],
    ],
    close1: "Get on the list now.",
    close2: "<em>Time is the new luxury.</em>",
    close3: "Something new begins soon.",
    cta: "Save your seat",
    shareThis: "Share This",
    replay: "Watch again",
    greet: "Happy holidays.",
    sign: "The CADIEUX team",
    sceneAria: "A tree of light shaped like a DNA helix turns slowly. Five ornaments open one by one.",
    ornAria: "Ornament {n}, {p}. Show it again",
    soundOn: "Sound on",
    soundOff: "Sound off",
    lang: "Language",
    close: "Close",
    sharePanel: "Share this card",
    copy: "Copy link",
    email: "Email",
    copied: "Link copied",
    copyThis: "Copy this link:",
    shareTitle: "Put yourself on the list",
    shareText: "A holiday card from CADIEUX.",
  },
  sr: {
    docTitle: "Stavite i sebe na listu · CADIEUX",
    open: "Mislili ste na sve. <em>Sada stavite i sebe na listu.</em>",
    orn: [
      ["Ishrana", "Doručak za koji <em>sednete za sto.</em>"],
      ["Kretanje", "Šetnja <em>bez posebnog cilja.</em>"],
      ["San", "Veče koje se završi <em>pre ponoći.</em>"],
      ["Stres", "Predah između <em>jedne i druge obaveze.</em>"],
      ["Povezanost", "Ljudi koji vam <em>daju snagu.</em>"],
    ],
    close1: "Upišite se na listu sada.",
    close2: "<em>Vreme je novi luksuz.</em>",
    close3: "Uskoro počinje nešto novo.",
    cta: "Sačuvajte mesto",
    shareThis: "Podelite",
    replay: "Pogledajte ponovo",
    greet: "Srećni praznici.",
    sign: "Tim CADIEUX",
    sceneAria: "Drvo od svetlosti u obliku DNK spirale polako se okreće. Pet ukrasa se otvara jedan po jedan.",
    ornAria: "Ukras {n}, {p}. Prikaži ponovo",
    soundOn: "Zvuk uključen",
    soundOff: "Zvuk isključen",
    lang: "Jezik",
    close: "Zatvori",
    sharePanel: "Podelite ovu čestitku",
    copy: "Kopiraj link",
    email: "Imejl",
    copied: "Link je kopiran",
    copyThis: "Kopirajte ovaj link:",
    shareTitle: "Stavite i sebe na listu",
    shareText: "Praznična čestitka od CADIEUX.",
  },
  ru: {
    docTitle: "Внесите в список и себя · CADIEUX",
    open: "Вы подумали обо всех. <em>Теперь внесите в список и себя.</em>",
    orn: [
      ["Питание", "Завтрак <em>не на бегу.</em>"],
      ["Движение", "Прогулка <em>без особой цели.</em>"],
      ["Сон", "Вечер, который заканчивается <em>до полуночи.</em>"],
      ["Стресс", "Пауза между <em>одним делом и другим.</em>"],
      ["Общение", "Люди, которые <em>придают вам сил.</em>"],
    ],
    close1: "Попадите в список уже сейчас.",
    close2: "<em>Время — новая роскошь.</em>",
    close3: "Скоро начнётся нечто новое.",
    cta: "Занять место",
    shareThis: "Поделиться",
    replay: "Посмотреть ещё раз",
    greet: "С праздниками.",
    sign: "Команда CADIEUX",
    sceneAria: "Ёлка из света в форме спирали ДНК медленно вращается. Пять игрушек открываются одна за другой.",
    ornAria: "Игрушка {n}, {p}. Показать ещё раз",
    soundOn: "Звук вкл.",
    soundOff: "Звук выкл.",
    lang: "Язык",
    close: "Закрыть",
    sharePanel: "Поделиться открыткой",
    copy: "Скопировать ссылку",
    email: "Почта",
    copied: "Ссылка скопирована",
    copyThis: "Скопируйте ссылку:",
    shareTitle: "Внесите в список и себя",
    shareText: "Праздничная открытка от CADIEUX.",
  },
  bg: {
    docTitle: "Добавете и себе си в списъка · CADIEUX",
    open: "Помислихте за всички. <em>Сега добавете и себе си в списъка.</em>",
    orn: [
      ["Хранене", "Закуска <em>не на крак.</em>"],
      ["Движение", "Разходка <em>без определена цел.</em>"],
      ["Сън", "Вечер, която свършва <em>преди полунощ.</em>"],
      ["Стрес", "Пауза между <em>едно и друго.</em>"],
      ["Близост", "Хората, които <em>ви дават сили.</em>"],
    ],
    close1: "Влезте в списъка още сега.",
    close2: "<em>Времето е новият лукс.</em>",
    close3: "Скоро започва нещо ново.",
    cta: "Запазете мястото си",
    shareThis: "Споделете",
    replay: "Вижте отново",
    greet: "Честити празници.",
    sign: "Екипът на CADIEUX",
    sceneAria: "Елха от светлина във формата на ДНК спирала бавно се върти. Пет играчки се отварят една по една.",
    ornAria: "Играчка {n}, {p}. Покажи отново",
    soundOn: "Звук вкл.",
    soundOff: "Звук изкл.",
    lang: "Език",
    close: "Затвори",
    sharePanel: "Споделете картичката",
    copy: "Копирай линка",
    email: "Имейл",
    copied: "Линкът е копиран",
    copyThis: "Копирайте този линк:",
    shareTitle: "Добавете и себе си в списъка",
    shareText: "Празнична картичка от CADIEUX.",
  },
};

export function pickLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q && T[q]) return q;
  try { const s = localStorage.getItem("cadieux-card-lang"); if (s && T[s]) return s; } catch {}
  for (const l of navigator.languages || [navigator.language || "en"]) {
    const p = String(l).toLowerCase().split("-")[0];
    if (["sr", "hr", "bs", "me", "sh"].includes(p)) return "sr";
    if (p === "bg") return "bg";
    if (["ru", "be", "uk", "kk"].includes(p)) return "ru";
    if (p === "en") return "en";
  }
  return "en";
}
export function saveLang(code) { try { localStorage.setItem("cadieux-card-lang", code); } catch {} }
export const dict = (code) => T[code] || T.en;
export const fmt = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k]);
