export interface HeroAction {
  label: string;
  href: string;
}

export interface HeroImageConfig {
  /** Nombre del archivo en src/assets/images/hero/, sin extensión. */
  file: string;
  alt: string;
  width: number;
  height: number;
}

export interface HeroContent {
  kicker: string;
  title: string;
  titleLines: readonly [string, string];
  description: string;
  primaryAction: HeroAction;
  secondaryAction: HeroAction;
  image: HeroImageConfig;
}
