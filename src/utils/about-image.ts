import type { ImageMetadata } from 'astro';
import type { AboutImageRef } from '@/types/about';

const aboutImageModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/about/*.{avif,webp,jpg,jpeg,png}',
  { eager: true },
);

export function getAboutImage(image?: AboutImageRef): ImageMetadata | undefined {
  if (!image?.file) {
    return undefined;
  }

  const match = Object.entries(aboutImageModules).find(([path]) => {
    const fileName = path.split('/').pop() ?? '';
    return fileName.startsWith(`${image.file}.`);
  });

  return match?.[1].default;
}
