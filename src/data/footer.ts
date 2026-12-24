export interface MarqueeItem {
  text: string;
  outline?: boolean;
}

export interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterColumn {
  heading: string;
  links: FooterLink[];
}

export interface FooterConfig {
  marqueeItems: MarqueeItem[];
  columns: FooterColumn[];
  contactNote: string;
  copyright: string;
  creditPrefix: string;
  creditName: string;
  creditHref: string;
  wordmarkTop: string;
  wordmarkBottom: string;
}

export const footerConfig: FooterConfig = {
  marqueeItems: [
    { text: 'Kanchana Sandalanka' },
    { text: 'Sri Lanka National Fencing Team', outline: true },
    { text: 'Foil Fencing' },
    { text: '42km Colombo Marathon Gold', outline: true },
    { text: 'Badulla to the Piste' },
    { text: 'National Association of Fencing Sri Lanka', outline: true },
    { text: 'Team Sri Lanka' },
  ],
  contactNote: 'For media or federation inquiries.',
  columns: [
    {
      heading: 'Explore',
      links: [
        { label: 'Home', href: '/#hero' },
        { label: 'Medals', href: '/#achievements-intro' },
        { label: 'Gallery', href: '/#gallery' },
        { label: 'Biography', href: '/#biography' },
      ],
    },
    {
      heading: 'Verified Profiles',
      links: [
        { label: 'FIE Athlete Profile', href: 'https://fie.org/athletes/69943', external: true },
        { label: 'Affiliations', href: '/#affiliations' },
      ],
    },
    {
      heading: 'Inquiries',
      links: [
        { label: 'Contact Form', href: '/#contact' },
      ],
    },
  ],
  copyright: '© 2026 Kanchana Sandalanka',
  creditPrefix: 'Built with ❤️ by ',
  creditName: 'Aspire Web Team',
  creditHref: 'https://aspirewebteam.com',
  wordmarkTop: 'KANCHANA',
  wordmarkBottom: 'SANDALANKA',
};
