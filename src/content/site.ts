import type { Locale } from '@/lib/i18n';

/**
 * Words that appear on every page: navigation, footer, the closing call to
 * action and small interface labels. Fully translated into Serbian (Latin)
 * and Russian. Page bodies live in their own files.
 *
 * Copy rules: British spelling; no statistics, partners, approvals or
 * testimonials unless confirmed; missing facts are [PLACEHOLDER]s.
 */
export interface NavItem {
  label: string;
  href: string;
  /** One line under the label in the mobile menu. */
  hint: string;
}

export interface SiteCopy {
  nav: NavItem[];
  cta: {
    assessment: string;
    signIn: string;
    talk: string;
    howItWorks: string;
    ourApproach: string;
    allProgrammes: string;
    allArticles: string;
    readArticle: string;
    explore: string;
    meetTeam: string;
  };
  menu: { open: string; close: string; language: string; home: string };
  language: {
    title: string;
    body: string;
    continueIn: Record<Locale, string>;
    notice: string;
    noticeAction: string;
  };
  closing: {
    eyebrow: string;
    title: [string, string];
    body: string;
  };
  footer: {
    columns: { title: string; links: { label: string; href: string }[] }[];
    tagline: [string, string];
    /** Ring text of the homepage intro, as on the platform's loader. */
    intro: string;
    contact: string;
    emergency: string;
    rights: string;
    backToTop: string;
  };
  ui: {
    skip: string;
    swipe: string;
    slide: string;
    pause: string;
    play: string;
    breadcrumbHome: string;
    notFoundTitle: string;
    notFoundBody: string;
    notFoundAction: string;
  };
}

const enNav: NavItem[] = [
  {
    label: 'Programmes',
    href: '/programmes',
    hint: 'Five programmes, one assessment',
  },
  {
    label: 'How it works',
    href: '/how-it-works',
    hint: 'Assess, understand, plan, live it',
  },
  {
    label: 'Care team',
    href: '/care-team',
    hint: 'Physician, coach, navigator',
  },
  {
    label: 'Organisations',
    href: '/organisations',
    hint: 'Employers, insurers, medical groups',
  },
  { label: 'Journal', href: '/journal', hint: 'Notes on living well' },
];

export const site: Record<Locale, SiteCopy> = {
  en: {
    nav: enNav,
    cta: {
      assessment: 'Start your assessment',
      signIn: 'Sign in',
      talk: 'Talk to our team',
      howItWorks: 'See how it works',
      ourApproach: 'Our approach',
      allProgrammes: 'All programmes',
      allArticles: 'All articles',
      readArticle: 'Read article',
      explore: 'Explore',
      meetTeam: 'Meet the team',
    },
    menu: {
      open: 'Open menu',
      close: 'Close menu',
      language: 'Language',
      home: 'CADIEUX home',
    },
    language: {
      title: 'Language',
      body: 'The site, emails and your assessment follow this choice.',
      continueIn: {
        en: 'Continue in English',
        sr: 'Nastavite na srpskom',
        ru: 'Продолжить на русском',
      },
      notice: '',
      noticeAction: '',
    },
    closing: {
      eyebrow: 'Begin',
      title: ['Start with one clear', 'picture of your health.'],
      body: 'The assessment begins with a questionnaire you can complete at home, in your own time.',
    },
    footer: {
      columns: [
        {
          title: 'Care',
          links: [
            { label: 'Programmes', href: '/programmes' },
            { label: 'How it works', href: '/how-it-works' },
            { label: 'Care team', href: '/care-team' },
            { label: 'Journal', href: '/journal' },
          ],
        },
        {
          title: 'Organisations',
          links: [
            { label: 'Employers', href: '/organisations/employers' },
            { label: 'Insurers', href: '/organisations/insurers' },
            { label: 'Medical groups', href: '/organisations/medical-groups' },
          ],
        },
        {
          title: 'CADIEUX',
          links: [
            { label: 'Our approach', href: '/our-approach' },
            { label: 'Contact', href: '/contact' },
            { label: 'Privacy', href: '/privacy' },
            { label: 'Terms', href: '/terms' },
          ],
        },
      ],
      intro: 'Prevention, made personal · Longevity Check · ',
      tagline: [
        'Physician-led preventive health and longevity care,',
        'in person and in everyday life.',
      ],
      contact: '[CONTACT EMAIL]  ·  [PHONE NUMBER]  ·  [CLINIC ADDRESS]',
      emergency:
        'Preventive care, not an emergency service. In an emergency, call your local emergency number.',
      rights: '© 2026 CADIEUX. All rights reserved.',
      backToTop: 'Back to top',
    },
    ui: {
      skip: 'Skip to content',
      swipe: 'Swipe',
      slide: 'Slide',
      pause: 'Pause slideshow',
      play: 'Play slideshow',
      breadcrumbHome: 'Home',
      notFoundTitle: 'This page has moved on.',
      notFoundBody:
        'The address may have changed, or the page no longer exists. Everything else is one step away.',
      notFoundAction: 'Back to the homepage',
    },
  },

  sr: {
    nav: [
      {
        label: 'Programi',
        href: '/programmes',
        hint: 'Pet programa, jedna procena',
      },
      {
        label: 'Kako funkcioniše',
        href: '/how-it-works',
        hint: 'Procena, razumevanje, plan, svakodnevica',
      },
      {
        label: 'Medicinski tim',
        href: '/care-team',
        hint: 'Lekar, kouč, koordinator',
      },
      {
        label: 'Organizacije',
        href: '/organisations',
        hint: 'Poslodavci, osiguravači, medicinske grupe',
      },
      { label: 'Magazin', href: '/journal', hint: 'Beleške o dobrom životu' },
    ],
    cta: {
      assessment: 'Započnite procenu',
      signIn: 'Prijava',
      talk: 'Razgovarajte sa nama',
      howItWorks: 'Kako funkcioniše',
      ourApproach: 'Naš pristup',
      allProgrammes: 'Svi programi',
      allArticles: 'Svi članci',
      readArticle: 'Pročitajte članak',
      explore: 'Saznajte više',
      meetTeam: 'Upoznajte tim',
    },
    menu: {
      open: 'Otvori meni',
      close: 'Zatvori meni',
      language: 'Jezik',
      home: 'CADIEUX početna',
    },
    language: {
      title: 'Jezik',
      body: 'Sajt, e-poruke i vaša procena prate ovaj izbor.',
      continueIn: {
        en: 'Continue in English',
        sr: 'Nastavite na srpskom',
        ru: 'Продолжить на русском',
      },
      notice: 'Ova stranica je za sada dostupna samo na engleskom.',
      noticeAction: 'Početna na srpskom',
    },
    closing: {
      eyebrow: 'Početak',
      title: ['Počnite sa jasnom', 'slikom svog zdravlja.'],
      body: 'Procena počinje upitnikom koji možete popuniti kod kuće, svojim tempom.',
    },
    footer: {
      columns: [
        {
          title: 'Nega',
          links: [
            { label: 'Programi', href: '/programmes' },
            { label: 'Kako funkcioniše', href: '/how-it-works' },
            { label: 'Medicinski tim', href: '/care-team' },
            { label: 'Magazin', href: '/journal' },
          ],
        },
        {
          title: 'Organizacije',
          links: [
            { label: 'Poslodavci', href: '/organisations/employers' },
            { label: 'Osiguravači', href: '/organisations/insurers' },
            {
              label: 'Medicinske grupe',
              href: '/organisations/medical-groups',
            },
          ],
        },
        {
          title: 'CADIEUX',
          links: [
            { label: 'Naš pristup', href: '/our-approach' },
            { label: 'Kontakt', href: '/contact' },
            { label: 'Privatnost', href: '/privacy' },
            { label: 'Uslovi', href: '/terms' },
          ],
        },
      ],
      intro: 'Prevencija po vašoj meri · Longevity Check · ',
      tagline: [
        'Preventivno zdravlje i dugovečnost pod vođstvom lekara,',
        'uživo i u svakodnevnom životu.',
      ],
      contact: '[KONTAKT E-POŠTA]  ·  [BROJ TELEFONA]  ·  [ADRESA KLINIKE]',
      emergency:
        'Preventivna nega, a ne hitna služba. U hitnom slučaju pozovite lokalni broj za hitne slučajeve.',
      rights: '© 2026 CADIEUX. Sva prava zadržana.',
      backToTop: 'Na vrh',
    },
    ui: {
      skip: 'Pređi na sadržaj',
      swipe: 'Prevucite',
      slide: 'Slajd',
      pause: 'Pauziraj slajdove',
      play: 'Pokreni slajdove',
      breadcrumbHome: 'Početna',
      notFoundTitle: 'Ova stranica je otišla dalje.',
      notFoundBody:
        'Adresa se možda promenila ili stranica više ne postoji. Sve ostalo je na korak od vas.',
      notFoundAction: 'Nazad na početnu',
    },
  },

  ru: {
    nav: [
      {
        label: 'Программы',
        href: '/programmes',
        hint: 'Пять программ, одна оценка',
      },
      {
        label: 'Как это работает',
        href: '/how-it-works',
        hint: 'Оценка, понимание, план, жизнь',
      },
      { label: 'Команда', href: '/care-team', hint: 'Врач, коуч, координатор' },
      {
        label: 'Организациям',
        href: '/organisations',
        hint: 'Работодатели, страховщики, клиники',
      },
      { label: 'Журнал', href: '/journal', hint: 'Заметки о жизни в здоровье' },
    ],
    cta: {
      assessment: 'Начать оценку',
      signIn: 'Войти',
      talk: 'Связаться с нами',
      howItWorks: 'Как это работает',
      ourApproach: 'Наш подход',
      allProgrammes: 'Все программы',
      allArticles: 'Все статьи',
      readArticle: 'Читать статью',
      explore: 'Подробнее',
      meetTeam: 'Познакомиться с командой',
    },
    menu: {
      open: 'Открыть меню',
      close: 'Закрыть меню',
      language: 'Язык',
      home: 'CADIEUX, главная',
    },
    language: {
      title: 'Язык',
      body: 'Сайт, письма и ваша оценка будут на выбранном языке.',
      continueIn: {
        en: 'Continue in English',
        sr: 'Nastavite na srpskom',
        ru: 'Продолжить на русском',
      },
      notice: 'Пока эта страница доступна только на английском.',
      noticeAction: 'Главная на русском',
    },
    closing: {
      eyebrow: 'Начало',
      title: ['Начните с ясной', 'картины своего здоровья.'],
      body: 'Оценка начинается с анкеты, которую можно заполнить дома, в удобное время.',
    },
    footer: {
      columns: [
        {
          title: 'Забота',
          links: [
            { label: 'Программы', href: '/programmes' },
            { label: 'Как это работает', href: '/how-it-works' },
            { label: 'Команда', href: '/care-team' },
            { label: 'Журнал', href: '/journal' },
          ],
        },
        {
          title: 'Организациям',
          links: [
            { label: 'Работодателям', href: '/organisations/employers' },
            { label: 'Страховщикам', href: '/organisations/insurers' },
            {
              label: 'Медицинским группам',
              href: '/organisations/medical-groups',
            },
          ],
        },
        {
          title: 'CADIEUX',
          links: [
            { label: 'Наш подход', href: '/our-approach' },
            { label: 'Контакты', href: '/contact' },
            { label: 'Конфиденциальность', href: '/privacy' },
            { label: 'Условия', href: '/terms' },
          ],
        },
      ],
      intro: 'Профилактика, созданная для вас · Longevity Check · ',
      tagline: [
        'Профилактика и долголетие под руководством врачей,',
        'очно и в повседневной жизни.',
      ],
      contact: '[ЭЛ. ПОЧТА]  ·  [ТЕЛЕФОН]  ·  [АДРЕС КЛИНИКИ]',
      emergency:
        'Профилактическая помощь, а не экстренная служба. В экстренной ситуации звоните в местную службу спасения.',
      rights: '© 2026 CADIEUX. Все права защищены.',
      backToTop: 'Наверх',
    },
    ui: {
      skip: 'Перейти к содержанию',
      swipe: 'Листайте',
      slide: 'Слайд',
      pause: 'Пауза',
      play: 'Продолжить',
      breadcrumbHome: 'Главная',
      notFoundTitle: 'Этой страницы здесь больше нет.',
      notFoundBody:
        'Возможно, адрес изменился или страница была удалена. Всё остальное в одном шаге.',
      notFoundAction: 'На главную',
    },
  },
};
