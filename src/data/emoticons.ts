export type DanceStyle =
  | 'bounce'
  | 'wiggle'
  | 'twirl'
  | 'sway'
  | 'boogie'
  | 'hop'
  | 'float'
  | 'shimmy';

export const KUROMI_EMOTICONS_SRC = '/assets/aistudio/2d41e8bccbb8363b4f07ac9fb5f1ac89_797e3924.jpg';
export const KUROMI_BOW_SRC = '/assets/aistudio/c6f97e6adf1a474b8437bbd3e06f02dc_7899d6f7.jpg';

export interface KuromiEmoticon {
  id: string;
  label: string;
  moodNote: string;
  src: string;
  /** Natural image aspect ratio (width / height) = 736 / 827 */
  aspectRatio: number;
  /** Horizontal center of the emoticon in source image (0..100%) */
  cx: number;
  /** Vertical center of the emoticon in source image (0..100%) */
  cy: number;
  /** Zoom multiplier so one full Kuromi emoticon fills the square frame */
  zoom: number;
  dance: DanceStyle;
  delaySec: number;
  accentColor: string;
}

/**
 * All 9 Kuromi emoticons arranged in a clean 3×3 grid inside:
 * /assets/aistudio/2d41e8bccbb8363b4f07ac9fb5f1ac89_797e3924.jpg (736×827)
 */
export const KUROMI_EMOTICONS: KuromiEmoticon[] = [
  {
    id: 'smirk',
    label: 'Sweet Smirk',
    moodNote: 'Please eat on time, My Love Ruemi!',
    src: KUROMI_EMOTICONS_SRC,
    aspectRatio: 736 / 827,
    cx: 16,
    cy: 20,
    zoom: 3.1,
    dance: 'bounce',
    delaySec: 0,
    accentColor: '#DF6FAE',
  },
  {
    id: 'blush',
    label: 'Shy Blush',
    moodNote: 'ps. zorac loving you always❣️🥰',
    src: KUROMI_EMOTICONS_SRC,
    aspectRatio: 736 / 827,
    cx: 50,
    cy: 20,
    zoom: 3.1,
    dance: 'sway',
    delaySec: 0.14,
    accentColor: '#EC82BC',
  },
  {
    id: 'curious',
    label: 'Curious ?',
    moodNote: 'Did you bring your umbrella and handkerchief for the heat?',
    src: KUROMI_EMOTICONS_SRC,
    aspectRatio: 736 / 827,
    cx: 83.5,
    cy: 18,
    zoom: 2.75,
    dance: 'wiggle',
    delaySec: 0.28,
    accentColor: '#9B7BC8',
  },
  {
    id: 'gasp',
    label: 'Surprised',
    moodNote: 'Drink water so you don’t get dehydrated!',
    src: KUROMI_EMOTICONS_SRC,
    aspectRatio: 736 / 827,
    cx: 16,
    cy: 49.5,
    zoom: 3.1,
    dance: 'hop',
    delaySec: 0.4,
    accentColor: '#7F66A8',
  },
  {
    id: 'wink',
    label: 'Cheek Wink',
    moodNote: 'Always take care and stay safe, mwa!!',
    src: KUROMI_EMOTICONS_SRC,
    aspectRatio: 736 / 827,
    cx: 50,
    cy: 50,
    zoom: 3.1,
    dance: 'boogie',
    delaySec: 0.18,
    accentColor: '#E87FB8',
  },
  {
    id: 'sleepy',
    label: 'Sleepy Zzz',
    moodNote: 'Don’t neglect yourself—get plenty of rest!',
    src: KUROMI_EMOTICONS_SRC,
    aspectRatio: 736 / 827,
    cx: 84,
    cy: 49.5,
    zoom: 2.75,
    dance: 'float',
    delaySec: 0.52,
    accentColor: '#B18BD6',
  },
  {
    id: 'grumpy',
    label: 'Cute Hmph',
    moodNote: 'Hmph! No skipping meals today!',
    src: KUROMI_EMOTICONS_SRC,
    aspectRatio: 736 / 827,
    cx: 16,
    cy: 79.5,
    zoom: 3.1,
    dance: 'shimmy',
    delaySec: 0.34,
    accentColor: '#5C4B72',
  },
  {
    id: 'crying',
    label: 'Happy Tears',
    moodNote: 'Always take good care of yourself for zorac❣️',
    src: KUROMI_EMOTICONS_SRC,
    aspectRatio: 736 / 827,
    cx: 50,
    cy: 79.5,
    zoom: 3.1,
    dance: 'twirl',
    delaySec: 0.46,
    accentColor: '#91BCE6',
  },
  {
    id: 'kiss',
    label: 'Pouty Kiss',
    moodNote: 'Stay hydrated and take care, Ruemi, mwa!!🥰',
    src: KUROMI_EMOTICONS_SRC,
    aspectRatio: 736 / 827,
    cx: 84,
    cy: 79.5,
    zoom: 3.1,
    dance: 'bounce',
    delaySec: 0.24,
    accentColor: '#E46FA9',
  },
];

export const MESSAGE_GREETING = 'Hi My Love Ruemi,';
export const MESSAGE_BODY =
  'kumain ka sa tamang oras at huwag mo pabayaan sarili mo, mag iingat ka palagi at magdala ka ng payong at panyo tuwing mainit, inom ka rin ng tubig para di ka ma dehydrate mwa!!';
export const MESSAGE_SIGN_OFF = 'ps. zorac loving you❣️🥰';
export const MAIN_MESSAGE = `${MESSAGE_GREETING}\n\n${MESSAGE_BODY}\n\n${MESSAGE_SIGN_OFF}`;
