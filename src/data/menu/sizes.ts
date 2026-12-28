import type { MenuSize } from '@/types/menu';

export const pizzaSizes: readonly MenuSize[] = [
  { id: 'personal', label: 'Personal', displayOrder: 1 },
  { id: 'mediana', label: 'Mediana', displayOrder: 2 },
  { id: 'familiar', label: 'Familiar', displayOrder: 3 },
  { id: 'super-familiar', label: 'Súper familiar', displayOrder: 4 },
  { id: 'super-18', label: 'Súper 18', displayOrder: 5 },
];

export const saladSizes: readonly MenuSize[] = [
  { id: 'chica', label: 'Chica', displayOrder: 1 },
  { id: 'grande', label: 'Grande', displayOrder: 2 },
];

export const wingSizes: readonly MenuSize[] = [
  { id: 'orden-10', label: 'Orden de 10 piezas', displayOrder: 1 },
  { id: 'orden-20', label: 'Orden de 20 piezas', displayOrder: 2 },
];

export const sizeGroups = {
  pizza: pizzaSizes,
  ensalada: saladSizes,
  alitas: wingSizes,
} as const;
