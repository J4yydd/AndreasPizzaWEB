import type { MenuProduct } from '@/types/menu';
import { aderezosYSalsas } from './aderezos';
import { alitas } from './alitas';
import { bebidas } from './bebidas';
import { botanas } from './botanas';
import { ensaladas } from './ensaladas';
import { fundidosYSopas } from './fundidos';
import { hamburguesas } from './hamburguesas';
import { pastas } from './pastas';
import { personalizaTuPizza } from './personaliza';
import { pizzasEspeciales } from './pizzas-especiales';
import { pizzasTradicionales } from './pizzas-tradicionales';
import { postres } from './postres';
import { assertCommercialInvariants } from '@/utils/commercial-invariants';

export { menuCategoryDefinitions } from './categories';
export { featuredCategoryIds, menuCopy } from './copy';
export {
  extraIngredientPrices,
  extraIngredientSizePrices,
  maxTwoPizzaSavings,
  traditionalPizzaPrices,
  traditionalPizzaSizePrices,
  twoPizzaPromoPrices,
  twoPizzaPromoSizePrices,
} from './pizza-pricing';
export { pizzasTradicionales } from './pizzas-tradicionales';
export { pizzaSizes, saladSizes, sizeGroups, wingSizes } from './sizes';

export const menuProducts: readonly MenuProduct[] = [
  ...pizzasTradicionales,
  ...pizzasEspeciales,
  ...personalizaTuPizza,
  ...pastas,
  ...fundidosYSopas,
  ...botanas,
  ...alitas,
  ...hamburguesas,
  ...ensaladas,
  ...aderezosYSalsas,
  ...postres,
  ...bebidas,
];

assertCommercialInvariants();
