import type { StaticImageData } from 'next/image';
import battleRopes from './battle-ropes.jpg';
import blueWater from './blue-water.jpg';
import closing from './closing.jpg';
import cuppedHands from './cupped-hands.jpg';
import duskRidge from './dusk-ridge.jpg';
import elderMountain from './elder-mountain.jpg';
import focusPortrait from './focus-portrait.jpg';
import foundMove from './found-move.jpg';
import foundNourish from './found-nourish.jpg';
import foundRest from './found-rest.jpg';
import foundRestore from './found-restore.jpg';
import hero from './hero.jpg';
import hlCareTeam from './hl-care-team.jpg';
import hlHowItWorks from './hl-how-it-works.jpg';
import hlJournal from './hl-journal.jpg';
import hlSpecialist from './hl-specialist.jpg';
import hlSphere from './hl-sphere.jpg';
import hlStride from './hl-stride.jpg';
import journalAssessment from './journal-assessment.jpg';
import journalWalking from './journal-walking.jpg';
import missionHelix from './mission-helix.jpg';
import navProgHeart from './nav-prog-heart.jpg';
import navProgMetabolic from './nav-prog-metabolic.jpg';
import navProgSleep from './nav-prog-sleep.jpg';
import navProgStrength from './nav-prog-strength.jpg';
import organisations from './organisations.jpg';
import progAssessment from './prog-assessment.jpg';
import progBgHeart from './prog-bg-heart.jpg';
import progBgMetabolic from './prog-bg-metabolic.jpg';
import progBgSleep from './prog-bg-sleep.jpg';
import progBgStrength from './prog-bg-strength.jpg';
import progHeart from './prog-heart.jpg';
import progMetabolic from './prog-metabolic.jpg';
import progSleep from './prog-sleep.jpg';
import rippleBowl from './ripple-bowl.jpg';
import stoneFountain from './stone-fountain.jpg';
import teamClinic from './team-clinic.jpg';
import teamCoach from './team-coach.jpg';
import teamNavigator from './team-navigator.jpg';
import teamPhysician from './team-physician.jpg';
import teamSpecialist from './team-specialist.jpg';
import thermalTowel from './thermal-towel.jpg';
import travertine from './travertine.jpg';

export interface Photo {
  src: StaticImageData;
  alt: string;
}

/**
 * Photography from the Figma board "Photos · Mineral Spring · Take 2 (bluer)"
 * (140:574, Concept V). Static imports give next/image the size and a blur
 * placeholder. Alt text describes what is in the picture, not the brand.
 */
export const photos = {
  'battle-ropes': {
    src: battleRopes,
    alt: 'A man trains with battle ropes in a softly lit gym.',
  },
  'blue-water': {
    src: blueWater,
    alt: 'Clear blue water moving over pale stone.',
  },
  closing: {
    src: closing,
    alt: 'A man stretches on a stone pier above a calm alpine lake.',
  },
  'cupped-hands': {
    src: cuppedHands,
    alt: 'Cupped hands lifting clear water from a lake.',
  },
  'dusk-ridge': {
    src: duskRidge,
    alt: 'Soft evening light over a mountain ridge and a still lake.',
  },
  'elder-mountain': {
    src: elderMountain,
    alt: 'An older man with a grey beard breathes in the mountain air, eyes closed.',
  },
  'focus-portrait': {
    src: focusPortrait,
    alt: 'Close portrait of a focused young woman, half her face in frame.',
  },
  'found-move': {
    src: foundMove,
    alt: 'A woman runs along a lakeside path below snowy mountains.',
  },
  'found-nourish': {
    src: foundNourish,
    alt: 'Hands finishing a bowl of greens and grains in a kitchen by the lake.',
  },
  'found-rest': {
    src: foundRest,
    alt: 'A woman rests her arms on warm stone at the edge of a thermal pool.',
  },
  'found-restore': {
    src: foundRestore,
    alt: 'A person in linen sits cross-legged in meditation above a lake.',
  },
  hero: {
    src: hero,
    alt: 'A woman in a linen robe stands on warm stone beside a steaming alpine lake at dawn.',
  },
  'hl-stride': {
    src: hlStride,
    alt: 'A runner in white trainers mid-stride on pale stone paving.',
  },
  'hl-sphere': {
    src: hlSphere,
    alt: 'A clear glass sphere resting on the edge of a pale stone block in soft light.',
  },
  'hl-specialist': {
    src: hlSpecialist,
    alt: 'A smiling woman in a white T-shirt, arms crossed, beside a framed certificate.',
  },
  'hl-care-team': {
    src: hlCareTeam,
    alt: 'A physician listens closely in a calm consulting room.',
  },
  'hl-how-it-works': {
    src: hlHowItWorks,
    alt: 'A physician and a patient talk across a stone table by a lake view.',
  },
  'hl-journal': {
    src: hlJournal,
    alt: 'An aerial view of two people walking along a pale shore beside deep blue water.',
  },
  'journal-assessment': {
    src: journalAssessment,
    alt: 'An open notebook and a glass of water with lemon on a stone sill.',
  },
  'journal-walking': {
    src: journalWalking,
    alt: 'Two people walk a mountain path above a lake.',
  },
  'mission-helix': {
    src: missionHelix,
    alt: 'A glass DNA helix resting over clear water and pale stone.',
  },
  'nav-prog-heart': {
    src: navProgHeart,
    alt: 'The Heart Health programme icon on a soft blurred background.',
  },
  'nav-prog-metabolic': {
    src: navProgMetabolic,
    alt: 'The Metabolic Health programme icon on a soft blurred background.',
  },
  'nav-prog-sleep': {
    src: navProgSleep,
    alt: 'The Sleep programme icon on a soft blurred background.',
  },
  'nav-prog-strength': {
    src: navProgStrength,
    alt: 'The Strength and Mobility programme icon on a soft blurred background.',
  },
  organisations: {
    src: organisations,
    alt: 'Four colleagues talk around a table in a bright room overlooking a lake.',
  },
  'prog-assessment': {
    src: progAssessment,
    alt: 'A stone bowl of water and small glass vials on a sunlit table.',
  },
  'prog-bg-heart': {
    src: progBgHeart,
    alt: 'A soft, blurred field of colour.',
  },
  'prog-bg-metabolic': {
    src: progBgMetabolic,
    alt: 'A soft, blurred field of colour.',
  },
  'prog-bg-sleep': {
    src: progBgSleep,
    alt: 'A soft, blurred field of colour.',
  },
  'prog-bg-strength': {
    src: progBgStrength,
    alt: 'A soft, blurred field of colour.',
  },
  'prog-heart': {
    src: progHeart,
    alt: 'A woman rests a hand on her chest, eyes closed, by a window over a lake.',
  },
  'prog-metabolic': {
    src: progMetabolic,
    alt: 'Fresh figs and walnuts beside a glass of water on pale stone.',
  },
  'prog-sleep': {
    src: progSleep,
    alt: 'A person sleeping under soft linen in a room overlooking the mountains.',
  },
  'ripple-bowl': {
    src: rippleBowl,
    alt: 'A stone bowl of water with gentle ripples.',
  },
  'stone-fountain': {
    src: stoneFountain,
    alt: 'Clear spring water pouring from an old stone fountain.',
  },
  'team-clinic': {
    src: teamClinic,
    alt: 'A calm partner clinic room with armchairs and a treatment bed by a lake view.',
  },
  'team-coach': {
    src: teamCoach,
    alt: 'Portrait of a coach in a blue jumper against a stone wall.',
  },
  'team-navigator': {
    src: teamNavigator,
    alt: 'Portrait of a care navigator wearing a headset at a laptop.',
  },
  'team-physician': {
    src: teamPhysician,
    alt: 'Portrait of a physician in a navy blazer, smiling softly.',
  },
  'team-specialist': {
    src: teamSpecialist,
    alt: 'Portrait of a senior specialist in a navy suit.',
  },
  'thermal-towel': {
    src: thermalTowel,
    alt: 'Steam rising from a thermal pool among pale stones.',
  },
  travertine: {
    src: travertine,
    alt: 'Pale travertine stone with soft shadows.',
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
