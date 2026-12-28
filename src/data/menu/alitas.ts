import type { SizedMenuProduct } from '@/types/menu';

export const alitas: readonly SizedMenuProduct[] = [
  {
    kind: 'sized',
    id: 'alitas',
    name: 'Alitas',
    categoryId: 'alitas',
    varieties: ['BBQ', 'Mango habanero', 'Naturales (jalapeño)', 'Búfalo', 'Pimienta limón'],
    sizeGroup: 'alitas',
    prices: [
      { sizeId: 'orden-10', price: 130 },
      { sizeId: 'orden-20', price: 220 },
    ],
    currency: 'MXN',
    active: true,
    displayOrder: 1,
  },
];
