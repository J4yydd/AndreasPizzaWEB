import {
  extraIngredientPrices,
  extraIngredientSizePrices,
  getTwoPizzaPriceRows,
  maxTwoPizzaSavings,
  traditionalPizzaPrices,
  traditionalPizzaSizePrices,
  twoPizzaPromoPrices,
  twoPizzaPromoSizePrices,
} from '@/data/menu/pizza-pricing';
import { personalizaTuPizza } from '@/data/menu/personaliza';
import { pizzasEspeciales } from '@/data/menu/pizzas-especiales';
import { pizzasTradicionales } from '@/data/menu/pizzas-tradicionales';
import { officialPromotions, promotions } from '@/data/promotions';
import type { SizePrice } from '@/types/menu';
import { PIZZA_SIZE_IDS, type PizzaSizeId } from '@/types/menu';

function priceForSize(prices: readonly SizePrice[], sizeId: PizzaSizeId): number | undefined {
  return prices.find((entry) => entry.sizeId === sizeId)?.price;
}

const expectedTraditional: Record<PizzaSizeId, number> = {
  personal: 84,
  mediana: 178,
  familiar: 204,
  'super-familiar': 244,
  'super-18': 278,
};

const expectedPromo: Record<PizzaSizeId, number> = {
  personal: 148,
  mediana: 289,
  familiar: 329,
  'super-familiar': 406,
  'super-18': 469,
};

const expectedExtra: Record<PizzaSizeId, number> = {
  personal: 15,
  mediana: 20,
  familiar: 25,
  'super-familiar': 32,
  'super-18': 40,
};

const expectedSpecials: Record<string, Record<PizzaSizeId, number>> = {
  'pizza-boneless': { personal: 98, mediana: 185, familiar: 229, 'super-familiar': 285, 'super-18': 338 },
  'pizza-3-quesos': { personal: 89, mediana: 189, familiar: 216, 'super-familiar': 292, 'super-18': 338 },
  'pizza-barbacoa': { personal: 99, mediana: 208, familiar: 244, 'super-familiar': 284, 'super-18': 328 },
  'pizza-chicharron': { personal: 99, mediana: 208, familiar: 244, 'super-familiar': 284, 'super-18': 328 },
  'pizza-frijoles': { personal: 86, mediana: 180, familiar: 206, 'super-familiar': 246, 'super-18': 280 },
};

const expectedSavings: Record<PizzaSizeId, number> = {
  personal: 20,
  mediana: 67,
  familiar: 79,
  'super-familiar': 82,
  'super-18': 87,
};

function samePrices(
  left: Record<PizzaSizeId, number>,
  right: Record<PizzaSizeId, number>,
): boolean {
  return PIZZA_SIZE_IDS.every((sizeId) => left[sizeId] === right[sizeId]);
}

export function collectCommercialInvariantFailures(): string[] {
  const failures: string[] = [];

  if (!samePrices(traditionalPizzaPrices, expectedTraditional)) {
    failures.push('Los precios individuales tradicionales no coinciden con la tabla oficial.');
  }

  if (!samePrices(twoPizzaPromoPrices, expectedPromo)) {
    failures.push('Los precios de la promoción de dos pizzas no coinciden con la tabla oficial.');
  }

  if (!samePrices(extraIngredientPrices, expectedExtra)) {
    failures.push('Los precios de ingredientes adicionales no coinciden con la tabla oficial.');
  }

  if (traditionalPizzaSizePrices.length !== PIZZA_SIZE_IDS.length) {
    failures.push('La tabla de tamaños tradicionales no cubre los cinco tamaños.');
  }

  if (pizzasTradicionales.length !== 14) {
    failures.push(`Se esperaban 14 pizzas tradicionales y hay ${pizzasTradicionales.length}.`);
  }

  for (const product of pizzasTradicionales) {
    if (product.prices !== traditionalPizzaSizePrices) {
      failures.push(`${product.name} no reutiliza la tabla central de precios tradicionales.`);
    }

    for (const sizeId of PIZZA_SIZE_IDS) {
      if (priceForSize(product.prices, sizeId) !== traditionalPizzaPrices[sizeId]) {
        failures.push(`${product.name} tiene un precio distinto en ${sizeId}.`);
      }
    }
  }

  const custom = personalizaTuPizza[0];
  if (!custom) {
    failures.push('Falta el producto de pizza personalizada.');
  } else if (custom.prices !== traditionalPizzaSizePrices) {
    failures.push('La pizza personalizada no reutiliza los precios individuales tradicionales.');
  }

  if (pizzasEspeciales.length !== 5) {
    failures.push(`Se esperaban 5 pizzas especiales y hay ${pizzasEspeciales.length}.`);
  }

  for (const product of pizzasEspeciales) {
    if (product.prices === traditionalPizzaSizePrices) {
      failures.push(`${product.name} no debe compartir la tabla de pizzas tradicionales.`);
    }

    const expected = expectedSpecials[product.id];
    if (!expected) {
      failures.push(`No hay tabla oficial para ${product.id}.`);
      continue;
    }

    for (const sizeId of PIZZA_SIZE_IDS) {
      if (priceForSize(product.prices, sizeId) !== expected[sizeId]) {
        failures.push(`${product.name} tiene un precio distinto en ${sizeId}.`);
      }
    }
  }

  const andreas = pizzasTradicionales.find((product) => product.id === 'pizza-andreas');
  const especialPeperoni = pizzasTradicionales.find(
    (product) => product.id === 'pizza-especial-peperoni',
  );

  if (!andreas || !especialPeperoni) {
    failures.push('Faltan Andrea’s o Especial de peperoni.');
  } else {
    const left = andreas.ingredients?.join('|') ?? '';
    const right = especialPeperoni.ingredients?.join('|') ?? '';
    if (left === right) {
      failures.push('Andrea’s y Especial de peperoni no deben compartir los mismos ingredientes.');
    }
  }

  const rows = getTwoPizzaPriceRows();
  for (const row of rows) {
    if (row.regular !== row.individual * 2) {
      failures.push(`El precio regular de ${row.sizeId} no es el doble del individual.`);
    }
    if (row.savings !== expectedSavings[row.sizeId]) {
      failures.push(`El ahorro de ${row.sizeId} no coincide con el cálculo esperado.`);
    }
  }

  if (maxTwoPizzaSavings() !== 87) {
    failures.push(`El ahorro máximo actual debe ser 87 y es ${maxTwoPizzaSavings()}.`);
  }

  if (officialPromotions.length !== 1) {
    failures.push('Debe existir exactamente una promoción oficial.');
  }

  const promo = officialPromotions[0];
  if (promo?.kind !== 'sized' || promo.prices !== twoPizzaPromoSizePrices) {
    failures.push('La promoción oficial no reutiliza la tabla promocional centralizada.');
  }

  if (promo?.id !== 'dos-pizzas-tradicionales' || !promo.featured || !promo.active) {
    failures.push('La promoción oficial no está activa o destacada.');
  }

  if (promotions.some((item) => item.demo)) {
    failures.push('Hay promociones de demostración en el arreglo publicado.');
  }

  if (extraIngredientSizePrices === traditionalPizzaSizePrices) {
    failures.push('Los ingredientes adicionales no deben reutilizar la tabla de pizza individual.');
  }

  return failures;
}

export function assertCommercialInvariants(): void {
  const failures = collectCommercialInvariantFailures();
  if (failures.length > 0) {
    throw new Error(`Validación comercial fallida:\n- ${failures.join('\n- ')}`);
  }
}
