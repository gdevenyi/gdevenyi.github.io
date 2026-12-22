export const SITE = {
  title: 'Gabriel A. Devenyi',
  shortTitle: 'Gabriel A. Devenyi',
  tagline: 'Neuroinformatics, Research Computing & On-Premises AI Systems',
  description:
    'Gabriel A. Devenyi, PhD — Project Lead & Development Team Manager for the Douglas Neuroinformatics Platform, Research Computing Associate at the Cerebral Imaging Centre (McGill University), and Co-Founder & CTO of Clinivance.',
  url: 'https://gabriel.devenyi.ca',
  locale: 'en-CA',
  location: 'Montréal, Québec, Canada',
  email: 'gdevenyi@gmail.com',
  consultingEmail: 'consulting@devenyi.ca',
  headshot: '/images/headshot.jpg',
  orcid: '0000-0002-7766-1187',
};

export const NAV_LINKS = [
  { label: 'Projects', href: '/projects/' },
  { label: 'Publications', href: '/publications/' },
  { label: 'Talks & Teaching', href: '/talks/' },
  { label: 'Writing', href: '/posts/' },
  { label: 'CV', href: '/cv/' },
  { label: 'Consulting', href: '/consulting/' },
] as const;

export const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/gdevenyi',
    icon: 'github',
    handle: '@gdevenyi',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/gadevenyi',
    icon: 'linkedin',
    handle: 'gadevenyi',
  },
  {
    name: 'ORCID',
    href: 'https://orcid.org/0000-0002-7766-1187',
    icon: 'orcid',
    handle: '0000-0002-7766-1187',
  },
  {
    name: 'Google Scholar',
    href: 'https://scholar.google.com/citations?user=-H-H1AoAAAAJ&hl=en',
    icon: 'scholar',
    handle: 'Google Scholar',
  },
  {
    name: 'Semantic Scholar',
    href: 'https://www.semanticscholar.org/author/7852314',
    icon: 'semanticscholar',
    handle: 'Semantic Scholar',
  },
  {
    name: 'PubMed',
    href: 'https://pubmed.ncbi.nlm.nih.gov/?term=(Devenyi%2C+Gabriel%5BAuthor%5D)+OR+(Devenyi%2C+Gabriel+A%5BAuthor%5D)+OR+(Devenyi%2C+G+A%5BAuthor%5D)',
    icon: 'pubmed',
    handle: 'PubMed',
  },
  {
    name: 'Email',
    href: 'mailto:gdevenyi@gmail.com',
    icon: 'mail',
    handle: 'gdevenyi@gmail.com',
  },
] as const;

export const ORG_LINKS = [
  {
    name: 'Douglas Neuroinformatics Platform',
    short: 'DNP',
    href: 'https://douglasneuroinformatics.ca',
    github: 'https://github.com/DouglasNeuroInformatics',
    role: 'Project Lead & Dev Team Manager',
  },
  {
    name: 'CoBrA Lab',
    short: 'CoBrA Lab',
    href: 'https://cobralab.ca',
    github: 'https://github.com/CoBrALab',
    role: 'Research Computing Associate',
  },
  {
    name: 'Clinivance Inc.',
    short: 'Clinivance',
    href: 'https://clinivance.com',
    role: 'Co-Founder & CTO',
  },
  {
    name: 'McGill Department of Psychiatry',
    short: 'McGill Psychiatry',
    href: 'https://www.mcgill.ca/psychiatry/',
    role: 'Affiliate Member',
  },
] as const;
