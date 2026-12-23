export interface GalleryPhoto {
  id: string;
  caption: string;
  src: string;
  alt: string;
  /** CSS layout slot mirroring landonorris.com scattered vh proportions */
  slot: 's1' | 's2' | 's3' | 's4' | 's5' | 's6' | 's7' | 's8' | 's9' | 's10' | 's11';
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
  calloutOne: 'From the tracks of Badulla to the Asian fencing piste — learning and growing one bout at a time.',
  calloutTwo:
    'Every step along the way owes everything to quiet training, supportive teammates, and the honour of representing Sri Lanka.',
  photos: [
    {
      id: 'medals-portrait',
      caption: '29 MEDALS ACROSS THE YEARS',
      src: '/images/gallery/kanchana-sandalanka-29-medals-studio.webp',
      alt: 'Kanchana Sandalanka smiling in a black blazer wearing her 29 career athletics and fencing medals',
      slot: 's1',
    },
    {
      id: 'track-roots',
      caption: 'WHERE IT STARTED — TRACK',
      src: '/images/gallery/kanchana-sandalanka-mercantile-athletics-track-race-sri-lanka.webp',
      alt: 'Kanchana Sandalanka competing in a distance track race at the Mercantile Athletic Meet in Sri Lanka',
      slot: 's2',
      muted: true,
    },
    {
      id: 'asian-championships-hero',
      caption: 'TEAM SRI LANKA — NEW DELHI',
      src: '/images/gallery/team-sri-lanka-asian-fencing-championships-new-delhi.webp',
      alt: 'Team Sri Lanka fencing squad including Kanchana Sandalanka at the Asian Fencing Championships in New Delhi',
      slot: 's3',
    },
    {
      id: 'national-2012-ceremony',
      caption: 'NATIONAL CHAMPIONSHIP 2012',
      src: '/images/gallery/kanchana-sandalanka-sri-lanka-national-fencing-2012-award-ceremony.webp',
      alt: 'Kanchana Sandalanka receiving a medal at the Sri Lanka National Fencing Championship 2012 award ceremony',
      slot: 's4',
      muted: true,
    },
    {
      id: 'piste-lame-new-delhi',
      caption: 'STEPPING ONTO THE PISTE',
      src: '/images/gallery/kanchana-sandalanka-sri-lame-asian-fencing-piste-new-delhi.webp',
      alt: 'Kanchana Sandalanka wearing her KANCHANA SRI metallic foil lame beside the piste at the Asian Fencing Championships in New Delhi',
      slot: 's5',
    },
    {
      id: 'naf-tracksuit',
      caption: 'WEARING THE NATIONAL COLOURS',
      src: '/images/gallery/kanchana-sandalanka-naf-sri-lanka-tracksuit.webp',
      alt: 'Kanchana Sandalanka smiling in the National Association of Fencing Sri Lanka official tracksuit',
      slot: 's6',
    },
    {
      id: 'national-2013-podium',
      caption: 'NATIONAL PODIUM 2013',
      src: '/images/gallery/kanchana-sandalanka-national-fencing-championship-2013-silver-podium.webp',
      alt: 'Kanchana Sandalanka standing on the second-place podium at the 2013 Sri Lanka National Fencing Championship',
      slot: 's7',
      muted: true,
    },
    {
      id: 'asian-championships-2026-group',
      caption: 'ASIAN CHAMPIONSHIPS 2026 — NEW DELHI',
      src: '/images/gallery/kanchana-sandalanka-asian-fencing-championships-2026-new-delhi-group.webp',
      alt: 'Kanchana Sandalanka with fellow fencers and coaches at the 2026 Asian Fencing Championships in New Delhi',
      slot: 's8',
    },
    {
      id: 'new-delhi-venue',
      caption: 'AT THE CHAMPIONSHIPS — NEW DELHI',
      src: '/images/gallery/kanchana-sandalanka-asian-fencing-championships-venue-new-delhi.webp',
      alt: 'Kanchana Sandalanka in Team Sri Lanka tracksuit at the Asian Fencing Championships venue in New Delhi',
      slot: 's9',
      muted: true,
    },
    {
      id: 'delegation-new-delhi',
      caption: 'SRI LANKA DELEGATION — NEW DELHI',
      src: '/images/gallery/team-sri-lanka-fencing-delegation-new-delhi-airport.webp',
      alt: 'Team Sri Lanka fencing delegation in official navy blazers at Indira Gandhi International Airport in New Delhi',
      slot: 's11',
    },
  ],
};
