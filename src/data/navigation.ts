import type { NavItem } from '@/types/site';

export const navigation: readonly NavItem[] = [
  { href: '/', label: 'Inicio' },
  { href: '/menu', label: 'Menú', emphasis: true },
  { href: '/promociones', label: 'Promociones' },
  { href: '/galeria', label: 'Galería' },
  { href: '/nosotros', label: 'Nosotros' },
  { href: '/contacto', label: 'Contacto' },
];
