// Languages: English, Serbian (Latin script, as on the CADIEUX site) and Russian.
// Strings with <em> are set as HTML; everything else as text.
export const LANGS = [
  { code: "en", name: "English" },
  { code: "sr", name: "Srpski" },
  { code: "ru", name: "Русский" },
  { code: "bg", name: "Български" },
];

const T = {
  en: {
    docTitle: "Six small gifts for more good years · CADIEUX",
    season: "Season's greetings · 2026 / 27",
    share: "Share",
    lang: "Language",
    introEyebrow: "Season's greetings",
    introTitle: "Something is <em>taking shape.</em>",
    introLede: "A small gift from all of us at CADIEUX, to close the year and open the next one well.",
    start: "Open your card",
    treeEyebrow: "A gift in six parts",
    treeTitle: "Six small gifts for <em>more good years.</em>",
    treeLede: "This season we wrapped the six pillars of longevity as ornaments. Open each one for a small idea to carry into the New Year.",
    hint: "Tap an ornament to open it",
    completeEyebrow: "All six opened",
    completeTitle: "One more gift, <em>just for you.</em>",
    completeLede: "Six small ideas for a longer, healthier life. The seventh is waiting under the tree.",
    openGift: "Open the gift",
    treeAria: "Christmas tree with six ornaments",
    giftAria: "Open the gift under the tree",
    finEyebrow: "Your seventh gift",
    finTitle: "The new CADIEUX<br /><em>is here.</em>",
    finLede: "A calmer, more personal way to understand and extend your healthy years. Step inside.",
    explore: "Explore the new website",
    shareCard: "Share the card",
    replay: "Replay the card",
    greet: "Happy holidays, and a long and healthy New Year.",
    sign: "With warmth, the CADIEUX team",
    progress: "{n} of 6 opened",
    progressAria: "{n} of 6 ornaments opened",
    soundOn: "Sound on",
    soundOff: "Sound off",
    next: "Next ornament",
    back: "Back to the tree",
    close: "Close",
    sharePanel: "Share this card",
    copy: "Copy link",
    email: "Email",
    copied: "Link copied",
    copyThis: "Copy this link:",
    ornAria: "Ornament {n}, {p}. Open for a longevity tip",
    shareTitle: "Six small gifts for more good years",
    shareText: "A holiday card from CADIEUX: open six ornaments for six small ideas for a longer, healthier life.",
    orn: [
      ["Nutrition", "Food as <em>medicine.</em>", "Fill half your plate with colour. What you eat today quietly shapes the years ahead."],
      ["Movement", "Move a little, <em>often.</em>", "A brisk walk after a festive meal is one of the simplest gifts you can give your body."],
      ["Sleep", "Rest is <em>the real luxury.</em>", "Keep the same bedtime through the holidays. Seven to nine hours is when the body repairs."],
      ["Stress", "Calm is <em>a skill.</em>", "Six slow breaths before the next busy moment. Practised daily, calm compounds."],
      ["Connection", "Time is <em>the new luxury.</em>", "Spend it with the people who make you laugh. Close ties are among the strongest signals of a long, healthy life."],
      ["No risky substances", "Clarity is <em>the best gift.</em>", "Raise a glass of something lighter. Fewer toxins, more mornings that feel like this one."],
    ],
  },
  bg: {
    docTitle: "Шест малки подаръка за повече хубави години · CADIEUX",
    season: "Честити празници · 2026 / 27",
    share: "Сподели",
    lang: "Език",
    introEyebrow: "Честити празници",
    introTitle: "Нещо <em>се оформя.</em>",
    introLede: "Малък подарък от всички нас в CADIEUX, за да изпратим годината красиво и да посрещнем следващата добре.",
    start: "Отворете картичката",
    treeEyebrow: "Подарък от шест части",
    treeTitle: "Шест малки подаръка за <em>повече хубави години.</em>",
    treeLede: "Този сезон превърнахме шестте стълба на дълголетието в коледни играчки. Отворете всяка и вземете със себе си по една малка идея за Новата година.",
    hint: "Докоснете играчка, за да я отворите",
    completeEyebrow: "И шестте са отворени",
    completeTitle: "Още един подарък, <em>само за вас.</em>",
    completeLede: "Шест малки идеи за по-дълъг и по-здравословен живот. Седмата ви чака под елхата.",
    openGift: "Отворете подаръка",
    treeAria: "Коледна елха с шест играчки",
    giftAria: "Отворете подаръка под елхата",
    finEyebrow: "Вашият седми подарък",
    finTitle: "Новият CADIEUX<br /><em>е тук.</em>",
    finLede: "По-спокоен и по-личен начин да разберете и удължите здравите си години. Заповядайте.",
    explore: "Разгледайте новия сайт",
    shareCard: "Споделете картичката",
    replay: "Вижте отново",
    greet: "Весели празници и дълга, здрава Нова година.",
    sign: "Сърдечно, екипът на CADIEUX",
    progress: "Отворени {n} от 6",
    progressAria: "Отворени {n} от 6 играчки",
    soundOn: "Звук вкл.",
    soundOff: "Звук изкл.",
    next: "Следваща играчка",
    back: "Обратно към елхата",
    close: "Затвори",
    sharePanel: "Споделете картичката",
    copy: "Копирай линка",
    email: "Имейл",
    copied: "Линкът е копиран",
    copyThis: "Копирайте този линк:",
    ornAria: "Играчка {n}, {p}. Отворете за съвет за дълголетие",
    shareTitle: "Шест малки подаръка за повече хубави години",
    shareText: "Празнична картичка от CADIEUX: отворете шест играчки и открийте шест малки идеи за по-дълъг и по-здравословен живот.",
    orn: [
      ["Хранене", "Храната като <em>лекарство.</em>", "Напълнете половината си чиния с цвят. Това, което ядете днес, тихо оформя годините напред."],
      ["Движение", "Движете се малко, <em>но често.</em>", "Бодрата разходка след празничната трапеза е един от най-простите подаръци, които можете да направите на тялото си."],
      ["Сън", "Почивката е <em>истинският лукс.</em>", "Лягайте по едно и също време и през празниците. Седем до девет часа сън са времето, в което тялото се възстановява."],
      ["Стрес", "Спокойствието е <em>умение.</em>", "Шест бавни вдишвания преди следващия напрегнат момент. Когато се упражнява всеки ден, спокойствието се натрупва."],
      ["Близост", "Времето е <em>новият лукс.</em>", "Прекарвайте го с хората, които ви карат да се смеете. Близките връзки са сред най-силните признаци за дълъг и здрав живот."],
      ["Без рискови вещества", "Яснотата е <em>най-хубавият подарък.</em>", "Вдигнете чаша с нещо по-леко. По-малко токсини, повече сутрини като тази."],
    ],
  },
  sr: {
    docTitle: "Šest malih poklona za više dobrih godina · CADIEUX",
    season: "Srećni praznici · 2026 / 27",
    share: "Podeli",
    lang: "Jezik",
    introEyebrow: "Srećni praznici",
    introTitle: "Nešto <em>dobija oblik.</em>",
    introLede: "Mali poklon od svih nas iz CADIEUX-a, da lepo zatvorimo ovu godinu i dobro započnemo sledeću.",
    start: "Otvorite čestitku",
    treeEyebrow: "Poklon u šest delova",
    treeTitle: "Šest malih poklona za <em>više dobrih godina.</em>",
    treeLede: "Ove sezone smo šest stubova dugovečnosti upakovali kao ukrase za jelku. Otvorite svaki i ponesite po jednu malu ideju u Novu godinu.",
    hint: "Dodirnite ukras da ga otvorite",
    completeEyebrow: "Svih šest je otvoreno",
    completeTitle: "Još jedan poklon, <em>samo za vas.</em>",
    completeLede: "Šest malih ideja za duži i zdraviji život. Sedma vas čeka ispod jelke.",
    openGift: "Otvorite poklon",
    treeAria: "Novogodišnja jelka sa šest ukrasa",
    giftAria: "Otvorite poklon ispod jelke",
    finEyebrow: "Vaš sedmi poklon",
    finTitle: "Novi CADIEUX<br /><em>je stigao.</em>",
    finLede: "Smireniji i lični način da razumete i produžite svoje zdrave godine. Izvolite, uđite.",
    explore: "Istražite novi sajt",
    shareCard: "Podelite čestitku",
    replay: "Pogledajte ponovo",
    greet: "Srećni praznici i duga, zdrava Nova godina.",
    sign: "Srdačno, tim CADIEUX",
    progress: "Otvoreno {n} od 6",
    progressAria: "Otvoreno {n} od 6 ukrasa",
    soundOn: "Zvuk uključen",
    soundOff: "Zvuk isključen",
    next: "Sledeći ukras",
    back: "Nazad na jelku",
    close: "Zatvori",
    sharePanel: "Podelite ovu čestitku",
    copy: "Kopiraj link",
    email: "Imejl",
    copied: "Link je kopiran",
    copyThis: "Kopirajte ovaj link:",
    ornAria: "Ukras {n}, {p}. Otvorite za savet o dugovečnosti",
    shareTitle: "Šest malih poklona za više dobrih godina",
    shareText: "Praznična čestitka od CADIEUX-a: otvorite šest ukrasa i otkrijte šest malih ideja za duži i zdraviji život.",
    orn: [
      ["Ishrana", "Hrana kao <em>lek.</em>", "Napunite pola tanjira bojama. Ono što danas jedete tiho oblikuje godine pred vama."],
      ["Kretanje", "Krećite se malo, <em>ali često.</em>", "Brza šetnja posle prazničnog obroka jedan je od najjednostavnijih poklona koje možete dati svom telu."],
      ["San", "Odmor je <em>pravi luksuz.</em>", "Lezite u isto vreme i tokom praznika. Telo se obnavlja tokom sedam do devet sati sna."],
      ["Stres", "Mir je <em>veština.</em>", "Šest sporih udaha pre sledećeg užurbanog trenutka. Ako ga vežbate svakog dana, mir se nadograđuje."],
      ["Povezanost", "Vreme je <em>novi luksuz.</em>", "Provedite ga sa ljudima koji vas nasmeju. Bliske veze su među najjačim pokazateljima dugog i zdravog života."],
      ["Bez rizičnih supstanci", "Bistrina je <em>najlepši poklon.</em>", "Podignite čašu nečeg laganijeg. Manje toksina, više jutara poput ovog."],
    ],
  },
  ru: {
    docTitle: "Шесть маленьких подарков на долгие добрые годы · CADIEUX",
    season: "С праздниками · 2026 / 27",
    share: "Поделиться",
    lang: "Язык",
    introEyebrow: "С праздниками",
    introTitle: "Что-то <em>обретает форму.</em>",
    introLede: "Небольшой подарок от всей команды CADIEUX, чтобы красиво завершить этот год и хорошо начать следующий.",
    start: "Открыть открытку",
    treeEyebrow: "Подарок из шести частей",
    treeTitle: "Шесть маленьких подарков <em>на долгие добрые годы.</em>",
    treeLede: "В этом сезоне мы превратили шесть опор долголетия в ёлочные игрушки. Откройте каждую и возьмите с собой в Новый год одну небольшую идею.",
    hint: "Нажмите на игрушку, чтобы открыть её",
    completeEyebrow: "Все шесть открыты",
    completeTitle: "Ещё один подарок, <em>только для вас.</em>",
    completeLede: "Шесть небольших идей для долгой и здоровой жизни. Седьмая ждёт вас под ёлкой.",
    openGift: "Открыть подарок",
    treeAria: "Ёлка с шестью игрушками",
    giftAria: "Открыть подарок под ёлкой",
    finEyebrow: "Ваш седьмой подарок",
    finTitle: "Новый CADIEUX<br /><em>уже здесь.</em>",
    finLede: "Более спокойный и личный способ понять и продлить свои здоровые годы. Заходите.",
    explore: "Открыть новый сайт",
    shareCard: "Поделиться открыткой",
    replay: "Посмотреть ещё раз",
    greet: "Счастливых праздников и долгого, здорового Нового года.",
    sign: "С теплом, команда CADIEUX",
    progress: "Открыто {n} из 6",
    progressAria: "Открыто {n} из 6 игрушек",
    soundOn: "Звук вкл.",
    soundOff: "Звук выкл.",
    next: "Следующая игрушка",
    back: "Назад к ёлке",
    close: "Закрыть",
    sharePanel: "Поделиться открыткой",
    copy: "Скопировать ссылку",
    email: "Почта",
    copied: "Ссылка скопирована",
    copyThis: "Скопируйте ссылку:",
    ornAria: "Игрушка {n}, {p}. Откройте, чтобы прочитать совет о долголетии",
    shareTitle: "Шесть маленьких подарков на долгие добрые годы",
    shareText: "Праздничная открытка от CADIEUX: откройте шесть игрушек и найдите шесть небольших идей для долгой и здоровой жизни.",
    orn: [
      ["Питание", "Еда как <em>лекарство.</em>", "Наполните половину тарелки яркими овощами и фруктами. То, что вы едите сегодня, незаметно формирует ваши будущие годы."],
      ["Движение", "Двигайтесь понемногу, <em>но часто.</em>", "Бодрая прогулка после праздничного ужина — один из самых простых подарков, которые можно сделать своему телу."],
      ["Сон", "Отдых — <em>настоящая роскошь.</em>", "Ложитесь спать в одно и то же время даже в праздники. Семь–девять часов сна — время, когда тело восстанавливается."],
      ["Стресс", "Спокойствие — <em>это навык.</em>", "Шесть медленных вдохов перед следующим суетным моментом. Если практиковать каждый день, спокойствие накапливается."],
      ["Общение", "Время — <em>новая роскошь.</em>", "Проводите его с теми, кто вас смешит. Близкие связи — один из самых сильных признаков долгой и здоровой жизни."],
      ["Без вредных привычек", "Ясность — <em>лучший подарок.</em>", "Поднимите бокал чего-нибудь полегче. Меньше токсинов — больше таких утр, как это."],
    ],
  },
};

// Card three (Direction 3, Helix): the minimal copy. One line per screen; the teaser site tells the story.
const MINIMAL = {
  en: { docTitle: "Something is taking shape · CADIEUX", introTitle: "Something is <em>taking shape.</em>", treeTitle: "Open them <em>one by one.</em>",
    completeTitle: "One more, <em>just for you.</em>", finTitle: "Something new<br /><em>is waiting.</em>", visit: "Visit Cadieux", shareThis: "Share This",
    greet: "Happy holidays.", sign: "The CADIEUX team", treeAria: "A tree shaped like a DNA helix, with six ornaments", giftAria: "Open the gift",
    ornAria: "Ornament {n}. Open it", shareTitle: "Something is taking shape", shareText: "A holiday card from CADIEUX." },
  sr: { docTitle: "Nešto se oblikuje · CADIEUX", introTitle: "Nešto se <em>oblikuje.</em>", treeTitle: "Otvorite ih <em>jedan po jedan.</em>",
    completeTitle: "Još jedan, <em>samo za vas.</em>", finTitle: "Nešto novo<br /><em>vas čeka.</em>", visit: "Posetite Cadieux", shareThis: "Podelite",
    greet: "Srećni praznici.", sign: "Tim CADIEUX", treeAria: "Drvo u obliku DNK spirale, sa šest ukrasa", giftAria: "Otvorite poklon",
    ornAria: "Ukras {n}. Otvorite ga", shareTitle: "Nešto se oblikuje", shareText: "Praznična čestitka od CADIEUX." },
  ru: { docTitle: "Что-то обретает форму · CADIEUX", introTitle: "Что-то <em>обретает форму.</em>", treeTitle: "Открывайте их <em>по одной.</em>",
    completeTitle: "Ещё один, <em>только для вас.</em>", finTitle: "Вас ждёт<br /><em>нечто новое.</em>", visit: "Посетить Cadieux", shareThis: "Поделиться",
    greet: "С праздниками.", sign: "Команда CADIEUX", treeAria: "Ёлка в форме спирали ДНК с шестью игрушками", giftAria: "Открыть подарок",
    ornAria: "Игрушка {n}. Откройте её", shareTitle: "Что-то обретает форму", shareText: "Праздничная открытка от CADIEUX." },
  bg: { docTitle: "Нещо се оформя · CADIEUX", introTitle: "Нещо <em>се оформя.</em>", treeTitle: "Отваряйте ги <em>една по една.</em>",
    completeTitle: "Още един, <em>само за вас.</em>", finTitle: "Нещо ново<br /><em>ви очаква.</em>", visit: "Посетете Cadieux", shareThis: "Споделете",
    greet: "Честити празници.", sign: "Екипът на CADIEUX", treeAria: "Елха във формата на ДНК спирала с шест играчки", giftAria: "Отворете подаръка",
    ornAria: "Играчка {n}. Отворете я", shareTitle: "Нещо се оформя", shareText: "Празнична картичка от CADIEUX." },
};
for (const k of Object.keys(MINIMAL)) Object.assign(T[k], MINIMAL[k]);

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

// Round flags (simplified for 28px circles).
let fid = 0;
export function flagSVG(code) {
  const id = `fc-${code}-${++fid}`;
  const c = `<clipPath id="${id}"><circle cx="15" cy="15" r="15"/></clipPath>`;
  let g = "";
  if (code === "en") {
    g = `<rect width="30" height="30" fill="#012169"/>
      <path d="M0 0L30 30M30 0L0 30" stroke="#fff" stroke-width="6"/>
      <path d="M0 0L30 30M30 0L0 30" stroke="#C8102E" stroke-width="2"/>
      <path d="M15 0V30M0 15H30" stroke="#fff" stroke-width="9"/>
      <path d="M15 0V30M0 15H30" stroke="#C8102E" stroke-width="5"/>`;
  } else if (code === "bg") {
    g = `<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#00966E"/><rect y="20" width="30" height="10" fill="#D62612"/>`;
  } else if (code === "sr") {
    g = `<rect width="30" height="10" fill="#C6363C"/><rect y="10" width="30" height="10" fill="#0C4076"/><rect y="20" width="30" height="10" fill="#fff"/>`;
  } else {
    g = `<rect width="30" height="10" fill="#fff"/><rect y="10" width="30" height="10" fill="#0039A6"/><rect y="20" width="30" height="10" fill="#D52B1E"/>`;
  }
  return `<svg class="flag" viewBox="0 0 30 30" aria-hidden="true"><defs>${c}</defs><g clip-path="url(#${id})">${g}</g><circle cx="15" cy="15" r="14.5" fill="none" stroke="rgba(227,225,224,.35)"/></svg>`;
}
