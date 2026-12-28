export type MenuCurrency = 'MXN';

export const MENU_CATEGORY_IDS = [
  'pizzas-tradicionales',
  'pizzas-especiales',
  'personaliza-tu-pizza',
  'pastas',
  'fundidos-y-sopas',
  'botanas',
  'alitas',
  'hamburguesas',
  'ensaladas',
  'aderezos-y-salsas',
  'postres',
  'bebidas',
] as const;

export type MenuCategoryId = (typeof MENU_CATEGORY_IDS)[number];

export const PIZZA_SIZE_IDS = [
  'personal',
  'mediana',
  'familiar',
  'super-familiar',
  'super-18',
] as const;

export type PizzaSizeId = (typeof PIZZA_SIZE_IDS)[number];

export const SALAD_SIZE_IDS = ['chica', 'grande'] as const;

export type SaladSizeId = (typeof SALAD_SIZE_IDS)[number];

export const WING_SIZE_IDS = ['orden-10', 'orden-20'] as const;

export type WingSizeId = (typeof WING_SIZE_IDS)[number];

export type MenuSizeGroup = 'pizza' | 'ensalada' | 'alitas';

export interface MenuSize {
  id: string;
  label: string;
  displayOrder: number;
}

export interface MenuCategoryDefinition {
  id: MenuCategoryId;
  name: string;
  description?: string;
  note?: string;
  displayOrder: number;
}

export interface IngredientGroup {
  id: string;
  title: string;
  items: readonly string[];
}

export interface SizePrice {
  sizeId: string;
  price: number;
}

interface MenuProductBase {
  id: string;
  name: string;
  categoryId: MenuCategoryId;
  description?: string;
  ingredients?: readonly string[];
  varieties?: readonly string[];
  notes?: readonly string[];
  serving?: string;
  /** Nombre de archivo en src/assets/images/menu/, sin extensión. */
  image?: string;
  imageAlt?: string;
  active: boolean;
  displayOrder: number;
}

export interface SimpleMenuProduct extends MenuProductBase {
  kind: 'simple';
  price: number;
  currency: MenuCurrency;
}

export interface SizedMenuProduct extends MenuProductBase {
  kind: 'sized';
  sizeGroup: MenuSizeGroup;
  prices: readonly SizePrice[];
  currency: MenuCurrency;
}

export interface CustomizableMenuProduct extends MenuProductBase {
  kind: 'customizable';
  selectionNote: string;
  ingredientGroups: readonly IngredientGroup[];
  sizeGroup: MenuSizeGroup;
  prices: readonly SizePrice[];
  currency: MenuCurrency;
}

export type MenuProduct = SimpleMenuProduct | SizedMenuProduct | CustomizableMenuProduct;

export interface PublishedMenuCategory extends MenuCategoryDefinition {
  products: MenuProduct[];
}

export interface MenuCopy {
  headerScript: string;
  headerTitle: string;
  headerDescription: string;
  pageTitle: string;
  pageDescription: string;
  sizeSelectorLegend: string;
  pizzaTableCaption: string;
  traditionalPriceCaption: string;
  customizablePriceCaption: string;
  extraIngredientCaption: string;
  featuredScript: string;
  featuredTitle: string;
  featuredDescription: string;
  featuredActionLabel: string;
  featuredActionHref: string;
}
