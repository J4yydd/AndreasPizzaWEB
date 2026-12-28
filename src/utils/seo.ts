import { siteConfig } from '@/config/site';
import { sizeGroups } from '@/data/menu';
import type { MenuProduct, PublishedMenuCategory } from '@/types/menu';
import type { PageSeo } from '@/types/seo';
import { formatIngredientList } from '@/utils/menu';

export function buildPageTitle(title: string): string {
  if (title === siteConfig.name || title === siteConfig.defaultTitle) {
    return siteConfig.defaultTitle;
  }

  return `${title}${siteConfig.titleSeparator}${siteConfig.name}`;
}

export function shouldNoIndex(pageNoIndex?: boolean): boolean {
  if (!siteConfig.indexingEnabled) {
    return true;
  }

  return pageNoIndex ?? false;
}

export function robotsContent(noindex: boolean): string {
  return noindex ? 'noindex, nofollow' : 'index, follow';
}

export function buildRestaurantJsonLd(options?: { logoUrl?: string }): Record<string, unknown> {
  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: siteConfig.name,
    servesCuisine: [...siteConfig.cuisines],
    inLanguage: siteConfig.locale,
  };

  if (siteConfig.siteUrl) {
    jsonLd.url = siteConfig.siteUrl;
  }

  if (options?.logoUrl && siteConfig.siteUrl) {
    jsonLd.logo = options.logoUrl.startsWith('http')
      ? options.logoUrl
      : `${siteConfig.siteUrl}${options.logoUrl}`;
  }

  const telephone = siteConfig.contact.phone?.tel;
  if (telephone) {
    jsonLd.telephone = telephone;
  }

  const email = siteConfig.contact.email;
  if (email) {
    jsonLd.email = email;
  }

  const { streetAddress, addressLocality, addressRegion, postalCode, addressCountry } =
    siteConfig.location;

  if (streetAddress || addressLocality || addressRegion || postalCode || addressCountry) {
    jsonLd.address = {
      '@type': 'PostalAddress',
      ...(streetAddress ? { streetAddress } : {}),
      ...(addressLocality ? { addressLocality } : {}),
      ...(addressRegion ? { addressRegion } : {}),
      ...(postalCode ? { postalCode } : {}),
      ...(addressCountry ? { addressCountry } : {}),
    };
  }

  const { latitude, longitude } = siteConfig.location;
  if (typeof latitude === 'number' && typeof longitude === 'number') {
    jsonLd.geo = {
      '@type': 'GeoCoordinates',
      latitude,
      longitude,
    };
  }

  const openDays = siteConfig.hours.filter(
    (entry) => !entry.closed && entry.opens && entry.closes,
  );

  if (openDays.length > 0) {
    jsonLd.openingHoursSpecification = openDays.map((entry) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: entry.schemaDay,
      opens: entry.opens,
      closes: entry.closes,
    }));
  }

  if (siteConfig.location.googleMapsUrl) {
    jsonLd.hasMap = siteConfig.location.googleMapsUrl;
  }

  const sameAs = [siteConfig.social.facebook, siteConfig.social.instagram].filter(
    (value): value is string => typeof value === 'string' && value.length > 0,
  );

  if (sameAs.length > 0) {
    jsonLd.sameAs = sameAs;
  }

  return jsonLd;
}

function menuItemDescription(product: MenuProduct): string | undefined {
  const parts: string[] = [];

  if (product.description) {
    parts.push(product.description);
  } else if (product.ingredients && product.ingredients.length > 0) {
    parts.push(formatIngredientList(product.ingredients));
  }

  if (product.kind === 'customizable') {
    parts.push(product.selectionNote);
  }

  return parts.length > 0 ? parts.join(' ') : undefined;
}

function menuItemOffers(product: MenuProduct): Record<string, unknown>[] | undefined {
  if (product.kind === 'simple') {
    return [
      {
        '@type': 'Offer',
        price: String(product.price),
        priceCurrency: product.currency,
      },
    ];
  }

  if (product.kind === 'sized' || product.kind === 'customizable') {
    const sizes = sizeGroups[product.sizeGroup];
    return product.prices.map((entry) => {
      const size = sizes.find((item) => item.id === entry.sizeId);
      return {
        '@type': 'Offer',
        name: size?.label ?? entry.sizeId,
        price: String(entry.price),
        priceCurrency: product.currency,
      };
    });
  }

  return undefined;
}

export function buildMenuJsonLd(categories: readonly PublishedMenuCategory[]): Record<string, unknown> {
  const jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Menu',
    name: `Menú de ${siteConfig.name}`,
    inLanguage: siteConfig.locale,
    hasMenuSection: categories.map((category) => ({
      '@type': 'MenuSection',
      name: category.name,
      ...(category.description ? { description: category.description } : {}),
      hasMenuItem: category.products.map((product) => {
        const description = menuItemDescription(product);
        const offers = menuItemOffers(product);
        return {
          '@type': 'MenuItem',
          name: product.name,
          ...(description ? { description } : {}),
          ...(offers ? { offers } : {}),
        };
      }),
    })),
  };

  if (siteConfig.siteUrl) {
    jsonLd.url = `${siteConfig.siteUrl}/menu`;
  }

  return jsonLd;
}

export function withDefaultSeo(page: PageSeo): PageSeo {
  return {
    ogType: 'website',
    twitterCard: page.ogImage ? 'summary_large_image' : 'summary',
    ...page,
    title: buildPageTitle(page.title),
    noindex: shouldNoIndex(page.noindex),
  };
}
