export type DanceStyle =
  | 'bounce'
  | 'wiggle'
  | 'twirl'
  | 'sway'
  | 'boogie'
  | 'hop'
  | 'float'
  | 'shimmy';

export const LOOPY_PORTRAIT_SRC = '/assets/aistudio/012fdf7159d6f86d940014bbcfd4d955_3c1304de.jpg';
export const LOOPY_MOON_COLLAGE_SRC = '/assets/aistudio/2b8ceb0b5dd9f3278219e7a5aa7ca879_c1901f98.jpg';

export interface LoopyEmoticon {
  id: string;
  label: string;
  moodNote: string;
  src: string;
  /** Natural image aspect ratio (width / height) for exact zoom math */
  aspectRatio: number;
  /** Horizontal center of the emoticon face in source image (0..100%) */
  cx: number;
  /** Vertical center of the emoticon face in source image (0..100%) */
  cy: number;
  /** Scale multiplier relative to the sticker frame width */
  zoom: number;
  /** Counter-rotation in degrees so every moon-collage Loopy stands upright */
  rotateDeg: number;
  dance: DanceStyle;
  delaySec: number;
  ringColor: string;
  bgTint: string;
}

/**
 * All 8 Loopy emoticons sourced directly from the user's two attached images:
 * - 1 winking heart portrait (012fdf7159d6f86d940014bbcfd4d955_3c1304de.jpg, 736x1307)
 * - 7 unique Loopy expressions arranged along the pink moon (2b8ceb0b5dd9f3278219e7a5aa7ca879_c1901f98.jpg, 736x1308)
 */
export const LOOPY_EMOTICONS: LoopyEmoticon[] = [
  {
    id: 'winking-heart',
    label: 'Heart Wink',
    moodNote: 'Sending a finger heart!',
    src: LOOPY_PORTRAIT_SRC,
    aspectRatio: 736 / 1307,
    cx: 48,
    cy: 49,
    zoom: 1.18,
    rotateDeg: 0,
    dance: 'bounce',
    delaySec: 0,
    ringColor: '#E579A2',
    bgTint: '#FFE3EE',
  },
  {
    id: 'spa-towel',
    label: 'Cozy Spa',
    moodNote: 'Rest & drink warm water',
    src: LOOPY_MOON_COLLAGE_SRC,
    aspectRatio: 736 / 1308,
    cx: 31,
    cy: 8.2,
    zoom: 2.9,
    rotateDeg: -24,
    dance: 'sway',
    delaySec: 0.15,
    ringColor: '#E995B5',
    bgTint: '#FFF0F5',
  },
  {
    id: 'bow-gasp',
    label: 'Oh My Bow',
    moodNote: 'Did you take your medicine?',
    src: LOOPY_MOON_COLLAGE_SRC,
    aspectRatio: 736 / 1308,
    cx: 56,
    cy: 19,
    zoom: 2.95,
    rotateDeg: -56,
    dance: 'hop',
    delaySec: 0.3,
    ringColor: '#EC7EA8',
    bgTint: '#FFE7F1',
  },
  {
    id: 'sassy-glare',
    label: 'Sassy Check',
    moodNote: 'No skipping medicine today!',
    src: LOOPY_MOON_COLLAGE_SRC,
    aspectRatio: 736 / 1308,
    cx: 71,
    cy: 31.2,
    zoom: 3.1,
    rotateDeg: -64,
    dance: 'wiggle',
    delaySec: 0.45,
    ringColor: '#C57098',
    bgTint: '#FCEAF2',
  },
  {
    id: 'fairy-wings',
    label: 'Fairy Loopy',
    moodNote: 'Magic healing sparkles!',
    src: LOOPY_MOON_COLLAGE_SRC,
    aspectRatio: 736 / 1308,
    cx: 79,
    cy: 47,
    zoom: 2.8,
    rotateDeg: -88,
    dance: 'float',
    delaySec: 0.6,
    ringColor: '#8FBDE3',
    bgTint: '#EEF6FF',
  },
  {
    id: 'sweet-smile',
    label: 'Sweet Smile',
    moodNote: 'So proud of you, Love!',
    src: LOOPY_MOON_COLLAGE_SRC,
    aspectRatio: 736 / 1308,
    cx: 76.5,
    cy: 61.5,
    zoom: 2.95,
    rotateDeg: -96,
    dance: 'boogie',
    delaySec: 0.22,
    ringColor: '#E580A9',
    bgTint: '#FFEBF3',
  },
  {
    id: 'big-laugh',
    label: 'Happy Cheer',
    moodNote: 'Big smiles every day!',
    src: LOOPY_MOON_COLLAGE_SRC,
    aspectRatio: 736 / 1308,
    cx: 70.5,
    cy: 73.8,
    zoom: 2.95,
    rotateDeg: -116,
    dance: 'shimmy',
    delaySec: 0.5,
    ringColor: '#D67AA4',
    bgTint: '#FFE5F0',
  },
  {
    id: 'queen-crown',
    label: 'Queen Loopy',
    moodNote: 'Take care, my princess!',
    src: LOOPY_MOON_COLLAGE_SRC,
    aspectRatio: 736 / 1308,
    cx: 59,
    cy: 86,
    zoom: 2.9,
    rotateDeg: -146,
    dance: 'twirl',
    delaySec: 0.35,
    ringColor: '#E2B45C',
    bgTint: '#FFF6DF',
  },
];

export const MAIN_MESSAGE = 'Hi Love, take care of yourself and always take medicine!';
