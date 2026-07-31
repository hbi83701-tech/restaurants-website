export type MenuCategory = 'Starters' | 'Main Course' | 'Desserts' | 'Drinks';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: MenuCategory;
  featured?: boolean;
  signature?: boolean;
}

export const menuItems: MenuItem[] = [
  {
    id: 'oysters',
    name: 'Champagne Oysters',
    description: 'Freshly shucked oysters, champagne mignonette, caviar pearls, micro shiso.',
    price: '$48',
    image: 'https://images.pexels.com/photos/15671371/pexels-photo-15671371.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Starters',
    featured: true,
    signature: true,
  },
  {
    id: 'scallop',
    name: 'Hokkaido Scallop',
    description: 'Seared scallop, cauliflower velouté, brown butter, sea grape, saffron oil.',
    price: '$42',
    image: 'https://images.pexels.com/photos/12107010/pexels-photo-12107010.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Starters',
    featured: true,
  },
  {
    id: 'tartare',
    name: 'Wagyu Tartare',
    description: 'Hand-cut A5 wagyu, smoked yolk emulsion, capers, charred sourdough, truffle.',
    price: '$38',
    image: 'https://images.pexels.com/photos/24289165/pexels-photo-24289165.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Starters',
  },
  {
    id: 'soup',
    name: 'Velvet Lobster Bisque',
    description: 'Slow-simmered lobster bisque, cognac cream, tarragon oil, brioche soldier.',
    price: '$32',
    image: 'https://images.pexels.com/photos/27381535/pexels-photo-27381535.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Starters',
  },
  {
    id: 'duck',
    name: 'Cherry-Glazed Duck',
    description: 'Aged duck breast, cherry gastrique, confit leg, parsnip purée, jus gras.',
    price: '$58',
    image: 'https://images.pexels.com/photos/17237180/pexels-photo-17237180.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Main Course',
    featured: true,
    signature: true,
  },
  {
    id: 'beef',
    name: 'Heritage Beef Tenderloin',
    description: 'Dry-aged tenderloin, smoked bone marrow, pomme purée, red wine reduction.',
    price: '$72',
    image: 'https://images.pexels.com/photos/5491046/pexels-photo-5491046.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Main Course',
    featured: true,
  },
  {
    id: 'fish',
    name: 'Sea Bream Royale',
    description: 'Line-caught sea bream, beurre blanc, sea herbs, citrus pearls, charred leek.',
    price: '$54',
    image: 'https://images.pexels.com/photos/27381531/pexels-photo-27381531.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Main Course',
  },
  {
    id: 'chicken',
    name: 'Black Truffle Poularde',
    description: 'Slow-roasted poularde, black truffle, foie gras stuffing, madeira glaze.',
    price: '$62',
    image: 'https://images.pexels.com/photos/24186393/pexels-photo-24186393.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Main Course',
  },
  {
    id: 'mousse',
    name: 'Dark Chocolate Sphere',
    description: 'Valrhona chocolate sphere, molten salted caramel, gold leaf, cocoa nib.',
    price: '$28',
    image: 'https://images.pexels.com/photos/16544183/pexels-photo-16544183.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Desserts',
    featured: true,
    signature: true,
  },
  {
    id: 'creme',
    name: 'Vanilla Bean Crème Brûlée',
    description: 'Tahitian vanilla custard, caramelized sugar, shortbread, macerated berry.',
    price: '$22',
    image: 'https://images.pexels.com/photos/5471996/pexels-photo-5471996.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Desserts',
    featured: true,
  },
  {
    id: 'banana',
    name: 'Caramelized Banana',
    description: 'Caramelized banana, chocolate crisps, rum caramel, toasted hazelnut.',
    price: '$24',
    image: 'https://images.pexels.com/photos/28438607/pexels-photo-28438607.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Desserts',
  },
  {
    id: 'honeycomb',
    name: 'Honeycomb & Cream',
    description: 'Wildflower honeycomb, crème fraîche, lavender tuile, candied violet.',
    price: '$20',
    image: 'https://images.pexels.com/photos/35708376/pexels-photo-35708376.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Desserts',
  },
  {
    id: 'martini',
    name: 'Aurelia Signature Martini',
    description: 'Botanical gin, dry vermouth, saffron essence, gold-flaked olive.',
    price: '$24',
    image: 'https://images.pexels.com/photos/15750737/pexels-photo-15750737.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Drinks',
    featured: true,
    signature: true,
  },
  {
    id: 'smoke',
    name: 'Smoked Old Fashioned',
    description: 'Bourbon, demerara, smoked under applewood, orange bitters, branded ice.',
    price: '$22',
    image: 'https://images.pexels.com/photos/36189461/pexels-photo-36189461.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Drinks',
    featured: true,
  },
  {
    id: 'citrus',
    name: 'Citrus Royale',
    description: 'Champagne, blood orange, elderflower, rosemary, edible gold dust.',
    price: '$26',
    image: 'https://images.pexels.com/photos/26951881/pexels-photo-26951881.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Drinks',
  },
  {
    id: 'twist',
    name: 'Amber Negroni',
    description: 'Italian bitter, sweet vermouth, gin, flamed orange peel, single ice.',
    price: '$23',
    image: 'https://images.pexels.com/photos/30133523/pexels-photo-30133523.jpeg?auto=compress&cs=tinysrgb&w=940',
    category: 'Drinks',
  },
];

export const galleryImages = [
  { src: 'https://images.pexels.com/photos/34723813/pexels-photo-34723813.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Atmospheric restaurant table setting', span: 'tall' },
  { src: 'https://images.pexels.com/photos/1327393/pexels-photo-1327393.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Gourmet plated meal', span: 'normal' },
  { src: 'https://images.pexels.com/photos/20184685/pexels-photo-20184685.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Luxurious restaurant interior', span: 'normal' },
  { src: 'https://images.pexels.com/photos/20802711/pexels-photo-20802711.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Seafood in orange sauce', span: 'tall' },
  { src: 'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Candlelit restaurant table', span: 'normal' },
  { src: 'https://images.pexels.com/photos/24246118/pexels-photo-24246118.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Plated gourmet dish on green sauce', span: 'normal' },
  { src: 'https://images.pexels.com/photos/12181763/pexels-photo-12181763.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Wine setting with warm lighting', span: 'tall' },
  { src: 'https://images.pexels.com/photos/6327536/pexels-photo-6327536.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Gourmet dish on marble table', span: 'normal' },
  { src: 'https://images.pexels.com/photos/24186395/pexels-photo-24186395.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Fine dining chicken presentation', span: 'normal' },
  { src: 'https://images.pexels.com/photos/15113069/pexels-photo-15113069.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Elegant restaurant with armchairs', span: 'tall' },
  { src: 'https://images.pexels.com/photos/8194817/pexels-photo-8194817.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Close-up gourmet plated dish', span: 'normal' },
  { src: 'https://images.pexels.com/photos/3167309/pexels-photo-3167309.jpeg?auto=compress&cs=tinysrgb&w=940', alt: 'Gourmet dish with vegetables and sauce', span: 'normal' },
];

export interface Testimonial {
  name: string;
  role: string;
  image: string;
  rating: number;
  quote: string;
}

export const testimonials: Testimonial[] = [
  {
    name: 'Isabella Laurent',
    role: 'Food Critic, Le Monde',
    image: 'https://images.pexels.com/photos/16869444/pexels-photo-16869444.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    quote: 'Aurelia is not merely a restaurant — it is a theatre of the senses. Every plate arrives like a curtain rising on a masterpiece. The most transcendent evening I have spent in years.',
  },
  {
    name: 'James Whitmore',
    role: 'Michelin Inspector',
    image: 'https://images.pexels.com/photos/6102841/pexels-photo-6102841.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    quote: 'Precision without pretension. The chef\'s tasting menu is a study in restraint and audacity, each course more confident than the last. Three stars feel inevitable.',
  },
  {
    name: 'Sophia Chen',
    role: 'Travel Editor, Condé Nast',
    image: 'https://images.pexels.com/photos/14950779/pexels-photo-14950779.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    quote: 'I have dined in the world\'s most celebrated rooms. Aurelia belongs among them. The ambience, the service, the quiet confidence of the kitchen — flawless.',
  },
  {
    name: 'Marcus Bellini',
    role: 'Sommelier of the Year',
    image: 'https://images.pexels.com/photos/35490803/pexels-photo-35490803.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    quote: 'The cellar alone is worth the journey. Pairings are composed with the same care as the cuisine — a rare harmony between glass and plate. Sublime.',
  },
  {
    name: 'Amara Okafor',
    role: 'Lifestyle Director, Vogue',
    image: 'https://images.pexels.com/photos/35681211/pexels-photo-35681211.jpeg?auto=compress&cs=tinysrgb&w=400',
    rating: 5,
    quote: 'From the moment the doors part, you are transported. Aurelia understands that luxury is not excess — it is intention. The most beautiful room in the city.',
  },
];

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

export const chefTimeline: TimelineEvent[] = [
  { year: '2003', title: 'Culinary Beginnings', description: 'Trained at Le Cordon Bleu, Paris. Apprenticed under three-star Chef Antoine Mercier at Le Grand Véfour.' },
  { year: '2008', title: 'Rising Star', description: 'Appointed Head Chef at Maison Lumière, Lyon. Awarded first Michelin star within eighteen months.' },
  { year: '2013', title: 'International Acclaim', description: 'Relocated to Tokyo to lead Sakura Noir. Earned two Michelin stars and the Asia\'s 50 Best "Chef\'s Choice" award.' },
  { year: '2018', title: 'The Aurelia Vision', description: 'Returned home to found Aurelia — a singular expression of modern fine dining rooted in seasonal purity.' },
  { year: '2021', title: 'Three-Star Recognition', description: 'Aurelia awarded three Michelin stars. Named among the World\'s 50 Best Restaurants.' },
  { year: '2024', title: 'A Living Legacy', description: 'Inducted into the Relais & Châteaux Grand Chefs circle. Aurelia remains a destination for the world\'s most discerning tables.' },
];

export const chefAwards = [
  { title: 'Three Michelin Stars', org: 'Michelin Guide', year: '2021–2024' },
  { title: 'Chef of the Year', org: 'World\'s 50 Best', year: '2022' },
  { title: 'Restaurant of the Year', org: 'Gault & Millau', year: '2023' },
  { title: 'Grand Chef', org: 'Relais & Châteaux', year: '2024' },
];

export const stats = [
  { value: 15, suffix: '+', label: 'Years of Mastery' },
  { value: 3, suffix: '', label: 'Michelin Stars' },
  { value: 42, suffix: '', label: 'Signature Dishes' },
  { value: 98000, suffix: '+', label: 'Guests Served' },
];

export const heroImage = 'https://images.pexels.com/photos/34723813/pexels-photo-34723813.jpeg?auto=compress&cs=tinysrgb&w=1920';
export const aboutImage = 'https://images.pexels.com/photos/20184685/pexels-photo-20184685.jpeg?auto=compress&cs=tinysrgb&w=1200';
export const chefImage = 'https://images.pexels.com/photos/32224391/pexels-photo-32224391.jpeg?auto=compress&cs=tinysrgb&w=900';
export const reservationBg = 'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=1920';
