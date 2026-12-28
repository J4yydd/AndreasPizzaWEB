import type { SimpleMenuProduct } from '@/types/menu';

function bebida(
  id: string,
  name: string,
  price: number,
  order: number,
  extra?: Pick<SimpleMenuProduct, 'varieties' | 'serving'>,
): SimpleMenuProduct {
  return {
    kind: 'simple',
    id,
    name,
    categoryId: 'bebidas',
    price,
    currency: 'MXN',
    active: true,
    displayOrder: order,
    ...extra,
  };
}

export const bebidas: readonly SimpleMenuProduct[] = [
  bebida('refresco-600', 'Refresco 600 ml', 35, 1, {
    varieties: ['Coca-Cola', 'Coca-Cola Zero'],
  }),
  bebida('penafiel', 'Peñafiel', 35, 2, {
    varieties: ['Limonada', 'Fresada', 'Naranjada', 'Toronjada', 'Mangada'],
  }),
  bebida('refresco-vidrio', 'Refresco de vidrio', 25, 3, {
    varieties: ['Coca-Cola', 'Sprite', 'Fanta', 'Fresca', 'Manzanita'],
  }),
  bebida('fuzetea', 'Fuzetea', 30, 4, {
    varieties: ['Frutos rojos', 'Durazno', 'Limón', 'Manzanilla'],
  }),
  bebida('jugos', 'Jugos', 25, 5, {
    varieties: ['Durazno', 'Mango'],
  }),
  bebida('aguas-la-chula', 'Aguas La Chula', 25, 6),
  bebida('cafes', 'Cafés', 40, 7, {
    varieties: ['Americano', 'Soluble', 'Cappuccino', 'Expreso', 'Chai Tea Latte'],
  }),
  bebida('te', 'Té', 25, 8, {
    varieties: ['Manzanilla', 'Limón', 'Canela-manzana', 'Hierbabuena'],
  }),
  bebida('agua-topo-chico', 'Agua mineral Topo Chico', 30, 9),
  bebida('agua-penafiel', 'Agua mineral Peñafiel', 23, 10),
  bebida('botella-agua', 'Botella de agua', 15, 11),
  bebida('limonada-natural', 'Limonada natural', 32, 12),
  bebida('limonada-mineral', 'Limonada mineral', 37, 13),
  bebida('limonada-frutos-rojos', 'Limonada de frutos rojos', 45, 14),
  bebida('limonada-mora-azul', 'Limonada de mora azul', 45, 15),
  bebida('limonada-pepino', 'Limonada pepino-limón', 45, 16),
  bebida('jarra-limonada-natural', 'Jarra de limonada natural', 70, 17),
  bebida('jarra-limonada-mineral', 'Jarra de limonada mineral', 80, 18),
];
