import type { ImageMetadata } from 'astro';

const galleryImageModules = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/images/gallery/**/*.{avif,webp,jpg,jpeg,png}',
  { eager: true },
);

export function getGalleryImage(file?: string): ImageMetadata | undefined {
  if (!file) {
    return undefined;
  }

  const stem = file.replace(/\.(avif|webp|jpe?g|png)$/i, '');
  const needle = `/gallery/${stem}.`;

  const match = Object.entries(galleryImageModules).find(([path]) => {
    const normalized = path.replace(/\\/g, '/');
    return normalized.includes(needle);
  });

  return match?.[1].default;
}

export function listGalleryImageFiles(): string[] {
  return Object.keys(galleryImageModules);
}
