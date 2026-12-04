export type ProductUniverse = 'Anime' | 'Gaming' | 'Movies & TV' | 'Internet Culture';

export type Product = {
  id: string;
  name: string;
  drop: string;
  series: string;
  category: string;
  universe: ProductUniverse;
  price: number;
  priceLabel: string;
  colorLabel: string;
  image: string;
  gallery: { front: string; back: string; fabric: string };
  lore: string;
  marketplaces: { amazon: string; flipkart: string };
};

const asset = (name: string) => `/assets/${encodeURIComponent(name).replace(/%2F/g, '/')}`;
const marketplaceSearch = (marketplace: 'amazon' | 'flipkart', query: string) => {
  const encoded = encodeURIComponent(query);
  return marketplace === 'amazon'
    ? `https://www.amazon.in/s?k=${encoded}`
    : `https://www.flipkart.com/search?q=${encoded}`;
};

export const universes: { name: ProductUniverse; index: string; descriptor: string }[] = [
  { name: 'Anime', index: '01', descriptor: 'Stories that became part of us.' },
  { name: 'Gaming', index: '02', descriptor: 'For the ones who never stopped playing.' },
  { name: 'Movies & TV', index: '03', descriptor: 'Frames, characters and worlds that stay.' },
  { name: 'Internet Culture', index: '04', descriptor: 'Online-born. Offline expression.' },
];

export const collections = [
  {
    number: '01',
    title: 'ANIME, REIMAGINED',
    description: 'Stories that became a part of us.',
    tag: 'THE WORLDS WE LOVE',
    image: asset('UNIPARC Tsukumogami Shirt Showcase.png'),
    tone: 'sand',
    universe: 'Anime' as ProductUniverse,
  },
  {
    number: '02',
    title: 'PLAY DIFFERENT',
    description: 'For the ones who never stopped playing.',
    tag: 'PLAYER CULTURE',
    image: asset('Chill Graphic Tee Portrait.png'),
    tone: 'blue',
    universe: 'Gaming' as ProductUniverse,
  },
  {
    number: '03',
    title: 'SCREEN TO STREET',
    description: 'The stories that never leave the screen.',
    tag: 'MOVIES & TV',
    image: asset('Thoughtful Portrait on Historic Steps.png'),
    tone: 'rose',
    universe: 'Movies & TV' as ProductUniverse,
  },
  {
    number: '04',
    title: 'CULTURE, UNFILTERED',
    description: 'Internet culture. Offline expression.',
    tag: 'INTERNET MADE US',
    image: asset('Sofi in a UNIPARC Tee.png'),
    tone: 'acid',
    universe: 'Internet Culture' as ProductUniverse,
  },
];

const gorgonImage = asset('UNIPARC Tsukumogami Shirt Showcase.png');
const hellboyImage = asset('Chill Graphic Tee Portrait.png');
const seriousImage = asset('Sofi in a UNIPARC Tee.png');
const fabricImage = asset('Thoughtful Portrait on Historic Steps.png');

const createMarketplaces = (dropName: string) => {
  const query = `UNIPARC ${dropName} oversized 250 GSM graphic t-shirt`;
  return {
    amazon: marketplaceSearch('amazon', query),
    flipkart: marketplaceSearch('flipkart', query),
  };
};

export const featuredProducts: Product[] = [
  {
    id: 'gorgon-001',
    name: 'GORGON',
    drop: '001',
    series: 'CULTURE SERIES',
    category: 'CULTURE SERIES · HEAVYWEIGHT TEE',
    universe: 'Movies & TV',
    price: 1299,
    priceLabel: '₹1,299',
    colorLabel: 'CREAM / SAND',
    image: gorgonImage,
    gallery: { front: gorgonImage, back: gorgonImage, fabric: fabricImage },
    lore: 'A culture-series drop built around the stories, symbols and obsessions that shape identity. GORGON / 001 is designed to feel like a personal reference—not a uniform.',
    marketplaces: createMarketplaces('GORGON 001'),
  },
  {
    id: 'hellboy-002',
    name: 'HELLBOY',
    drop: '002',
    series: 'ANIME / POP-CULTURE SERIES',
    category: 'ANIME / POP-CULTURE · HEAVYWEIGHT TEE',
    universe: 'Anime',
    price: 1299,
    priceLabel: '₹1,299',
    colorLabel: 'OBSIDIAN BLACK',
    image: hellboyImage,
    gallery: { front: hellboyImage, back: hellboyImage, fabric: fabricImage },
    lore: 'A tribute to the larger-than-life worlds and anti-hero energy that stay with us long after the screen goes dark. HELLBOY / 002 brings pop-culture attitude into everyday wear.',
    marketplaces: createMarketplaces('HELLBOY 002'),
  },
  {
    id: 'serious-003',
    name: 'SERIOUS',
    drop: '003',
    series: 'INTERNET CULTURE SERIES',
    category: 'INTERNET CULTURE · HEAVYWEIGHT TEE',
    universe: 'Internet Culture',
    price: 1299,
    priceLabel: '₹1,299',
    colorLabel: 'RUST BROWN',
    image: seriousImage,
    gallery: { front: seriousImage, back: seriousImage, fabric: fabricImage },
    lore: 'For a generation that can turn a passing joke into a shared language. SERIOUS / 003 captures the absurd, self-aware side of internet culture—without needing a caption.',
    marketplaces: createMarketplaces('SERIOUS 003'),
  },
];

export const productColors = [
  { name: 'Cream / Sand', hex: '#E8D19B', id: 'cream' },
  { name: 'Obsidian Black', hex: '#171717', id: 'black' },
  { name: 'Rust Brown', hex: '#95613D', id: 'brown' },
];

export const lensImages = {
  distance: asset('Sofi in a UNIPARC Tee.png'),
  close: gorgonImage,
};
