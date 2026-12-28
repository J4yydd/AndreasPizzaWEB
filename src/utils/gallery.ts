import { galleryCategories, galleryPhotos } from '@/data/gallery';
import type { GalleryCategoryDefinition, GalleryPhoto } from '@/types/gallery';
import { getGalleryImage } from '@/utils/gallery-image';

export function sortGalleryPhotos(photos: readonly GalleryPhoto[]): GalleryPhoto[] {
  return [...photos].sort((left, right) => {
    if (left.displayOrder !== right.displayOrder) {
      return left.displayOrder - right.displayOrder;
    }

    return left.id.localeCompare(right.id, 'es-MX');
  });
}

export function getUnresolvedGalleryPhotos(
  photos: readonly GalleryPhoto[] = galleryPhotos,
): GalleryPhoto[] {
  return photos.filter((photo) => photo.active && !getGalleryImage(photo.file));
}

export function getVisibleGalleryPhotos(
  photos: readonly GalleryPhoto[] = galleryPhotos,
): GalleryPhoto[] {
  return sortGalleryPhotos(
    photos.filter((photo) => photo.active && Boolean(getGalleryImage(photo.file))),
  );
}

export function getFeaturedGalleryPhotos(
  photos: readonly GalleryPhoto[] = galleryPhotos,
  limit = 5,
): GalleryPhoto[] {
  return getVisibleGalleryPhotos(photos)
    .filter((photo) => photo.featured)
    .slice(0, limit);
}

export function getGalleryPhotosByCategory(
  categoryId: GalleryPhoto['category'],
  photos: readonly GalleryPhoto[] = galleryPhotos,
): GalleryPhoto[] {
  return getVisibleGalleryPhotos(photos).filter((photo) => photo.category === categoryId);
}

export function getPublishedGalleryCategories(
  photos: readonly GalleryPhoto[] = galleryPhotos,
): GalleryCategoryDefinition[] {
  const visible = getVisibleGalleryPhotos(photos);
  const present = new Set(visible.map((photo) => photo.category));

  return galleryCategories
    .filter((category) => present.has(category.id))
    .sort((left, right) => left.displayOrder - right.displayOrder);
}

export function isLandscapePhoto(photo: GalleryPhoto): boolean {
  if (!photo.aspectRatio) {
    const meta = getGalleryImage(photo.file);
    if (!meta) {
      return false;
    }

    return meta.width / meta.height >= 1.35;
  }

  const [width, height] = photo.aspectRatio.split('/').map(Number);
  if (!width || !height) {
    return false;
  }

  return width / height >= 1.35;
}

export function featuredLayoutClass(index: number, count: number): string {
  if (count <= 1) {
    return 'aspect-[16/10]';
  }

  if (count === 2) {
    return index === 0 ? 'aspect-[16/10]' : 'aspect-square';
  }

  if (count === 3) {
    if (index === 0) {
      return 'col-span-2 aspect-[16/10] lg:col-span-7 lg:row-span-2 lg:aspect-auto lg:min-h-[30rem]';
    }

    return 'aspect-[4/3] lg:col-span-5 lg:aspect-auto';
  }

  if (count === 4) {
    if (index === 0) {
      return 'col-span-2 aspect-[16/10] lg:col-span-7 lg:row-span-2 lg:min-h-[28rem] lg:aspect-auto';
    }

    if (index === 3) {
      return 'col-span-2 aspect-[16/9] lg:col-span-12';
    }

    return 'aspect-[4/3] lg:col-span-5 lg:aspect-auto';
  }

  if (index === 0) {
    return 'col-span-2 aspect-[16/10] lg:col-span-8 lg:row-span-2 lg:min-h-[28rem] lg:aspect-auto';
  }

  if (index === 1 || index === 2) {
    return 'aspect-[4/3] lg:col-span-4 lg:aspect-auto';
  }

  return 'aspect-[16/10] lg:col-span-6';
}

export function featuredGridClass(count: number): string {
  if (count <= 1) {
    return 'grid grid-cols-1';
  }

  if (count === 2) {
    return 'grid grid-cols-1 sm:grid-cols-2';
  }

  if (count === 3) {
    return 'grid grid-cols-2 lg:grid-cols-12 lg:grid-rows-2';
  }

  return 'grid grid-cols-2 lg:grid-cols-12';
}

export function galleryPageItemClass(photo: GalleryPhoto): string {
  if (isLandscapePhoto(photo)) {
    return 'col-span-2 aspect-[16/10] md:col-span-2';
  }

  return 'col-span-1 aspect-[4/5]';
}
