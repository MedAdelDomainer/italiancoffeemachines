/**
 * Central configuration — edit this file to switch features on.
 * Every value left empty is simply hidden on the site (no broken links).
 */
export const SITE = {
  name: 'Italian Coffee Machines',
  domain: 'italiancoffeemachines.com',
  url: 'https://italiancoffeemachines.com',
  tagline: 'Independent guides to Italian espresso machines, for home and for business.',
  email: 'contact@italiancoffeemachines.com',
  locale: 'en_US',
  founded: '2026',

  /** Web3Forms access key (https://web3forms.com) — used by contact, quote and newsletter forms. */
  web3formsKey: 'e83f1f45-9128-4a4e-9025-76dbe29ef0c1',

  /** Cloudflare Web Analytics token (leave empty to disable). */
  cloudflareAnalyticsToken: '77776c73d78d413fa95276374a9fd7a6',

  /** Google Search Console HTML-tag verification code (content="..." value only). */
  googleSiteVerification: '',
};

/**
 * Affiliate programs. Fill in once each program approves you.
 * - Amazon: put your tracking ID (e.g. "yourtag-20"); product pages use the ASIN stored in products.ts.
 * - Other retailers: paste the tracking deep link for each product in products.ts (retailerLinks),
 *   then set `enabled: true` here.
 */
export const AFFILIATES = {
  amazon: {
    enabled: false,
    tag: '', // e.g. "italiancoffee-20"
    store: 'https://www.amazon.com',
    label: 'Check price on Amazon',
  },
  retailers: {
    seattlecoffeegear: { enabled: false, name: 'Seattle Coffee Gear' },
    firstincoffee: { enabled: false, name: '1st in Coffee' },
    wholelattelove: { enabled: false, name: 'Whole Latte Love' },
    procoffeegear: { enabled: false, name: 'Pro Coffee Gear' },
    delonghi: { enabled: false, name: "De'Longhi" },
    lavazza: { enabled: false, name: 'Lavazza' },
    illy: { enabled: false, name: 'illy' },
  } as Record<string, { enabled: boolean; name: string }>,
};

export const NAV = [
  { href: '/home-espresso-machines/', label: 'Home machines' },
  { href: '/commercial/', label: 'Commercial' },
  { href: '/guides/', label: 'Guides' },
  { href: '/brands/', label: 'Brands' },
  { href: '/tools/machine-finder/', label: 'Machine finder' },
];
