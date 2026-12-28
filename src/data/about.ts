import type { AboutContent } from '@/types/about';

/**
 * Textos e imágenes de identidad. Los bloques sin `body` o con `published: false`
 * no se renderizan. No rellenar historia, fechas ni equipo hasta confirmación oficial.
 */
export const aboutContent: AboutContent = {
  preview: {
    script: 'Nuestra esencia',
    title: 'Más que una pizza, un momento para compartir.',
    description:
      "En Andrea's Pizza & Pasta encontrarás pizzas, pastas y una variedad de especialidades para disfrutar en compañía.",
    action: {
      label: "Conoce Andrea's",
      href: '/nosotros',
    },
    image: {
      file: 'nosotros',
      alt: "Terraza de entrada de Andrea's Pizza & Pasta por la noche, con visitantes reunidos frente al restaurante",
      kind: 'fachada',
    },
  },
  page: {
    title: 'Nosotros',
    heading: 'Nosotros',
    description:
      "Conoce Andrea's Pizza & Pasta: un restaurante de pizzas, pastas y especialidades para compartir.",
    intro: {
      script: 'Nuestra casa',
      body: "Andrea's Pizza & Pasta es un restaurante para sentarse a compartir. Pizzas, pastas y especialidades de la carta, con cercanía y calidez.",
    },
    gastronomy: {
      title: 'Identidad gastronómica',
      body: 'La carta digital reúne pizzas especiales, pastas, fundidos, botanas, alitas, hamburguesas, ensaladas, postres y bebidas, con ingredientes, tamaños y precios a la vista.',
      published: true,
    },
    closing: {
      title: 'Sigue explorando',
      body: 'Consulta la carta completa o visita contacto para los datos del restaurante.',
      primaryAction: {
        label: 'Explorar menú',
        href: '/menu',
      },
      secondaryAction: {
        label: 'Contacto',
        href: '/contacto',
      },
    },
  },
  brand: {
    logoFile: 'logo-oficial',
  },
};
