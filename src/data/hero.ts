export interface HeroBeat {
  kicker: string;
  title: string;
  subtitle: string;
  start: number;
  end: number;
}

export interface HeroConfig {
  sectionId: string;
  accessibleH1: string;
  posterAlt: string;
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
  frameCount: 48,
  framePathPrefix: '/hero-frames/frame-',
  frameExtension: 'webp',
  scrollLabel: 'SCROLL',
  beats: [
    {
      kicker: '01 / 05 — SRI LANKA FOIL',
      title: 'KANCHANA',
      subtitle: 'Stillness before the steel moves.',
      start: 0.0,
      end: 0.14,
    },
    {
      kicker: '02 / 05 — ARMOR',
      title: 'EN GARDE',
      subtitle: '3× Sri Lanka National Fencing medalist.',
      start: 0.16,
      end: 0.42,
    },
    {
      kicker: '03 / 05 — THE PISTE',
      title: 'PRÊTE',
      subtitle: "From Badulla's distance tracks to the international piste.",
      start: 0.44,
      end: 0.7,
    },
    {
      kicker: '04 / 05 — STRIKE',
      title: 'ALLEZ',
      subtitle: 'Team Sri Lanka — Asian & South Asian Fencing Championships.',
      start: 0.72,
      end: 0.87,
    },
    {
      kicker: '05 / 05 — VALID TOUCH',
      title: 'TOUCH',
      subtitle: '29 career medals forged in endurance and precision.',
      start: 0.89,
      end: 1.0,
    },
  ],
};
