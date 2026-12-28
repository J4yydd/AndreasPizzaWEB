import type { ImageMetadata } from 'astro';

const menuImageModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/menu/*.{avif,webp,jpg,jpeg,png}',
  { eager: true },
);

export function getMenuImage(fileStem?: string): ImageMetadata | undefined {
  if (!fileStem) {
    return undefined;
  }

  const match = Object.entries(menuImageModules).find(([path]) => {
    const fileName = path.split('/').pop() ?? '';
    return fileName.startsWith(`${fileStem}.`);
  });

  return match?.[1].default;
}
