import type { PhotoKey } from '@/assets/photos';

/**
 * Programme pages (English only for now). Heart Health follows the Figma
 * design (143:1744); the other three use the same template with careful,
 * general copy. Anything the clinical team must confirm is a [PLACEHOLDER].
 */
export interface Programme {
  slug: string;
  name: string;
  title: [string, string];
  line: string;
  intro: string;
  slides: PhotoKey[];
  forYou: string[];
  includes: { title: string; body: string }[];
  path: { title: string; body: string }[];
  pathPhoto: PhotoKey;
  faq: { q: string; a: string }[];
}

const sharedFaq = (name: string) => [
  {
    q: `Do I need the assessment before ${name}?`,
    a: 'Yes. Every programme begins with the Longevity Assessment, and your physician recommends a programme only when it is indicated by your results.',
  },
  {
    q: 'How long does the programme last?',
    a: '[PLACEHOLDER: programme length]. Your plan is reviewed at 6 and 12 months, and sooner if something changes.',
  },
  {
    q: 'What does it cost?',
    a: '[PLACEHOLDER: pricing]. If your employer or insurer offers CADIEUX, part or all of it may be covered.',
  },
  {
    q: 'Does it replace my own doctor?',
    a: 'No. CADIEUX works alongside the care you already have, and with your permission we can share a summary with your own doctor.',
  },
];

export const programmes: Programme[] = [
  {
    slug: 'metabolic-health',
    name: 'Metabolic Health',
    title: ['Metabolic Health,', 'steady energy for the long run.'],
    line: 'Weight, blood sugar and energy.',
    intro:
      'A physician-led programme for weight, blood sugar and energy, built on food you enjoy, movement you can keep up and sleep that restores you.',
    slides: ['prog-metabolic', 'found-nourish', 'journal-walking'],
    forYou: [
      'Your assessment shows raised blood sugar, weight or waist measures.',
      'You feel your energy dip through the day.',
      'You want a plan that fits your tastes, not a strict diet.',
    ],
    includes: [
      {
        title: 'Physician review',
        body: 'Your results explained, with tests repeated only when indicated.',
      },
      {
        title: 'Nutrition plan',
        body: 'Built around meals you already enjoy, adjusted as you go.',
      },
      {
        title: 'Coaching',
        body: 'Regular check-ins to turn the plan into everyday habits.',
      },
      {
        title: 'Progress reviews',
        body: 'At 6 and 12 months, with your physician.',
      },
    ],
    path: [
      {
        title: 'Understand your results',
        body: 'Your physician walks you through what your metabolic markers mean for you.',
      },
      {
        title: 'Agree one plan',
        body: 'Small, specific changes to food, movement and sleep that suit your week.',
      },
      {
        title: 'Live it, with support',
        body: 'Your coach helps you adjust when life gets busy.',
      },
      {
        title: 'Review and refine',
        body: 'Indicated tests are repeated and the plan is updated with you.',
      },
    ],
    pathPhoto: 'found-nourish',
    faq: sharedFaq('Metabolic Health'),
  },
  {
    slug: 'heart-health',
    name: 'Heart Health',
    title: ['Heart Health,', 'for the years ahead.'],
    line: 'Blood pressure, cholesterol and fitness.',
    intro:
      'A physician-led programme for blood pressure, cholesterol and fitness, with a personal plan you can keep and a care team that follows your progress.',
    slides: ['prog-heart', 'elder-mountain', 'dusk-ridge'],
    forYou: [
      'Your assessment shows raised blood pressure or cholesterol.',
      'Heart disease runs in your family.',
      'You want to build fitness safely, at your own pace.',
    ],
    includes: [
      {
        title: 'Physician review',
        body: 'Your cardiovascular results explained in plain language.',
      },
      {
        title: 'Movement plan',
        body: 'Fitness built gradually, matched to your results.',
      },
      {
        title: 'Nutrition and sleep',
        body: 'Practical changes that support your heart.',
      },
      {
        title: 'Progress reviews',
        body: 'At 6 and 12 months, with indicated tests repeated.',
      },
    ],
    path: [
      {
        title: 'Understand your heart health',
        body: 'Your physician explains your blood pressure, cholesterol and fitness results.',
      },
      {
        title: 'Agree one plan',
        body: 'Movement, food, sleep and stress, shaped around your life.',
      },
      {
        title: 'Build fitness steadily',
        body: 'Your coach helps you progress safely, week by week.',
      },
      {
        title: 'Review and refine',
        body: 'Your physician reviews your progress and adjusts the plan with you.',
      },
    ],
    pathPhoto: 'elder-mountain',
    faq: sharedFaq('Heart Health'),
  },
  {
    slug: 'sleep',
    name: 'Sleep',
    title: ['Sleep,', 'treated as a foundation.'],
    line: 'Treated as a foundation.',
    intro:
      'A programme that treats sleep as a foundation of health, with a physician to look for causes and a coach to help you build an evening routine that suits your life.',
    slides: ['prog-sleep', 'found-rest', 'blue-water'],
    forYou: [
      'You often wake unrefreshed or struggle to fall asleep.',
      'Your assessment suggests your sleep is affecting your health.',
      'You want practical changes, not just more advice.',
    ],
    includes: [
      {
        title: 'Physician review',
        body: 'A look at possible causes, with further assessment if indicated.',
      },
      {
        title: 'Evening routine',
        body: 'Small, repeatable steps planned with your coach.',
      },
      {
        title: 'Daytime habits',
        body: 'Light, movement and timing that support better nights.',
      },
      {
        title: 'Progress reviews',
        body: 'At 6 and 12 months, with your physician.',
      },
    ],
    path: [
      {
        title: 'Understand your sleep',
        body: 'Your physician reviews your answers and results, and what may be behind them.',
      },
      {
        title: 'Agree one plan',
        body: 'A routine that fits your evenings and your mornings.',
      },
      {
        title: 'Practise, with support',
        body: 'Your coach helps you keep going on the nights it is hard.',
      },
      {
        title: 'Review and refine',
        body: 'Your plan is adjusted as your sleep changes.',
      },
    ],
    pathPhoto: 'found-rest',
    faq: sharedFaq('Sleep'),
  },
  {
    slug: 'strength-and-mobility',
    name: 'Strength and Mobility',
    title: ['Strength and Mobility,', 'built at your own pace.'],
    line: 'Built at your own pace.',
    intro:
      'A programme to build strength, balance and mobility safely, from a brisk daily walk to steady strength work, matched to your results and your life.',
    slides: ['found-move', 'journal-walking', 'dusk-ridge'],
    forYou: [
      'You want to stay strong and independent for longer.',
      'Your assessment shows low fitness, strength or balance.',
      'You are returning to activity and want to do it safely.',
    ],
    includes: [
      {
        title: 'Physician review',
        body: 'A check that your plan is safe for you before you start.',
      },
      {
        title: 'Movement plan',
        body: 'Strength, balance and mobility work you can do at home or nearby.',
      },
      {
        title: 'Coaching',
        body: 'Check-ins to progress steadily and avoid setbacks.',
      },
      {
        title: 'Progress reviews',
        body: 'At 6 and 12 months, with your physician.',
      },
    ],
    path: [
      {
        title: 'Start safely',
        body: 'Your physician confirms what is right for you, given your results.',
      },
      {
        title: 'Agree one plan',
        body: 'A few sessions a week that fit around your life.',
      },
      {
        title: 'Progress steadily',
        body: 'Your coach helps you build, week by week.',
      },
      { title: 'Review and refine', body: 'Your plan grows with you.' },
    ],
    pathPhoto: 'journal-walking',
    faq: sharedFaq('Strength and Mobility'),
  },
];

export function getProgramme(slug: string) {
  return programmes.find((p) => p.slug === slug);
}
