export type OpenGraphType = 'website' | 'article';

export type TwitterCardType = 'summary' | 'summary_large_image';

export interface SeoImage {
  src: string;
  alt: string;
  width?: number;
  height?: number;
}

export interface PageSeo {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: OpenGraphType;
  ogImage?: SeoImage;
  twitterCard?: TwitterCardType;
  noindex?: boolean;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
}
