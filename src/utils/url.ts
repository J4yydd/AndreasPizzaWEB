import { siteConfig } from '@/config/site';

export function normalizePath(path: string): string {
  if (path === '/') {
    return '/';
  }

  const withLeadingSlash = path.startsWith('/') ? path : `/${path}`;
  return withLeadingSlash.replace(/\/+$/, '');
}

export function isActivePath(pathname: string, href: string): boolean {
  return normalizePath(pathname) === normalizePath(href);
}

export function absoluteUrl(path = '/'): string | undefined {
  if (!siteConfig.siteUrl) {
    return undefined;
  }

  const normalizedPath = normalizePath(path);
  return normalizedPath === '/'
    ? siteConfig.siteUrl
    : `${siteConfig.siteUrl}${normalizedPath}`;
}
