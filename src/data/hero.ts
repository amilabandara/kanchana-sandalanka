export interface HeroBeat {
  title: string;
  subtitle: string;
  start: number;
  end: number;
}

export interface HeroConfig {
  sectionId: string;
  accessibleH1: string;
  posterAlt: string;
  mobileHeroSrc: string;
  mobileHeroAlt: string;
  frameCount: number;
  framePathPrefix: string;
  frameExtension: string;
  scrollLabel: string;
  beats: HeroBeat[];
}

export const heroConfig: HeroConfig = {
  sectionId: 'hero',
  accessibleH1: 'Kanchana Sandalanka — Sri Lanka National Foil Fencer',
  posterAlt: 'Kanchana Sandalanka, Sri Lanka National Foil Fencer, preparing for a foil lunge',
  mobileHeroSrc: '/images/kanchana-sandalanka-foil-lunge-mobile-hero.webp',
  mobileHeroAlt:
    'Kanchana Sandalanka executing a full foil lunge on the piste wearing her KANCHANA metallic lame and Sri Lanka flag patch',
  frameCount: 48,
  framePathPrefix: '/hero-frames/frame-',
  frameExtension: 'webp',
  scrollLabel: 'SCROLL',
  beats: [
    {
      title: 'KANCHANA',
      subtitle: 'Sri Lanka National Team Fencer',
      start: 0.0,
      end: 0.36,
    },
    {
      title: 'EN GARDE',
      subtitle: '3× Sri Lanka National Fencing Medalist',
      start: 0.38,
      end: 0.58,
    },
    {
      title: 'PRÊTS',
      subtitle: 'From marathon to international piste.',
      start: 0.6,
      end: 0.74,
    },
    {
      title: 'ALLEZ',
      subtitle: 'Team Sri Lanka — Asian & South Asian Fencing Championships.',
      start: 0.76,
      end: 0.89,
    },
    {
      title: 'TOUCH',
      subtitle: 'Honours earned across international, national, provincial, and local competition.',
      start: 0.91,
      end: 1.0,
    },
  ],
};
