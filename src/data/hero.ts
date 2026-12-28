import type { HeroContent } from '@/types/hero';

export const heroContent: HeroContent = {
  kicker: 'Un sabor para compartir',
  title: "Andrea's Pizza & Pasta",
  titleLines: ["Andrea's", 'Pizza & Pasta'],
  description:
    'Descubre nuestro menú, conoce nuestras especialidades y disfruta de las promociones que tenemos para ti.',
  primaryAction: {
    label: 'Explorar menú',
    href: '/menu',
  },
  secondaryAction: {
    label: 'Ver promociones',
    href: '/promociones',
  },
  image: {
    file: 'prinicipal',
    alt: "Interior de Andrea's Pizza & Pasta: barra con la ilustración de la marca, sillas y el mural de tamaños de pizza",
    width: 1280,
    height: 1280,
  },
};
