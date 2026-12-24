export interface BiographyCta {
  label: string;
  href: string;
  variant: 'primary' | 'secondary';
  external?: boolean;
}

export interface CompetitionRecordRow {
  year: string;
  championship: string;
  discipline: string;
  location: string;
  result: string;
  highlight?: 'gold' | 'silver' | 'bronze' | 'international' | 'hiatus';
  isHiatus?: boolean;
}

export interface BiographyConfig {
  sectionId: string;
  bannerSolid: string;
  bannerOutline: string;
  leadBefore: string;
  leadAccent: string;
  leadAfter: string;
  cutoutSrc?: string;
  cutoutAlt?: string;
  interludeSrc: string;
  interludeAlt: string;
  interludeCaption: string;
  paragraphs: string[];
  ctas: BiographyCta[];
  recordSolid: string;
  recordOutline: string;
  recordSubtitle: string;
  recordCaption: string;
  records: CompetitionRecordRow[];
}

export const biographyConfig: BiographyConfig = {
  sectionId: 'biography',
  bannerSolid: 'HER',
  bannerOutline: 'BIOGRAPHY',
  leadBefore: 'From Badulla’s running tracks to the ',
  leadAccent: 'international piste',
  leadAfter: ' — a journey shaped by patience, steady work, and gratitude.',
  interludeSrc: '/images/kanchana-sandalanka-foil-training-bout-studio.webp',
  interludeAlt:
    'Kanchana Sandalanka executing a foil lunge during a training bout in full fencing mask and white jacket',
  interludeCaption: 'QUIET PRACTICE — FOIL TRAINING',
  paragraphs: [
    'Growing up in Badulla, Kanchana Sandalanka first found her footing on the athletics track—running 800m, 5,000m, and 10,000m races alongside relay teams, and earning a gold medal at the 10th Colombo Marathon (42km). Those early years taught her patience, discipline, and how much quiet preparation happens long before race day.',
    'When she later stepped onto the fencing piste, she started as a learner all over again. With the guidance of her coaches and teammates under the National Association of Fencing Sri Lanka, she earned national gold and silver medals in 2012–2013. After a long spell away from competition due to injury, she worked her way back to training, returned to the national senior podium in 2025, and had the honour of wearing Sri Lanka’s colours at the Senior Asian and South Asian Fencing Championships.',
    'For Kanchana, every bout is still a chance to keep learning, support the next generation of Sri Lankan fencers, and represent her home town and country with respect.',
  ],
  ctas: [
    {
      label: 'FIE Athlete Profile',
      href: 'https://fie.org/athletes/69943',
      variant: 'primary',
      external: true,
    },
    {
      label: 'Media & Inquiries',
      href: '/#contact',
      variant: 'secondary',
    },
  ],
  recordSolid: 'COMPETITION',
  recordOutline: 'RECORD',
  recordSubtitle: 'Verified national and international milestones.',
  recordCaption:
    'Selected verified national and international fencing and athletics milestones for Kanchana Sandalanka.',
  records: [
    {
      year: '2026',
      championship: 'Asian Senior Fencing Championships',
      discipline: 'Women’s Foil (Team Sri Lanka)',
      location: 'New Delhi, India',
      result: 'International Representative',
      highlight: 'international',
    },
    {
      year: '2025',
      championship: 'Sri Lanka Senior Fencing Competition',
      discipline: 'Women’s Foil',
      location: 'Sri Lanka',
      result: 'Bronze Medal',
      highlight: 'bronze',
    },
    {
      year: '2014–2024',
      championship: 'Away from Competition',
      discipline: 'Injury & Recovery',
      location: '—',
      result: 'Did not compete (Injury)',
      highlight: 'hiatus',
      isHiatus: true,
    },
    {
      year: '2013',
      championship: 'Sri Lanka National Fencing Championship',
      discipline: 'Women’s Foil',
      location: 'Sri Lanka',
      result: 'Silver Medal',
      highlight: 'silver',
    },
    {
      year: '2012',
      championship: 'Sri Lanka National Fencing Championship',
      discipline: 'Women’s Foil',
      location: 'Sri Lanka',
      result: 'Gold & Silver Medals',
      highlight: 'gold',
    },
    {
      year: '2012',
      championship: '29th Annual Mercantile Athletic Meet',
      discipline: 'Track & Field',
      location: 'Sri Lanka',
      result: '2× Gold Medals',
      highlight: 'gold',
    },
    {
      year: '2010',
      championship: '10th Colombo Marathon',
      discipline: '42km Full Marathon',
      location: 'Colombo, Sri Lanka',
      result: 'Gold Medal',
      highlight: 'gold',
    },
    {
      year: '2009–2010',
      championship: 'Uva Provincial & Badulla District Youth Sports Festivals',
      discipline: 'Track & Field (800m–10,000m)',
      location: 'Badulla, Uva Province',
      result: 'Gold, Silver & Bronze Medals',
      highlight: 'gold',
    },
  ],
};
