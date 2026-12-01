import type { WatchSpecs } from '../types/catalog';

export interface ModelOverride {
  originalModel: string;
  originalReference: string;
  collection: string;
  tagline?: string;
  description?: string;
  specs?: Partial<WatchSpecs>;
}

/**
 * Exact SKU-level overrides for flagship pieces.
 * Add or refine any specific SKU from the 2,798-watch catalog here without touching application logic.
 */
export const MODEL_OVERRIDES: Record<string, ModelOverride> = {
  ROLEX_2: {
    originalModel: 'Rolex Submariner Date "Hulk"',
    originalReference: 'Ref. 116610LV',
    collection: 'Submariner',
    tagline: 'Emerald sunburst dial paired with unidirectional green Cerachrom bezel.',
    description:
      'Inspired by the celebrated Rolex Submariner Date Ref. 116610LV ("Hulk"), this 1:1 Super Clone captures the unmistakable emerald green sunburst dial, scratch-resistant Cerachrom ceramic bezel with platinum-coated 60-minute graduations, and solid 904L Oystersteel case architecture.',
  },
  ROLEX_3: {
    originalModel: 'Rolex Cosmograph Daytona "Panda"',
    originalReference: 'Ref. 126500LN',
    collection: 'Cosmograph Daytona',
    tagline: 'High-contrast white lacquer dial with black Cerachrom tachymeter bezel.',
  },
  ROLEX_4: {
    originalModel: 'Rolex GMT-Master II "Pepsi"',
    originalReference: 'Ref. 126710BLRO',
    collection: 'GMT-Master II',
    tagline: 'Dual-time 24-hour red and blue Cerachrom bezel on five-link Jubilee bracelet.',
  },
  ROLEX_5: {
    originalModel: 'Rolex Datejust 41 "Wimbledon"',
    originalReference: 'Ref. 126334',
    collection: 'Datejust 41',
    tagline: 'Slate sunburst dial with green-outlined Roman numerals and fluted bezel.',
  },
  ROLEX_7: {
    originalModel: 'Rolex GMT-Master II "Batgirl"',
    originalReference: 'Ref. 126710BLNR',
    collection: 'GMT-Master II',
    tagline: 'Midnight blue and black Cerachrom dual-time bezel with independent jumping hour hand.',
  },
  ROLEX_8: {
    originalModel: 'Rolex Day-Date 40 "President"',
    originalReference: 'Ref. 228238',
    collection: 'Day-Date 40',
    tagline: 'Iconic day and date apertures framed by a fluted bezel and three-piece President bracelet.',
  },
  ROLEX_9: {
    originalModel: 'Rolex Yacht-Master 40 "Rhodium"',
    originalReference: 'Ref. 126622',
    collection: 'Yacht-Master',
    tagline: 'Dark rhodium dial accented by a vibrant turquoise seconds hand and bidirectional platinum-tone bezel.',
  },
  ROLEX_10: {
    originalModel: 'Rolex Sky-Dweller Annual Calendar',
    originalReference: 'Ref. 336934',
    collection: 'Sky-Dweller',
    tagline: 'Off-center 24-hour dual-time disc with Saros annual calendar ring bezel.',
  },
};
