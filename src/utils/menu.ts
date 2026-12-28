import { menuCategoryDefinitions, menuProducts, sizeGroups } from '@/data/menu';
import type {
  MenuCategoryId,
  MenuProduct,
  MenuSize,
  PublishedMenuCategory,
  SizedMenuProduct,
} from '@/types/menu';

export function sortMenuProducts(products: readonly MenuProduct[]): MenuProduct[] {
  return [...products].sort((left, right) => {
    if (left.displayOrder !== right.displayOrder) {
      return left.displayOrder - right.displayOrder;
    }

    return left.name.localeCompare(right.name, 'es-MX');
  });
}

export function getActiveMenuProducts(
  products: readonly MenuProduct[] = menuProducts,
): MenuProduct[] {
  return sortMenuProducts(products.filter((product) => product.active));
}

export function getPublishedMenuCategories(
  products: readonly MenuProduct[] = menuProducts,
): PublishedMenuCategory[] {
  const active = getActiveMenuProducts(products);

  return menuCategoryDefinitions
    .slice()
    .sort((left, right) => left.displayOrder - right.displayOrder)
    .flatMap((category) => {
      const categoryProducts = active.filter((product) => product.categoryId === category.id);
      if (categoryProducts.length === 0) {
        return [];
      }

      return [{ ...category, products: categoryProducts }];
    });
}

export function getCategoryById(
  id: MenuCategoryId,
  categories = getPublishedMenuCategories(),
): PublishedMenuCategory | undefined {
  return categories.find((category) => category.id === id);
}

export function isSizedProduct(product: MenuProduct): product is SizedMenuProduct {
  return product.kind === 'sized';
}

export function isPizzaCategory(category: PublishedMenuCategory): boolean {
  return category.products.some((product) => product.kind === 'sized' && product.sizeGroup === 'pizza');
}

export function getSizesForProduct(product: SizedMenuProduct): readonly MenuSize[] {
  return sizeGroups[product.sizeGroup];
}

export function getPriceForSize(product: SizedMenuProduct, sizeId: string): number | undefined {
  return product.prices.find((entry) => entry.sizeId === sizeId)?.price;
}

export function formatIngredientList(items: readonly string[]): string {
  if (items.length === 0) {
    return '';
  }

  const normalized = items.map((item, index) =>
    index === 0 ? item : item.charAt(0).toLowerCase() + item.slice(1),
  );

  if (normalized.length === 1) {
    return `${normalized[0]}.`;
  }

  const last = normalized[normalized.length - 1];
  const rest = normalized.slice(0, -1).join(', ');
  return `${rest} y ${last}.`;
}
