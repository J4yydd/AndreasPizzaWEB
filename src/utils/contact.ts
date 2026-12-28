import { siteConfig } from '@/config/site';

export function getWhatsAppHref(
  whatsapp = siteConfig.contact.whatsapp,
): string | undefined {
  if (!whatsapp?.url) {
    return undefined;
  }

  if (!whatsapp.message) {
    return whatsapp.url;
  }

  const separator = whatsapp.url.includes('?') ? '&' : '?';
  return `${whatsapp.url}${separator}text=${encodeURIComponent(whatsapp.message)}`;
}

export function getTelHref(phone = siteConfig.contact.phone): string | undefined {
  if (!phone?.tel) {
    return undefined;
  }

  return `tel:${phone.tel}`;
}

export function getSocialLinks() {
  const { facebook, instagram, instagramHandle } = siteConfig.social;
  const links: Array<{ label: string; href: string }> = [];

  if (facebook) {
    links.push({ label: 'Facebook', href: facebook });
  }

  if (instagram) {
    links.push({ label: instagramHandle ?? 'Instagram', href: instagram });
  }

  return links;
}
