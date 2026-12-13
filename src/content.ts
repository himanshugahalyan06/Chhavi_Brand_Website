/**
 * All copy lives here. [BRAND] is a premium bag house — handbags, totes and
 * backpacks in full-grain Italian leather. Pieces, prices and specs are
 * placeholder content; replace them before you ship.
 */

export const brand = {
  name: '[BRAND]',
  collection: '[COLLECTION NAME]',
  tagline: 'Premium leather bags, hand-finished.',
};

export const nav = ['Collections', 'Atelier', 'The Collection', 'Journal'];

export const hero = {
  // Headline lines: roman parts render as capitals, italic parts stay lower-case.
  headline: [
    [{t: 'Crafted', i: true}, {t: ' in'}],
    [{t: 'full-grain leather.'}],
    [{t: 'Carried '}, {t: 'after', i: true}, {t: ' dark.'}],
  ],
  line: 'Handbags, totes and backpacks from our leather workshop.',
};

export type Product = {
  id: string;
  index: string;
  eyebrow: string;
  name: [string, string];
  material: string;
  description: string;
  image: string;
  specs: [label: string, value: string][];
  price: number;
};

const media = (f: string) => `${import.meta.env.BASE_URL}media/${f}`;

export const products: Product[] = [
  {
    id: 'atelier-tote',
    index: '01',
    eyebrow: 'Handbag',
    name: ['The Atelier', 'Tote'],
    material: 'Full-grain Italian leather',
    description:
      'A structured tote cut from a single hide, vegetable-tanned and hand-stitched at our workshop. Interior slip pocket and brass feet.',
    image: media('bag-01.webp'),
    specs: [['Dimensions', '36 × 30 × 14 cm'], ['Material', 'Full-grain Italian leather'], ['Hardware', 'Solid brass']],
    price: 42000,
  },
  {
    id: 'town-satchel',
    index: '02',
    eyebrow: 'Handbag',
    name: ['The Town', 'Satchel'],
    material: 'Full-grain Italian leather',
    description:
      'Compact satchel with a turn-lock clasp, adjustable shoulder strap and a lined interior made for daily carry.',
    image: media('bag-02.webp'),
    specs: [['Dimensions', '28 × 22 × 12 cm'], ['Material', 'Full-grain Italian leather'], ['Hardware', 'Turn-lock brass']],
    price: 38000,
  },
  {
    id: 'field-backpack',
    index: '03',
    eyebrow: 'Backpack',
    name: ['The Field', 'Backpack'],
    material: 'Full-grain Italian leather',
    description:
      'Roll-top backpack with leather drawstring, padded laptop compartment and reinforced base for travel.',
    image: media('bag-03.webp'),
    specs: [['Dimensions', '34 × 26 × 13 cm'], ['Material', 'Full-grain Italian leather'], ['Capacity', '14 L']],
    price: 46000,
  },
];

export const outro = {
  line1: 'Three bags.',
  line2: ['One ', 'atelier.'],
};

export const closing = {
  eyebrow: 'The complete set',
  title: ['Take the whole', 'collection'],
  body: 'Handbag, satchel and backpack, cut from hides of the same tannage so their tone matches under any light. Delivered in one case, hand-finished in our atelier.',
  setNote: 'Set of three',
};

export const footer = {
  columns: [
    ['Shop', ['Handbags', 'Totes', 'Backpacks', 'shop.']],
    ['House', ['About', 'Care', 'Shipping & Returns', 'talk.']],
  ] as [string, string[]][],
  concept: '[BRAND] is a premium bag house. Prices in INR. Imagery is illustrative until your own film and photography are added.',
};

export const formatPrice = (n: number) =>
  new Intl.NumberFormat('en-IN', {style: 'currency', currency: 'INR', maximumFractionDigits: 0}).format(n);