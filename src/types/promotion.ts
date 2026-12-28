import type { MenuSizeGroup, SizePrice } from '@/types/menu';

export type PromotionCurrency = 'MXN';

interface PromotionBase {
  id: string;
  title: string;
  description: string;
  currency: PromotionCurrency;
  /** Nombre de archivo en src/assets/images/promotions/, sin extensión. */
  image?: string;
  imageAlt?: string;
  badge?: string;
  conditions?: string;
  availability?: string;
  /** Fecha civil ISO `YYYY-MM-DD`. */
  validFrom?: string;
  /** Fecha civil ISO `YYYY-MM-DD`, inclusiva. */
  validUntil?: string;
  active: boolean;
  featured: boolean;
  displayOrder: number;
  /** Solo entorno de desarrollo. Nunca se publica. */
  demo?: boolean;
}

export interface SinglePricePromotion extends PromotionBase {
  kind: 'single';
  price: number;
  originalPrice?: number;
}

export interface SizedPricePromotion extends PromotionBase {
  kind: 'sized';
  sizeGroup: MenuSizeGroup;
  prices: readonly SizePrice[];
}

export type Promotion = SinglePricePromotion | SizedPricePromotion;

export interface PromotionsCopy {
  featuredScript: string;
  featuredTitle: string;
  featuredDescription: string;
  featuredActionLabel: string;
  featuredActionHref: string;
  pageTitle: string;
  pageHeading: string;
  pageDescription: string;
  emptyTitle: string;
  emptyDescription: string;
}
