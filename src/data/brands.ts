export interface Brand {
  slug: string;
  name: string;
  origin: string; // city / region
  founded: string;
  website: string;
  segments: ('home' | 'commercial' | 'coffee')[];
  summary: string; // one line
  story: string[]; // paragraphs
  knownFor: string[];
}

export const BRANDS: Brand[] = [
  {
    slug: 'delonghi',
    name: "De'Longhi",
    origin: 'Treviso, Veneto',
    founded: '1902 (family workshop); brand launched 1974',
    website: 'https://www.delonghi.com',
    segments: ['home'],
    summary: 'The best-selling Italian name in home coffee, from compact pump machines to bean-to-cup automatics.',
    story: [
      "De'Longhi grew from a small family workshop in Treviso into one of the world's largest makers of household appliances. The brand name itself appeared in 1974, first on portable electric radiators, before coffee machines became the heart of the business.",
      "Today the range covers almost every way of making coffee at home: slim thermoblock pump machines like the Dedica, the La Specialista line with built-in grinders, and fully automatic bean-to-cup machines such as the Magnifica, Dinamica, Eletta and PrimaDonna families.",
      "For most first-time buyers who want an Italian machine that is easy to find, easy to service and reasonably priced, De'Longhi is the natural starting point.",
    ],
    knownFor: ['Dedica compact pump machines', 'La Specialista machines with grinder', 'Magnifica and PrimaDonna bean-to-cup automatics'],
  },
  {
    slug: 'gaggia',
    name: 'Gaggia',
    origin: 'Milan, Lombardy',
    founded: '1947 (patent 1938)',
    website: 'https://www.gaggia.com',
    segments: ['home', 'commercial'],
    summary: 'The Milanese house credited with the lever espresso that gave us crema.',
    story: [
      "Achille Gaggia patented a piston system in 1938 that forced water through coffee at far higher pressure than the steam machines of the time. The result was a new kind of drink topped with a golden foam — crema — and the start of espresso as we know it today.",
      "Gaggia founded his company in 1947 and its lever machines spread through Italian bars after the war. The brand still makes both commercial and home machines.",
      "At home, Gaggia is best known for the Classic: a simple, sturdy single-boiler machine with a commercial-size 58 mm portafilter, loved by beginners and tinkerers alike.",
    ],
    knownFor: ['The Gaggia Classic', 'Inventing the high-pressure lever espresso', 'Bean-to-cup machines'],
  },
  {
    slug: 'rancilio',
    name: 'Rancilio',
    origin: 'Parabiago, near Milan',
    founded: '1927',
    website: 'https://www.ranciliogroup.com',
    segments: ['home', 'commercial'],
    summary: 'Almost a century of bar machines, and the home espresso icon Miss Silvia.',
    story: [
      'Roberto Rancilio built his first bar machine, La Regina, in his Parabiago workshop in 1927. The company has made professional espresso machines ever since and remains based in the same town just outside Milan.',
      'Home baristas know Rancilio for the Silvia, a compact single-boiler machine built with commercial-grade parts and famously long-lived. Café owners know the professional Classe and Specialty lines.',
    ],
    knownFor: ['Rancilio Silvia', 'Classe commercial machines', 'Durable, repairable build'],
  },
  {
    slug: 'lelit',
    name: 'Lelit',
    origin: 'Castegnato, Brescia',
    founded: '1980s',
    website: 'https://www.lelit.com',
    segments: ['home'],
    summary: 'Prosumer machines packed with features for their price, built near Brescia.',
    story: [
      'Lelit began in the 1980s making steam generators for ironing. That experience with boilers and steam carried over naturally to espresso, and the company now builds some of the most feature-rich prosumer machines on the market.',
      "Models like the Mara X and the dual-boiler Bianca put temperature control and flow profiling within reach of home baristas. Lelit became part of Australia's Breville Group in 2022, with production staying near Brescia.",
    ],
    knownFor: ['Lelit Bianca with flow control', 'Mara X heat-exchanger machine', 'PID temperature control'],
  },
  {
    slug: 'rocket-espresso',
    name: 'Rocket Espresso',
    origin: 'Milan, Lombardy',
    founded: '2007',
    website: 'https://rocket-espresso.com',
    segments: ['home', 'commercial'],
    summary: 'Hand-built E61 machines from Milan with unmistakable polished steel looks.',
    story: [
      'Rocket Espresso was established in Milan in 2007 and assembles its machines by hand in the city — the company calls it the "fatto a mano" method.',
      'Its home range centres on the classic E61 group head: the compact Appartamento, the Giotto and Mozzafiato heat-exchanger machines, and dual-boiler models for those who want more control. Rocket also builds commercial machines.',
    ],
    knownFor: ['Rocket Appartamento', 'Giotto and Mozzafiato', 'Hand assembly in Milan'],
  },
  {
    slug: 'la-marzocco',
    name: 'La Marzocco',
    origin: 'Florence, Tuscany',
    founded: '1927',
    website: 'https://lamarzocco.com',
    segments: ['home', 'commercial'],
    summary: 'The Florentine maker behind many of the world’s specialty café machines.',
    story: [
      'La Marzocco was founded in Florence in 1927 and became a reference for professional espresso machines. Its GS, launched in 1970, popularised the dual-boiler design that gives baristas separate control of brewing and steaming.',
      'For years La Marzocco machines were found almost exclusively in cafés. The Linea Mini and, more recently, the compact Linea Micra brought the same engineering to home kitchens — at a premium price.',
    ],
    knownFor: ['Linea PB and Strada café machines', 'Linea Mini and Linea Micra for home', 'Dual-boiler design'],
  },
  {
    slug: 'la-pavoni',
    name: 'La Pavoni',
    origin: 'Milan, Lombardy',
    founded: '1905',
    website: 'https://www.lapavoni.com',
    segments: ['home', 'commercial'],
    summary: 'Makers of the first commercial espresso machine, and of the home lever classic Europiccola.',
    story: [
      "Desiderio Pavoni bought Luigi Bezzera's espresso patent and in 1905 began producing the Ideale in Milan, widely regarded as the first espresso machine made for commercial sale.",
      'At home, La Pavoni is synonymous with its manual lever machines — the Europiccola and Professional — whose chrome and brass silhouettes have barely changed in decades. They reward practice with a fully hands-on espresso.',
    ],
    knownFor: ['Europiccola lever machine', 'The 1905 Ideale', 'Chrome and brass design'],
  },
  {
    slug: 'bezzera',
    name: 'Bezzera',
    origin: 'Milan area, Lombardy',
    founded: '1901 (patent)',
    website: 'https://www.bezzera.it',
    segments: ['home', 'commercial'],
    summary: 'The name on the patent that started the espresso machine story.',
    story: [
      "In 1901 Luigi Bezzera patented a machine that brewed coffee quickly, cup by cup, using steam pressure — the ancestor of every espresso machine. The patent was later bought by Pavoni, but the Bezzera name lives on.",
      'Bezzera still builds home and professional machines, including compact single-boiler models and E61-style prosumer machines.',
    ],
    knownFor: ['The 1901 espresso patent', 'Compact home machines', 'Professional bar machines'],
  },
  {
    slug: 'faema',
    name: 'Faema',
    origin: 'Milan, Lombardy',
    founded: '1945',
    website: 'https://www.faema.com',
    segments: ['commercial'],
    summary: 'Creators of the E61 group head, the design still copied across the industry.',
    story: [
      "Faema's E61, introduced in 1961, combined an electric pump, a heat exchanger and a thermosiphon-heated group head. It made espresso more consistent and easier to produce, and its group design is still used today by many manufacturers of home and café machines.",
      'Faema remains a commercial brand, part of the Cimbali group, focused on machines for bars and cafés.',
    ],
    knownFor: ['The E61 group head', 'Commercial bar machines'],
  },
  {
    slug: 'nuova-simonelli',
    name: 'Nuova Simonelli',
    origin: 'Marche region',
    founded: '1936',
    website: 'https://www.nuovasimonelli.it',
    segments: ['commercial'],
    summary: 'Commercial machines built for busy cafés, with a focus on consistency and ease of training.',
    story: [
      'Founded in 1936, Nuova Simonelli builds professional espresso machines and grinders, with features aimed at consistency and shorter barista training — useful when staff change often.',
      "The Simonelli Group also owns Victoria Arduino, whose machines are well known in specialty coffee competitions.",
    ],
    knownFor: ['Appia and Aurelia café machines', 'Victoria Arduino (same group)'],
  },
  {
    slug: 'bialetti',
    name: 'Bialetti',
    origin: 'Omegna, Piedmont',
    founded: '1919 (Moka Express 1933)',
    website: 'https://www.bialetti.com',
    segments: ['home'],
    summary: 'The Moka Express — the octagonal stovetop pot found in most Italian kitchens.',
    story: [
      "Alfonso Bialetti's Moka Express of 1933 brought strong, espresso-style coffee into Italian homes without any machine at all. Its eight-sided aluminium body and the little mustachioed man on the side are recognised worldwide.",
      'Bialetti still makes the Moka Express in many sizes, alongside induction-ready versions, the Brikka with its pressure valve, and capsule machines.',
    ],
    knownFor: ['Moka Express', 'Brikka', 'Stovetop coffee makers'],
  },
  {
    slug: 'lavazza',
    name: 'Lavazza',
    origin: 'Turin, Piedmont',
    founded: '1895',
    website: 'https://www.lavazza.com',
    segments: ['coffee', 'home', 'commercial'],
    summary: 'The Turin roaster, family owned for four generations, with its own capsule machines.',
    story: [
      'Established in Turin in 1895, Lavazza is one of the best-known Italian coffee roasters. Its beans and blends are a natural match for any espresso machine.',
      'Lavazza also sells capsule machines for its A Modo Mio system, and works with offices and hospitality businesses through its professional division.',
    ],
    knownFor: ['Espresso blends', 'A Modo Mio capsule machines', 'Office coffee solutions'],
  },
  {
    slug: 'illy',
    name: 'illy',
    origin: 'Trieste, Friuli Venezia Giulia',
    founded: '1933',
    website: 'https://www.illy.com',
    segments: ['coffee', 'home'],
    summary: 'The Trieste roaster known for a single, consistent Arabica blend and its capsule machines.',
    story: [
      'Founded in Trieste in 1933 by Francesco Illy, illycaffè is still a family business. Its signature is one blend of Arabica coffees, roasted for consistency wherever you drink it.',
      'illy also sells home capsule machines for its own capsule system, designed to work with its coffee.',
    ],
    knownFor: ['Single Arabica blend', 'Capsule machines', 'Classic red-logo tins'],
  },
];

export const brandBySlug = (slug: string) => BRANDS.find((b) => b.slug === slug);
