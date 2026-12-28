import { pizzaSizes } from './sizes';
import { PIZZA_SIZE_IDS, type PizzaSizeId, type SizePrice } from '@/types/menu';

export const pizzaPriceCurrency = 'MXN' as const;

export const traditionalPizzaPrices = {
  personal: 84,
  mediana: 178,
  familiar: 204,
  'super-familiar': 244,
  'super-18': 278,
} as const satisfies Record<PizzaSizeId, number>;

export const twoPizzaPromoPrices = {
  personal: 148,
  mediana: 289,
  familiar: 329,
  'super-familiar': 406,
  'super-18': 469,
} as const satisfies Record<PizzaSizeId, number>;

export const extraIngredientPrices = {
  personal: 15,
  mediana: 20,
  familiar: 25,
  'super-familiar': 32,
  'super-18': 40,
} as const satisfies Record<PizzaSizeId, number>;

export function toPizzaSizePrices(
  table: Record<PizzaSizeId, number>,
): readonly SizePrice[] {
  return PIZZA_SIZE_IDS.map((sizeId) => ({
    sizeId,
    price: table[sizeId],
  }));
}

export const traditionalPizzaSizePrices = toPizzaSizePrices(traditionalPizzaPrices);
export const twoPizzaPromoSizePrices = toPizzaSizePrices(twoPizzaPromoPrices);
export const extraIngredientSizePrices = toPizzaSizePrices(extraIngredientPrices);

export function regularTwoPizzaPrice(sizeId: PizzaSizeId): number {
  return traditionalPizzaPrices[sizeId] * 2;
}

export function twoPizzaSavings(sizeId: PizzaSizeId): number {
  return regularTwoPizzaPrice(sizeId) - twoPizzaPromoPrices[sizeId];
}

export function maxTwoPizzaSavings(): number {
  return Math.max(...PIZZA_SIZE_IDS.map((sizeId) => twoPizzaSavings(sizeId)));
}

export function startingTwoPizzaPrice(): number {
  return Math.min(...PIZZA_SIZE_IDS.map((sizeId) => twoPizzaPromoPrices[sizeId]));
}

export interface TwoPizzaPriceRow {
  sizeId: PizzaSizeId;
  label: string;
  individual: number;
  regular: number;
  promotional: number;
  savings: number;
}

export function getTwoPizzaPriceRows(): readonly TwoPizzaPriceRow[] {
  return pizzaSizes.map((size) => {
    const sizeId = size.id as PizzaSizeId;
    return {
      sizeId,
      label: size.label,
      individual: traditionalPizzaPrices[sizeId],
      regular: regularTwoPizzaPrice(sizeId),
      promotional: twoPizzaPromoPrices[sizeId],
      savings: twoPizzaSavings(sizeId),
    };
  });
}
