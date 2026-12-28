import type { ImageMetadata } from 'astro';

const promotionImageModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/promotions/*.{avif,webp,jpg,jpeg,png}',
  { eager: true },
);

export function getPromotionImage(fileStem?: string): ImageMetadata | undefined {
  if (!fileStem) {
    return undefined;
  }

  const match = Object.entries(promotionImageModules).find(([path]) => {
    const fileName = path.split('/').pop() ?? '';
    return fileName.startsWith(`${fileStem}.`);
  });

  return match?.[1].default;
}
