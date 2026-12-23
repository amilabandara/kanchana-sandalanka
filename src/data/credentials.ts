export interface CredentialItem {
  id: string;
  code: string;
  name: string;
  href?: string;
  logoSrc?: string;
  logoAlt?: string;
}

export interface CredentialsConfig {
  sectionId: string;
  heading: string;
  items: CredentialItem[];
}

export const credentialsConfig: CredentialsConfig = {
  sectionId: 'affiliations',
  heading: 'Affiliations & Federations',
  items: [
    {
      id: 'fie',
      code: 'FIE',
      name: 'International Fencing Federation · Athlete #69943',
      href: 'https://fie.org/athletes/69943',
    },
    {
      id: 'nafsl',
      code: 'NAFSL',
      name: 'National Association of Fencing Sri Lanka',
    },
    {
      id: 'team-sri-lanka',
      code: 'TEAM SRI LANKA',
      name: 'Asian & South Asian Fencing Championships',
    },
    {
      id: 'ryo-fencing-club',
      code: 'RYO FENCING CLUB',
      name: 'Current Fencing Club · Sri Lanka',
    },
    {
      id: 'colombo-marathon',
      code: 'COLOMBO MARATHON',
      name: '10th Edition · Distance Athletics',
    },
  ],
};
