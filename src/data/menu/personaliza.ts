import type { CustomizableMenuProduct } from '@/types/menu';
import { traditionalPizzaSizePrices } from './pizza-pricing';

export const personalizaTuPizza: readonly CustomizableMenuProduct[] = [
  {
    kind: 'customizable',
    id: 'pizza-personalizada',
    name: 'Personaliza tu pizza',
    categoryId: 'personaliza-tu-pizza',
    description:
      'Arma tu pizza eligiendo tres ingredientes de la lista. El precio individual coincide con el de las pizzas tradicionales.',
    selectionNote: 'El cliente puede elegir tres ingredientes.',
    sizeGroup: 'pizza',
    prices: traditionalPizzaSizePrices,
    currency: 'MXN',
    ingredientGroups: [
      {
        id: 'ingredientes-pizza',
        title: 'Ingredientes disponibles',
        items: [
          'Chorizo',
          'Jamón',
          'Pimiento verde',
          'Atún',
          'Peperoni',
          'Chile jalapeño',
          'Salchicha italiana',
          'Arrachera',
          'Chile serrano',
          'Ranchera',
          'Piña',
          'Aceitunas negras',
          'Pollo',
          'Cebolla',
          'Tocino',
          'Champiñón',
          'Jitomate',
          'Salami',
        ],
      },
    ],
    active: true,
    displayOrder: 1,
  },
];
