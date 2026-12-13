export const brand = {
  name: 'CHHAVI',
  collection: 'The Atelier Collection',
  tagline: 'Leather goods for a life in motion',
  line: 'Full-grain leather, shaped and stitched by hand.',
};

export const nav = ['Collection', 'Atelier', 'Contact'];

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

const media = (file: string) => `${import.meta.env.BASE_URL}media/${file}`;

export const products: Product[] = [
  {
    id: 'atelier-tote',
    index: '01',
    eyebrow: 'The everyday icon',
    name: ['Atelier', 'Tote'],
    material: 'Full-grain Italian calfskin · brushed brass',
    description:
      'A beautifully balanced carryall with a generous interior, hand-painted edges and a softly structured silhouette. Made to move from weekday mornings to the long way home.',
    image: media('atelier-tote.jpg'),
    specs: [
      ['Leather', 'Calfskin'],
      ['Carry', 'Shoulder'],
      ['Width', '38 cm'],
    ],
    price: 42900,
  },
  {
    id: 'town-satchel',
    index: '02',
    eyebrow: 'The city companion',
    name: ['Town', 'Satchel'],
    material: 'Pebbled calfskin · antique brass',
    description:
      'A compact, considered shape with a sculpted flap, secure turn-lock and an adjustable strap. Every detail is made for days when only the essentials will do.',
    image: media('town-satchel.jpg'),
    specs: [
      ['Leather', 'Pebbled calf'],
      ['Carry', 'Crossbody'],
      ['Width', '26 cm'],
    ],
    price: 36500,
  },
  {
    id: 'field-backpack',
    index: '03',
    eyebrow: 'The open-road piece',
    name: ['Field', 'Backpack'],
    material: 'Waxed leather · solid brass',
    description:
      'A relaxed, handsome backpack with a roomy drawstring interior and considered pockets. It develops a one-of-a-kind patina with every place it goes.',
    image: media('field-backpack.jpg'),
    specs: [
      ['Leather', 'Waxed hide'],
      ['Carry', 'Backpack'],
      ['Height', '39 cm'],
    ],
    price: 48900,
  },
];

export const set = {
  name: 'The Carry Set',
  body: 'Three distinct silhouettes, one considered point of view. Full-grain leather and hand-finished brass, made to be carried for years.',
};

export const outro = {
  line1: 'Carry what',
  line2: ['matters', ' most.'] as [string, string],
};

export const footer = {
  email: 'concierge@chhavi.com',
};

export const formatPrice = (price: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(price);
