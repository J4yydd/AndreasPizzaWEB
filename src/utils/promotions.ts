import { siteConfig } from '@/config/site';
import type { Promotion, SinglePricePromotion, SizedPricePromotion } from '@/types/promotion';

export { formatPrice } from '@/utils/money';

/**
 * La vigencia se evalúa en el build (SSG). No se actualiza sola:
 * hace falta un nuevo despliegue para que una promoción entre o salga de vigencia.
 */
export function getBuildCalendarDate(timeZone = siteConfig.timeZone): string {
  if (timeZone) {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  }

  return new Date().toISOString().slice(0, 10);
}

export function isPromotionInSeason(
  promotion: Promotion,
  today = getBuildCalendarDate(),
): boolean {
  if (promotion.validFrom && today < promotion.validFrom) {
    return false;
  }

  if (promotion.validUntil && today > promotion.validUntil) {
    return false;
  }

  return true;
}

export function sortPromotions(promotions: readonly Promotion[]): Promotion[] {
  return [...promotions].sort((left, right) => {
    if (left.displayOrder !== right.displayOrder) {
      return left.displayOrder - right.displayOrder;
    }

    return left.title.localeCompare(right.title, siteConfig.locale);
  });
}

export function getVisiblePromotions(
  promotions: readonly Promotion[],
  options?: { includeDemo?: boolean; today?: string },
): Promotion[] {
  const includeDemo = options?.includeDemo ?? import.meta.env.DEV;
  const today = options?.today ?? getBuildCalendarDate();

  return sortPromotions(
    promotions.filter((promotion) => {
      if (!promotion.active) {
        return false;
      }

      if (promotion.demo && !includeDemo) {
        return false;
      }

      return isPromotionInSeason(promotion, today);
    }),
  );
}

export function getFeaturedPromotions(
  promotions: readonly Promotion[],
  limit = 3,
): Promotion[] {
  return getVisiblePromotions(promotions)
    .filter((promotion) => promotion.featured)
    .slice(0, limit);
}

export function isSinglePricePromotion(
  promotion: Promotion,
): promotion is SinglePricePromotion {
  return promotion.kind === 'single';
}

export function isSizedPricePromotion(promotion: Promotion): promotion is SizedPricePromotion {
  return promotion.kind === 'sized';
}

export function getPromotionFromPrice(promotion: Promotion): number {
  if (promotion.kind === 'single') {
    return promotion.price;
  }

  return Math.min(...promotion.prices.map((entry) => entry.price));
}

export function hasValidOriginalPrice(
  promotion: Promotion,
): promotion is SinglePricePromotion & { originalPrice: number } {
  return (
    promotion.kind === 'single' &&
    typeof promotion.originalPrice === 'number' &&
    promotion.originalPrice > promotion.price
  );
}

export function formatValidity(promotion: Promotion): string | undefined {
  const { validFrom, validUntil } = promotion;

  if (!validFrom && !validUntil) {
    return undefined;
  }

  const formatDay = (isoDate: string) => {
    const [year, month, day] = isoDate.split('-').map(Number);
    if (!year || !month || !day) {
      return isoDate;
    }

    return new Intl.DateTimeFormat(siteConfig.locale, {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(year, month - 1, day)));
  };

  if (validFrom && validUntil) {
    return `Del ${formatDay(validFrom)} al ${formatDay(validUntil)}`;
  }

  if (validUntil) {
    return `Vigente hasta el ${formatDay(validUntil)}`;
  }

  return `A partir del ${formatDay(validFrom ?? '')}`;
}
