import type { Category, CategoryTheme, Product } from '@/types';
import redFlowers from '@/assets/red-flower-collection.webp';
import blueFlowers from '@/assets/blue-flower-collection.webp';
import blushFlowers from '@/assets/blush-flower-collection.webp';
import ivoryFlowers from '@/assets/ivory-flower-collection.webp';

export const categoryCoverImages: Record<CategoryTheme, string> = {
  red: redFlowers,
  blue: blueFlowers,
  blush: blushFlowers,
  ivory: ivoryFlowers,
};

export const defaultCategories: Category[] = [
  { id: 'bouquets', name: 'Bouquets', theme: 'blush' },
  { id: 'box-arrangements', name: 'Box Arrangements', theme: 'ivory' },
  { id: 'wedding', name: 'Wedding', theme: 'blush' },
  { id: 'special-occasions', name: 'Special Occasions', theme: 'blue' },
  { id: 'red-flowers', name: 'Red Flowers', theme: 'red' },
  { id: 'blue-flowers', name: 'Blue Flowers', theme: 'blue' },
  { id: 'blush-flowers', name: 'Blush Flowers', theme: 'blush' },
  { id: 'ivory-flowers', name: 'Ivory Flowers', theme: 'ivory' },
];

export const defaultProducts: Product[] = [
  {
    id: '1',
    name: 'Blush Peony Romance',
    description: 'A stunning arrangement of blush pink peonies and garden roses, hand-wrapped in premium silk ribbon. Perfect for anniversaries and romantic gestures.',
    price: 89,
    categoryId: 'bouquets',
    imageUrl: 'https://images.unsplash.com/photo-1562690868-60bbe7293e94?w=600',
    addons: ['Patchi Chocolate', 'Teddy Bear', 'Greeting Card'],
    featured: true,
  },
  {
    id: '2',
    name: 'Sage & Ivory Elegance',
    description: 'White roses and eucalyptus greenery arranged in a luxurious velvet box. A timeless gift of sophistication.',
    price: 120,
    categoryId: 'box-arrangements',
    imageUrl: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=600',
    addons: ['Patchi Chocolate', 'Scented Candle'],
    featured: true,
  },
  {
    id: '3',
    name: 'Bridal Dreams',
    description: 'A cascading bridal bouquet featuring white peonies, ranunculus, and trailing jasmine. Custom-designed for your special day.',
    price: 250,
    categoryId: 'wedding',
    imageUrl: 'https://images.unsplash.com/photo-1522057306606-8d84b4cd3437?w=600',
    addons: ['Boutonniere', 'Bridesmaid Bouquet'],
    featured: true,
  },
  {
    id: '4',
    name: 'Golden Hour Sunflowers',
    description: 'Bright sunflowers paired with wildflowers and rustic greenery. A cheerful arrangement that radiates warmth.',
    price: 65,
    categoryId: 'bouquets',
    imageUrl: 'https://images.unsplash.com/photo-1508610048659-a06b669e3321?w=600',
    addons: ['Teddy Bear', 'Greeting Card'],
  },
  {
    id: '5',
    name: 'Royal Orchid Collection',
    description: 'Exotic phalaenopsis orchids presented in a handcrafted ceramic pot. Long-lasting beauty for any space.',
    price: 150,
    categoryId: 'special-occasions',
    imageUrl: 'https://images.unsplash.com/photo-1567696911980-2eed69a46042?w=600',
    addons: ['Patchi Chocolate', 'Scented Candle', 'Greeting Card'],
    featured: true,
  },
  {
    id: '6',
    name: 'Pastel Garden Mix',
    description: 'A delicate mix of pastel-hued tulips, carnations, and baby\'s breath in a charming wrapped bouquet.',
    price: 55,
    categoryId: 'bouquets',
    imageUrl: 'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=600',
    addons: ['Greeting Card', 'Teddy Bear'],
  },
  {
    id: 'color-red-rose',
    name: 'Crimson Rose Atelier',
    description: 'Velvety red garden roses and ranunculus gathered into a dramatic hand-tied bouquet, finished with a deep satin ribbon.',
    price: 138,
    categoryId: 'red-flowers',
    imageUrl: redFlowers,
    addons: ['Patchi Chocolate', 'Greeting Card'],
    featured: true,
  },
  {
    id: 'color-blue-hydrangea',
    name: 'Blue Hydrangea Reverie',
    description: 'Airy blue hydrangeas and delphinium arranged with fresh greenery for a quietly striking gift.',
    price: 120,
    categoryId: 'blue-flowers',
    imageUrl: blueFlowers,
    addons: ['Glass Vase', 'Greeting Card'],
    featured: true,
  },
  {
    id: 'color-blush-peony',
    name: 'Blush Peony Cloud',
    description: 'Soft blush peonies and garden roses with a light, generous shape, wrapped in a natural silk ribbon.',
    price: 96,
    categoryId: 'blush-flowers',
    imageUrl: blushFlowers,
    addons: ['Teddy Bear', 'Greeting Card'],
  },
  {
    id: 'color-ivory-calla',
    name: 'Ivory Calla Sculpture',
    description: 'Elegant ivory calla lilies and ranunculus arranged with fresh foliage in a sculptural, modern silhouette.',
    price: 145,
    categoryId: 'ivory-flowers',
    imageUrl: ivoryFlowers,
    addons: ['Scented Candle', 'Greeting Card'],
  },
];

const colorCategoryIds = new Set(['red-flowers', 'blue-flowers', 'blush-flowers', 'ivory-flowers']);
const colorProductIds = new Set(['color-red-rose', 'color-blue-hydrangea', 'color-blush-peony', 'color-ivory-calla']);
const categoryThemeById = new Map(defaultCategories.map(category => [category.id, category.theme]));
const colorCollectionMigrationKey = 'adam-color-collections-v1';

function readArray<T>(key: string, fallback: T[]): T[] {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) return fallback;
    const parsed: unknown = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed as T[] : fallback;
  } catch {
    return fallback;
  }
}

function migrateColorCollections() {
  if (localStorage.getItem(colorCollectionMigrationKey)) return;

  const categories = readArray<Category>('adam-categories', defaultCategories).map(category => {
    if (category.theme) return category;
    const theme = categoryThemeById.get(category.id);
    return theme ? { ...category, theme } : category;
  });
  const existingCategoryIds = new Set(categories.map(category => category.id));
  const mergedCategories = [
    ...categories,
    ...defaultCategories.filter(category => colorCategoryIds.has(category.id) && !existingCategoryIds.has(category.id)),
  ];

  const products = readArray<Product>('adam-products', defaultProducts);
  const existingProductIds = new Set(products.map(product => product.id));
  const mergedProducts = [
    ...products,
    ...defaultProducts.filter(product => colorProductIds.has(product.id) && !existingProductIds.has(product.id)),
  ];

  localStorage.setItem('adam-categories', JSON.stringify(mergedCategories));
  localStorage.setItem('adam-products', JSON.stringify(mergedProducts));
  localStorage.setItem(colorCollectionMigrationKey, 'true');
}

export function initializeData() {
  if (!localStorage.getItem('adam-categories')) {
    localStorage.setItem('adam-categories', JSON.stringify(defaultCategories));
  }
  if (!localStorage.getItem('adam-products')) {
    localStorage.setItem('adam-products', JSON.stringify(defaultProducts));
  }
  if (!localStorage.getItem('adam-orders')) {
    localStorage.setItem('adam-orders', JSON.stringify([]));
  }
  migrateColorCollections();
}