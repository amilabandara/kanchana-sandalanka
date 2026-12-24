export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface SiteConfig {
  brand: {
    name: string;
    firstName: string;
    lastName: string;
    href: string;
    logoSrc?: string;
    logoAlt: string;
  };
  seo: {
    origin: string;
    title: string;
    description: string;
    ogImage: string;
    sameAs: string[];
    gaMeasurementId?: string;
  };
  navigation: {
    primary: NavItem[];
    cta: NavItem;
    mobileUtility: NavItem[];
    labels: {
      primaryNav: string;
      mobileDrawer: string;
      openMenu: string;
      closeMenu: string;
    };
  };
}

export const siteConfig: SiteConfig = {
  brand: {
    name: 'Kanchana Sandalanka',
    firstName: 'KANCHANA',
    lastName: 'SANDALANKA',
    href: '/',
    logoAlt: 'Kanchana Sandalanka — Sri Lanka National Foil Fencer',
  },
  seo: {
    origin: 'https://kanchanasandalanka.com',
    title: 'Kanchana Sandalanka | Sri Lanka National Foil Fencer & Distance Athlete',
    description:
      'Official website of Kanchana Sandalanka — 3x Sri Lanka National Fencing medalist (Gold, Silver, Bronze), Team Sri Lanka international foil fencer, and former distance runner from Badulla.',
    ogImage: '/images/gallery/team-sri-lanka-asian-fencing-championships-new-delhi.webp',
    sameAs: ['https://fie.org/athletes/69943'],
    gaMeasurementId: 'G-2G2FKQZFJ3',
  },
  navigation: {
    primary: [
      { label: 'Medals', href: '/#achievements-intro' },
      { label: 'Gallery', href: '/#gallery' },
      { label: 'Biography', href: '/#biography' },
      { label: 'Affiliations', href: '/#affiliations' },
    ],
    cta: {
      label: 'Contact',
      href: '/#contact',
    },
    mobileUtility: [
      { label: 'FIE Profile', href: 'https://fie.org/athletes/69943', external: true },
      { label: 'Contact & Inquiries', href: '/#contact' },
    ],
    labels: {
      primaryNav: 'Primary navigation',
      mobileDrawer: 'Mobile navigation',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
  },
};
