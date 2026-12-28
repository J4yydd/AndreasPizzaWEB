import type { ImageMetadata } from 'astro';
import { heroContent } from '@/data/hero';

const heroImageModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/hero/*.{avif,webp,jpg,jpeg,png}',
  { eager: true },
);

export function getHeroImage(): ImageMetadata | undefined {
  const entries = Object.entries(heroImageModules);
  const preferred = entries.find(([path]) => {
    const fileName = path.split('/').pop() ?? '';
    return fileName.startsWith(`${heroContent.image.file}.`);
  });

  return preferred?.[1].default ?? entries[0]?.[1].default;
}
