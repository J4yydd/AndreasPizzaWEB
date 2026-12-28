export const GALLERY_CATEGORY_IDS = [
  'pizzas',
  'pastas',
  'especialidades',
  'restaurante',
  'cocina',
] as const;

export type GalleryCategoryId = (typeof GALLERY_CATEGORY_IDS)[number];

/** Proporción editorial CSS, por ejemplo `4/5` o `16/9`. */
export type GalleryAspectRatio = `${number}/${number}`;

export interface GalleryPhoto {
  id: string;
  /** Ruta relativa a src/assets/images/gallery/, sin extensión. */
  file: string;
  alt: string;
  title?: string;
  caption?: string;
  category: GalleryCategoryId;
  featured: boolean;
  active: boolean;
  displayOrder: number;
  aspectRatio?: GalleryAspectRatio;
  /** Valor CSS de object-position, por ejemplo `50% 40%`. */
  focalPoint?: string;
}

export interface GalleryCategoryDefinition {
  id: GalleryCategoryId;
  label: string;
  displayOrder: number;
}

export interface GalleryCopy {
  previewScript: string;
  previewTitle: string;
  previewDescription: string;
  previewActionLabel: string;
  previewActionHref: string;
  pageTitle: string;
  pageHeading: string;
  pageScript: string;
  pageDescription: string;
  emptyTitle: string;
  emptyDescription: string;
  filterAllLabel: string;
  lightboxLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
}
