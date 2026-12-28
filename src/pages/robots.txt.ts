import type { APIRoute } from 'astro';
import { siteConfig } from '@/config/site';

export const GET: APIRoute = () => {
  const lines = ['User-agent: *'];

  if (siteConfig.indexingEnabled && siteConfig.siteUrl) {
    lines.push('Allow: /', `Sitemap: ${siteConfig.siteUrl}/sitemap-index.xml`);
  } else {
    lines.push('Disallow: /');
  }

  return new Response(`${lines.join('\n')}\n`, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
