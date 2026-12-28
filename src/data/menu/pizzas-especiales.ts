import { PIZZA_SIZE_IDS, type SizedMenuProduct } from '@/types/menu';

function pizzaPrices(
  personal: number,
  mediana: number,
  familiar: number,
  superFamiliar: number,
  super18: number,
) {
  const amounts = [personal, mediana, familiar, superFamiliar, super18] as const;

  return PIZZA_SIZE_IDS.map((sizeId, index) => ({
    sizeId,
    price: amounts[index] as number,
  }));
}

export const pizzasEspeciales: readonly SizedMenuProduct[] = [
  {
    kind: 'sized',
    id: 'pizza-boneless',
    name: 'Boneless',
    categoryId: 'pizzas-especiales',
    ingredients: ['Queso', 'boneless'],
    varieties: ['Naturales', 'BBQ', 'Mango habanero', 'Búfalo', 'Pimienta limón'],
    sizeGroup: 'pizza',
    prices: pizzaPrices(98, 185, 229, 285, 338),
    currency: 'MXN',
    active: true,
    displayOrder: 1,
  },
  {
    kind: 'sized',
    id: 'pizza-3-quesos',
    name: '3 Quesos',
    categoryId: 'pizzas-especiales',
    ingredients: ['Queso cottage', 'queso parmesano', 'queso mozzarella'],
    sizeGroup: 'pizza',
    prices: pizzaPrices(89, 189, 216, 292, 338),
    currency: 'MXN',
    active: true,
    displayOrder: 2,
  },
  {
    kind: 'sized',
    id: 'pizza-barbacoa',
    name: 'Barbacoa',
    categoryId: 'pizzas-especiales',
    ingredients: ['Queso', 'una capa de salsa verde', 'barbacoa', 'cilantro', 'chile serrano'],
    sizeGroup: 'pizza',
    prices: pizzaPrices(99, 208, 244, 284, 328),
    currency: 'MXN',
    active: true,
    displayOrder: 3,
  },
  {
    kind: 'sized',
    id: 'pizza-chicharron',
    name: 'Chicharrón',
    categoryId: 'pizzas-especiales',
    ingredients: ['Queso', 'una capa de salsa verde', 'chicharrón', 'chile serrano'],
    sizeGroup: 'pizza',
    prices: pizzaPrices(99, 208, 244, 284, 328),
    currency: 'MXN',
    active: true,
    displayOrder: 4,
  },
  {
    kind: 'sized',
    id: 'pizza-frijoles',
    name: 'Frijoles',
    categoryId: 'pizzas-especiales',
    ingredients: ['Queso', 'frijoles', 'chorizo', 'chile jalapeño'],
    sizeGroup: 'pizza',
    prices: pizzaPrices(86, 180, 206, 246, 280),
    currency: 'MXN',
    active: true,
    displayOrder: 5,
  },
];
