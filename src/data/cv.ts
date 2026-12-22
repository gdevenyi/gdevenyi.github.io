export interface ExperienceItem {
  org: string;
  location: string;
  role: string;
  period: string;
  current?: boolean;
  summary?: string;
  url?: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  date: string;
  details: string[];
}

export interface AwardItem {
  title: string;
  detail?: string;
  date: string;
}

export interface TeachingItem {
  org: string;
  location: string;
  role: string;
  period: string;
  description?: string;
}

export interface ReviewItem {
  publisher: string;
  journal: string;
  years: string;
}

export interface ServiceItem {
  org: string;
  location: string;
  roles: { title: string; period: string }[];
}

export const RESEARCH_INTERESTS = [
  'Reproducible neuroimaging pipelines and research software engineering',
  'Image registration, unbiased template construction, and morphometry across species (mouse, rat, non-human primate, human)',
  'Quality control and standardization of MRI preprocessing',
  'Research data platforms: electronic data capture, controlled data sharing, FAIR and BIDS data',
  'High-performance and secure research computing, including self-hosted LLM infrastructure',
  'On-site LLM tools for hospital clinical data: data dictionaries and agentic data-lake queries',
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    org: 'Douglas Research Centre',
    location: 'Montréal, QC, Canada',
    role: 'Project Lead and Development Team Manager — Douglas Neuroinformatics Platform',
    period: '2022 – Present',
    current: true,
    url: 'https://douglasneuroinformatics.ca',
    summary:
      'Lead a team of 8 full-stack developers, scientific programmers, and system administrators building OpenDataCapture, DataBank, ChatDNP (on-premises LLM service), hospital clinical data lake LLM tooling, and institute-wide HPC/research computing infrastructure.',
  },
  {
    org: 'Cerebral Imaging Centre, Douglas Mental Health University Institute',
    location: 'Montréal, QC, Canada',
    role: 'Research Computing Associate',
    period: '2014 – Present',
    current: true,
    url: 'https://douglas.research.mcgill.ca/cerebral-imaging-centre',
    summary:
      'Architect and maintain the Linux workstations, ZFS/NFS storage, Lmod software environment, and Slurm HPC cluster supporting neuroimaging research across the CIC and CoBrA Laboratory.',
  },
  {
    org: 'McGill University, Department of Psychiatry',
    location: 'Montréal, QC, Canada',
    role: 'Affiliate Member',
    period: '2016 – Present',
    current: true,
    url: 'https://www.mcgill.ca/psychiatry/',
  },
  {
    org: 'Clinivance Inc.',
    location: 'Montréal, QC, Canada',
    role: 'Co-Founder and Chief Technology Officer',
    period: '2025 – Present',
    current: true,
    url: 'https://clinivance.com',
    summary:
      'Co-founded Clinivance to deliver secure, cloud-hosted Electronic Data Capture (EDC) tailored for academic clinical researchers and clinical trials.',
  },
  {
    org: 'Gabriel Devenyi Consulting',
    location: 'Montréal, QC, Canada',
    role: 'Founder and Principal — Research Computing and Infrastructure Consulting',
    period: '2019 – Present',
    current: true,
    url: '/consulting/',
    summary:
      'Design and deploy reproducible Linux/HPC infrastructure, Ansible/CVMFS/Lmod workstation stacks, Slurm clusters, and neuroimaging pipelines for academic labs across Canada, the US, and Europe.',
  },
  {
    org: 'McMaster University',
    location: 'Hamilton, ON, Canada',
    role: 'Laboratory Manager; Summer and Co-op Student Supervisor',
    period: '2009 – 2014',
  },
  {
    org: 'ELCAN Optical Technologies (Raytheon)',
    location: 'Midland, ON, Canada',
    role: 'Engineering Physics Co-op Student',
    period: '2005 – 2006',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'McMaster University',
    location: 'Hamilton, ON, Canada',
    degree: 'Ph.D. in Engineering Physics',
    date: 'June 2014',
    details: [
      'Thesis: An Investigation into the Role of Energy and Symmetry at Epitaxial Interfaces',
      'Adviser: Dr. John S. Preston (transferred directly from M.A.Sc., May 2009)',
    ],
  },
  {
    institution: 'McMaster University',
    location: 'Hamilton, ON, Canada',
    degree: 'B.Eng. in Engineering Physics',
    date: 'May 2007',
    details: ['Awarded with Distinction (Sixteen-Month Co-op Option)'],
  },
];

export const SUPERVISION = [
  {
    org: 'Douglas Neuroinformatics Platform',
    role: 'Development Team Manager',
    period: '2022 – Present',
    summary:
      'Supervise a multidisciplinary team of 8 full-stack developers, scientific programmers, and system administrators.',
  },
  {
    org: 'CoBrA Laboratory',
    role: 'Research Computing Associate',
    period: '2014 – Present',
    summary:
      'Technical and methodological mentoring in image processing, reproducible pipelines, and research computing across 86+ trainees: 5 postdoctoral fellows, 22 PhD students (including 3 visiting), 27 MSc students, and 32 BSc students (currently 12 PhD, 3 MSc, and 5 BSc students).',
  },
];

export const TEACHING: TeachingItem[] = [
  {
    org: 'Cerebral Imaging Centre, Douglas Mental Health University Institute',
    location: 'Montréal, QC, Canada',
    role: 'Instructor — CIC Software Seminar Series',
    period: '2014 – Present',
    description:
      'Recurring hands-on seminars covering Linux, shell scripting, Git, HPC cluster usage, containers, image processing pipelines, and reproducible computing.',
  },
  {
    org: 'Software Carpentry',
    location: 'Online & International Workshops',
    role: 'Certified Volunteer Instructor (and shell-novice Maintainer, 2014–2022)',
    period: '2012 – Present',
    description:
      'Taught intensive two-day scientific computing workshops at universities across Canada and the United States, and co-maintained the foundational Unix Shell curriculum.',
  },
  {
    org: 'McMaster University',
    location: 'Hamilton, ON, Canada',
    role: 'Instructor (MATLS 1M03, ENG PHYS 2CE4) and Teaching Assistant (ENG PHYS 3F04, 4A06, 4U04)',
    period: '2008 – 2014',
  },
];

export const AWARDS: AwardItem[] = [
  { title: 'Canadian Open Neuroscience Platform Research Scholar', detail: '$50,000', date: '2019' },
  { title: 'Nano Ontario Conference Best Poster', date: '2011' },
  {
    title: 'McMaster Materials Science & Engineering Graduate Conference Best Presentation Delivery',
    date: '2010',
  },
  { title: 'NSERC Postgraduate Scholarship D3', detail: '$63,000', date: '2009–2011' },
  { title: 'Ontario Graduate Scholarship — Doctoral', detail: '$15,000 (Declined)', date: '2009' },
  { title: 'Ontario Graduate Scholarship — Masters', detail: '$15,000', date: '2008' },
];

export const JOURNAL_REVIEWS: ReviewItem[] = [
  { publisher: 'MIT Press', journal: 'Imaging Neuroscience', years: '2023, 2024, 2025, 2026' },
  { publisher: 'Elsevier', journal: 'NeuroImage', years: '2021, 2022, 2023' },
  { publisher: 'Wiley', journal: 'Human Brain Mapping', years: '2022, 2023' },
  { publisher: 'OHBM', journal: 'Aperture Neuro', years: '2021, 2022' },
  { publisher: 'Springer Nature', journal: 'Brain Structure & Function', years: '2021' },
  { publisher: 'Frontiers', journal: 'Frontiers in Neuroinformatics', years: '2020' },
  {
    publisher: 'Elsevier',
    journal: 'Progress in Neuro-Psychopharmacology & Biological Psychiatry',
    years: '2020',
  },
  { publisher: 'PLOS', journal: 'PLOS ONE', years: '2019' },
  { publisher: 'Nature', journal: 'Scientific Data', years: '2017, 2018' },
  { publisher: 'Elsevier', journal: 'Applied Surface Science', years: '2015' },
  { publisher: 'SPIE', journal: 'Journal of Photonics for Energy', years: '2014' },
];

export const SERVICE: ServiceItem[] = [
  {
    org: 'Software Carpentry',
    location: 'Online',
    roles: [{ title: 'Maintainer and Developer, shell-novice Lesson', period: '2014 – 2022' }],
  },
  {
    org: 'Centre de la Petite Enfance Funville',
    location: 'Verdun, QC, Canada',
    roles: [{ title: 'Board Member', period: '2019 – 2021' }],
  },
  {
    org: 'Nano Ontario',
    location: 'Ontario, Canada',
    roles: [{ title: 'Board Member At-Large — Chair, Communications Committee', period: '2013 – 2015' }],
  },
  {
    org: 'McMaster University',
    location: 'Hamilton, ON, Canada',
    roles: [
      { title: 'Ex-Officio Member — Engineering Physics Graduate Advisory Committee', period: '2013 – 2014' },
      { title: 'Graduate Student Association — Phoenix Executive Committee', period: '2009 – 2013' },
      { title: 'Engineering Physics Professorial Search Committee', period: '2010 – 2011' },
      {
        title: 'Organizing Committee — NanoGiga 2009 (14th Canadian Semiconductor Technology Conference)',
        period: '2009',
      },
    ],
  },
];
