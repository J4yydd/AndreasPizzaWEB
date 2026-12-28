export type AboutImageKind =
  | 'fachada'
  | 'interior'
  | 'mesas'
  | 'cocina'
  | 'preparacion'
  | 'personal'
  | 'producto'
  | 'marca';

export interface AboutAction {
  label: string;
  href: string;
}

export interface AboutImageRef {
  /** Nombre de archivo en src/assets/images/about/, sin extensión. */
  file: string;
  alt: string;
  kind: AboutImageKind;
  caption?: string;
}

export interface AboutNarrative {
  title: string;
  body: string;
  script?: string;
  image?: AboutImageRef;
  imagePosition?: 'start' | 'end';
  /** Si es false, el bloque no se publica. */
  published?: boolean;
}

export interface AboutTeamMember {
  name: string;
  role?: string;
  image?: AboutImageRef;
}

export interface AboutMilestone {
  year: string;
  label: string;
}

export interface AboutBrandAssets {
  /** Nombre de archivo en src/assets/brand/, sin extensión. */
  logoFile?: string;
  /** Personaje oficial. No sustituir con ilustraciones genéricas. */
  characterFile?: string;
  characterAlt?: string;
}

export interface AboutPreviewCopy {
  script: string;
  title: string;
  description: string;
  action: AboutAction;
  image?: AboutImageRef;
}

export interface AboutPageCopy {
  title: string;
  heading: string;
  description: string;
  intro: {
    script?: string;
    body: string;
  };
  history?: AboutNarrative;
  gastronomy?: AboutNarrative;
  space?: AboutNarrative;
  kitchen?: AboutNarrative;
  quote?: string;
  foundedYear?: number;
  milestones?: readonly AboutMilestone[];
  team?: readonly AboutTeamMember[];
  closing: {
    title: string;
    body: string;
    primaryAction: AboutAction;
    secondaryAction: AboutAction;
  };
}

export interface AboutContent {
  preview: AboutPreviewCopy;
  page: AboutPageCopy;
  brand: AboutBrandAssets;
}
