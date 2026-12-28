import { twoPizzaPromoSizePrices, maxTwoPizzaSavings } from '@/data/menu/pizza-pricing';
import type { Promotion, PromotionsCopy } from '@/types/promotion';
import { formatPrice } from '@/utils/money';

const twoPizzaMaxSavingsLabel = formatPrice(maxTwoPizzaSavings());

/**
 * Promociones oficiales. La vigencia se resuelve en el build estático;
 * un cambio de fechas requiere un nuevo despliegue.
 */
export const officialPromotions: Promotion[] = [
  {
    kind: 'sized',
    id: 'dos-pizzas-tradicionales',
    title: '¡Dos pizzas, más sabor!',
    description: `Combina tus sabores favoritos y ahorra hasta ${twoPizzaMaxSavingsLabel}.`,
    currency: 'MXN',
    sizeGroup: 'pizza',
    prices: twoPizzaPromoSizePrices,
    availability: 'Todos los días de servicio.',
    conditions:
      'Aplica a dos pizzas tradicionales. Puedes combinar dos sabores diferentes. El precio depende del tamaño. No incluye pizzas especiales.',
    active: true,
    featured: true,
    displayOrder: 1,
  },
];

const demoPromotions: Promotion[] = [
  {
    id: 'demo-principal',
    title: 'Promoción de demostración',
    description:
      'Pieza de prueba para revisar la composición destacada. No es una oferta de Andrea’s Pizza & Pasta.',
    kind: 'single',
    price: 199,
    originalPrice: 249,
    currency: 'MXN',
    badge: 'Prueba',
    conditions: 'Contenido ficticio de diseño. Sin vigencia comercial.',
    active: true,
    featured: true,
    displayOrder: 1,
    demo: true,
  },
  {
    id: 'demo-secundaria-a',
    title: 'Ejemplo secundario',
    description: 'Tarjeta de prueba para el bloque secundario. No corresponde a un producto del menú.',
    kind: 'single',
    price: 159,
    currency: 'MXN',
    badge: 'Prueba',
    conditions: 'Texto de ejemplo. No hay descuento real asociado.',
    active: true,
    featured: true,
    displayOrder: 2,
    demo: true,
  },
  {
    id: 'demo-secundaria-b',
    title: 'Ejemplo de formato',
    description: 'Sirve para comprobar precios, etiqueta y condiciones. No está a la venta.',
    kind: 'single',
    price: 89,
    currency: 'MXN',
    badge: 'Prueba',
    conditions: 'Material de desarrollo. Omitido en producción.',
    active: true,
    featured: true,
    displayOrder: 3,
    demo: true,
  },
];

export const promotions: Promotion[] =
  import.meta.env.DEV && officialPromotions.length === 0
    ? demoPromotions
    : officialPromotions;

export const promotionsCopy: PromotionsCopy = {
  featuredScript: 'Para compartir',
  featuredTitle: 'Nuestras promociones',
  featuredDescription:
    "Promoción oficial de dos pizzas tradicionales en Andrea's Pizza & Pasta.",
  featuredActionLabel: 'Ver promoción',
  featuredActionHref: '/promociones',
  pageTitle: 'Promociones',
  pageHeading: 'Promociones',
  pageDescription:
    "Promoción oficial de dos pizzas tradicionales en Andrea's Pizza & Pasta.",
  emptyTitle: 'Por ahora no hay promociones publicadas',
  emptyDescription:
    'Cuando el restaurante confirme una promoción vigente, aparecerá en esta sección.',
};
