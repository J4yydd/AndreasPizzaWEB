import { siteConfig } from '@/config/site';

export function formatPrice(amount: number, currency = 'MXN'): string {
  return new Intl.NumberFormat(siteConfig.locale, {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}
