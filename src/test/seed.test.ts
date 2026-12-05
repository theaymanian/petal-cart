import { beforeEach, describe, expect, it } from 'vitest';
import { initializeData } from '../data/seed';

describe('color collection seed migration', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('adds color collections without overwriting existing admin edits', () => {
    localStorage.setItem('adam-categories', JSON.stringify([
      { id: 'bouquets', name: 'Admin Bouquet Category' },
    ]));
    localStorage.setItem('adam-products', JSON.stringify([
      { id: '1', name: 'Admin Edited Bouquet', description: 'Custom', price: 89, categoryId: 'bouquets', imageUrl: '/custom.webp', addons: [] },
    ]));

    initializeData();

    const categories = JSON.parse(localStorage.getItem('adam-categories') || '[]');
    const products = JSON.parse(localStorage.getItem('adam-products') || '[]');
    expect(categories.find((category: { id: string }) => category.id === 'bouquets')).toMatchObject({
      name: 'Admin Bouquet Category',
      theme: 'blush',
    });
    expect(categories.some((category: { id: string }) => category.id === 'red-flowers')).toBe(true);
    expect(products.find((product: { id: string }) => product.id === '1').name).toBe('Admin Edited Bouquet');
    expect(products.some((product: { id: string }) => product.id === 'color-blue-hydrangea')).toBe(true);
  });

  it('does not restore a color collection removed after the one-time migration', () => {
    localStorage.setItem('adam-categories', JSON.stringify([]));
    localStorage.setItem('adam-products', JSON.stringify([]));
    initializeData();

    const categories = JSON.parse(localStorage.getItem('adam-categories') || '[]');
    const products = JSON.parse(localStorage.getItem('adam-products') || '[]');
    localStorage.setItem('adam-categories', JSON.stringify(categories.filter((category: { id: string }) => category.id !== 'red-flowers')));
    localStorage.setItem('adam-products', JSON.stringify(products.filter((product: { id: string }) => product.id !== 'color-red-rose')));
    initializeData();

    expect(JSON.parse(localStorage.getItem('adam-categories') || '[]').some((category: { id: string }) => category.id === 'red-flowers')).toBe(false);
    expect(JSON.parse(localStorage.getItem('adam-products') || '[]').some((product: { id: string }) => product.id === 'color-red-rose')).toBe(false);
  });
});