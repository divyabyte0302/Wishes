export enum WishCategory {
  ALL = 'All Friends',
  BEST_FRIEND = 'Best Friend',
  HEARTFELT = 'Heartfelt',
  FUNNY = 'Funny',
  LONG_DISTANCE = 'Long Distance',
  WORK_BUDDY = 'Work Buddy',
}

export type CardEditionId =
  | 'midnight-toast'
  | 'golden-sparklers'
  | 'sky-lanterns'
  | 'champagne-cheers'
  | 'starlight-fireworks'
  | 'warm-ivory';

export interface CardEdition {
  id: CardEditionId;
  name: string;
  subtitle: string;
  image?: string;
  isLight: boolean;
  bgClass: string;
  fallbackGradient: string;
  borderHex: string;
  accentHex: string;
  textHex: string;
  mutedHex: string;
  scrimClass: string;
}

export interface WishTemplate {
  id: string;
  category: Exclude<WishCategory, WishCategory.ALL>;
  headline: string;
  message: string;
  signOff: string;
  editionId: CardEditionId;
  year: string;
}

export interface CustomWish {
  id: string;
  to: string;
  from: string;
  category: Exclude<WishCategory, WishCategory.ALL>;
  headline: string;
  message: string;
  signOff: string;
  editionId: CardEditionId;
  createdAt: string;
}

export interface SharedWishPayload {
  to: string;
  from: string;
  headline: string;
  message: string;
  signOff: string;
  editionId: CardEditionId;
  category: Exclude<WishCategory, WishCategory.ALL>;
}
