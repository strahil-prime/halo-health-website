import type { PhotoKey } from '@/assets/photos';

/**
 * Journal articles (English only for now). Bodies are short, careful drafts
 * for review: no statistics, no claims beyond general guidance, and every
 * article ends by pointing back to the reader's own physician.
 */
export interface Article {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  minutes: number;
  photo: PhotoKey;
  /** Placeholder until a clinical reviewer signs the article off. */
  reviewer: string;
  date: string;
  body: ArticleBlock[];
}

export type ArticleBlock =
  | { type: 'p'; text: string }
  | { type: 'h'; text: string }
  | { type: 'quote'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'image'; photo: PhotoKey; caption: string };

export const articles: Article[] = [
  {
    slug: 'what-the-assessment-measures',
    category: 'Assessment',
    title: 'What the Longevity Assessment measures, and why',
    excerpt:
      'A plain-language guide to the questionnaire, the measurements and the tests your physician may recommend.',
    minutes: 6,
    photo: 'journal-assessment',
    reviewer: '[PLACEHOLDER: clinical reviewer]',
    date: '[PLACEHOLDER: date]',
    body: [
      {
        type: 'p',
        text: 'Every CADIEUX programme begins in the same place: a clear picture of where your health stands today. The Longevity Assessment is how we build that picture, one careful step at a time.',
      },
      { type: 'h', text: 'It starts with questions' },
      {
        type: 'p',
        text: 'First comes a health questionnaire you can complete at home, at your own pace. It asks about your history, your family, how you sleep, move, eat and recover, and what you would like to change. There are no wrong answers: the questionnaire simply helps your physician decide what is worth measuring.',
      },
      {
        type: 'quote',
        text: 'We measure what is indicated for you, not everything that can be measured.',
      },
      { type: 'h', text: 'Then, only what is indicated' },
      {
        type: 'p',
        text: 'Based on your answers, your physician may recommend measurements and tests, such as blood pressure, body composition or blood tests. You will always know why each one is suggested, and you can ask questions before anything is booked.',
      },
      {
        type: 'image',
        photo: 'prog-assessment',
        caption:
          'Measurements are booked at a partner clinic, at a time that suits you.',
      },
      { type: 'h', text: 'A physician reads every result' },
      {
        type: 'p',
        text: 'A physician reviews and signs your results before you see them, then explains what they mean in plain language. From there, you agree one personal plan together.',
      },
      {
        type: 'list',
        items: [
          'A questionnaire at home, in your own time.',
          'Measurements and tests only where indicated.',
          'Results reviewed and signed by a physician.',
          'One plan, agreed together.',
        ],
      },
      {
        type: 'p',
        text: 'This article is general information, not medical advice. Your physician will guide you on what is right for you.',
      },
    ],
  },
  {
    slug: 'the-daily-walk',
    category: 'Movement',
    title: 'The quiet power of a daily walk',
    excerpt:
      'Why the simplest habit is often the best place to begin, and how to make it stick.',
    minutes: 4,
    photo: 'journal-walking',
    reviewer: '[PLACEHOLDER: clinical reviewer]',
    date: '[PLACEHOLDER: date]',
    body: [
      {
        type: 'p',
        text: 'Ask a coach where to begin with movement and you will often hear the same answer: walk. It needs no equipment, fits around most days, and is easy to build on.',
      },
      { type: 'h', text: 'Start where you are' },
      {
        type: 'p',
        text: 'The best walk is the one you will actually take. A short loop after lunch or a longer route at the weekend both count. Your coach will help you choose a starting point that feels comfortable, then build gently from there.',
      },
      {
        type: 'quote',
        text: 'Small and steady beats ambitious and occasional.',
      },
      { type: 'h', text: 'Make it part of the day' },
      {
        type: 'list',
        items: [
          'Pair the walk with something you already do, such as a phone call.',
          'Keep comfortable shoes where you will see them.',
          'Notice how you feel afterwards, not only the distance.',
        ],
      },
      {
        type: 'p',
        text: 'If you have a heart, joint or other condition, talk to your physician before changing how much you move.',
      },
    ],
  },
  {
    slug: 'an-evening-routine-for-better-sleep',
    category: 'Sleep',
    title: 'An evening routine for better sleep',
    excerpt: 'Small, repeatable steps that tell your body the day is ending.',
    minutes: 5,
    photo: 'prog-sleep',
    reviewer: '[PLACEHOLDER: clinical reviewer]',
    date: '[PLACEHOLDER: date]',
    body: [
      {
        type: 'p',
        text: 'Sleep is one of the four foundations of your plan, and it is often the one that makes the others easier. A gentle, predictable evening can help.',
      },
      { type: 'h', text: 'Wind down on purpose' },
      {
        type: 'list',
        items: [
          'Keep a similar bedtime and waking time, weekends included.',
          'Dim the lights and set screens aside a little before bed.',
          'Keep the bedroom cool, dark and quiet.',
          'Save the heavy conversations for the morning.',
        ],
      },
      {
        type: 'quote',
        text: 'A routine is a signal, repeated until the body listens.',
      },
      {
        type: 'p',
        text: 'If you snore loudly, wake unrefreshed or feel very sleepy during the day, mention it to your physician: these can be worth looking into.',
      },
    ],
  },
  {
    slug: 'eating-for-steady-energy',
    category: 'Nutrition',
    title: 'Eating for steady energy',
    excerpt:
      'Planning meals around the food you already enjoy, not a list of rules.',
    minutes: 5,
    photo: 'found-nourish',
    reviewer: '[PLACEHOLDER: clinical reviewer]',
    date: '[PLACEHOLDER: date]',
    body: [
      {
        type: 'p',
        text: 'Good nutrition in your plan does not mean a strict diet. It means food that suits your results, your tastes and your week.',
      },
      { type: 'h', text: 'Begin with what you like' },
      {
        type: 'p',
        text: 'Your coach starts with the meals you already enjoy and looks for small, practical changes: a vegetable added here, a regular mealtime there.',
      },
      {
        type: 'quote',
        text: 'The best plan is the one that still works on a busy Thursday.',
      },
      {
        type: 'p',
        text: 'If you have a medical condition or take medication, your physician will make sure any changes are right for you.',
      },
    ],
  },
  {
    slug: 'room-to-breathe',
    category: 'Recovery',
    title: 'Room to breathe in a full life',
    excerpt:
      'Short practices for calm and recovery that fit around a busy week.',
    minutes: 3,
    photo: 'found-restore',
    reviewer: '[PLACEHOLDER: clinical reviewer]',
    date: '[PLACEHOLDER: date]',
    body: [
      {
        type: 'p',
        text: 'Recovery is not only for athletes. Everyone needs moments in the day when the pace drops and the body can reset.',
      },
      { type: 'h', text: 'Try one slow breath' },
      {
        type: 'p',
        text: 'Breathe in gently through the nose, then out a little more slowly than you breathed in. Repeat a few times. It takes less than a minute and can be done almost anywhere.',
      },
      {
        type: 'quote',
        text: 'Calm is a skill, and skills grow with practice.',
      },
      {
        type: 'p',
        text: 'If stress feels overwhelming or lasts a long time, speak to your physician. Support is part of your care.',
      },
    ],
  },
  {
    slug: 'one-plan-one-team',
    category: 'Care',
    title: 'One plan, one team: how your care fits together',
    excerpt: 'Who does what in your care team, and how they stay in step.',
    minutes: 4,
    photo: 'hl-how-it-works',
    reviewer: '[PLACEHOLDER: clinical reviewer]',
    date: '[PLACEHOLDER: date]',
    body: [
      {
        type: 'p',
        text: 'With CADIEUX you have one care team that knows your results and knows each other: a physician, a coach and a care navigator, with partner clinics and specialists brought in when indicated.',
      },
      { type: 'h', text: 'Who does what' },
      {
        type: 'list',
        items: [
          'Your physician reviews and signs every result and leads your plan.',
          'Your coach turns the plan into daily habits.',
          'Your care navigator books, reminds and answers questions.',
        ],
      },
      {
        type: 'quote',
        text: 'You should never have to explain your story twice.',
      },
      {
        type: 'p',
        text: 'Your plan is reviewed at 6 and 12 months, and sooner if something changes.',
      },
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find((a) => a.slug === slug);
}
