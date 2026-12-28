import type { MenuCategoryId, MenuCopy } from '@/types/menu';

export const menuCopy: MenuCopy = {
  headerScript: 'Descubre nuestros sabores',
  headerTitle: 'Nuestro menú',
  headerDescription: 'Explora nuestras pizzas, pastas, especialidades y mucho más.',
  pageTitle: 'Menú',
  pageDescription:
    "Menú digital de Andrea's Pizza & Pasta: pizzas tradicionales, pizzas especiales, pastas, alitas, hamburguesas y más.",
  sizeSelectorLegend: 'Consultar precios por tamaño',
  pizzaTableCaption: 'Precios de pizzas especiales por tamaño',
  traditionalPriceCaption: 'Precios de pizzas tradicionales por tamaño',
  customizablePriceCaption: 'Precio de la pizza personalizada por tamaño',
  extraIngredientCaption: 'Ingrediente adicional por tamaño',
  featuredScript: 'La carta',
  featuredTitle: 'Sabores de la casa',
  featuredDescription:
    "Pizzas, pastas y especialidades de Andrea's Pizza & Pasta. Consulta la carta completa con ingredientes y precios.",
  featuredActionLabel: 'Explorar menú completo',
  featuredActionHref: '/menu',
};

export const featuredCategoryIds: readonly MenuCategoryId[] = [
  'pizzas-tradicionales',
  'pizzas-especiales',
  'pastas',
  'alitas',
  'hamburguesas',
  'ensaladas',
  'postres',
];
