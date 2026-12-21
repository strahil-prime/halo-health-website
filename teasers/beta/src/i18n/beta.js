// Beta-only copy, EN / SR (Latin) / RU. Shared copy lives in shared-copy.json
// (project file marketing-site/teaser-i18n/shared-copy.json, written with the alpha teaser).
// Translations are drafts for review by a native speaker.
const s = (en, sr, ru) => ({ en, sr, ru });

export const BETA = {
  "meta.title": s("CADIEUX · Time is the new luxury", "CADIEUX · Vreme je novi luksuz", "CADIEUX · Время — это новая роскошь"),
  "meta.desc": s(
    "CADIEUX, maison de longévité. Fuller years with the people you love. A longevity method that follows you everywhere. Coming soon.",
    "CADIEUX, maison de longévité. Ispunjenije godine sa ljudima koje volite. Metod dugovečnosti koji vas prati svuda. Uskoro.",
    "CADIEUX, maison de longévité. Более полные годы рядом с теми, кого вы любите. Метод долголетия, который всегда с вами. Скоро.",
  ),
  skip: s("Skip to content", "Pređi na sadržaj", "Перейти к содержанию"),
  backTop: s("CADIEUX, back to top", "CADIEUX, nazad na vrh", "CADIEUX, наверх"),
  home: s("CADIEUX, home", "CADIEUX, početna", "CADIEUX, главная"),
  social: s("Social", "Društvene mreže", "Соцсети"),
  scroll: s("Scroll", "Skrolujte", "Листайте"),
  "alt.hero": s(
    "A lone figure at dusk before a still mountain lake that mirrors the peaks.",
    "Usamljena figura u sumrak pred mirnim planinskim jezerom u kome se ogledaju vrhovi.",
    "Одинокая фигура в сумерках у тихого горного озера, в котором отражаются вершины.",
  ),
  "alt.dance": s(
    "A dancer silhouetted against the sunset, holding a sheer scarf in the wind.",
    "Silueta plesačice naspram zalaska sunca, sa providnim šalom na vetru.",
    "Силуэт танцовщицы на фоне заката с лёгким шарфом на ветру.",
  ),
  "alt.invite": s("An infinity pool at dusk overlooking a mountain range.", "Infiniti bazen u sumrak sa pogledom na planinski venac.", "Бассейн-инфинити в сумерках с видом на горный хребет."),

  "label.better": s("A better way", "Bolji način", "Путь лучше"),
  statement: s(
    "Most of us have a drawer of lab results we never really understood. <em>We think there’s a better way.</em>",
    "Većina nas ima fioku punu laboratorijskih nalaza koje nikada nismo zaista razumeli. <em>Mislimo da postoji bolji način.</em>",
    "У многих из нас есть ящик с результатами анализов, которые мы так и не поняли. <em>Мы думаем, что есть путь лучше.</em>",
  ),
  begins: s("It begins soon.", "Počinje uskoro.", "Скоро начало."),

  "label.what": s("What is longevity", "Šta je dugovečnost", "Что такое долголетие"),
  fig1: s("Fig. 01 — The trip, the dance, the long lunch", "Sl. 01 — Putovanje, ples, dug ručak", "Рис. 01 — Поездка, танец, долгий обед"),
  "what.title": s(
    "Longevity is not about living forever. It’s the years you feel <em>strong, clear and fully present.</em>",
    "Dugovečnost nije večni život. To su godine u kojima se osećate <em>snažno, bistro i potpuno prisutno.</em>",
    "Долголетие — не о том, чтобы жить вечно. Это годы, когда вы чувствуете себя <em>сильными, ясными и по-настоящему живыми.</em>",
  ),
  "what.lead": s(
    "The years you say yes to the trip, the dance, the long lunch with the people you love.",
    "Godine u kojima kažete da putovanju, plesu, dugom ručku sa ljudima koje volite.",
    "Годы, когда вы говорите «да» поездке, танцу, долгому обеду с теми, кого любите.",
  ),
  "what.body": s(
    "Much of it isn’t written in your genes. It’s written in your days: how you eat, move, sleep and rest, and who you share it all with.",
    "Veliki deo toga nije zapisan u vašim genima. Zapisan je u vašim danima: kako jedete, krećete se, spavate i odmarate, i sa kim sve to delite.",
    "Многое из этого записано не в генах. Это записано в ваших днях: как вы едите, двигаетесь, спите и отдыхаете, и с кем всё это разделяете.",
  ),
  "what.quote": s(
    "“Longevity isn’t about adding more years to your life. <em>It’s about adding more life to your years.”</em>",
    "„Dugovečnost nije dodavanje godina životu. <em>To je dodavanje života godinama.”</em>",
    "«Долголетие — не в том, чтобы добавить жизни годы. <em>А в том, чтобы добавить годам жизни».</em>",
  ),
  "what.begin": s("It’s never too early, and never too late, to begin.", "Nikada nije prerano, a ni prekasno, da se počne.", "Начать никогда не рано и никогда не поздно."),

  "span.label": s("Healthspan vs lifespan", "Zdrav vek naspram životnog veka", "Здоровые годы и продолжительность жизни"),
  "span.title": s(
    "Lifespan is how long you live.<br /><em>Healthspan is how long you live well.</em>",
    "Životni vek je koliko dugo živite.<br /><em>Zdrav vek je koliko dugo živite dobro.</em>",
    "Продолжительность жизни — это сколько вы живёте.<br /><em>Здоровые годы — сколько вы живёте хорошо.</em>",
  ),
  "span.c1.h": s("The last century", "Prošli vek", "Прошлый век"),
  "span.c1.p": s(
    "For most of the last century, medicine focused on the first. It added years to our lives, and that was a remarkable achievement. But many of those extra years are spent managing illness rather than enjoying life.",
    "Veći deo prošlog veka medicina se bavila onim prvim. Dodala je godine našim životima, i to je bilo izuzetno dostignuće. Ali mnoge od tih dodatnih godina provode se u borbi sa bolešću umesto u uživanju u životu.",
    "Большую часть прошлого века медицина занималась первым. Она добавила нашей жизни годы, и это было выдающимся достижением. Но многие из этих лишних лет уходят на борьбу с болезнями, а не на радость жизни.",
  ),
  "span.c2.h": s("Longer, not better", "Duže, ne i bolje", "Дольше, но не лучше"),
  "span.c2.p": s(
    "Today many of us live longer than ever, but not always better. The last chapter is too often spent unwell.",
    "Danas mnogi od nas žive duže nego ikada, ali ne uvek i bolje. Poslednje poglavlje se prečesto provede u lošem zdravlju.",
    "Сегодня многие из нас живут дольше, чем когда-либо, но не всегда лучше. Последняя глава слишком часто проходит в болезни.",
  ),
  "span.c3.h": s("A different question", "Drugačije pitanje", "Другой вопрос"),
  "span.c3.p": s(
    "Healthspan asks a different question. Not “how long?” but “how well, and for how long?”",
    "Zdrav vek postavlja drugačije pitanje. Ne „koliko dugo?”, već „koliko dobro, i koliko dugo?”",
    "Здоровые годы задают другой вопрос. Не «как долго?», а «как хорошо и как долго?»",
  ),
  fig2: s("Fig. 02 — Healthspan: the years you live well, held wide for longer.", "Sl. 02 — Zdravi vek: godine u kojima živite dobro, šire i duže.", "Рис. 02 — Здоровая жизнь: годы, прожитые хорошо, шире и дольше."),
  "span.surprise": s("And here is what surprises most people:", "A evo šta većinu ljudi iznenadi:", "И вот что удивляет большинство людей:"),
  "span.quiet": s(
    "Healthspan is built quietly, <em>long before anything feels wrong.</em>",
    "Zdrav vek se gradi tiho, <em>mnogo pre nego što bilo šta krene loše.</em>",
    "Здоровые годы строятся тихо, <em>задолго до того, как что-то пойдёт не так.</em>",
  ),
  "span.quiet.body": s(
    "The years when you feel fine are the years that matter most. That is where we begin.",
    "Godine kada se osećate dobro su godine koje su najvažnije. Tu mi počinjemo.",
    "Годы, когда вы чувствуете себя хорошо, важнее всего. Именно с них мы начинаем.",
  ),

  "prev.label": s("Longevity &amp; Prevention", "Dugovečnost i prevencija", "Долголетие и профилактика"),
  "prev.title": s("Health is nurtured <em>while we have it.</em>", "O zdravlju se brine <em>dok ga imamo.</em>", "О здоровье заботятся, <em>пока оно есть.</em>"),
  "prev.p1": s(
    "Behind every great plan is a body that carries it. That is why CADIEUX begins with one conviction: health is nurtured while we have it.",
    "Iza svakog velikog plana stoji telo koje ga nosi. Zato CADIEUX počinje jednim uverenjem: o zdravlju se brine dok ga imamo.",
    "За каждым большим планом стоит тело, которое его воплощает. Поэтому CADIEUX начинается с одного убеждения: о здоровье заботятся, пока оно есть.",
  ),
  "prev.p2": s(
    "Here, medicine, nutrition, movement, and recovery meet. At the center is you: your rhythm, your story, and what matters to you.",
    "Ovde se susreću medicina, ishrana, pokret i oporavak. U središtu ste vi: vaš ritam, vaša priča i ono što vam je važno.",
    "Здесь встречаются медицина, питание, движение и восстановление. В центре — вы: ваш ритм, ваша история и то, что для вас важно.",
  ),
  "reasons.sub": s("Seven reasons <em>to come to us</em>", "Sedam razloga <em>da dođete kod nas</em>", "Семь причин <em>прийти к нам</em>"),
  "rest.title": s("The rest, <em>we share in person.</em>", "Ostalo <em>delimo uživo.</em>", "Остальное <em>расскажем лично.</em>"),
  "rest.note": s("CADIEUX. Coming", "CADIEUX. Uskoro", "CADIEUX. Скоро"),

  "team.label": s("The team", "Tim", "Команда"),
  "team.title": s(
    "A small team with one belief: <em>longevity should be for everyone.</em>",
    "Mali tim sa jednim uverenjem: <em>dugovečnost treba da bude za svakoga.</em>",
    "Небольшая команда с одним убеждением: <em>долголетие должно быть доступно каждому.</em>",
  ),
  "hint.hover": s("Hover or tap a portrait to read their story", "Pređite mišem ili dodirnite portret da pročitate priču", "Наведите курсор или коснитесь портрета, чтобы прочитать историю"),
  "hint.tap": s("Tap a portrait to read their story", "Dodirnite portret da pročitate priču", "Коснитесь портрета, чтобы прочитать историю"),

  "invite.title": s(
    "Time is the new luxury.<br /><em>Leave your email, and we’ll save you a seat.</em>",
    "Vreme je novi luksuz.<br /><em>Ostavite imejl i sačuvaćemo vam mesto.</em>",
    "Время — это новая роскошь.<br /><em>Оставьте адрес почты, и мы сохраним для вас место.</em>",
  ),

  // legal pages chrome
  "legal.back": s("Back to CADIEUX", "Nazad na CADIEUX", "Назад к CADIEUX"),
  "legal.note": s(
    "",
    "Ova stranica je za sada dostupna samo na engleskom. Prevod sledi nakon pravne provere.",
    "Пока эта страница доступна только на английском. Перевод появится после юридической проверки.",
  ),
};
