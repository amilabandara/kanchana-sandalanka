export interface GalleryPhoto {
  id: string;
  caption: string;
  src: string;
  alt: string;
  /** CSS layout slot mirroring landonorris.com scattered vh proportions */
  slot: 's1' | 's2' | 's3' | 's4' | 's5' | 's6' | 's7' | 's8';
  muted?: boolean;
}

export interface GalleryConfig {
  sectionId: string;
  eyebrow: string;
  calloutOne: string;
  calloutTwo: string;
  photos: GalleryPhoto[];
}

export const galleryConfig: GalleryConfig = {
  sectionId: 'gallery',
  eyebrow: 'GALLERY',
  calloutOne: 'From the tracks of Badulla to the Asian fencing piste — built one bout at a time.',
  calloutTwo: 'Every medal carries years of quiet training, discipline, and pride in representing Sri Lanka.',
  photos: [
    {
      id: 'foil-kit',
      caption: 'SRI LANKA FOIL KIT',
      src: '/images/gallery/kanchana-sandalanka-sri-lanka-foil-kit.webp',
      alt: 'Kanchana Sandalanka in Sri Lanka white fencing kit holding her foil and mask',
      slot: 's1',
    },
    {
      id: 'medals-archival',
      caption: '29 CAREER MEDALS',
      src: '/images/gallery/kanchana-sandalanka-29-medals-studio.webp',
      alt: 'Kanchana Sandalanka wearing her 29 national and international athletics and fencing medals',
      slot: 's2',
      muted: true,
    },
    {
      id: 'asian-championships-hero',
      caption: 'ASIAN SENIOR CHAMPIONSHIPS, NEW DELHI 2026',
      src: '/images/gallery/team-sri-lanka-asian-fencing-championships-new-delhi.webp',
      alt: 'Team Sri Lanka fencing squad including Kanchana Sandalanka at the 2026 Asian Fencing Championships in New Delhi',
      slot: 's3',
    },
    {
      id: 'focus-archival',
      caption: 'THE PISTE — FOCUS',
      src: '/hero-frames/frame-018.webp',
      alt: 'Kanchana Sandalanka preparing in her fencing mask before a bout',
      slot: 's4',
      muted: true,
    },
    {
      id: 'naf-tracksuit',
      caption: 'TEAM SRI LANKA — NAF',
      src: '/images/gallery/kanchana-sandalanka-naf-sri-lanka-tracksuit.webp',
      alt: 'Kanchana Sandalanka wearing the National Association of Fencing Sri Lanka official tracksuit',
      slot: 's5',
    },
    {
      id: 'en-garde-frame',
      caption: 'EN GARDE — STANCE',
      src: '/hero-frames/frame-032.webp',
      alt: 'Kanchana Sandalanka in en garde foil fencing stance',
      slot: 's6',
    },
    {
      id: 'foil-portrait-archival',
      caption: 'NATIONAL FOIL',
      src: '/images/gallery/kanchana-sandalanka-sri-lanka-foil-kit.webp',
      alt: 'Kanchana Sandalanka holding her foil and black fencing mask',
      slot: 's7',
      muted: true,
    },
    {
      id: 'lunge-hero',
      caption: 'FOIL LUNGE — ALLEZ',
      src: '/hero-frames/frame-046.webp',
      alt: 'Kanchana Sandalanka executing a full foil lunge on the piste',
      slot: 's8',
    },
  ],
};
