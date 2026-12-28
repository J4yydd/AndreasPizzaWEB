import type { MenuCategoryDefinition } from '@/types/menu';

export const menuCategoryDefinitions: readonly MenuCategoryDefinition[] = [
  {
    id: 'pizzas-tradicionales',
    name: 'Pizzas tradicionales',
    description: 'Catorce variedades. Todas comparten la misma tabla de precios por tamaño.',
    note: 'Los ingredientes adicionales se cobran según el tamaño, no por variedad.',
    displayOrder: 1,
  },
  {
    id: 'pizzas-especiales',
    name: 'Pizzas especiales',
    displayOrder: 2,
  },
  {
    id: 'personaliza-tu-pizza',
    name: 'Personaliza tu pizza',
    description:
      'Elige tres ingredientes. El precio individual es el mismo que el de una pizza tradicional.',
    note: 'Los ingredientes adicionales se cobran según el tamaño.',
    displayOrder: 3,
  },
  {
    id: 'pastas',
    name: 'Pastas',
    displayOrder: 4,
  },
  {
    id: 'fundidos-y-sopas',
    name: 'Fundidos y sopas',
    displayOrder: 5,
  },
  {
    id: 'botanas',
    name: 'Botanas',
    displayOrder: 6,
  },
  {
    id: 'alitas',
    name: 'Alitas',
    note: 'Salsas: BBQ, mango habanero, naturales (jalapeño), búfalo y pimienta limón.',
    displayOrder: 7,
  },
  {
    id: 'hamburguesas',
    name: 'Hamburguesas',
    note: 'Las hamburguesas no incluyen papas.',
    displayOrder: 8,
  },
  {
    id: 'ensaladas',
    name: 'Ensaladas',
    displayOrder: 9,
  },
  {
    id: 'aderezos-y-salsas',
    name: 'Aderezos y salsas',
    displayOrder: 10,
  },
  {
    id: 'postres',
    name: 'Postres',
    displayOrder: 11,
  },
  {
    id: 'bebidas',
    name: 'Bebidas',
    displayOrder: 12,
  },
];
