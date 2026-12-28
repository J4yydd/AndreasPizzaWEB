import type { SizedMenuProduct } from '@/types/menu';

function saladPrices(chica: number, grande: number) {
  return [
    { sizeId: 'chica', price: chica },
    { sizeId: 'grande', price: grande },
  ];
}

export const ensaladas: readonly SizedMenuProduct[] = [
  {
    kind: 'sized',
    id: 'ensalada-clasica',
    name: 'Clásica',
    categoryId: 'ensaladas',
    ingredients: [
      'Jamón',
      'cebolla',
      'jitomate',
      'pimiento verde',
      'aceitunas',
      'crutones',
      'queso mozzarella',
    ],
    sizeGroup: 'ensalada',
    prices: saladPrices(60, 80),
    currency: 'MXN',
    active: true,
    displayOrder: 1,
  },
  {
    kind: 'sized',
    id: 'ensalada-hawaiana',
    name: 'Hawaiana',
    categoryId: 'ensaladas',
    ingredients: ['Jamón', 'piña', 'queso mozzarella', 'aceitunas negras', 'crutones'],
    sizeGroup: 'ensalada',
    prices: saladPrices(60, 80),
    currency: 'MXN',
    active: true,
    displayOrder: 2,
  },
  {
    kind: 'sized',
    id: 'ensalada-pollo',
    name: 'Pollo',
    categoryId: 'ensaladas',
    ingredients: [
      'Pollo',
      'jitomate',
      'cebolla',
      'pimiento verde',
      'aceitunas negras',
      'crutones',
      'queso mozzarella',
    ],
    sizeGroup: 'ensalada',
    prices: saladPrices(60, 80),
    currency: 'MXN',
    active: true,
    displayOrder: 3,
  },
];
