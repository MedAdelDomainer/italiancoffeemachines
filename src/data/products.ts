import type { PhotoKey } from './photos';

export type Budget = 'entry' | 'mid' | 'premium' | 'flagship';

export const BUDGETS: Record<Budget, { label: string; range: string }> = {
  entry: { label: 'Entry', range: 'under $600' },
  mid: { label: 'Mid-range', range: '$600–$1,500' },
  premium: { label: 'Premium', range: '$1,500–$3,000' },
  flagship: { label: 'Flagship', range: '$3,000 and up' },
};

export interface Product {
  slug: string;
  name: string;
  brand: string; // brand slug
  category: string; // category slug
  budget: Budget;
  photo: PhotoKey;
  madeIn: string;
  summary: string;
  overview: string[];
  specs: { label: string; value: string }[];
  pros: string[];
  cons: string[];
  idealFor: string;
  milk: 'none' | 'manual' | 'automatic' | 'manual or automatic';
  grinder: boolean;
  skill: 1 | 2 | 3; // 1 easy, 3 expert
  /** Amazon ASIN — filled after research; link appears only when AFFILIATES.amazon is enabled. */
  amazonAsin?: string;
  /** Tracking deep links per retailer key from AFFILIATES.retailers. */
  retailerLinks?: Record<string, string>;
  officialUrl?: string;
  updated: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'gaggia-classic-evo-pro',
    name: 'Gaggia Classic Evo Pro',
    brand: 'gaggia',
    category: 'semi-automatic',
    budget: 'entry',
    photo: 'machineGlass',
    madeIn: 'Italy',
    summary: 'The modern version of the Classic: a simple, durable machine with a café-size portafilter.',
    overview: [
      'The Classic has been one of the most popular home espresso machines for decades, and the Evo Pro keeps the recipe: a stainless steel body, a single boiler, a commercial 58 mm portafilter and a three-way solenoid valve that leaves a dry, easy-to-knock puck.',
      'It has no screens and few buttons, which makes it straightforward to live with and to repair. The trade-off is that you brew and steam one after the other, and temperature stability depends on a little technique.',
    ],
    specs: [
      { label: 'Type', value: 'Semi-automatic, single boiler' },
      { label: 'Portafilter', value: '58 mm commercial size' },
      { label: 'Steam', value: 'Commercial-style steam wand' },
      { label: 'Grinder', value: 'Not included' },
      { label: 'Body', value: 'Stainless steel' },
    ],
    pros: ['Café-standard 58 mm accessories fit', 'Simple, robust and easy to repair', 'Large community of owners and upgrades'],
    cons: ['Brew and steam one at a time', 'Needs a separate grinder', 'Learning curve for consistent shots'],
    idealFor: 'Beginners who want to learn proper espresso on a machine they will not outgrow quickly.',
    milk: 'manual',
    grinder: false,
    skill: 2,
    officialUrl: 'https://www.gaggia.com',
    updated: '2026-12-07',
  },
  {
    slug: 'rancilio-silvia',
    name: 'Rancilio Silvia',
    brand: 'rancilio',
    category: 'semi-automatic',
    budget: 'mid',
    photo: 'blackSilverMaker',
    madeIn: 'Italy',
    summary: 'A compact single-boiler machine built with commercial parts, famous for lasting for years.',
    overview: [
      "Rancilio's Silvia borrows its group head and portafilter design from the company's commercial machines. The result is a compact home machine that feels solid and is known for its longevity.",
      'Like other single-boiler machines, it alternates between brewing and steaming, and it rewards owners who learn its temperature behaviour. Rancilio also offers the Silvia Pro X, a dual-boiler version with digital temperature control.',
    ],
    specs: [
      { label: 'Type', value: 'Semi-automatic, single boiler' },
      { label: 'Portafilter', value: '58 mm commercial size' },
      { label: 'Steam', value: 'Articulating steam wand' },
      { label: 'Grinder', value: 'Not included' },
      { label: 'Sibling model', value: 'Silvia Pro X (dual boiler)' },
    ],
    pros: ['Commercial-grade group and portafilter', 'Built to last and widely serviced', 'Strong steam for a single boiler'],
    cons: ['No temperature display on the classic model', 'Brew and steam sequentially', 'Needs a capable grinder'],
    idealFor: 'Home baristas who value build quality over gadgets and plan to keep their machine for a long time.',
    milk: 'manual',
    grinder: false,
    skill: 3,
    officialUrl: 'https://www.ranciliogroup.com',
    updated: '2026-12-07',
  },
  {
    slug: 'delonghi-dedica',
    name: "De'Longhi Dedica",
    brand: 'delonghi',
    category: 'semi-automatic',
    budget: 'entry',
    photo: 'pourWhiteCup',
    madeIn: 'Designed in Italy',
    summary: 'A slim pump machine about 15 cm wide, made for small kitchens and first steps in espresso.',
    overview: [
      "The Dedica's main selling point is its footprint: at roughly 15 cm (6 inches) wide it fits where almost nothing else will. A thermoblock heats water quickly, so it is ready in moments.",
      'It is a sensible first machine for occasional espresso and milk drinks. Enthusiasts eventually want more control and a larger portafilter, but as an affordable Italian-designed entry point it is hard to beat.',
    ],
    specs: [
      { label: 'Type', value: 'Semi-automatic pump machine' },
      { label: 'Heating', value: 'Thermoblock' },
      { label: 'Width', value: 'About 15 cm / 6 in' },
      { label: 'Steam', value: 'Manual milk frother' },
      { label: 'Grinder', value: 'Not included' },
    ],
    pros: ['Very compact', 'Heats up fast', 'Affordable and widely available'],
    cons: ['Smaller, non-standard portafilter', 'Less control than larger machines', 'Plastic parts in places'],
    idealFor: 'Small kitchens and first-time buyers who want espresso and the odd cappuccino on a budget.',
    milk: 'manual',
    grinder: false,
    skill: 1,
    officialUrl: 'https://www.delonghi.com',
    updated: '2026-12-07',
  },
  {
    slug: 'delonghi-la-specialista-arte',
    name: "De'Longhi La Specialista Arte",
    brand: 'delonghi',
    category: 'semi-automatic',
    budget: 'mid',
    photo: 'latteDrip',
    madeIn: 'Designed in Italy',
    summary: 'A manual espresso machine with an integrated grinder — one appliance instead of two.',
    overview: [
      'La Specialista Arte combines a burr grinder and a pump espresso machine in one body, so you can go from beans to espresso without buying a separate grinder. You still dose, tamp and steam milk yourself.',
      'It is a good fit for people who want the ritual of manual espresso with fewer gadgets on the counter. Purists may prefer a dedicated grinder for finer adjustment.',
    ],
    specs: [
      { label: 'Type', value: 'Semi-automatic with grinder' },
      { label: 'Grinder', value: 'Integrated burr grinder' },
      { label: 'Steam', value: 'Manual steam wand' },
      { label: 'Extras', value: 'Tamper and dosing accessories included' },
    ],
    pros: ['Grinder included — fewer purchases', 'Guided workflow for beginners', 'Good value as a complete setup'],
    cons: ['Grinder less flexible than a standalone one', 'Larger footprint than a basic machine'],
    idealFor: 'Beginners who want a complete manual espresso setup in a single box.',
    milk: 'manual',
    grinder: true,
    skill: 1,
    officialUrl: 'https://www.delonghi.com',
    updated: '2026-12-07',
  },
  {
    slug: 'rocket-appartamento',
    name: 'Rocket Appartamento',
    brand: 'rocket-espresso',
    category: 'prosumer',
    budget: 'premium',
    photo: 'steelMachineMug',
    madeIn: 'Italy (Milan)',
    summary: 'A compact heat-exchanger machine with an E61 group, hand-built in Milan.',
    overview: [
      "The Appartamento is Rocket's answer to small kitchens: a heat-exchanger machine with the classic E61 group, sized for apartments as its name suggests. You can brew and steam at the same time, which makes back-to-back cappuccinos easy.",
      'Its polished steel body with perforated side panels is instantly recognisable. As with most E61 machines, give it time to warm up fully — a smart plug or timer helps.',
    ],
    specs: [
      { label: 'Type', value: 'Heat exchanger, E61 group' },
      { label: 'Portafilter', value: '58 mm' },
      { label: 'Steam', value: 'Brew and steam simultaneously' },
      { label: 'Build', value: 'Hand-assembled in Milan' },
    ],
    pros: ['Compact for a prosumer machine', 'Brew and steam at once', 'Classic, repairable E61 design'],
    cons: ['Long warm-up typical of E61', 'No built-in temperature display on all versions', 'Needs a quality grinder'],
    idealFor: 'Milk-drink lovers who want a true prosumer machine in a smaller space.',
    milk: 'manual',
    grinder: false,
    skill: 2,
    officialUrl: 'https://rocket-espresso.com',
    updated: '2026-12-07',
  },
  {
    slug: 'lelit-mara-x',
    name: 'Lelit Mara X',
    brand: 'lelit',
    category: 'prosumer',
    budget: 'premium',
    photo: 'espressoGlass',
    madeIn: 'Italy (Brescia)',
    summary: 'A heat-exchanger E61 machine with smart temperature control for steadier shots.',
    overview: [
      'The Mara X tackles the classic weakness of heat-exchanger machines — brew temperature drift — with a temperature control system that manages the boiler around the brewing water rather than steam pressure alone.',
      'It is compact, warms up faster than many E61 machines and offers a brew-priority or steam-priority mode. A strong choice for people who want prosumer performance without dual-boiler prices.',
    ],
    specs: [
      { label: 'Type', value: 'Heat exchanger, E61 group' },
      { label: 'Temperature', value: 'Electronic temperature control' },
      { label: 'Portafilter', value: '58 mm' },
      { label: 'Steam', value: 'Brew and steam simultaneously' },
    ],
    pros: ['More stable brew temperature than a basic HX', 'Compact footprint', 'Strong value in the prosumer segment'],
    cons: ['Less adjustable than a dual boiler', 'Still needs a separate grinder'],
    idealFor: 'Enthusiasts who want stable shots and quick milk drinks without paying dual-boiler prices.',
    milk: 'manual',
    grinder: false,
    skill: 2,
    officialUrl: 'https://www.lelit.com',
    updated: '2026-12-07',
  },
  {
    slug: 'lelit-bianca',
    name: 'Lelit Bianca',
    brand: 'lelit',
    category: 'prosumer',
    budget: 'flagship',
    photo: 'cupsOnMachine',
    madeIn: 'Italy (Brescia)',
    summary: 'A dual-boiler E61 machine with a flow-control paddle for shaping every shot.',
    overview: [
      'The Bianca pairs two boilers — one for brewing, one for steam — with a paddle on the group that lets you control water flow during the shot. That makes pre-infusion and flow profiling possible on a home machine.',
      'It uses a quiet rotary pump and can run from its tank or be plumbed into a water line. It is a machine for people who want to experiment, and it has the price to match.',
    ],
    specs: [
      { label: 'Type', value: 'Dual boiler, E61 group' },
      { label: 'Flow', value: 'Manual flow-control paddle' },
      { label: 'Pump', value: 'Rotary pump' },
      { label: 'Water', value: 'Tank or direct plumbing' },
    ],
    pros: ['Full control over flow and temperature', 'Quiet rotary pump', 'Plumb-in option'],
    cons: ['Expensive', 'Large and heavy', 'More to learn than a simpler machine'],
    idealFor: 'Experienced home baristas who want to explore flow profiling.',
    milk: 'manual',
    grinder: false,
    skill: 3,
    officialUrl: 'https://www.lelit.com',
    updated: '2026-12-07',
  },
  {
    slug: 'la-marzocco-linea-micra',
    name: 'La Marzocco Linea Micra',
    brand: 'la-marzocco',
    category: 'prosumer',
    budget: 'flagship',
    photo: 'baristaFront',
    madeIn: 'Italy (Florence)',
    summary: "La Marzocco's most compact dual-boiler machine, built for the home.",
    overview: [
      'The Linea Micra brings the look and dual-boiler design of La Marzocco café machines into a smaller body sized for home kitchens. It heats up relatively quickly for a machine of its class and connects to the La Marzocco Home app.',
      'It is a statement purchase. Buyers pay for the name, the engineering and the after-sales network as much as for the espresso itself.',
    ],
    specs: [
      { label: 'Type', value: 'Dual boiler' },
      { label: 'Connectivity', value: 'La Marzocco Home app' },
      { label: 'Portafilter', value: '58 mm' },
      { label: 'Steam', value: 'Dedicated steam boiler' },
    ],
    pros: ['Café-grade engineering at home', 'Compact for a dual boiler', 'Strong resale value'],
    cons: ['Very expensive', 'Overkill for occasional espresso'],
    idealFor: 'Serious enthusiasts who want a café-standard machine and are happy to invest in it.',
    milk: 'manual',
    grinder: false,
    skill: 3,
    officialUrl: 'https://lamarzocco.com',
    updated: '2026-12-07',
  },
  {
    slug: 'delonghi-magnifica-evo',
    name: "De'Longhi Magnifica Evo",
    brand: 'delonghi',
    category: 'super-automatic',
    budget: 'mid',
    photo: 'counterMachine',
    madeIn: 'Designed in Italy',
    summary: 'A popular bean-to-cup machine: choose a drink, press a button.',
    overview: [
      'The Magnifica Evo grinds fresh beans and brews at the touch of a button, with one-touch recipes for espresso, coffee and more. Versions are available with a manual frother or with an automatic milk system.',
      'It suits households that want fresh-bean coffee without learning barista skills. Expect regular rinsing, descaling and brew-unit cleaning, as with every super-automatic.',
    ],
    specs: [
      { label: 'Type', value: 'Super-automatic (bean-to-cup)' },
      { label: 'Grinder', value: 'Built-in burr grinder' },
      { label: 'Milk', value: 'Manual frother or automatic, depending on version' },
      { label: 'Controls', value: 'One-touch drink buttons' },
    ],
    pros: ['Very easy to use', 'Fresh beans, no capsules', 'Removable brew unit for cleaning'],
    cons: ['Less control over each shot', 'Regular maintenance cycles'],
    idealFor: 'Busy households that want good coffee with no learning curve.',
    milk: 'manual or automatic',
    grinder: true,
    skill: 1,
    officialUrl: 'https://www.delonghi.com',
    updated: '2026-12-07',
  },
  {
    slug: 'la-pavoni-europiccola',
    name: 'La Pavoni Europiccola',
    brand: 'la-pavoni',
    category: 'manual-lever',
    budget: 'mid',
    photo: 'cupsOnMachine',
    madeIn: 'Italy (Milan)',
    summary: 'The classic Milanese home lever machine: no pump, full control, timeless design.',
    overview: [
      'The Europiccola has made espresso with a hand-pulled lever for decades. You lift the lever to let water onto the coffee, then press down to push it through — your arm sets the pressure.',
      'Results depend entirely on your technique, and the small boiler limits how many shots you can pull in a row. For many owners that is the point: it is a ritual and a piece of design as much as an appliance.',
    ],
    specs: [
      { label: 'Type', value: 'Manual lever (direct lever)' },
      { label: 'Pump', value: 'None — pressure from the lever' },
      { label: 'Steam', value: 'Steam wand' },
      { label: 'Build', value: 'Chrome-plated metal' },
    ],
    pros: ['Iconic design', 'Quiet — no pump', 'Total control over extraction'],
    cons: ['Steep learning curve', 'Not suited to many drinks in a row', 'Group head gets very hot'],
    idealFor: 'Enthusiasts who enjoy hands-on ritual and classic Italian design.',
    milk: 'manual',
    grinder: false,
    skill: 3,
    officialUrl: 'https://www.lapavoni.com',
    updated: '2026-12-07',
  },
  {
    slug: 'bialetti-moka-express',
    name: 'Bialetti Moka Express',
    brand: 'bialetti',
    category: 'stovetop-moka',
    budget: 'entry',
    photo: 'mokaStill',
    madeIn: 'Italian brand',
    summary: 'The original octagonal moka pot, unchanged in spirit since 1933.',
    overview: [
      'The Moka Express makes strong, aromatic coffee on any gas or electric stove. Fill the base with water, the funnel with ground coffee, and wait for the gurgle.',
      'The classic aluminium pot does not work on induction without an adapter; Bialetti sells induction-ready versions. It comes in sizes from one to many cups — buy the size you will actually fill, since a moka pot works best full.',
    ],
    specs: [
      { label: 'Type', value: 'Stovetop moka pot' },
      { label: 'Material', value: 'Aluminium' },
      { label: 'Heat source', value: 'Gas or electric (induction needs an adapter)' },
      { label: 'Sizes', value: 'From 1 cup upward' },
    ],
    pros: ['Inexpensive and lasts for years', 'No electricity or capsules needed', 'Authentic Italian home coffee'],
    cons: ['Not true espresso', 'Classic version not induction-compatible', 'Hand wash only'],
    idealFor: 'Anyone who wants traditional Italian coffee for the price of a few café visits.',
    milk: 'none',
    grinder: false,
    skill: 1,
    officialUrl: 'https://www.bialetti.com',
    updated: '2026-12-07',
  },
];

export const productsByCategory = (slug: string) => PRODUCTS.filter((p) => p.category === slug);
export const productsByBrand = (slug: string) => PRODUCTS.filter((p) => p.brand === slug);
export const productBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
