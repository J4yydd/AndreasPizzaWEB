import type { SimpleMenuProduct } from '@/types/menu';

function salsa(id: string, name: string, order: number): SimpleMenuProduct {
  return {
    kind: 'simple',
    id,
    name,
    categoryId: 'aderezos-y-salsas',
    price: 10,
    currency: 'MXN',
    active: true,
    displayOrder: order,
  };
}

export const aderezosYSalsas: readonly SimpleMenuProduct[] = [
  salsa('aderezo-ranch', 'Aderezo Ranch', 1),
  salsa('aderezo-ranch-habanero', 'Aderezo Ranch Habanero', 2),
  salsa('chile-triturado', 'Chile triturado', 3),
  salsa('queso-parmesano', 'Queso parmesano', 4),
  salsa('catsup', 'Catsup', 5),
  salsa('salsa-andreas', "Salsa a la Andrea's", 6),
];
