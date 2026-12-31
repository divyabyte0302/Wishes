import { CardEdition, WishCategory, WishTemplate } from '../types/wishes';

export const HERO_IMAGE = '/src/assets/images/hero_midnight_toast_1798736225612.jpg';

export const CARD_EDITIONS: CardEdition[] = [
  {
    id: 'midnight-toast',
    name: 'Rooftop Toast',
    subtitle: 'Sparklers & city lights',
    image: '/src/assets/images/hero_midnight_toast_1798736225612.jpg',
    isLight: false,
    bgClass: 'bg-[#0E1016]',
    fallbackGradient: 'linear-gradient(135deg, #1b1713 0%, #0d111a 100%)',
    borderHex: 'rgba(223, 180, 104, 0.35)',
    accentHex: '#DFB468',
    textHex: '#F7F3EC',
    mutedHex: '#CEC6B8',
    scrimClass: 'bg-gradient-to-t from-[#0A0C11]/92 via-[#0A0C11]/68 to-[#0A0C11]/45',
  },
  {
    id: 'golden-sparklers',
    name: 'Golden Sparklers',
    subtitle: 'Warm evening glow',
    image: '/src/assets/images/card_golden_sparklers_1798736226056.jpg',
    isLight: false,
    bgClass: 'bg-[#0C1018]',
    fallbackGradient: 'linear-gradient(135deg, #141c2c 0%, #1c1510 100%)',
    borderHex: 'rgba(235, 198, 128, 0.38)',
    accentHex: '#EBC680',
    textHex: '#F8F4ED',
    mutedHex: '#D2CABD',
    scrimClass: 'bg-gradient-to-t from-[#090C14]/93 via-[#090C14]/70 to-[#090C14]/48',
  },
  {
    id: 'sky-lanterns',
    name: 'Lantern Sky',
    subtitle: 'Amber reflections',
    image: '/src/assets/images/card_sky_lanterns_1798736225741.jpg',
    isLight: false,
    bgClass: 'bg-[#0A0F17]',
    fallbackGradient: 'linear-gradient(135deg, #0d1726 0%, #24190d 100%)',
    borderHex: 'rgba(232, 182, 102, 0.35)',
    accentHex: '#E8B666',
    textHex: '#F6F2EA',
    mutedHex: '#C9C4BA',
    scrimClass: 'bg-gradient-to-t from-[#080C14]/92 via-[#080C14]/65 to-[#080C14]/40',
  },
  {
    id: 'champagne-cheers',
    name: 'Candlelit Coupe',
    subtitle: 'Intimate celebration',
    image: '/src/assets/images/card_champagne_cheers_1798736224573.jpg',
    isLight: false,
    bgClass: 'bg-[#100E0C]',
    fallbackGradient: 'linear-gradient(135deg, #1e1812 0%, #0d0d10 100%)',
    borderHex: 'rgba(218, 178, 108, 0.36)',
    accentHex: '#DAB26C',
    textHex: '#F6F1E7',
    mutedHex: '#CDC4B5',
    scrimClass: 'bg-gradient-to-t from-[#0B0907]/92 via-[#0B0907]/68 to-[#0B0907]/45',
  },
  {
    id: 'starlight-fireworks',
    name: 'Ocean Fireworks',
    subtitle: 'Midnight horizon',
    image: '/src/assets/images/card_starlight_fireworks_1798736225385.jpg',
    isLight: false,
    bgClass: 'bg-[#090C11]',
    fallbackGradient: 'linear-gradient(135deg, #0b111b 0%, #171410 100%)',
    borderHex: 'rgba(229, 192, 123, 0.36)',
    accentHex: '#E5C07B',
    textHex: '#F5F2EB',
    mutedHex: '#C9C6BE',
    scrimClass: 'bg-gradient-to-t from-[#07090E]/90 via-[#07090E]/60 to-[#07090E]/38',
  },
  {
    id: 'warm-ivory',
    name: 'Letterpress Paper',
    subtitle: 'Minimal cream stationery',
    isLight: true,
    bgClass: 'bg-[#F4EFE6]',
    fallbackGradient: 'linear-gradient(145deg, #f8f4ed 0%, #ebe3d5 100%)',
    borderHex: 'rgba(138, 103, 45, 0.32)',
    accentHex: '#8C6525',
    textHex: '#181613',
    mutedHex: '#59534A',
    scrimClass: 'bg-transparent',
  },
];

export const WISH_CATEGORIES: WishCategory[] = [
  WishCategory.ALL,
  WishCategory.BEST_FRIEND,
  WishCategory.HEARTFELT,
  WishCategory.FUNNY,
  WishCategory.LONG_DISTANCE,
  WishCategory.WORK_BUDDY,
];

export const SIGN_OFF_OPTIONS: string[] = [
  'With all my love',
  'Always in your corner',
  'Raising a glass to you',
  'Here is to another chapter',
  'Your biggest fan',
  'Sending warmth from afar',
  'Cheers to us',
];

export const WISH_TEMPLATES: WishTemplate[] = [
  {
    id: 'tpl-1',
    category: WishCategory.BEST_FRIEND,
    headline: 'To the one who knows every story',
    message:
      'Thank you for being my favorite phone call, my steadying voice, and the person who turns ordinary Tuesdays into memories worth keeping. May 2027 bring you bold beginnings, gentle mornings, and everything you have quietly worked for.',
    signOff: 'With all my love',
    editionId: 'golden-sparklers',
    year: '2027',
  },
  {
    id: 'tpl-2',
    category: WishCategory.HEARTFELT,
    headline: 'May this year feel light and unhurried',
    message:
      'I hope 2027 meets you with kindness. May your plans unfold smoothly, your friendships stay warm, and your small wins feel just as bright as the big milestones. You deserve a year that feels genuinely good to live in.',
    signOff: 'Always in your corner',
    editionId: 'sky-lanterns',
    year: '2027',
  },
  {
    id: 'tpl-3',
    category: WishCategory.FUNNY,
    headline: 'New year, same questionable decisions',
    message:
      'Let us make a quiet pact to keep our standards high, our snacks fully stocked, and our group chat active past midnight. Here is to pretending we will finally wake up early in 2027 while still making the best memories together.',
    signOff: 'Cheers to us',
    editionId: 'champagne-cheers',
    year: '2027',
  },
  {
    id: 'tpl-4',
    category: WishCategory.LONG_DISTANCE,
    headline: 'Miles apart, still celebrating together',
    message:
      'Even with different time zones and too many calendar reminders between us, you remain one of the easiest people to come home to. Counting down the days until our next coffee table catch-up. Happy New Year.',
    signOff: 'Sending warmth from afar',
    editionId: 'starlight-fireworks',
    year: '2027',
  },
  {
    id: 'tpl-5',
    category: WishCategory.WORK_BUDDY,
    headline: 'Here is to fewer urgent messages',
    message:
      'Surviving deadlines and last-minute pivots is infinitely better with someone who shares the exact same sense of humor. Wishing you a 2027 filled with smooth launches, protected weekends, and real wins you are proud of.',
    signOff: 'Raising a glass to you',
    editionId: 'warm-ivory',
    year: '2027',
  },
  {
    id: 'tpl-6',
    category: WishCategory.HEARTFELT,
    headline: 'Grateful for another orbit with you',
    message:
      'Looking back on 2026, the best chapters all had you somewhere in the margins. Thank you for showing up with honesty, patience, and laughter when it mattered most. May 2027 return every ounce of warmth you give.',
    signOff: 'Here is to another chapter',
    editionId: 'midnight-toast',
    year: '2027',
  },
  {
    id: 'tpl-7',
    category: WishCategory.BEST_FRIEND,
    headline: 'More spontaneous trips in 2027',
    message:
      'Here is to late-night drives, shared playlists, trying restaurants we cannot pronounce, and laughing until we lose our voices. Thank you for making life richer just by being in it. Let us make 2027 unforgettable.',
    signOff: 'Your biggest fan',
    editionId: 'champagne-cheers',
    year: '2027',
  },
  {
    id: 'tpl-8',
    category: WishCategory.FUNNY,
    headline: 'Wishing you low inbox counts',
    message:
      'May your coffee always stay hot, your deliveries arrive ahead of schedule, and every meeting you attend actually fit inside an email. Wishing you a brilliantly relaxed and unexpectedly lucky 2027.',
    signOff: 'Cheers to us',
    editionId: 'warm-ivory',
    year: '2027',
  },
  {
    id: 'tpl-9',
    category: WishCategory.LONG_DISTANCE,
    headline: 'Under the same midnight sky',
    message:
      'Distance has never been very good at keeping real friends apart. When the clock strikes midnight where you are, know that I am wishing you good health, loud laughter, and a fresh year full of open doors.',
    signOff: 'Sending warmth from afar',
    editionId: 'sky-lanterns',
    year: '2027',
  },
];

export interface MemoryMoment {
  id: string;
  title: string;
  caption: string;
  note: string;
  image: string;
}

export const MEMORY_MOMENTS: MemoryMoment[] = [
  {
    id: 'mem-1',
    title: 'Shared laughter after dark',
    caption: '01 · Friendship',
    note: 'The best nights are rarely the loudest ones — they are the evenings where hours slip past unnoticed with the people who know you best.',
    image: '/src/assets/images/card_golden_sparklers_1798736226056.jpg',
  },
  {
    id: 'mem-2',
    title: 'Small hopes sent upward',
    caption: '02 · Gratitude',
    note: 'Every quiet kindness from the past year becomes the light that carries us forward into whatever 2027 decides to bring.',
    image: '/src/assets/images/card_sky_lanterns_1798736225741.jpg',
  },
  {
    id: 'mem-3',
    title: 'A toast to what comes next',
    caption: '03 · Beginnings',
    note: 'Clear pages feel less intimidating when you enter them knowing the right friends are walking right beside you.',
    image: '/src/assets/images/card_starlight_fireworks_1798736225385.jpg',
  },
];

export function getEditionById(id: string): CardEdition {
  return CARD_EDITIONS.find((e) => e.id === id) ?? CARD_EDITIONS[0];
}
