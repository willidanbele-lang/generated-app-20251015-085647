import type { Product, Brand, Category } from './types';
export const PRODUCTS: Product[] = [
  {
    id: 'prod_1',
    name: 'Barista Express Espresso Machine',
    brand: 'Breville',
    category: 'Coffee & Tea',
    price: 749.99,
    imageUrl: 'https://placehold.co/800x600/a0a0a0/333333?text=Espresso+Machine',
    rating: 4.8,
    reviewCount: 2345,
    colors: ['#A0A0A0', '#333333'], // Silver, Black
    description: 'Create great-tasting espresso in less than a minute. The Barista Express allows you to grind the beans right before extraction.'
  },
  {
    id: 'prod_2',
    name: 'Artisan Series 5-Quart Stand Mixer',
    brand: 'KitchenAid',
    category: 'Kitchen',
    price: 429.99,
    imageUrl: 'https://placehold.co/800x600/ff0000/ffffff?text=Stand+Mixer',
    rating: 4.9,
    reviewCount: 5876,
    colors: ['#FF0000', '#FFFFFF', '#0000FF'], // Red, White, Blue
    description: 'The iconic stand mixer with 10 speeds to gently knead, thoroughly mix and whip ingredients for a wide variety of recipes.'
  },
  {
    id: 'prod_3',
    name: 'V11 Torque Drive Cordless Vacuum',
    brand: 'Dyson',
    category: 'Cleaning',
    price: 699.99,
    imageUrl: 'https://placehold.co/800x600/800080/ffffff?text=Cordless+Vacuum',
    rating: 4.7,
    reviewCount: 1987,
    colors: ['#800080', '#A0A0A0'], // Purple, Silver
    description: 'Intelligently optimizes suction and run time. Deep cleans everywhere with twice the suction of any cord-free vacuum.'
  },
  {
    id: 'prod_4',
    name: 'VertuoPlus Coffee and Espresso Maker',
    brand: 'Nespresso',
    category: 'Coffee & Tea',
    price: 199.00,
    imageUrl: 'https://placehold.co/800x600/333333/eaeaea?text=Nespresso',
    rating: 4.6,
    reviewCount: 3122,
    colors: ['#333333', '#EAEAEA'], // Black, Light Grey
    description: 'Nespresso\'s Centrifusion technology uses barcodes to deliver the best in-cup results including the perfect crema for large coffee cup sizes.'
  },
  {
    id: 'prod_5',
    name: 'Premium Airfryer XXL',
    brand: 'Philips',
    category: 'Kitchen',
    price: 349.95,
    imageUrl: 'https://placehold.co/800x600/000000/ffffff?text=Airfryer',
    rating: 4.8,
    reviewCount: 1543,
    colors: ['#000000'], // Black
    description: 'The healthiest way to fry. With little to no added oil, you can fry your favorite foods. It\'s the only air fryer with fat removal technology.'
  },
  {
    id: 'prod_6',
    name: 'Navigator Lift-Away Professional Vacuum',
    brand: 'Shark',
    category: 'Cleaning',
    price: 199.99,
    imageUrl: 'https://placehold.co/800x600/0000ff/a0a0a0?text=Shark+Vacuum',
    rating: 4.5,
    reviewCount: 4321,
    colors: ['#0000FF', '#A0A0A0'], // Blue, Silver
    description: 'A lightweight 2-in-1 Lift-Away upright vacuum with a detachable pod for portable cleaning power. With a completely sealed system and HEPA filter.'
  },
  {
    id: 'prod_7',
    name: 'Sonicare DiamondClean Smart Toothbrush',
    brand: 'Philips',
    category: 'Personal Care',
    price: 269.99,
    imageUrl: 'https://placehold.co/800x600/ffffff/333333?text=Toothbrush',
    rating: 4.9,
    reviewCount: 2890,
    colors: ['#FFFFFF', '#FFC0CB', '#000000'], // White, Pink, Black
    description: 'Removes up to 10x more plaque and improves gum health up to 7x in just 2 weeks. With smart sensors and personalized coaching.'
  },
  {
    id: 'prod_8',
    name: 'Pro Line Electric Kettle',
    brand: 'KitchenAid',
    category: 'Coffee & Tea',
    price: 199.99,
    imageUrl: 'https://placehold.co/800x600/a0a0a0/ff0000?text=Kettle',
    rating: 4.7,
    reviewCount: 987,
    colors: ['#A0A0A0', '#FF0000'], // Silver, Red
    description: 'Dual wall insulation keeps water hotter, longer, while the outside remains cool to the touch. Adjustable temperature control.'
  },
  {
    id: 'prod_9',
    name: 'Smart Oven Air Fryer Pro',
    brand: 'Breville',
    category: 'Kitchen',
    price: 499.95,
    imageUrl: 'https://placehold.co/800x600/a0a0a0/333333?text=Smart+Oven',
    rating: 4.8,
    reviewCount: 1876,
    colors: ['#A0A0A0'], // Brushed Stainless Steel
    description: 'The versatile Smart Oven Air Fryer Pro with 13 cooking functions. It can roast, air fry and dehydrate. Create delicious, healthy meals.'
  },
  {
    id: 'prod_10',
    name: 'Supersonic Hair Dryer',
    brand: 'Dyson',
    category: 'Personal Care',
    price: 429.99,
    imageUrl: 'https://placehold.co/800x600/ff69b4/ffffff?text=Hair+Dryer',
    rating: 4.8,
    reviewCount: 3012,
    colors: ['#FF69B4', '#A0A0A0'], // Fuchsia, Silver
    description: 'Engineered for different hair types. The Dyson Supersonic hair dryer is fast drying and has intelligent heat control to protect against extreme heat damage.'
  },
  {
    id: 'prod_11',
    name: 'Wandvac Cordless Handheld Vacuum',
    brand: 'Shark',
    category: 'Cleaning',
    price: 129.99,
    imageUrl: 'https://placehold.co/800x600/333333/ffffff?text=Wandvac',
    rating: 4.6,
    reviewCount: 2543,
    colors: ['#333333', '#800080'], // Black, Purple
    description: 'Ultra-lightweight and powerful cordless handheld vacuum. Perfect for quick cleanups in your home, car, or office.'
  },
  {
    id: 'prod_12',
    name: 'Creatista Plus Espresso Machine',
    brand: 'Nespresso',
    category: 'Coffee & Tea',
    price: 649.95,
    imageUrl: 'https://placehold.co/800x600/a0a0a0/333333?text=Creatista+Plus',
    rating: 4.9,
    reviewCount: 1123,
    colors: ['#A0A0A0'], // Stainless Steel
    description: 'Enjoy café-quality micro-foam milk. With a fully-automatic steam wand, you can now create perfectly textured milk set to your preferred temperature.'
  }
];
export const CATEGORIES: Category[] = ['Kitchen', 'Cleaning', 'Personal Care', 'Coffee & Tea'];
export const BRANDS: Brand[] = ['Breville', 'KitchenAid', 'Dyson', 'Nespresso', 'Philips', 'Shark'];
export const COLORS = [
  { name: 'Silver', hex: '#A0A0A0' },
  { name: 'Black', hex: '#333333' },
  { name: 'Red', hex: '#FF0000' },
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Blue', hex: '#0000FF' },
  { name: 'Purple', hex: '#800080' },
  { name: 'Light Grey', hex: '#EAEAEA' },
  { name: 'Pink', hex: '#FFC0CB' },
  { name: 'Fuchsia', hex: '#FF69B4' },
];