import type { PhotoKey } from './photos';

export interface Category {
  slug: string;
  name: string;
  short: string;
  title: string; // SEO title
  description: string; // meta description
  photo: PhotoKey;
  intro: string[];
  goodFor: string[];
  thinkTwice: string[];
  guide?: string; // related guide slug
}

export const CATEGORIES: Category[] = [
  {
    slug: 'semi-automatic',
    name: 'Semi-automatic espresso machines',
    short: 'Semi-automatic',
    title: 'Italian Semi-Automatic Espresso Machines: Buying Guide & Picks',
    description:
      'Compare Italian semi-automatic espresso machines from Gaggia, Rancilio and De’Longhi: how they work, who they suit, and which models to shortlist.',
    photo: 'machineGlass',
    intro: [
      'A semi-automatic machine does the hard part — heating water and pumping it at pressure — while you grind, dose, tamp and decide when the shot stops. It is the classic way to make espresso at home and the best way to learn.',
      'Italian makers have built this kind of machine for generations, from compact thermoblock models that fit under any cabinet to sturdy single-boiler machines with café-size portafilters.',
    ],
    goodFor: ['Learning real espresso technique', 'Espresso first, occasional milk drinks', 'Budgets from entry level to mid-range'],
    thinkTwice: ['You want coffee at the push of one button', 'You often make several milk drinks back to back'],
    guide: 'espresso-machine-types-explained',
  },
  {
    slug: 'prosumer',
    name: 'Prosumer espresso machines (E61, heat exchanger, dual boiler)',
    short: 'Prosumer & E61',
    title: 'Italian Prosumer Espresso Machines: E61, Heat Exchanger & Dual Boiler',
    description:
      'Italian prosumer espresso machines explained — heat exchanger vs dual boiler, the E61 group, and models from Rocket, Lelit and La Marzocco.',
    photo: 'steelMachineMug',
    intro: [
      'Prosumer machines sit between home appliances and café equipment. They are heavier, hotter-running and built to brew and steam at the same time, so milk drinks flow without waiting.',
      'Many use the E61 group head first introduced by Faema in 1961, paired with either a heat-exchanger boiler or two separate boilers for brewing and steam.',
    ],
    goodFor: ['Daily milk drinks for two or more people', 'Owners who want commercial-grade parts at home', 'Long-term ownership and repairability'],
    thinkTwice: ['Counter space or budget is tight', 'You want a fast warm-up every morning without a timer'],
    guide: 'espresso-machine-types-explained',
  },
  {
    slug: 'super-automatic',
    name: 'Super-automatic (bean-to-cup) machines',
    short: 'Bean-to-cup',
    title: 'Italian Super-Automatic Bean-to-Cup Coffee Machines Compared',
    description:
      'How Italian super-automatic bean-to-cup coffee machines work, what to look for, and which De’Longhi and Gaggia models deserve a look.',
    photo: 'counterMachine',
    intro: [
      'Bean-to-cup machines grind, dose, tamp, brew and often froth milk on their own. You choose a drink, press a button, and the machine handles the rest.',
      'They give up some control in exchange for convenience and consistency — ideal for busy households and anyone who simply wants a good cappuccino without a learning curve.',
    ],
    goodFor: ['One-touch convenience', 'Households with different drink preferences', 'Small offices'],
    thinkTwice: ['You want to fine-tune every shot', 'You dislike regular cleaning cycles'],
    guide: 'how-to-choose-an-italian-espresso-machine',
  },
  {
    slug: 'manual-lever',
    name: 'Manual lever espresso machines',
    short: 'Manual lever',
    title: 'Italian Manual Lever Espresso Machines: La Pavoni & More',
    description:
      'Manual lever espresso machines from Italy — how they work, the learning curve, and why the La Pavoni Europiccola is still a classic.',
    photo: 'cupsOnMachine',
    intro: [
      'With a lever machine, your arm provides the pressure. Pulling the lever pushes hot water through the coffee, giving you direct control over every second of the extraction.',
      'It is the most hands-on way to make espresso, and Italian lever machines are as much objects of design as kitchen tools.',
    ],
    goodFor: ['Enthusiasts who enjoy ritual', 'Quiet operation without a pump', 'Iconic design'],
    thinkTwice: ['You need to make many drinks quickly', 'You want repeatable results from day one'],
    guide: 'how-to-make-italian-espresso-at-home',
  },
  {
    slug: 'stovetop-moka',
    name: 'Stovetop moka pots',
    short: 'Moka pots',
    title: 'Italian Moka Pots: The Stovetop Coffee Maker Guide',
    description:
      'Everything about the Italian moka pot — how it works, sizes, induction compatibility, and how it compares with an espresso machine.',
    photo: 'mokaStove',
    intro: [
      'The moka pot is the coffee maker of the Italian home. Water in the bottom chamber heats on the stove, steam pressure pushes it up through the grounds, and strong coffee collects in the top.',
      'It is not true espresso — the pressure is much lower — but it is rich, aromatic and costs a fraction of a machine.',
    ],
    goodFor: ['Small budgets', 'Travel, camping and small kitchens', 'Strong, traditional coffee'],
    thinkTwice: ['You want true espresso with crema', 'You have an induction hob and a classic aluminium pot'],
    guide: 'moka-pot-vs-espresso-machine',
  },
];

export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
