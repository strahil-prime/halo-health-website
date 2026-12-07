import type { PhotoKey } from '@/assets/photos';

/** Organisation sub-pages (English only for now). */
export interface Segment {
  slug: 'employers' | 'insurers' | 'medical-groups';
  name: string;
  title: [string, string];
  intro: string;
  slides: PhotoKey[];
  statement: string;
  included: {
    title: [string, string];
    body: string;
    bullets: string[];
    photo: PhotoKey;
  };
  benefits: { title: string; body: string }[];
  steps: { title: string; body: string }[];
  faq: { q: string; a: string }[];
}

const privacyFaq = {
  q: 'What do you report to us?',
  a: 'Anonymised, aggregate reports only, for groups above a minimum size ([PLACEHOLDER: minimum reporting group size]). No individual answers or results are ever shared with an organisation.',
};

export const segments: Segment[] = [
  {
    slug: 'employers',
    name: 'Employers',
    title: ['A health benefit', 'your people will use.'],
    intro:
      'Physician-led prevention for your people, with a care team they can reach and reporting in aggregate only.',
    slides: ['organisations', 'team-navigator', 'journal-walking'],
    statement:
      'Your people get a clear picture of their health and a plan they can keep. You get anonymised insight into the health of your organisation, and nothing more.',
    included: {
      title: ['What your people', 'receive.'],
      body: 'Every employee who joins starts with the Longevity Assessment, then follows one personal plan with their own care team.',
      bullets: [
        'The Longevity Assessment, from home.',
        'Results reviewed and signed by a physician.',
        'One personal plan and a coach.',
        'A care navigator for bookings and questions.',
      ],
      photo: 'team-navigator',
    },
    benefits: [
      {
        title: 'A benefit people value',
        body: 'Personal, physician-led care that fits around work and family.',
      },
      {
        title: 'Privacy by design',
        body: 'Individual health data stays with the individual and their care team.',
      },
      {
        title: 'Simple to run',
        body: 'We handle invitations, eligibility and support. [PLACEHOLDER: onboarding details]',
      },
    ],
    steps: [
      {
        title: 'A conversation',
        body: 'We learn about your people, your goals and your existing benefits.',
      },
      {
        title: 'A tailored proposal',
        body: 'Scope, eligibility and pricing for your organisation. [PLACEHOLDER: pricing model]',
      },
      {
        title: 'Launch',
        body: 'Your people receive an invitation to start their assessment.',
      },
      {
        title: 'Aggregate reporting',
        body: 'Anonymised insight at agreed intervals.',
      },
    ],
    faq: [
      privacyFaq,
      {
        q: 'Who can join?',
        a: 'Eligibility is agreed with you, for example all employees or a specific group. [PLACEHOLDER: eligibility options]',
      },
      {
        q: 'Does it replace our health insurance?',
        a: 'No. CADIEUX is preventive care and works alongside existing insurance and occupational health.',
      },
    ],
  },
  {
    slug: 'insurers',
    name: 'Insurers',
    title: ['Structured prevention', 'for your members.'],
    intro:
      'Physician-led prevention programmes with planned follow-up, offered to your members under your brand or ours.',
    slides: ['elder-mountain', 'hl-how-it-works', 'dusk-ridge'],
    statement:
      'Members get one assessment, one plan and one care team. You get a structured prevention pathway with planned follow-up and aggregate reporting.',
    included: {
      title: ['What your members', 'receive.'],
      body: 'Members begin with the Longevity Assessment, and a physician recommends only what is indicated by their results.',
      bullets: [
        'The Longevity Assessment, rebranded if you wish.',
        'Physician review and plain-language results.',
        'Programmes for metabolic health, heart health, sleep, and strength and mobility.',
        'Reviews at 6 and 12 months.',
      ],
      photo: 'hl-how-it-works',
    },
    benefits: [
      {
        title: 'White-label ready',
        body: 'Your logo and name on the member experience.',
      },
      {
        title: 'Planned follow-up',
        body: 'Reviews at 6 and 12 months, built into every plan.',
      },
      {
        title: 'Aggregate reporting',
        body: 'Anonymised, programme-level insight. Never individual results.',
      },
    ],
    steps: [
      {
        title: 'A conversation',
        body: 'We learn about your members, products and goals.',
      },
      {
        title: 'Pathway design',
        body: 'Eligibility, handoff to your contracted care and reporting. [PLACEHOLDER: integration details]',
      },
      {
        title: 'Launch',
        body: 'Members receive an invitation to start their assessment.',
      },
      {
        title: 'Review together',
        body: 'Aggregate outcomes reviewed at agreed intervals.',
      },
    ],
    faq: [
      privacyFaq,
      {
        q: 'Can the experience carry our brand?',
        a: 'Yes. The member experience can show your logo and name.',
      },
      {
        q: 'How does it connect to our contracted care?',
        a: 'Where indicated, members are guided to your contracted care. [PLACEHOLDER: handoff details]',
      },
    ],
  },
  {
    slug: 'medical-groups',
    name: 'Medical groups',
    title: ['A lifestyle medicine', 'pathway for your patients.'],
    intro:
      'A structured lifestyle medicine pathway that extends the care you already give, with coaching and follow-up between visits.',
    slides: ['team-clinic', 'team-specialist', 'stone-fountain'],
    statement:
      'Your clinicians stay at the centre of care. We add the assessment, the coaching and the follow-up between visits that lifestyle change needs.',
    included: {
      title: ['What your patients', 'receive.'],
      body: 'Patients follow one plan across nutrition, movement, sleep and recovery, supported by a coach and reviewed by a physician.',
      bullets: [
        'A structured assessment and plan.',
        'Coaching between visits.',
        'Planned reviews at 6 and 12 months.',
        'Summaries for the treating clinician, with consent.',
      ],
      photo: 'team-specialist',
    },
    benefits: [
      {
        title: 'Extends your care',
        body: 'Support between visits, without adding to your clinicians’ workload.',
      },
      {
        title: 'Clinically governed',
        body: '[PLACEHOLDER: clinical governance split between CADIEUX and the medical group]',
      },
      {
        title: 'Shared with consent',
        body: 'Patients choose what is shared, and with whom.',
      },
    ],
    steps: [
      {
        title: 'A conversation',
        body: 'We learn about your patients, services and clinicians.',
      },
      {
        title: 'Pathway design',
        body: 'Referral, governance and reporting, agreed together.',
      },
      {
        title: 'Launch',
        body: 'Patients are invited to begin their assessment.',
      },
      {
        title: 'Review together',
        body: 'Outcomes reviewed in aggregate at agreed intervals.',
      },
    ],
    faq: [
      privacyFaq,
      {
        q: 'Who is clinically responsible?',
        a: '[PLACEHOLDER: clinical responsibility, to be confirmed with the Medical Director].',
      },
      {
        q: 'Can our clinicians refer patients?',
        a: 'Yes. Referral routes are agreed when the pathway is designed.',
      },
    ],
  },
];

export function getSegment(slug: string) {
  return segments.find((s) => s.slug === slug);
}
