import synced from './synced-cv.json';

export type ProjectCategory =
  | 'dnp-ai'
  | 'neuroimaging'
  | 'infra-commercial'
  | 'personal-ai'
  | 'core-upstream';

export interface ProjectItem {
  name: string;
  repo?: string;
  url?: string;
  docsUrl?: string;
  category: ProjectCategory;
  role: string;
  description: string;
  tags: string[];
  featured?: boolean;
  status?: string;
  note?: string;
}

export interface UpstreamProject {
  name: string;
  query: string;
  note?: string;
}

export const PROJECT_CATEGORIES: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All Projects' },
  { id: 'dnp-ai', label: 'DNP & Clinical AI' },
  { id: 'neuroimaging', label: 'Neuroimaging & HPC' },
  { id: 'infra-commercial', label: 'Clinivance & Infra' },
  { id: 'personal-ai', label: 'Personal AI & Tools' },
  { id: 'core-upstream', label: 'Core & Upstream OSS' },
];

export const PROJECTS: ProjectItem[] = [
  // ── Douglas Neuroinformatics Platform & Clinical AI ─────────────────────────
  {
    name: 'OpenDataCapture',
    repo: 'DouglasNeuroInformatics/OpenDataCapture',
    url: 'https://github.com/DouglasNeuroInformatics/OpenDataCapture',
    docsUrl: 'https://opendatacapture.org',
    category: 'dnp-ai',
    role: 'Project Lead',
    description:
      'Open-source web platform for clinical and research data collection. Runs clinical instruments and cognitive tasks online and in person, in multiple languages.',
    tags: ['TypeScript', 'Clinical EDC', 'Open Science'],
    featured: true,
  },
  {
    name: 'DataBank',
    repo: 'DouglasNeuroInformatics/DataBank',
    url: 'https://github.com/DouglasNeuroInformatics/DataBank',
    category: 'dnp-ai',
    role: 'Project Lead',
    description:
      'Web platform that versions, manages, and shares tabular research datasets with variable-level access control.',
    tags: ['TypeScript', 'Data Sharing', 'FAIR'],
  },
  {
    name: 'ChatDNP',
    url: 'https://github.com/DouglasNeuroInformatics/Douglas_User_Documentation/blob/master/docs/available_services/chatdnp.md',
    category: 'dnp-ai',
    role: 'Architect & Administrator',
    description:
      'On-premises AI chat and OpenAI-compatible API service (Open WebUI) on the Douglas Research Centre network. Keeps confidential and patient data inside the institute on two NVIDIA RTX A6000 GPUs and 500 GB of RAM.',
    tags: ['On-Premises LLM', 'Open WebUI', 'Privacy'],
    featured: true,
  },
  {
    name: 'FreeToken (production fork)',
    repo: 'gdevenyi/FreeToken',
    url: 'https://github.com/gdevenyi/FreeToken',
    category: 'dnp-ai',
    role: 'Maintainer',
    description:
      'Production fork of the FreeToken LLM inference engine that powers ChatDNP. Runs large Mixture-of-Experts models on Pascal, Ampere, and Blackwell GPUs with FP8/NVFP4 quantization, an 8-bit KV cache, tensor parallelism, and speculative decoding.',
    tags: ['CUDA', 'LLM Inference', 'MoE', 'Quantization'],
  },
  {
    name: "CIUSSS de l'Ouest-de-l'Île-de-Montréal Clinical Data Lake",
    category: 'dnp-ai',
    role: 'Technical Lead',
    status: 'In development (2026–present)',
    description:
      'On-premises LLM tools for the hospital clinical data lake. Extracts SQL metadata into ChatDNP-generated dictionaries covering more than 6,000 variables, pairs an Open WebUI assistant with validated read-only SQL queries and audit logs, and uses synthetic EHR data for off-network work.',
    tags: ['Clinical Data', 'Agentic SQL', 'On-Premises LLM'],
    featured: true,
  },
  {
    name: 'CIC Infrastructure Playbooks',
    repo: 'DouglasNeuroInformatics/ansible-playbooks',
    url: 'https://github.com/DouglasNeuroInformatics/ansible-playbooks',
    category: 'dnp-ai',
    role: 'Lead Developer',
    description:
      'Ansible playbooks that provision and maintain Cerebral Imaging Centre Linux workstations, OpenZFS/NFS storage servers, Lmod modules, and the Slurm cluster.',
    tags: ['Ansible', 'Slurm', 'OpenZFS', 'Linux HPC'],
  },
  {
    name: 'Douglas User Documentation',
    repo: 'DouglasNeuroInformatics/Douglas_User_Documentation',
    url: 'https://github.com/DouglasNeuroInformatics/Douglas_User_Documentation',
    docsUrl: 'https://docs.douglasneuroinformatics.ca',
    category: 'dnp-ai',
    role: 'Project Lead & Contributor',
    description:
      'Handbook for researchers who use the Douglas Neuroinformatics Platform, HPC cluster, and on-premises services.',
    tags: ['Documentation', 'HPC', 'DNP'],
  },
  {
    name: 'cryomech_communicate',
    repo: 'DouglasNeuroInformatics/cryomech_communicate',
    url: 'https://github.com/DouglasNeuroInformatics/cryomech_communicate',
    category: 'dnp-ai',
    role: 'Lead Developer',
    description:
      'Python Modbus TCP client that reads telemetry from Cryomech helium compressors on MRI scanners.',
    tags: ['Python', 'Modbus TCP', 'MRI Hardware'],
  },

  // ── CoBrALab Neuroimaging & HPC ─────────────────────────────────────────────
  {
    name: 'optimized_antsMultivariateTemplateConstruction',
    repo: 'CoBrALab/optimized_antsMultivariateTemplateConstruction',
    url: 'https://github.com/CoBrALab/optimized_antsMultivariateTemplateConstruction',
    category: 'neuroimaging',
    role: 'Lead Developer & Maintainer',
    description:
      'Pipeline for multi-level unbiased template construction and deformation-based morphometry (DBM) on animal and human MRI. Uses optimized physical-space image pyramids and runs jobs through qbatch.',
    tags: ['ANTs', 'MRI Registration', 'DBM', 'Cross-Species'],
    featured: true,
  },
  {
    name: 'RABIES',
    repo: 'CoBrALab/RABIES',
    url: 'https://github.com/CoBrALab/RABIES',
    docsUrl: 'https://rabies.readthedocs.io/',
    category: 'neuroimaging',
    role: 'Core Contributor',
    description:
      'Standardized preprocessing, confound-correction, and quality-control pipeline for rodent fMRI (published in Nature Communications).',
    tags: ['Python', 'Rodent fMRI', 'BIDS', 'Quality Control'],
  },
  {
    name: 'MAGeTbrain',
    repo: 'CoBrALab/MAGeTbrain',
    url: 'https://github.com/CoBrALab/MAGeTbrain',
    category: 'neuroimaging',
    role: 'Core Contributor',
    description:
      'Brain segmentation pipeline that generates multiple templates automatically to label neuroanatomy from a small set of manual atlases.',
    tags: ['Segmentation', 'MINC', 'ANTs', 'Morphometry'],
  },
  {
    name: 'qbatch',
    repo: 'CoBrALab/qbatch',
    url: 'https://github.com/CoBrALab/qbatch',
    category: 'neuroimaging',
    role: 'Lead Developer & Maintainer',
    description:
      'Python tool that runs shell command lists in parallel on Slurm, SGE, PBS, LSF, and local multi-core machines.',
    tags: ['Python', 'HPC', 'Slurm', 'PyPI'],
    note: synced.softwareStats.pypi?.qbatch?.month
      ? `${synced.softwareStats.pypi.qbatch.month.toLocaleString()} PyPI downloads/mo`
      : undefined,
  },
  {
    name: 'CoBrALab Atlases',
    repo: 'CoBrALab/atlases',
    url: 'https://github.com/CoBrALab/atlases',
    category: 'neuroimaging',
    role: 'Lead Maintainer',
    description:
      'High-resolution manual segmentations of brain structures (hippocampus, striatum, thalamus, cerebellum, amygdala, white matter) and population averages in MNI space.',
    tags: ['Neuroanatomy', 'Atlases', 'MNI Space'],
  },
  {
    name: 'libBIDS.sh',
    repo: 'CoBrALab/libBIDS.sh',
    url: 'https://github.com/CoBrALab/libBIDS.sh',
    category: 'neuroimaging',
    role: 'Lead Developer & Maintainer',
    description:
      'Zero-dependency Bash library that parses BIDS datasets into TSV-like tables so shell pipelines can filter and loop over scans.',
    tags: ['Bash', 'BIDS', 'Neuroimaging'],
  },
  {
    name: 'antsRegistration_affine_SyN',
    repo: 'CoBrALab/antsRegistration_affine_SyN',
    url: 'https://github.com/CoBrALab/antsRegistration_affine_SyN',
    category: 'neuroimaging',
    role: 'Lead Developer & Maintainer',
    description:
      'Wrapper for ANTs affine and SyN registration on MINC and NIfTI images across species, using multi-octave physical-space pyramids.',
    tags: ['ANTs', 'Registration', 'MINC', 'NIfTI'],
  },
  {
    name: 'twolevel_ants_dbm',
    repo: 'CoBrALab/twolevel_ants_dbm',
    url: 'https://github.com/CoBrALab/twolevel_ants_dbm',
    category: 'neuroimaging',
    role: 'Lead Developer & Maintainer',
    description:
      'Longitudinal deformation-based morphometry pipeline built on ANTs to measure structural brain change over time.',
    tags: ['ANTs', 'Longitudinal MRI', 'DBM'],
  },
  {
    name: 'pvraw',
    repo: 'CoBrALab/pvraw',
    url: 'https://github.com/CoBrALab/pvraw',
    category: 'neuroimaging',
    role: 'Core Contributor',
    description:
      'Python library and CLI that converts raw Bruker ParaVision MRI studies into NIfTI and BIDS while preserving acquisition affines.',
    tags: ['Python', 'Bruker MRI', 'BIDS', 'NIfTI'],
  },
  {
    name: 'PyQC',
    repo: 'CoBrALab/PyQC',
    url: 'https://github.com/CoBrALab/PyQC',
    category: 'neuroimaging',
    role: 'Lead Developer & Maintainer',
    description:
      'Python and Qt5 desktop app for fast, repeatable visual quality control of large MRI datasets.',
    tags: ['Python', 'Qt5', 'Quality Control'],
  },
  {
    name: 'minc-toolkit-extras & iterativeN3',
    repo: 'CoBrALab/minc-toolkit-extras',
    url: 'https://github.com/CoBrALab/minc-toolkit-extras',
    category: 'neuroimaging',
    role: 'Lead Developer & Maintainer',
    description:
      'Scripts for MRI preprocessing, tissue classification, brain extraction, registration, and quality control with minc-toolkit and ANTs.',
    tags: ['MINC', 'MRI Preprocessing', 'Shell'],
  },

  // ── Clinivance & Research Infrastructure ────────────────────────────────────
  {
    name: 'Clinivance Inc.',
    url: 'https://clinivance.com',
    category: 'infra-commercial',
    role: 'Co-Founder & Chief Technology Officer',
    status: '2025–present',
    description:
      'Canadian company offering a cloud-hosted Electronic Data Capture (EDC) platform for academic clinical trials and research teams.',
    tags: ['Clinical EDC', 'Health Tech', 'CTO'],
    featured: true,
  },
  {
    name: 'NeuroAnsible',
    repo: 'Gabriel-Devenyi-Consulting/NeuroAnsible',
    url: 'https://github.com/Gabriel-Devenyi-Consulting/NeuroAnsible',
    category: 'infra-commercial',
    role: 'Creator & Maintainer',
    description:
      'Single-command Ansible playbook that sets up a reproducible Ubuntu neuroimaging workstation with curated tools and modules.',
    tags: ['Ansible', 'Ubuntu', 'Neuroimaging'],
  },
  {
    name: 'cvmfs-ansible',
    repo: 'Gabriel-Devenyi-Consulting/cvmfs-ansible',
    url: 'https://github.com/Gabriel-Devenyi-Consulting/cvmfs-ansible',
    category: 'infra-commercial',
    role: 'Creator & Maintainer',
    description:
      'Ansible playbook that installs CernVM-FS (CVMFS) clients and Lmod modules on Ubuntu, Debian, and Arch Linux hosts.',
    tags: ['Ansible', 'CVMFS', 'Lmod', 'HPC'],
  },
  {
    name: 'samba-management',
    repo: 'Gabriel-Devenyi-Consulting/samba-management',
    url: 'https://github.com/Gabriel-Devenyi-Consulting/samba-management',
    category: 'infra-commercial',
    role: 'Creator & Maintainer',
    description:
      'Scripts to provision, secure, and run a Samba Active Directory domain controller on Ubuntu for multi-user lab networks.',
    tags: ['Samba AD', 'Linux', 'Identity'],
  },

  // ── Personal AI / LLM & Interactive Web Tools ──────────────────────────────
  {
    name: 'huggingface-estimate',
    repo: 'gdevenyi/huggingface-estimate',
    url: 'https://github.com/gdevenyi/huggingface-estimate',
    category: 'personal-ai',
    role: 'Creator',
    description:
      'Browser calculator that estimates VRAM use, KV-cache size, and token speed for Hugging Face GGUF models across consumer and datacentre GPUs.',
    tags: ['GGUF', 'LLM Sizing', 'Web Tool'],
  },
  {
    name: 'ffn-neuron-audit',
    repo: 'gdevenyi/ffn-neuron-audit',
    url: 'https://github.com/gdevenyi/ffn-neuron-audit',
    category: 'personal-ai',
    role: 'Creator',
    description:
      'Data-free audit of dead FFN neurons, width scaling, and super-weight outliers across 22 open-weight LLMs and 9 vision towers (157.8M neurons).',
    tags: ['LLM Interpretability', 'PyTorch', 'Research'],
  },
  {
    name: 'RabbleFish',
    repo: 'gdevenyi/RabbleFish',
    url: 'https://github.com/gdevenyi/RabbleFish',
    category: 'personal-ai',
    role: 'Creator',
    description:
      'Local speech tool for live transcription, speaker diarization, speaker identification, and translation using open models.',
    tags: ['Local AI', 'ASR', 'Diarization'],
  },
  {
    name: 'mri-signal-vibes',
    repo: 'gdevenyi/mri-signal-vibes',
    url: 'https://github.com/gdevenyi/mri-signal-vibes',
    category: 'personal-ai',
    role: 'Creator',
    description:
      'Browser calculator that plots MRI tissue signal and contrast across common pulse sequences.',
    tags: ['MRI Physics', 'Interactive Web', 'Education'],
  },
  {
    name: 'apptainer-exec-wrapper',
    repo: 'gdevenyi/apptainer-exec-wrapper',
    url: 'https://github.com/gdevenyi/apptainer-exec-wrapper',
    category: 'personal-ai',
    role: 'Creator',
    description:
      'Wrapper script that lets you run executables inside Apptainer and Singularity containers as native commands.',
    tags: ['Apptainer', 'Containers', 'HPC'],
  },
  {
    name: 'android-claude-usage',
    repo: 'gdevenyi/android-claude-usage',
    url: 'https://github.com/gdevenyi/android-claude-usage',
    category: 'personal-ai',
    role: 'Creator',
    description:
      'Android home-screen widget and notification that shows Claude subscription quota usage in real time.',
    tags: ['Android', 'Kotlin', 'AI Tooling'],
  },
  {
    name: 'review-agent & openwebui-tool-skill',
    repo: 'gdevenyi/review-agent',
    url: 'https://github.com/gdevenyi/review-agent',
    category: 'personal-ai',
    role: 'Creator',
    description:
      'Agent tools for developers: draft GitHub PR reviews for human editing, plus reusable agent skills that write and test Open WebUI Python tools.',
    tags: ['AI Agents', 'GitHub', 'Open WebUI'],
  },

  // ── Core Open-Source Maintainer / Contributor ───────────────────────────────
  {
    name: 'ANTs (Advanced Normalization Tools)',
    repo: 'ANTsX/ANTs',
    url: 'https://github.com/ANTsX/ANTs',
    category: 'core-upstream',
    role: 'Core Contributor',
    description:
      'C++ and ITK toolkit for biomedical image registration and segmentation. I contribute registration fixes, build-system updates, MINC support, and cross-platform CI.',
    tags: ['C++', 'ITK', 'Image Registration'],
  },
  {
    name: 'minc-toolkit-v2',
    repo: 'BIC-MNI/minc-toolkit-v2',
    url: 'https://github.com/BIC-MNI/minc-toolkit-v2',
    category: 'core-upstream',
    role: 'Maintainer & Core Contributor',
    description:
      'Core MINC neuroimaging libraries, tools, and build system for the Montreal Neurological Institute and the neuroimaging community.',
    tags: ['C/C++', 'CMake', 'MINC'],
  },
];

export const UPSTREAM_CONTRIBUTIONS: UpstreamProject[] = [
  { name: 'ITK', query: 'repo:InsightSoftwareConsortium/ITK' },
  { name: 'FreeSurfer', query: 'repo:freesurfer/freesurfer' },
  { name: 'fMRIPrep', query: 'repo:nipreps/fmriprep' },
  { name: 'SimpleITK', query: 'repo:SimpleITK/SimpleITK' },
  { name: 'NIfTI C library', query: 'repo:NIFTI-Imaging/nifti_clib' },
  { name: 'brukerapi-python', query: 'repo:isi-nmr/brukerapi-python' },
  { name: 'MINC libraries', query: 'org:BIC-MNI+-repo:BIC-MNI/minc-toolkit-v2' },
  { name: 'RMINC', query: 'repo:Mouse-Imaging-Centre/RMINC' },
  { name: 'CIVET', query: 'repo:aces/CIVET' },
  { name: 'LORIS', query: 'repo:aces/Loris' },
  { name: 'Neurodesk', query: 'org:NeuroDesk' },
  { name: 'DeepLabCut', query: 'repo:DeepLabCut/DeepLabCut' },
  { name: 'nvdriver', query: 'repo:nvdriver/nvdriver' },
  { name: 'uvr', query: 'repo:nbafrank/uvr' },
  { name: 'OpenZFS', query: 'repo:openzfs/zfs' },
  { name: 'zlib-ng', query: 'repo:zlib-ng/zlib-ng' },
  { name: 'conda-forge', query: 'org:conda-forge' },
  {
    name: 'Software Carpentry',
    query: 'repo:swcarpentry/shell-novice',
    note: 'shell-novice maintainer, 2014–2022',
  },
];

export interface RepoMetrics {
  stars?: number;
  forks?: number;
  commits?: number;
  totalCommits?: number;
  branches?: number;
  contributors?: number;
  rank?: number | string;
  releases?: number;
  homepage?: string;
}

export function getRepoMetrics(repo?: string): RepoMetrics | null {
  if (!repo) return null;
  const sw = (synced.softwareStats.repos as Record<string, Record<string, number | string>>)[repo];
  if (sw) {
    return {
      stars: typeof sw.stars === 'number' ? sw.stars : undefined,
      forks: typeof sw.forks === 'number' ? sw.forks : undefined,
      commits: typeof sw.commits === 'number' ? sw.commits : undefined,
      totalCommits: typeof sw.totalcommits === 'number' ? sw.totalcommits : undefined,
      branches: typeof sw.branches === 'number' ? sw.branches : undefined,
      contributors: typeof sw.contributors === 'number' ? sw.contributors : undefined,
      rank: sw.rank,
      releases: typeof sw.releases === 'number' ? sw.releases : undefined,
    };
  }
  const extra = (synced.extraRepos as Record<string, Record<string, number | string>>)[repo];
  if (extra) {
    return {
      stars: typeof extra.stars === 'number' ? extra.stars : undefined,
      forks: typeof extra.forks === 'number' ? extra.forks : undefined,
      homepage: typeof extra.homepage === 'string' && extra.homepage ? extra.homepage : undefined,
    };
  }
  return null;
}

export function getUpstreamSearchUrl(query: string): string {
  return `https://github.com/search?q=author:gdevenyi+is:pr+is:merged+${encodeURIComponent(query).replace(/%2B/g, '+')}&type=pullrequests`;
}
