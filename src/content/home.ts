import type { HeroVideo } from '@/components/motion/slideshow';
import type { PhotoKey } from '@/assets/photos';
import type { Locale } from '@/lib/i18n';

/**
 * Homepage copy, from Figma Concept V "Homepage · CADIEUX Mineral Spring ·
 * Blue · Desktop" (140:667). English is the source; Serbian (Latin) and
 * Russian follow it line for line.
 */
export interface HomeCopy {
  hero: {
    eyebrow: string;
    title: [string, string];
    cards: {
      label: string;
      title: [string, string];
      href: string;
      photo: PhotoKey;
    }[];
  };
  mission: {
    eyebrow: string;
    statement: string;
    audienceLabel: string;
    audiences: { label: string; href: string }[];
    hint: string;
  };
  programmes: {
    eyebrow: string;
    title: [string, string];
    items: { name: string; line: string; href: string; icon: ProgrammeIcon }[];
    bar: [string, string];
    /** Scroll stage (Figma 159:2285): headline over the film, closing line. */
    stage: {
      title: [string, string];
      caption: string;
      closing: [string, string];
      card: string;
      explore: string;
      view: string;
    };
  };
  foundations: {
    eyebrow: string;
    title: [string, string];
    labels: { foundation: string; guide: string; rhythm: string };
    items: {
      number: string;
      name: string;
      quote: string;
      foundation: string;
      guide: string;
      rhythm: string;
      photo: PhotoKey;
    }[];
    breathe: { in: string; out: string; hint: string };
  };
  steps: {
    eyebrow: string;
    title: [string, string];
    items: {
      tag: string;
      name: string;
      body: string;
      action: string;
      href: string;
    }[];
  };
  journal: {
    eyebrow: string;
    title: [string, string];
  };
  team: {
    eyebrow: string;
    title: [string, string];
    body: string;
    members: { name: string; role: string; photo: PhotoKey }[];
  };
  organisations: {
    eyebrow: string;
    title: [string, string];
    body: string;
    cards: { numeral: string; name: string; body: string; href: string }[];
    note: string;
  };
  questions: {
    eyebrow: string;
    title: [string, string];
    items: { q: string; a: string }[];
    action: string;
    note: string;
  };
}

export type ProgrammeIcon =
  'clipboard' | 'drop' | 'heart' | 'moon' | 'dumbbell';

export const homePhotos = {
  hero: ['hero', 'dusk-ridge', 'thermal-towel', 'elder-mountain'] as PhotoKey[],
  programmes: [
    'prog-assessment',
    'prog-metabolic',
    'prog-heart',
    'prog-sleep',
  ] as const,
};

/**
 * Hero film (Strahil, 2026-12-08): 20 s loop, no sound, in public/video/.
 * H.264 MP4 with faststart, 1080p (~3.4 MB) and a 720p file for phones
 * (~1.3 MB); the poster is its first frame. Set to null for the slideshow.
 */
export const heroVideo: HeroVideo | null = {
  src: '/video/hero-1080.mp4',
  small: '/video/hero-720.mp4',
  poster: '/video/hero-poster.jpg',
};

export const home: Record<Locale, HomeCopy> = {
  en: {
    hero: {
      eyebrow: 'Preventive health and longevity',
      title: ['Supercharge', 'your health'],
      cards: [
        {
          label: 'How it works',
          title: ['A clear path,', 'one step at a time'],
          href: '/how-it-works',
          photo: 'hl-portrait',
        },
        {
          label: 'Your care team',
          title: ['The people behind', 'your plan'],
          href: '/care-team',
          photo: 'hl-specialist',
        },
        {
          label: 'Journal',
          title: ['Notes on living well,', 'longer'],
          href: '/journal',
          photo: 'hl-leaf',
        },
      ],
    },
    mission: {
      eyebrow: 'About CADIEUX',
      statement:
        'CADIEUX is preventive health and longevity care, led by physicians and built into the way you already live: one plan, one care team, and your data stays yours.',
      audienceLabel: 'Care designed for',
      audiences: [
        { label: 'Individuals', href: '/how-it-works' },
        { label: 'Employers', href: '/organisations/employers' },
        { label: 'Insurers', href: '/organisations/insurers' },
        { label: 'Medical groups', href: '/organisations/medical-groups' },
      ],
      hint: 'Move to turn the helix',
    },
    programmes: {
      eyebrow: 'Programmes',
      title: ['Programmes shaped by', 'what your results show.'],
      items: [
        {
          name: 'Longevity Assessment',
          line: 'Where everyone starts.',
          href: '/programmes#assessment',
          icon: 'clipboard',
        },
        {
          name: 'Metabolic Health',
          line: 'Weight, blood sugar and energy.',
          href: '/programmes/metabolic-health',
          icon: 'drop',
        },
        {
          name: 'Heart Health',
          line: 'Blood pressure, cholesterol and fitness.',
          href: '/programmes/heart-health',
          icon: 'heart',
        },
        {
          name: 'Sleep',
          line: 'Recovery, treated as a foundation.',
          href: '/programmes/sleep',
          icon: 'moon',
        },
        {
          name: 'Strength and Mobility',
          line: 'Built at your own pace.',
          href: '/programmes/strength-and-mobility',
          icon: 'dumbbell',
        },
      ],
      bar: [
        'Every programme begins with the assessment,',
        'and your physician recommends only what is indicated.',
      ],
      stage: {
        title: ['Measure today.', 'Live well longer.'],
        caption: 'Every programme starts from your Longevity Assessment',
        closing: ['Your programme starts', 'with one assessment.'],
        card: 'Programme',
        explore: 'Explore programme',
        view: 'View',
      },
    },
    foundations: {
      eyebrow: 'Lifestyle medicine',
      title: ['Four foundations,', 'built into the way you live.'],
      labels: {
        foundation: 'Foundation:',
        guide: 'Guided by:',
        rhythm: 'Rhythm:',
      },
      items: [
        {
          number: '01',
          name: 'Nourish',
          quote:
            'Food that suits your results, your tastes and your week, planned around the meals you already enjoy.',
          foundation: 'Nutrition',
          guide: 'Physician and coach',
          rhythm: 'Every day',
          photo: 'found-nourish',
        },
        {
          number: '02',
          name: 'Move',
          quote:
            'Strength and mobility, built at your own pace, from a brisk daily walk to steady strength work.',
          foundation: 'Movement',
          guide: 'Your coach',
          rhythm: 'Most days',
          photo: 'found-move',
        },
        {
          number: '03',
          name: 'Rest',
          quote:
            'Sleep treated as a foundation, not an afterthought, with an evening routine that suits your life.',
          foundation: 'Sleep',
          guide: 'Physician + coach',
          rhythm: 'Every night',
          photo: 'found-rest',
        },
        {
          number: '04',
          name: 'Restore',
          quote:
            'Calm, recovery and room to breathe in a full life, with small practices that fit around your week.',
          foundation: 'Stress and recovery',
          guide: 'Your coach',
          rhythm: 'Daily',
          photo: 'found-restore',
        },
      ],
      breathe: {
        in: 'Breathe in',
        out: 'Breathe out',
        hint: 'Breathe slow',
      },
    },
    steps: {
      eyebrow: 'How it works',
      title: ['A clear path,', 'one step at a time.'],
      items: [
        {
          tag: '01 · At home',
          name: 'Assess',
          body: 'A health questionnaire first, then the measurements and tests your physician considers indicated.',
          action: 'Start your assessment',
          href: 'platform:assessment',
        },
        {
          tag: '02 · Physician review',
          name: 'Understand',
          body: 'A physician reviews and signs your results, then explains them in plain language.',
          action: 'About your physician',
          href: '/care-team#physician',
        },
        {
          tag: '03 · One plan',
          name: 'Plan',
          body: 'One personal plan across nutrition, movement, sleep and stress, shaped around your life.',
          action: 'See the plan',
          href: '/how-it-works#plan',
        },
        {
          tag: '04 · 6 and 12 months',
          name: 'Live it',
          body: 'A few small actions each day, with your coach beside you and check-ins at 6 and 12 months.',
          action: 'Meet your coach',
          href: '/care-team#coach',
        },
      ],
    },
    journal: {
      eyebrow: 'Journal',
      title: ['Notes on living well,', 'longer.'],
    },
    team: {
      eyebrow: 'Your care team',
      title: ['The people behind', 'your plan.'],
      body: 'One team that knows your results and each other. You meet them by name when you begin.',
      members: [
        {
          name: 'Your physician',
          role: 'Reviews and signs every result.',
          photo: 'team-physician',
        },
        {
          name: 'Your coach',
          role: 'Turns the plan into daily habits.',
          photo: 'team-coach',
        },
        {
          name: 'Your care navigator',
          role: 'Books, reminds and answers.',
          photo: 'team-navigator',
        },
        {
          name: 'A partner clinic',
          role: 'Unhurried time and indicated tests.',
          photo: 'team-clinic',
        },
        {
          name: 'Partner specialists',
          role: 'Brought in when indicated.',
          photo: 'team-specialist',
        },
      ],
    },
    organisations: {
      eyebrow: 'For organisations',
      title: ['Prevention for the people', 'you look after.'],
      body: 'Employers and insurers see aggregate results only. Individual health data stays with the individual and their care team.',
      cards: [
        {
          numeral: 'I',
          name: 'Employers',
          body: 'A health benefit your people will use, with reporting in aggregate only.',
          href: '/organisations/employers',
        },
        {
          numeral: 'II',
          name: 'Insurers',
          body: 'Structured prevention programmes with planned follow-up for your members.',
          href: '/organisations/insurers',
        },
        {
          numeral: 'III',
          name: 'Medical groups',
          body: 'A lifestyle medicine pathway that extends the care you already give.',
          href: '/organisations/medical-groups',
        },
      ],
      note: 'Aggregate reporting only. No individual results are ever shared with an organisation.',
    },
    questions: {
      eyebrow: 'Questions',
      title: ['Asked before', 'starting.'],
      items: [
        {
          q: 'Who reviews my results?',
          a: 'A physician reviews and signs every result before you see it, then explains what it means for you and what, if anything, to do next.',
        },
        {
          q: 'Who can see my health data?',
          a: 'You and the care team looking after you: your physician, coach and care navigator, and only what each needs to care for you. We never sell or share it for advertising.',
        },
        {
          q: 'Does my employer or insurer see my results?',
          a: 'No. If your employer or insurer offers CADIEUX, they see anonymised, aggregate reports only, never your individual answers or results.',
        },
        {
          q: 'Is AI making decisions about my care?',
          a: 'No. Software helps us organise information, but every clinical decision is made by a physician, who reviews and signs your results.',
        },
        {
          q: 'What happens after the assessment?',
          a: 'Your physician explains your results in plain language, then you agree one personal plan together. Your coach helps you live it, with reviews at 6 and 12 months.',
        },
      ],
      action: 'Ask us anything',
      note: 'Something we have not covered? Write to us and a person will reply.',
    },
  },

  sr: {
    hero: {
      eyebrow: 'Preventivno zdravlje i dugovečnost',
      title: ['Osnažite', 'svoje zdravlje'],
      cards: [
        {
          label: 'Kako funkcioniše',
          title: ['Jasan put,', 'korak po korak'],
          href: '/how-it-works',
          photo: 'hl-portrait',
        },
        {
          label: 'Vaš medicinski tim',
          title: ['Ljudi koji stoje', 'iza vašeg plana'],
          href: '/care-team',
          photo: 'hl-specialist',
        },
        {
          label: 'Magazin',
          title: ['Beleške o dužem,', 'boljem životu'],
          href: '/journal',
          photo: 'hl-leaf',
        },
      ],
    },
    mission: {
      eyebrow: 'O nama',
      statement:
        'CADIEUX je preventivna nega za zdravlje i dugovečnost, koju vode lekari i koja se uklapa u način na koji već živite: jedan plan, jedan tim, a vaši podaci ostaju vaši.',
      audienceLabel: 'Nega namenjena',
      audiences: [
        { label: 'Pojedincima', href: '/how-it-works' },
        { label: 'Poslodavcima', href: '/organisations/employers' },
        { label: 'Osiguravačima', href: '/organisations/insurers' },
        { label: 'Medicinskim grupama', href: '/organisations/medical-groups' },
      ],
      hint: 'Pomerite kursor da okrenete spiralu',
    },
    programmes: {
      eyebrow: 'Programi',
      title: ['Programi oblikovani prema', 'vašim rezultatima.'],
      items: [
        {
          name: 'Procena dugovečnosti',
          line: 'Ovde svi počinju.',
          href: '/programmes#assessment',
          icon: 'clipboard',
        },
        {
          name: 'Metaboličko zdravlje',
          line: 'Telesna težina, šećer u krvi i energija.',
          href: '/programmes/metabolic-health',
          icon: 'drop',
        },
        {
          name: 'Zdravlje srca',
          line: 'Krvni pritisak, holesterol i kondicija.',
          href: '/programmes/heart-health',
          icon: 'heart',
        },
        {
          name: 'San',
          line: 'Temelj, a ne usputna stvar.',
          href: '/programmes/sleep',
          icon: 'moon',
        },
        {
          name: 'Snaga i pokretljivost',
          line: 'Vašim sopstvenim tempom.',
          href: '/programmes/strength-and-mobility',
          icon: 'dumbbell',
        },
      ],
      bar: [
        'Svaki program počinje procenom,',
        'a lekar preporučuje samo ono što je indikovano.',
      ],
      stage: {
        title: ['Izmerite danas.', 'Živite duže i bolje.'],
        caption: 'Svaki program počinje vašom Procenom dugovečnosti',
        closing: ['Vaš program počinje', 'jednom procenom.'],
        card: 'Program',
        explore: 'Pogledajte program',
        view: 'Pogledaj',
      },
    },
    foundations: {
      eyebrow: 'Medicina životnog stila',
      title: ['Četiri temelja,', 'utkana u vaš način života.'],
      labels: { foundation: 'Temelj:', guide: 'Vodi vas:', rhythm: 'Ritam:' },
      items: [
        {
          number: '01',
          name: 'Ishrana',
          quote:
            'Hrana koja odgovara vašim rezultatima, ukusu i nedelji, planirana oko obroka koje već volite.',
          foundation: 'Ishrana',
          guide: 'Lekar i kouč',
          rhythm: 'Svaki dan',
          photo: 'found-nourish',
        },
        {
          number: '02',
          name: 'Kretanje',
          quote:
            'Snaga i pokretljivost vašim tempom, od žustre dnevne šetnje do postojanog treninga snage.',
          foundation: 'Kretanje',
          guide: 'Vaš kouč',
          rhythm: 'Većinu dana',
          photo: 'found-move',
        },
        {
          number: '03',
          name: 'Odmor',
          quote:
            'San kao temelj, a ne usputna stvar, uz večernju rutinu koja odgovara vašem životu.',
          foundation: 'San',
          guide: 'Lekar i kouč',
          rhythm: 'Svake noći',
          photo: 'found-rest',
        },
        {
          number: '04',
          name: 'Oporavak',
          quote:
            'Mir, oporavak i prostor za dah u ispunjenom životu, uz male navike koje se uklapaju u vašu nedelju.',
          foundation: 'Stres i oporavak',
          guide: 'Vaš kouč',
          rhythm: 'Svakodnevno',
          photo: 'found-restore',
        },
      ],
      breathe: { in: 'Udahnite', out: 'Izdahnite', hint: 'Dišite polako' },
    },
    steps: {
      eyebrow: 'Kako funkcioniše',
      title: ['Jasan put,', 'korak po korak.'],
      items: [
        {
          tag: '01 · Kod kuće',
          name: 'Procena',
          body: 'Prvo upitnik o zdravlju, zatim merenja i analize koje vaš lekar smatra indikovanim.',
          action: 'Započnite procenu',
          href: 'platform:assessment',
        },
        {
          tag: '02 · Pregled lekara',
          name: 'Razumevanje',
          body: 'Lekar pregleda i potpisuje vaše rezultate, a zatim ih objašnjava jednostavnim jezikom.',
          action: 'O vašem lekaru',
          href: '/care-team#physician',
        },
        {
          tag: '03 · Jedan plan',
          name: 'Plan',
          body: 'Jedan lični plan za ishranu, kretanje, san i stres, oblikovan prema vašem životu.',
          action: 'Pogledajte plan',
          href: '/how-it-works#plan',
        },
        {
          tag: '04 · Posle 6 i 12 meseci',
          name: 'Svakodnevica',
          body: 'Nekoliko malih koraka svakog dana, uz kouča pored vas i preglede posle 6 i 12 meseci.',
          action: 'Upoznajte kouča',
          href: '/care-team#coach',
        },
      ],
    },
    journal: {
      eyebrow: 'Magazin',
      title: ['Beleške o dužem,', 'boljem životu.'],
    },
    team: {
      eyebrow: 'Vaš medicinski tim',
      title: ['Ljudi koji stoje', 'iza vašeg plana.'],
      body: 'Jedan tim koji poznaje vaše rezultate i jedni druge. Upoznajete ih po imenu čim počnete.',
      members: [
        {
          name: 'Vaš lekar',
          role: 'Pregleda i potpisuje svaki rezultat.',
          photo: 'team-physician',
        },
        {
          name: 'Vaš kouč',
          role: 'Pretvara plan u svakodnevne navike.',
          photo: 'team-coach',
        },
        {
          name: 'Vaš koordinator nege',
          role: 'Zakazuje, podseća i odgovara.',
          photo: 'team-navigator',
        },
        {
          name: 'Partnerska klinika',
          role: 'Vreme bez žurbe i indikovane analize.',
          photo: 'team-clinic',
        },
        {
          name: 'Partnerski specijalisti',
          role: 'Uključuju se kada je indikovano.',
          photo: 'team-specialist',
        },
      ],
    },
    organisations: {
      eyebrow: 'Za organizacije',
      title: ['Prevencija za ljude', 'o kojima brinete.'],
      body: 'Poslodavci i osiguravači vide samo zbirne rezultate. Pojedinačni zdravstveni podaci ostaju kod osobe i njenog medicinskog tima.',
      cards: [
        {
          numeral: 'I',
          name: 'Poslodavci',
          body: 'Zdravstvena pogodnost koju će vaši ljudi zaista koristiti, uz isključivo zbirne izveštaje.',
          href: '/organisations/employers',
        },
        {
          numeral: 'II',
          name: 'Osiguravači',
          body: 'Strukturisani preventivni programi sa planiranim praćenjem za vaše osiguranike.',
          href: '/organisations/insurers',
        },
        {
          numeral: 'III',
          name: 'Medicinske grupe',
          body: 'Put medicine životnog stila koji proširuje negu koju već pružate.',
          href: '/organisations/medical-groups',
        },
      ],
      note: 'Isključivo zbirni izveštaji. Pojedinačni rezultati se nikada ne dele sa organizacijom.',
    },
    questions: {
      eyebrow: 'Pitanja',
      title: ['Pitanja pre', 'početka.'],
      items: [
        {
          q: 'Ko pregleda moje rezultate?',
          a: 'Lekar pregleda i potpisuje svaki rezultat pre nego što ga vidite, a zatim objašnjava šta on znači za vas i šta, ako išta, treba uraditi.',
        },
        {
          q: 'Ko može da vidi moje zdravstvene podatke?',
          a: 'Vi i tim koji brine o vama: lekar, kouč i koordinator nege, i to samo ono što je svakome potrebno. Vaše podatke nikada ne prodajemo niti delimo radi oglašavanja.',
        },
        {
          q: 'Da li moj poslodavac ili osiguravač vidi moje rezultate?',
          a: 'Ne. Ako vam poslodavac ili osiguravač nudi CADIEUX, oni vide samo anonimne, zbirne izveštaje, nikada vaše pojedinačne odgovore ili rezultate.',
        },
        {
          q: 'Da li veštačka inteligencija odlučuje o mojoj nezi?',
          a: 'Ne. Softver nam pomaže da organizujemo informacije, ali svaku kliničku odluku donosi lekar koji pregleda i potpisuje vaše rezultate.',
        },
        {
          q: 'Šta se dešava posle procene?',
          a: 'Lekar vam jednostavnim jezikom objašnjava rezultate, a zatim zajedno dogovarate jedan lični plan. Kouč vam pomaže da ga živite, uz preglede posle 6 i 12 meseci.',
        },
      ],
      action: 'Pitajte nas bilo šta',
      note: 'Nešto nismo pomenuli? Pišite nam i odgovoriće vam stvarna osoba.',
    },
  },

  ru: {
    hero: {
      eyebrow: 'Профилактика и долголетие',
      title: ['Зарядите', 'своё здоровье'],
      cards: [
        {
          label: 'Как это работает',
          title: ['Ясный путь,', 'шаг за шагом'],
          href: '/how-it-works',
          photo: 'hl-portrait',
        },
        {
          label: 'Ваша команда',
          title: ['Люди, которые стоят', 'за вашим планом'],
          href: '/care-team',
          photo: 'hl-specialist',
        },
        {
          label: 'Журнал',
          title: ['Заметки о долгой', 'и полной жизни'],
          href: '/journal',
          photo: 'hl-leaf',
        },
      ],
    },
    mission: {
      eyebrow: 'О CADIEUX',
      statement:
        'CADIEUX — это профилактика и забота о долголетии под руководством врачей, встроенная в вашу привычную жизнь: один план, одна команда, а ваши данные остаются вашими.',
      audienceLabel: 'Мы работаем для',
      audiences: [
        { label: 'Частных лиц', href: '/how-it-works' },
        { label: 'Работодателей', href: '/organisations/employers' },
        { label: 'Страховщиков', href: '/organisations/insurers' },
        { label: 'Медицинских групп', href: '/organisations/medical-groups' },
      ],
      hint: 'Двигайте курсор, чтобы повернуть спираль',
    },
    programmes: {
      eyebrow: 'Программы',
      title: ['Программы, основанные', 'на ваших результатах.'],
      items: [
        {
          name: 'Оценка долголетия',
          line: 'С неё начинают все.',
          href: '/programmes#assessment',
          icon: 'clipboard',
        },
        {
          name: 'Метаболическое здоровье',
          line: 'Вес, сахар в крови и энергия.',
          href: '/programmes/metabolic-health',
          icon: 'drop',
        },
        {
          name: 'Здоровье сердца',
          line: 'Давление, холестерин и выносливость.',
          href: '/programmes/heart-health',
          icon: 'heart',
        },
        {
          name: 'Сон',
          line: 'Основа, а не мелочь.',
          href: '/programmes/sleep',
          icon: 'moon',
        },
        {
          name: 'Сила и подвижность',
          line: 'В вашем собственном темпе.',
          href: '/programmes/strength-and-mobility',
          icon: 'dumbbell',
        },
      ],
      bar: [
        'Каждая программа начинается с оценки,',
        'а врач рекомендует только то, что показано.',
      ],
      stage: {
        title: ['Измерьте сегодня.', 'Живите дольше и лучше.'],
        caption: 'Каждая программа начинается с вашей Оценки долголетия',
        closing: ['Ваша программа начинается', 'с одной оценки.'],
        card: 'Программа',
        explore: 'Подробнее',
        view: 'Открыть',
      },
    },
    foundations: {
      eyebrow: 'Медицина образа жизни',
      title: ['Четыре основы,', 'встроенные в вашу жизнь.'],
      labels: { foundation: 'Основа:', guide: 'Ведёт:', rhythm: 'Ритм:' },
      items: [
        {
          number: '01',
          name: 'Питание',
          quote:
            'Еда, которая подходит вашим результатам, вкусам и неделе, вокруг блюд, которые вы уже любите.',
          foundation: 'Питание',
          guide: 'Врач и коуч',
          rhythm: 'Каждый день',
          photo: 'found-nourish',
        },
        {
          number: '02',
          name: 'Движение',
          quote:
            'Сила и подвижность в вашем темпе: от бодрой ежедневной прогулки до спокойных силовых занятий.',
          foundation: 'Движение',
          guide: 'Ваш коуч',
          rhythm: 'Почти каждый день',
          photo: 'found-move',
        },
        {
          number: '03',
          name: 'Отдых',
          quote:
            'Сон как основа, а не мелочь, и вечерний ритуал, который подходит вашей жизни.',
          foundation: 'Сон',
          guide: 'Врач и коуч',
          rhythm: 'Каждую ночь',
          photo: 'found-rest',
        },
        {
          number: '04',
          name: 'Восстановление',
          quote:
            'Спокойствие, восстановление и место для вдоха в насыщенной жизни: небольшие практики, которые вписываются в вашу неделю.',
          foundation: 'Стресс и восстановление',
          guide: 'Ваш коуч',
          rhythm: 'Ежедневно',
          photo: 'found-restore',
        },
      ],
      breathe: { in: 'Вдох', out: 'Выдох', hint: 'Дышите медленно' },
    },
    steps: {
      eyebrow: 'Как это работает',
      title: ['Ясный путь,', 'шаг за шагом.'],
      items: [
        {
          tag: '01 · Дома',
          name: 'Оценка',
          body: 'Сначала анкета о здоровье, затем измерения и анализы, которые врач считает показанными.',
          action: 'Начать оценку',
          href: 'platform:assessment',
        },
        {
          tag: '02 · Заключение врача',
          name: 'Понимание',
          body: 'Врач проверяет и подписывает ваши результаты, а затем объясняет их простым языком.',
          action: 'О вашем враче',
          href: '/care-team#physician',
        },
        {
          tag: '03 · Один план',
          name: 'План',
          body: 'Один личный план по питанию, движению, сну и стрессу, построенный вокруг вашей жизни.',
          action: 'Посмотреть план',
          href: '/how-it-works#plan',
        },
        {
          tag: '04 · Через 6 и 12 месяцев',
          name: 'Жизнь',
          body: 'Несколько небольших шагов каждый день, коуч рядом и встречи через 6 и 12 месяцев.',
          action: 'Познакомиться с коучем',
          href: '/care-team#coach',
        },
      ],
    },
    journal: {
      eyebrow: 'Журнал',
      title: ['Заметки о долгой', 'и полной жизни.'],
    },
    team: {
      eyebrow: 'Ваша команда',
      title: ['Люди, которые стоят', 'за вашим планом.'],
      body: 'Одна команда, которая знает ваши результаты и друг друга. Вы знакомитесь с ними по именам с самого начала.',
      members: [
        {
          name: 'Ваш врач',
          role: 'Проверяет и подписывает каждый результат.',
          photo: 'team-physician',
        },
        {
          name: 'Ваш коуч',
          role: 'Превращает план в ежедневные привычки.',
          photo: 'team-coach',
        },
        {
          name: 'Ваш координатор',
          role: 'Записывает, напоминает и отвечает.',
          photo: 'team-navigator',
        },
        {
          name: 'Клиника-партнёр',
          role: 'Время без спешки и показанные анализы.',
          photo: 'team-clinic',
        },
        {
          name: 'Специалисты-партнёры',
          role: 'Подключаются, когда это показано.',
          photo: 'team-specialist',
        },
      ],
    },
    organisations: {
      eyebrow: 'Организациям',
      title: ['Профилактика для людей,', 'о которых вы заботитесь.'],
      body: 'Работодатели и страховщики видят только обобщённые результаты. Личные данные о здоровье остаются у человека и его команды.',
      cards: [
        {
          numeral: 'I',
          name: 'Работодателям',
          body: 'Льгота для здоровья, которой ваши сотрудники действительно будут пользоваться, с отчётами только в обобщённом виде.',
          href: '/organisations/employers',
        },
        {
          numeral: 'II',
          name: 'Страховщикам',
          body: 'Структурированные профилактические программы с плановым сопровождением ваших клиентов.',
          href: '/organisations/insurers',
        },
        {
          numeral: 'III',
          name: 'Медицинским группам',
          body: 'Путь медицины образа жизни, который дополняет помощь, которую вы уже оказываете.',
          href: '/organisations/medical-groups',
        },
      ],
      note: 'Только обобщённые отчёты. Индивидуальные результаты никогда не передаются организации.',
    },
    questions: {
      eyebrow: 'Вопросы',
      title: ['Что спрашивают', 'перед началом.'],
      items: [
        {
          q: 'Кто проверяет мои результаты?',
          a: 'Врач проверяет и подписывает каждый результат до того, как вы его увидите, а затем объясняет, что он значит для вас и что, если нужно, делать дальше.',
        },
        {
          q: 'Кто видит мои данные о здоровье?',
          a: 'Вы и команда, которая о вас заботится: врач, коуч и координатор, и только то, что нужно каждому из них. Мы никогда не продаём и не передаём данные для рекламы.',
        },
        {
          q: 'Видит ли мой работодатель или страховщик мои результаты?',
          a: 'Нет. Если CADIEUX вам предлагает работодатель или страховщик, они видят только анонимные обобщённые отчёты, но никогда ваши ответы или результаты.',
        },
        {
          q: 'Принимает ли ИИ решения о моём лечении?',
          a: 'Нет. Программы помогают нам упорядочить информацию, но каждое клиническое решение принимает врач, который проверяет и подписывает ваши результаты.',
        },
        {
          q: 'Что происходит после оценки?',
          a: 'Врач простым языком объясняет ваши результаты, и вы вместе согласуете один личный план. Коуч помогает его выполнять, а через 6 и 12 месяцев вы подводите итоги.',
        },
      ],
      action: 'Задать вопрос',
      note: 'Не нашли ответа? Напишите нам, и вам ответит живой человек.',
    },
  },
};
