import { navigation } from '@/data/navigation';
import type { SiteConfig, SiteHours } from '@/types/site';

const siteUrl = import.meta.env.PUBLIC_SITE_URL?.replace(/\/$/, '');
const indexingEnabled = import.meta.env.PUBLIC_INDEXING_ENABLED === 'true';
const googleSiteVerification = import.meta.env.PUBLIC_GOOGLE_SITE_VERIFICATION;

const weeklyHours: readonly SiteHours[] = [
  { id: 'monday', schemaDay: 'Monday', label: 'Lunes', closed: false, opens: '10:00', closes: '22:00' },
  { id: 'tuesday', schemaDay: 'Tuesday', label: 'Martes', closed: true },
  { id: 'wednesday', schemaDay: 'Wednesday', label: 'Miércoles', closed: false, opens: '10:00', closes: '22:00' },
  { id: 'thursday', schemaDay: 'Thursday', label: 'Jueves', closed: false, opens: '10:00', closes: '22:00' },
  { id: 'friday', schemaDay: 'Friday', label: 'Viernes', closed: false, opens: '10:00', closes: '22:00' },
  { id: 'saturday', schemaDay: 'Saturday', label: 'Sábado', closed: false, opens: '10:00', closes: '22:00' },
  { id: 'sunday', schemaDay: 'Sunday', label: 'Domingo', closed: false, opens: '10:00', closes: '22:00' },
];

export const siteConfig: SiteConfig = {
  name: "Andrea's Pizza & Pasta",
  legalName: "Andrea's Pizza & Pasta",
  locale: 'es-MX',
  timeZone: 'America/Mexico_City',
  defaultTitle: "Andrea's Pizza & Pasta",
  defaultDescription:
    "Andrea's Pizza & Pasta en Jerez, Zacatecas. Pizzas, pastas y especialidades.",
  titleSeparator: ' | ',
  indexingEnabled,
  siteUrl,
  googleSiteVerification,
  cuisines: ['Pizza', 'Pasta'],
  social: {
    facebook: 'https://www.facebook.com/share/1AZ4KwaChB/?mibextid=wwXIfr',
    instagram: 'https://www.instagram.com/andr.easpizza/',
    instagramHandle: '@andr.easpizza',
  },
  contact: {
    phone: {
      display: '494 945 4391',
      tel: '+524949454391',
    },
    whatsapp: {
      display: '494 942 3409',
      e164: '+524949423409',
      url: 'https://wa.me/524949423409',
      message: "Hola, Andrea's Pizza & Pasta. Me gustaría solicitar información.",
    },
  },
  location: {
    street: '16 de Septiembre',
    exteriorNumber: '92',
    reference: 'esquina con calle Galeana',
    streetAddress: '16 de Septiembre 92, esquina con Galeana',
    addressLocality: 'Jerez de García Salinas',
    displayLocality: 'Jerez',
    addressRegion: 'Zacatecas',
    postalCode: '99300',
    addressCountry: 'MX',
    displayAddress:
      '16 de Septiembre #92, esquina con Galeana, C.P. 99300, Jerez, Zacatecas, México',
    latitude: 22.6529335,
    longitude: -102.9840558,
    googleMapsUrl: 'https://maps.app.goo.gl/zcaEConLzqwhusRd6',
    googleMapsEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3682.0229346419474!2d-102.9840558!3d22.6529335!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8682effdc5a8cd6d%3A0xbda14fb820f3e3ba!2sAndrea’s%20PIZZA%20Y%20PASTA!5e0!3m2!1ses!2smx!4v1798409041472!5m2!1ses!2smx',
  },
  hours: weeklyHours,
  navigation,
  logo: {
    src: undefined,
    width: 184,
    height: 56,
    alt: "Andrea's Pizza & Pasta",
  },
};
