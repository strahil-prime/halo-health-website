// Six line icons on a 48-unit grid centred on 0,0. Stroke-only, so they scale cleanly and can be engraved or backlit.
// Order matches GIFTS: Nutrition, Movement, Sleep, Stress, Connection, No risky substances.
export const ICONS: string[] = [
  // Nutrition · "Food as medicine": a leaf with its veins
  `<path d="M0 21C-17 11 -17 -11 0 -22C17 -11 17 11 0 21Z"/><path d="M0 24V-15"/><path d="M0 9L-8 2M0 9L8 2M0 -1L-7 -7M0 -1L7 -7"/>`,
  // Movement · "Strength is the new youth": a dumbbell
  `<path d="M-11 0H11"/><rect x="-21" y="-10" width="6" height="20" rx="1.5"/><rect x="15" y="-10" width="6" height="20" rx="1.5"/><rect x="-15" y="-6" width="4" height="12" rx="1"/><rect x="11" y="-6" width="4" height="12" rx="1"/>`,
  // Sleep · "Sleep is the first medicine": a crescent moon and two stars
  `<path d="M4 -19A19 19 0 1 0 17 11A15 15 0 0 1 4 -19Z"/><path d="M15 -20V-12M11 -16H19"/><path d="M20 -5V0M17.5 -2.5H22.5"/>`,
  // Stress · "Time is the new luxury": an hourglass
  `<path d="M-14 -21H14M-14 21H14"/><path d="M-10 -21C-10 -7 -2 -5 -2 0C-2 5 -10 7 -10 21M10 -21C10 -7 2 -5 2 0C2 5 10 7 10 21"/><path d="M-5.5 -10H5.5L0 -3.5Z"/><path d="M0 1V13"/><path d="M-7 19.5Q0 11 7 19.5Z"/>`,
  // Connection · "Together, we live longer": two linked rings
  `<circle cx="-7.5" cy="0" r="13"/><circle cx="7.5" cy="0" r="13"/>`,
  // No risky substances · "Clarity is the real indulgence": a clear water drop
  `<path d="M0 -22C7 -11 14 -3 14 7A14 14 0 0 1 -14 7C-14 -3 -7 -11 0 -22Z"/><path d="M-7.5 8A7.5 7.5 0 0 0 -1 15"/><path d="M17 -19V-12M13.5 -15.5H20.5"/>`,
];
