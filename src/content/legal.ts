/**
 * Legal pages (Figma 143:984 / 143:1477). Plain-language leads only: every
 * section carries a [PLACEHOLDER] for the wording counsel must supply.
 */
export interface LegalDoc {
  slug: 'privacy' | 'terms' | 'cookies';
  tab: string;
  title: [string, string];
  updated: string;
  summary: string[];
  sections: { title: string; lead: string }[];
}

const counsel = '[PLACEHOLDER: wording to be supplied by legal counsel]';
export const legalCounsel = counsel;

export const legal: LegalDoc[] = [
  {
    slug: 'privacy',
    tab: 'Privacy',
    title: ['Privacy', 'notice.'],
    updated: '[PLACEHOLDER: date]',
    summary: [
      'This website does not collect health data and does not ask you to create an account.',
      'Your health data lives in the CADIEUX app, with you and your care team.',
      'Organisations only ever see anonymised, aggregate reports.',
      'We never sell your data or use it for advertising.',
    ],
    sections: [
      {
        title: 'Who we are',
        lead: 'Who is responsible for your personal data, and how to reach us.',
      },
      {
        title: 'What this website collects',
        lead: 'This marketing website uses only what is needed to run it securely. It has no forms that store personal data.',
      },
      {
        title: 'Health data in the app',
        lead: 'Health data is handled only in the CADIEUX app, under its own privacy notice and with your consent.',
      },
      {
        title: 'Sharing',
        lead: 'Who we share data with, why, and the safeguards in place.',
      },
      {
        title: 'Your rights',
        lead: 'How to access, correct or delete your data, and how to complain.',
      },
      {
        title: 'Changes to this notice',
        lead: 'How we will tell you if this notice changes.',
      },
    ],
  },
  {
    slug: 'terms',
    tab: 'Terms',
    title: ['Terms', 'of use.'],
    updated: '[PLACEHOLDER: date]',
    summary: [
      'This website explains our services; it does not give medical advice.',
      'CADIEUX is preventive care, not an emergency service.',
      'Care is provided in the app, under separate terms you agree to there.',
    ],
    sections: [
      {
        title: 'About these terms',
        lead: 'What these terms cover and who they apply to.',
      },
      {
        title: 'Not medical advice',
        lead: 'Content on this site is general information. Your physician will advise you personally.',
      },
      {
        title: 'Emergencies',
        lead: 'In an emergency, call your local emergency number.',
      },
      {
        title: 'Using this website',
        lead: 'What you may and may not do with this site and its content.',
      },
      {
        title: 'Liability',
        lead: 'The limits of our responsibility for this website.',
      },
      {
        title: 'Governing law',
        lead: 'Which law applies and where disputes are heard.',
      },
    ],
  },
  {
    slug: 'cookies',
    tab: 'Cookie settings',
    title: ['Cookie', 'settings.'],
    updated: '[PLACEHOLDER: date]',
    summary: [
      'This website uses only what is strictly necessary for it to work.',
      'There are no advertising or tracking cookies, so there is nothing to switch off.',
      'If that ever changes, we will ask first.',
    ],
    sections: [
      {
        title: 'Strictly necessary',
        lead: 'Technical storage needed to deliver the site securely. Always on.',
      },
      {
        title: 'Analytics',
        lead: 'Not used. If we add privacy-friendly analytics, this page will say so and ask first.',
      },
      { title: 'Advertising', lead: 'Never used.' },
    ],
  },
];
