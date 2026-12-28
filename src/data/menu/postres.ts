import type { SimpleMenuProduct } from '@/types/menu';

export const postres: readonly SimpleMenuProduct[] = [
  {
    kind: 'simple',
    id: 'carlota-limon',
    name: 'Carlota de limón',
    categoryId: 'postres',
    price: 25,
    currency: 'MXN',
    active: true,
    displayOrder: 1,
  },
  {
    kind: 'simple',
    id: 'carlota-cafe',
    name: 'Carlota de café',
    categoryId: 'postres',
    price: 30,
    currency: 'MXN',
    active: true,
    displayOrder: 2,
  },
  {
    kind: 'simple',
    id: 'brownie',
    name: 'Brownie',
    categoryId: 'postres',
    price: 40,
    currency: 'MXN',
    active: true,
    displayOrder: 3,
  },
  {
    kind: 'simple',
    id: 'brownie-nuez',
    name: 'Brownie de nuez',
    categoryId: 'postres',
    price: 40,
    currency: 'MXN',
    active: true,
    displayOrder: 4,
  },
];
