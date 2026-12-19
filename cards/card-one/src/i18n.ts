// Card copy in English, Serbian (Latin script, as on the CADIEUX site), Russian and Bulgarian.
// Tips are draft copy pending client and Medical Director approval.
export type Lang = 'en' | 'sr' | 'ru' | 'bg';
export const LANGS: Lang[] = ['en', 'sr', 'ru', 'bg'];
export const LANG_META: Record<Lang, { code: string; native: string; html: string }> = {
  en: { code: 'EN', native: 'English', html: 'en' },
  sr: { code: 'SR', native: 'Srpski', html: 'sr-Latn' },
  ru: { code: 'RU', native: 'Русский', html: 'ru' },
  bg: { code: 'BG', native: 'Български', html: 'bg' },
};

interface GiftCopy { pillar: string; tip: string[]; body: string }
interface Copy {
  gifts: GiftCopy[];
  intro: { start: IntroCopy; done: IntroCopy };
  season: string; share: string; shareCard: string; brand: string; language: string;
  sound: string; on: string; off: string; soundOn: string; soundOff: string;
  progress: (n: number) => string;
  hintStart: string; hintStartShort: string; more: (k: number) => string;
  hintGift: string; hintGiftShort: string;
  orn: (i: number, p: string, lit: boolean) => string;
  tree: string; giftLocked: string; giftReady: string;
  sig: string; back: string; next: string; seeTree: string;
  finalEyebrow: string; finalL1: string; finalL2: string; finalBody: string; explore: string;
  wish: string; team: string; replay: string;
  ogEyebrow: string; ogBody: string;
  shareTitle: string; shareText: string;
  panelH: string; panelEm: string; copyLink: string; copied: string; copyFailed: string;
  copiedStatus: string; failStatus: string; close: string; moreApps: string; email: string;
}
interface IntroCopy { eyebrow: string; l1: string; l2: string; body: string }

export const COPY: Record<Lang, Copy> = {
  en: {
    gifts: [
      { pillar: 'Nutrition', tip: ['Food as', 'medicine'], body: 'Eat colour, fibre and protein at every meal. What is on your plate today shapes how you age tomorrow.' },
      { pillar: 'Movement', tip: ['Strength is', 'the new youth'], body: 'Walk every day and lift something heavy twice a week. Muscle is one of the best investments in a long life.' },
      { pillar: 'Sleep', tip: ['Sleep is the', 'first medicine'], body: 'Seven to nine hours, on the same rhythm every night. Your body does its finest repair work in the dark.' },
      { pillar: 'Stress', tip: ['Time is the', 'new luxury'], body: 'Guard a few unhurried minutes each day. Slow breathing, a quiet walk: calm is a skill you can train.' },
      { pillar: 'Connection', tip: ['Together,', 'we live longer'], body: 'Close relationships are among the strongest signs of a long, healthy life. Call someone you love today.' },
      { pillar: 'No risky substances', tip: ['Clarity is the', 'real indulgence'], body: 'Less alcohol, no tobacco. Give your body a clear head and your future self a reason to thank you.' },
    ],
    intro: {
      start: { eyebrow: 'A gift in six parts', l1: 'Six gifts for', l2: 'a longer life', body: 'This season our tree is made of the six pillars of longevity. Open each ornament to unwrap a small habit worth keeping, our New Year’s gift to you.' },
      done: { eyebrow: 'Six of six opened', l1: 'Six gifts,', l2: 'unwrapped', body: 'Small habits for many healthy years. One more gift is waiting beneath the tree.' },
    },
    season: 'Season’s greetings', share: 'Share', shareCard: 'Share the card', brand: 'CADIEUX website', language: 'Language',
    sound: 'Sound', on: 'On', off: 'Off', soundOn: 'Sound on', soundOff: 'Sound off',
    progress: (n) => `${n} of 6 ornaments opened`,
    hintStart: 'Tap an ornament to begin', hintStartShort: 'Tap an ornament', more: (k) => `${k} more to open`,
    hintGift: 'Open your seventh gift', hintGiftShort: 'Open the gift',
    orn: (i, p, lit) => `${lit ? 'Opened' : 'Open'} ornament ${i} of 6: ${p}`,
    tree: 'A tree of six ornaments, one for each pillar of longevity',
    giftLocked: 'The seventh gift. Open all six ornaments first.', giftReady: 'Open your seventh gift',
    sig: 'A gift from CADIEUX Longevity', back: 'Back to the tree', next: 'Next ornament', seeTree: 'See the tree',
    finalEyebrow: 'Your seventh gift', finalL1: 'The new CADIEUX', finalL2: 'is now open',
    finalBody: 'A new home for preventive health and longevity. Explore our programmes, meet the care team and begin with one honest look.',
    explore: 'Explore the new website', wish: 'Wishing you many healthy years.', team: '— The CADIEUX team', replay: 'Replay the card',
    ogEyebrow: 'Season’s greetings · 2026 — 2027', ogBody: 'Open six ornaments, unwrap six small habits for a longer life.',
    shareTitle: 'Six gifts for a longer life · CADIEUX',
    shareText: 'A season’s card from CADIEUX Longevity: open six ornaments and unwrap six small habits for a longer life.',
    panelH: 'Send six gifts', panelEm: 'onwards', copyLink: 'Copy link', copied: 'Copied', copyFailed: 'Copy failed',
    copiedStatus: 'Link copied to your clipboard.', failStatus: 'Could not copy. Select the link above and copy it.',
    close: 'Close', moreApps: 'More', email: 'Email',
  },
  sr: {
    gifts: [
      { pillar: 'Ishrana', tip: ['Hrana', 'kao lek'], body: 'Neka u svakom obroku bude boja, vlakana i proteina. Ono što je danas na vašem tanjiru oblikuje kako ćete stariti sutra.' },
      { pillar: 'Kretanje', tip: ['Snaga je', 'nova mladost'], body: 'Hodajte svaki dan i dva puta nedeljno podignite nešto teško. Mišići su jedna od najboljih investicija u dug život.' },
      { pillar: 'San', tip: ['San je', 'prvi lek'], body: 'Sedam do devet sati, u istom ritmu svake noći. Telo svoj najfiniji posao obnove obavlja u tami.' },
      { pillar: 'Stres', tip: ['Vreme je', 'novi luksuz'], body: 'Sačuvajte svakog dana nekoliko minuta bez žurbe. Sporo disanje, tiha šetnja: smirenost je veština koja se vežba.' },
      { pillar: 'Povezanost', tip: ['Zajedno', 'živimo duže'], body: 'Bliski odnosi su među najjačim znacima dugog i zdravog života. Pozovite danas nekoga koga volite.' },
      { pillar: 'Bez rizičnih supstanci', tip: ['Bistrina je', 'pravo uživanje'], body: 'Manje alkohola, bez duvana. Podarite telu bistru glavu, a sebi u budućnosti razlog da vam zahvali.' },
    ],
    intro: {
      start: { eyebrow: 'Poklon u šest delova', l1: 'Šest poklona', l2: 'za duži život', body: 'Ove godine našu jelku čini šest stubova dugovečnosti. Otvorite svaki ukras i otkrijte malu naviku koju vredi zadržati, naš novogodišnji poklon za vas.' },
      done: { eyebrow: 'Otvoreno šest od šest', l1: 'Svih šest poklona', l2: 'je otvoreno', body: 'Male navike za mnogo zdravih godina. Ispod jelke vas čeka još jedan poklon.' },
    },
    season: 'Srećni praznici', share: 'Podeli', shareCard: 'Podelite čestitku', brand: 'CADIEUX sajt', language: 'Jezik',
    sound: 'Zvuk', on: 'Uključen', off: 'Isključen', soundOn: 'Zvuk je uključen', soundOff: 'Zvuk je isključen',
    progress: (n) => `Otvoreno ${n} od 6 ukrasa`,
    hintStart: 'Dodirnite ukras za početak', hintStartShort: 'Dodirnite ukras', more: (k) => `Još ${k} za otvaranje`,
    hintGift: 'Otvorite sedmi poklon', hintGiftShort: 'Otvorite poklon',
    orn: (i, p, lit) => `${lit ? 'Otvoren ukras' : 'Otvorite ukras'} ${i} od 6: ${p}`,
    tree: 'Jelka od šest ukrasa, po jedan za svaki stub dugovečnosti',
    giftLocked: 'Sedmi poklon. Prvo otvorite svih šest ukrasa.', giftReady: 'Otvorite sedmi poklon',
    sig: 'Poklon od CADIEUX Longevity', back: 'Nazad na jelku', next: 'Sledeći ukras', seeTree: 'Pogledajte jelku',
    finalEyebrow: 'Vaš sedmi poklon', finalL1: 'Novi CADIEUX', finalL2: 'je sada otvoren',
    finalBody: 'Novi dom za preventivno zdravlje i dugovečnost. Istražite naše programe, upoznajte medicinski tim i počnite jednim iskrenim pogledom na svoje zdravlje.',
    explore: 'Istražite novi sajt', wish: 'Želimo vam mnogo zdravih godina.', team: '— Tim CADIEUX', replay: 'Pogledajte ponovo',
    ogEyebrow: 'Srećni praznici · 2026 — 2027', ogBody: 'Otvorite šest ukrasa i otkrijte šest malih navika za duži život.',
    shareTitle: 'Šest poklona za duži život · CADIEUX',
    shareText: 'Praznična čestitka od CADIEUX Longevity: otvorite šest ukrasa i otkrijte šest malih navika za duži život.',
    panelH: 'Pošaljite šest poklona', panelEm: 'dalje', copyLink: 'Kopiraj link', copied: 'Kopirano', copyFailed: 'Nije kopirano',
    copiedStatus: 'Link je kopiran.', failStatus: 'Kopiranje nije uspelo. Označite link iznad i kopirajte ga.',
    close: 'Zatvori', moreApps: 'Više', email: 'Email',
  },
  ru: {
    gifts: [
      { pillar: 'Питание', tip: ['Еда как', 'лекарство'], body: 'Цвет, клетчатка и белок в каждом приёме пищи. То, что на вашей тарелке сегодня, определяет, как вы будете стареть завтра.' },
      { pillar: 'Движение', tip: ['Сила —', 'новая молодость'], body: 'Гуляйте каждый день и дважды в неделю поднимайте что-то тяжёлое. Мышцы — одна из лучших инвестиций в долгую жизнь.' },
      { pillar: 'Сон', tip: ['Сон —', 'первое', 'лекарство'], body: 'От семи до девяти часов, в одном ритме каждую ночь. Лучше всего тело восстанавливается в темноте.' },
      { pillar: 'Стресс', tip: ['Время —', 'новая роскошь'], body: 'Берегите несколько неспешных минут каждый день. Медленное дыхание, тихая прогулка: спокойствию можно научиться.' },
      { pillar: 'Общение', tip: ['Вместе', 'мы живём', 'дольше'], body: 'Близкие отношения — один из самых сильных признаков долгой и здоровой жизни. Позвоните сегодня тому, кого любите.' },
      { pillar: 'Без вредных веществ', tip: ['Ясность —', 'истинное', 'удовольствие'], body: 'Меньше алкоголя, никакого табака. Подарите себе ясную голову, а себе в будущем — повод сказать спасибо.' },
    ],
    intro: {
      start: { eyebrow: 'Подарок из шести частей', l1: 'Шесть подарков', l2: 'для долгой жизни', body: 'В этом сезоне наша ёлка состоит из шести основ долголетия. Откройте каждый шар и найдите маленькую привычку, которую стоит сохранить, — наш новогодний подарок вам.' },
      done: { eyebrow: 'Открыто шесть из шести', l1: 'Все шесть подарков', l2: 'открыты', body: 'Маленькие привычки для долгих здоровых лет. Под ёлкой вас ждёт ещё один подарок.' },
    },
    season: 'С праздниками', share: 'Поделиться', shareCard: 'Поделиться открыткой', brand: 'Сайт CADIEUX', language: 'Язык',
    sound: 'Звук', on: 'Вкл', off: 'Выкл', soundOn: 'Звук включён', soundOff: 'Звук выключен',
    progress: (n) => `Открыто ${n} из 6 шаров`,
    hintStart: 'Нажмите на шар, чтобы начать', hintStartShort: 'Нажмите на шар', more: (k) => `Осталось открыть: ${k}`,
    hintGift: 'Откройте седьмой подарок', hintGiftShort: 'Откройте подарок',
    orn: (i, p, lit) => `${lit ? 'Открытый шар' : 'Открыть шар'} ${i} из 6: ${p}`,
    tree: 'Ёлка из шести шаров, по одному на каждую основу долголетия',
    giftLocked: 'Седьмой подарок. Сначала откройте все шесть шаров.', giftReady: 'Откройте седьмой подарок',
    sig: 'Подарок от CADIEUX Longevity', back: 'Назад к ёлке', next: 'Следующий шар', seeTree: 'Посмотреть на ёлку',
    finalEyebrow: 'Ваш седьмой подарок', finalL1: 'Новый CADIEUX', finalL2: 'уже открыт',
    finalBody: 'Новый дом для превентивной медицины и долголетия. Изучите наши программы, познакомьтесь с командой врачей и начните с честного взгляда на своё здоровье.',
    explore: 'Открыть новый сайт', wish: 'Желаем вам долгих здоровых лет.', team: '— Команда CADIEUX', replay: 'Посмотреть снова',
    ogEyebrow: 'С праздниками · 2026 — 2027', ogBody: 'Откройте шесть шаров и найдите шесть маленьких привычек для долгой жизни.',
    shareTitle: 'Шесть подарков для долгой жизни · CADIEUX',
    shareText: 'Праздничная открытка от CADIEUX Longevity: откройте шесть шаров и найдите шесть маленьких привычек для долгой жизни.',
    panelH: 'Передайте шесть подарков', panelEm: 'дальше', copyLink: 'Копировать ссылку', copied: 'Скопировано', copyFailed: 'Не скопировано',
    copiedStatus: 'Ссылка скопирована.', failStatus: 'Не удалось скопировать. Выделите ссылку выше и скопируйте её.',
    close: 'Закрыть', moreApps: 'Ещё', email: 'Почта',
  },
  bg: {
    gifts: [
      { pillar: 'Хранене', tip: ['Храната', 'като лекарство'], body: 'Цвят, фибри и протеин във всяко хранене. Това, което е в чинията ви днес, определя как ще остарявате утре.' },
      { pillar: 'Движение', tip: ['Силата е', 'новата младост'], body: 'Разхождайте се всеки ден и вдигайте нещо тежко два пъти седмично. Мускулите са една от най-добрите инвестиции в дългия живот.' },
      { pillar: 'Сън', tip: ['Сънят е', 'първото', 'лекарство'], body: 'От седем до девет часа, в един и същ ритъм всяка нощ. Тялото върши най-фината си възстановителна работа на тъмно.' },
      { pillar: 'Стрес', tip: ['Времето е', 'новият лукс'], body: 'Пазете по няколко спокойни минути всеки ден. Бавно дишане, тиха разходка: спокойствието е умение, което се тренира.' },
      { pillar: 'Връзки', tip: ['Заедно', 'живеем', 'по-дълго'], body: 'Близките отношения са сред най-силните признаци за дълъг и здравословен живот. Обадете се днес на някого, когото обичате.' },
      { pillar: 'Без рискови вещества', tip: ['Яснотата е', 'истинското', 'удоволствие'], body: 'По-малко алкохол, без тютюн. Подарете на тялото си ясна мисъл, а на бъдещото си аз — повод да ви благодари.' },
    ],
    intro: {
      start: { eyebrow: 'Подарък от шест части', l1: 'Шест подаръка', l2: 'за по-дълъг живот', body: 'Този сезон нашата елха е изградена от шестте стълба на дълголетието. Отворете всяка играчка и открийте малък навик, който си струва да запазите — нашият новогодишен подарък за вас.' },
      done: { eyebrow: 'Отворени шест от шест', l1: 'Всички шест подаръка', l2: 'са отворени', body: 'Малки навици за много здрави години. Под елхата ви чака още един подарък.' },
    },
    season: 'Весели празници', share: 'Сподели', shareCard: 'Споделете картичката', brand: 'Сайтът на CADIEUX', language: 'Език',
    sound: 'Звук', on: 'Вкл.', off: 'Изкл.', soundOn: 'Звукът е включен', soundOff: 'Звукът е изключен',
    progress: (n) => `Отворени ${n} от 6 играчки`,
    hintStart: 'Докоснете играчка, за да започнете', hintStartShort: 'Докоснете играчка', more: (k) => `Още ${k} за отваряне`,
    hintGift: 'Отворете седмия подарък', hintGiftShort: 'Отворете подаръка',
    orn: (i, p, lit) => `${lit ? 'Отворена играчка' : 'Отворете играчка'} ${i} от 6: ${p}`,
    tree: 'Елха от шест играчки, по една за всеки стълб на дълголетието',
    giftLocked: 'Седмият подарък. Първо отворете всичките шест играчки.', giftReady: 'Отворете седмия подарък',
    sig: 'Подарък от CADIEUX Longevity', back: 'Обратно към елхата', next: 'Следваща играчка', seeTree: 'Вижте елхата',
    finalEyebrow: 'Вашият седми подарък', finalL1: 'Новият CADIEUX', finalL2: 'вече е отворен',
    finalBody: 'Нов дом за превантивно здраве и дълголетие. Разгледайте програмите ни, запознайте се с медицинския екип и започнете с един честен поглед към здравето си.',
    explore: 'Разгледайте новия сайт', wish: 'Пожелаваме ви много здрави години.', team: '— Екипът на CADIEUX', replay: 'Вижте отново',
    ogEyebrow: 'Весели празници · 2026 — 2027', ogBody: 'Отворете шест играчки и открийте шест малки навика за по-дълъг живот.',
    shareTitle: 'Шест подаръка за по-дълъг живот · CADIEUX',
    shareText: 'Празнична картичка от CADIEUX Longevity: отворете шест играчки и открийте шест малки навика за по-дълъг живот.',
    panelH: 'Изпратете шест подаръка', panelEm: 'нататък', copyLink: 'Копирай линка', copied: 'Копирано', copyFailed: 'Не е копирано',
    copiedStatus: 'Линкът е копиран.', failStatus: 'Неуспешно копиране. Маркирайте линка горе и го копирайте.',
    close: 'Затвори', moreApps: 'Още', email: 'Имейл',
  },
};

const KEY = 'cadieux-card-lang';
function detect(): Lang {
  const q = new URLSearchParams(location.search).get('lang')?.toLowerCase();
  if (q && (LANGS as string[]).includes(q)) return q as Lang;
  try { const s = localStorage.getItem(KEY); if (s && (LANGS as string[]).includes(s)) return s as Lang; } catch { /* private mode */ }
  for (const l of navigator.languages || [navigator.language]) {
    const b = l.toLowerCase().split('-')[0];
    if (b === 'sr' || b === 'hr' || b === 'bs' || b === 'me') return 'sr';
    if (b === 'bg') return 'bg';
    if (b === 'ru' || b === 'be' || b === 'uk') return 'ru';
    if (b === 'en') return 'en';
  }
  return 'en';
}

export let lang: Lang = detect();
export let t: Copy = COPY[lang];
const listeners: ((l: Lang) => void)[] = [];
export const onLang = (fn: (l: Lang) => void) => listeners.push(fn);
export function setLang(l: Lang) {
  if (l === lang) return;
  lang = l; t = COPY[l];
  try { localStorage.setItem(KEY, l); } catch { /* private mode */ }
  const u = new URL(location.href);
  if (l === 'en') u.searchParams.delete('lang'); else u.searchParams.set('lang', l);
  history.replaceState(null, '', u);
  applyDoc();
  listeners.forEach((fn) => fn(l));
}
export function applyDoc() {
  document.documentElement.lang = LANG_META[lang].html;
  document.documentElement.dataset.lang = lang;
  document.title = t.shareTitle;
}
