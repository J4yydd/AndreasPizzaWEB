import type {
  GalleryCategoryDefinition,
  GalleryCopy,
  GalleryPhoto,
} from '@/types/gallery';

/**
 * Fotografías oficiales. Vacío hasta que existan archivos reales en
 * src/assets/images/gallery/{categoría}/ y se registren aquí.
 * Las entradas sin archivo correspondiente se omiten.
 */
const officialPhotos: GalleryPhoto[] = [
  {
    id: 'restaurante-fachada',
    file: 'restaurante/fachada',
    alt: "Fachada nocturna de Andrea's Pizza & Pasta en Jerez, con la entrada iluminada, mesas en la acera y el letrero del restaurante",
    title: 'Fachada',
    category: 'restaurante',
    featured: true,
    active: true,
    displayOrder: 1,
    aspectRatio: '3/2',
    focalPoint: '58% 42%',
  },
  {
    id: 'restaurante-interior',
    file: 'restaurante/interior',
    alt: "Interior de Andrea's Pizza & Pasta, con la barra ilustrada de la marca, sillas y el mural de tamaños de pizza",
    title: 'Interior',
    category: 'restaurante',
    featured: false,
    active: true,
    displayOrder: 2,
    aspectRatio: '1/1',
    focalPoint: '42% 68%',
  },
];

/** Solo desarrollo, y únicamente si el archivo existe. No se publica. */
const demoPhotos: GalleryPhoto[] = [
  {
    id: 'demo-principal',
    file: 'pizzas/dev-principal',
    alt: 'Imagen de prueba para la composición destacada. No es una fotografía del restaurante.',
    title: 'Prueba',
    category: 'pizzas',
    featured: true,
    active: true,
    displayOrder: 1,
    aspectRatio: '4/3',
  },
  {
    id: 'demo-secundaria',
    file: 'pizzas/dev-secundaria',
    alt: 'Imagen de prueba vertical. No corresponde a un platillo real.',
    title: 'Prueba',
    category: 'pizzas',
    featured: true,
    active: true,
    displayOrder: 2,
    aspectRatio: '4/5',
  },
  {
    id: 'demo-pasta',
    file: 'pastas/dev-pasta',
    alt: 'Imagen de prueba de la categoría pastas. No es contenido oficial.',
    title: 'Prueba',
    category: 'pastas',
    featured: true,
    active: true,
    displayOrder: 3,
    aspectRatio: '4/3',
  },
  {
    id: 'demo-alitas',
    file: 'especialidades/dev-alitas',
    alt: 'Imagen de prueba horizontal. No es una especialidad del menú.',
    title: 'Prueba',
    category: 'especialidades',
    featured: true,
    active: true,
    displayOrder: 4,
    aspectRatio: '16/9',
  },
  {
    id: 'demo-interior',
    file: 'restaurante/dev-interior',
    alt: 'Imagen de prueba de espacio. No es el interior del restaurante.',
    title: 'Prueba',
    category: 'restaurante',
    featured: true,
    active: true,
    displayOrder: 5,
    aspectRatio: '16/10',
  },
];

export const galleryPhotos: GalleryPhoto[] = import.meta.env.DEV
  ? [...officialPhotos, ...demoPhotos]
  : officialPhotos;

export const galleryCategories: readonly GalleryCategoryDefinition[] = [
  { id: 'pizzas', label: 'Pizzas', displayOrder: 1 },
  { id: 'pastas', label: 'Pastas', displayOrder: 2 },
  { id: 'especialidades', label: 'Especialidades', displayOrder: 3 },
  { id: 'restaurante', label: 'Restaurante', displayOrder: 4 },
  { id: 'cocina', label: 'Nuestra cocina', displayOrder: 5 },
];

export const galleryCopy: GalleryCopy = {
  previewScript: 'En imágenes',
  previewTitle: "Conoce Andrea's",
  previewDescription: 'Descubre nuestros platillos y espacios a través de nuestra galería.',
  previewActionLabel: 'Explorar galería',
  previewActionHref: '/galeria',
  pageTitle: 'Galería',
  pageHeading: 'Nuestra galería',
  pageScript: 'Cada imagen, un sabor',
  pageDescription: "Conoce Andrea's Pizza & Pasta a través de nuestros platillos y espacios.",
  emptyTitle: 'Todavía no hay fotografías publicadas',
  emptyDescription:
    'Cuando el restaurante comparta imágenes oficiales, aparecerán en esta galería.',
  filterAllLabel: 'Todas',
  lightboxLabel: 'Fotografía ampliada',
  closeLabel: 'Cerrar fotografía',
  previousLabel: 'Fotografía anterior',
  nextLabel: 'Fotografía siguiente',
};
