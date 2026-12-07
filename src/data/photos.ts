/**
 * Photos from Unsplash (free under the Unsplash License, commercial use allowed).
 * Served directly from the Unsplash CDN as Unsplash recommends (hotlinking), resized and
 * converted to modern formats on the fly. Credits are listed on /photo-credits/.
 */
export interface Photo {
  id: string; // images.unsplash.com path id
  alt: string;
  author: string;
  page: string; // unsplash photo page
}

export const PHOTOS = {
  heroPortafilter: {
    id: 'photo-1616388761741-a5936c6f61f6',
    alt: 'Espresso flowing from a metal portafilter into a cup',
    author: 'Mohamed Shaffaf',
    page: 'https://unsplash.com/photos/RZJRWMnd0DM',
  },
  machineGlass: {
    id: 'photo-1583165278997-0250ea5d72e2',
    alt: 'Glass of espresso on a silver and black espresso machine',
    author: 'Nathan Dumlao',
    page: 'https://unsplash.com/photos/dvuHNTJxIsg',
  },
  cupsOnMachine: {
    id: 'photo-1558416165-5fb04b79b0e7',
    alt: 'Espresso cups warming on top of an espresso machine',
    author: 'Kevin Butz',
    page: 'https://unsplash.com/photos/BBFRIGifYQ8',
  },
  pourWhiteCup: {
    id: 'photo-1769970630324-64c66587e525',
    alt: 'Espresso pouring into a white cup from a machine',
    author: 'Sai Manne',
    page: 'https://unsplash.com/photos/cbSoW6p96lk',
  },
  steelMachineMug: {
    id: 'photo-1475296204602-08d15839e95f',
    alt: 'Espresso dripping into a porcelain mug from a steel machine',
    author: 'GC Libraries Creative Tech Lab',
    page: 'https://unsplash.com/photos/wiOEVPVRfW4',
  },
  latteDrip: {
    id: 'photo-1432107294469-414527cb5c65',
    alt: 'Coffee dripping from an espresso machine group head',
    author: 'Blake Verdoorn',
    page: 'https://unsplash.com/photos/gM-RfQsZK98',
  },
  counterMachine: {
    id: 'photo-1637029436347-e33bf98a5412',
    alt: 'Home espresso machine on a white kitchen counter',
    author: 'Declan Cronin',
    page: 'https://unsplash.com/photos/0aVDGglPI3U',
  },
  blackSilverMaker: {
    id: 'photo-1620807773206-49c1f2957417',
    alt: 'Black and silver espresso machine',
    author: 'Kevin Schmid',
    page: 'https://unsplash.com/photos/ftA71vetxuo',
  },
  mokaStove: {
    id: 'photo-1452415005154-c06158558480',
    alt: 'Moka pot on a gas stove',
    author: 'Eric Barbeau',
    page: 'https://unsplash.com/photos/dPzqzWI6AO8',
  },
  mokaStill: {
    id: 'photo-1581701663554-291c6c9e56d2',
    alt: 'Silver and black stovetop moka pot',
    author: 'Brent Ninaber',
    page: 'https://unsplash.com/photos/mn2tsPe6Oe8',
  },
  mokaPour: {
    id: 'photo-1603387008808-d96b9631ed73',
    alt: 'Moka pot pouring coffee into a glass cup',
    author: 'Martin Tupy',
    page: 'https://unsplash.com/photos/SQuEaNh2hB8',
  },
  mokaBeans: {
    id: 'photo-1581447355317-916971180cfa',
    alt: 'Coffee beans inside a moka pot',
    author: 'Ashkan Forouzani',
    page: 'https://unsplash.com/photos/1SATo8GQBYg',
  },
  baristaMachine: {
    id: 'photo-1639388882724-f7a50d799cd3',
    alt: 'Barista working at a commercial espresso machine',
    author: 'Sonalika Vakili',
    page: 'https://unsplash.com/photos/2ZJUeytqeFY',
  },
  coffeeShopPour: {
    id: 'photo-1718791985055-e1b06ef5961d',
    alt: 'Barista pouring coffee in a coffee shop',
    author: 'Oguz Tombul',
    page: 'https://unsplash.com/photos/zKLRgmN_4vg',
  },
  baristaFront: {
    id: 'photo-1729018711765-9ee43e6a88fc',
    alt: 'Barista standing in front of a professional espresso machine',
    author: 'G + L',
    page: 'https://unsplash.com/photos/tUL-gAaeAPA',
  },
  espressoGlass: {
    id: 'photo-1729018711782-a8fb9ef88b21',
    alt: 'Espresso being poured into a glass cup',
    author: 'G + L',
    page: 'https://unsplash.com/photos/0ERCY889EBw',
  },
  cappuccino: {
    id: 'photo-1607278967764-548cbaa2d492',
    alt: 'Cappuccino in a white ceramic cup',
    author: 'Nathan Dumlao',
    page: 'https://unsplash.com/photos/hyPXR6p1D7g',
  },
  milkPitcher: {
    id: 'photo-1599549192669-6baac5d32432',
    alt: 'Barista holding a stainless steel milk pitcher',
    author: 'Azhar Khairi',
    page: 'https://unsplash.com/photos/K18DHDQeltA',
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof PHOTOS;

export function photoUrl(id: string, w: number, h?: number) {
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', w: String(w), q: '72' });
  if (h) params.set('h', String(h));
  return `https://images.unsplash.com/${id}?${params.toString()}`;
}
