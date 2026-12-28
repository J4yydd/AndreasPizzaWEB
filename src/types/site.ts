export interface SiteSocial {
  instagram?: string;
  instagramHandle?: string;
  facebook?: string;
  tiktok?: string;
}

export interface SitePhone {
  display: string;
  tel: string;
}

export interface SiteWhatsApp {
  display: string;
  e164: string;
  /** URL base `https://wa.me/52…` sin mensaje. */
  url: string;
  message?: string;
}

export interface SiteContact {
  phone?: SitePhone;
  whatsapp?: SiteWhatsApp;
  email?: string;
}

export interface SiteLocation {
  street?: string;
  exteriorNumber?: string;
  reference?: string;
  streetAddress?: string;
  addressLocality?: string;
  /** Nombre corto para interfaz, p. ej. Jerez. */
  displayLocality?: string;
  addressRegion?: string;
  postalCode?: string;
  addressCountry?: string;
  /** Dirección completa para la interfaz. */
  displayAddress?: string;
  latitude?: number;
  longitude?: number;
  googleMapsUrl?: string;
  /** URL `src` del iframe oficial, cuando exista. */
  googleMapsEmbedUrl?: string;
}

export type WeekdayId =
  | 'monday'
  | 'tuesday'
  | 'wednesday'
  | 'thursday'
  | 'friday'
  | 'saturday'
  | 'sunday';

export type SchemaWeekday =
  | 'Monday'
  | 'Tuesday'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday'
  | 'Saturday'
  | 'Sunday';

export interface SiteHours {
  id: WeekdayId;
  schemaDay: SchemaWeekday;
  label: string;
  closed: boolean;
  /** Hora de apertura `HH:mm` en 24 h. Ausente si está cerrado. */
  opens?: string;
  /** Hora de cierre `HH:mm` en 24 h, exclusiva. Ausente si está cerrado. */
  closes?: string;
}

export interface NavItem {
  href: string;
  label: string;
  emphasis?: boolean;
}

export interface BrandLogo {
  src?: string;
  width: number;
  height: number;
  alt: string;
}

export interface SiteConfig {
  name: string;
  legalName: string;
  locale: 'es-MX';
  /** IANA, p. ej. America/Mexico_City. */
  timeZone: string;
  defaultTitle: string;
  defaultDescription: string;
  titleSeparator: string;
  indexingEnabled: boolean;
  siteUrl?: string;
  googleSiteVerification?: string;
  cuisines: readonly string[];
  social: SiteSocial;
  contact: SiteContact;
  location: SiteLocation;
  hours: readonly SiteHours[];
  navigation: readonly NavItem[];
  logo: BrandLogo;
}
