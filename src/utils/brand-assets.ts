import type { ImageMetadata } from 'astro';
import { aboutContent } from '@/data/about';

const brandAssetModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/brand/*.{avif,webp,jpg,jpeg,png}',
  { eager: true },
);

function getBrandFile(fileStem?: string): ImageMetadata | undefined {
  if (!fileStem) {
    return undefined;
  }

  const match = Object.entries(brandAssetModules).find(([path]) => {
    const fileName = path.split('/').pop() ?? '';
    return fileName.startsWith(`${fileStem}.`);
  });

  return match?.[1].default;
}

export function getBrandLogo(): ImageMetadata | undefined {
  return getBrandFile(aboutContent.brand.logoFile);
}

export function getBrandCharacter(): ImageMetadata | undefined {
  return getBrandFile(aboutContent.brand.characterFile);
}
