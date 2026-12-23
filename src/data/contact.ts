export interface ContactDetail {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

export interface ContactConfig {
  sectionId: string;
  bannerSolid: string;
  bannerOutline: string;
  intro: string;
  /** Optional Formspree / Web3Forms / backend POST URL. Leave empty until deployed. */
  endpoint: string;
  topics: string[];
  details: ContactDetail[];
  submitLabel: string;
  successMessage: string;
}

export const contactConfig: ContactConfig = {
  sectionId: 'contact',
  bannerSolid: 'GET IN',
  bannerOutline: 'TOUCH',
  intro:
    'For media requests, federation correspondence, or a simple note — feel free to send a message below.',
  endpoint: '',
  topics: ['Media & Press', 'Federation & Events', 'General Message'],
  details: [
    {
      label: 'Discipline',
      value: 'Foil Fencing — Team Sri Lanka',
    },
    {
      label: 'Affiliation',
      value: 'National Association of Fencing Sri Lanka',
    },
    {
      label: 'Official Profile',
      value: 'FIE Athlete #69943',
      href: 'https://fie.org/athletes/69943',
      external: true,
    },
  ],
  submitLabel: 'Send Message',
  successMessage: 'Thank you for reaching out. Your message has been received.',
};
