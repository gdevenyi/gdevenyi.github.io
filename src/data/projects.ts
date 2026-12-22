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
      'Open-source, multilingual web platform for administering remote and in-person clinical instruments, interactive cognitive tasks, and continuous research data collection.',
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
      'Web platform for managing, versioning, and sharing tabular research datasets with fine-grained, variable-level access control.',
    tags: ['TypeScript', 'Data Sharing', 'FAIR'],
  },
  {
    name: 'ChatDNP',
    url: 'https://github.com/DouglasNeuroInformatics/Douglas_User_Documentation/blob/master/docs/available_services/chatdnp.md',
    category: 'dnp-ai',
    role: 'Architect & Administrator',
    description:
      'On-premises AI chat and OpenAI-compatible API service (Open WebUI) for the Douglas Research Centre network, keeping confidential and patient-related data strictly inside the institution (2× NVIDIA RTX A6000 GPUs, 500 GB RAM).',
    tags: ['On-Prem LLM', 'Open WebUI', 'Privacy'],
    featured: true,
  },
  {
    name: 'FreeToken (production fork)',
    repo: 'gdevenyi/FreeToken',
    url: 'https://github.com/gdevenyi/FreeToken',
    category: 'dnp-ai',
    role: 'Maintainer',
    description:
      'Production LLM inference engine fork powering ChatDNP: large Mixture-of-Experts models across Pascal, Ampere, and Blackwell GPUs, FP8/NVFP4 quantization, 8-bit KV cache, tensor parallelism, and speculative decoding.',
    tags: ['CUDA', 'LLM Inference', 'MoE', 'Quantization'],
  },
  {
    name: "CIUSSS de l'Ouest-de-l'Île-de-Montréal Clinical Data Lake",
    category: 'dnp-ai',
    role: 'Technical Lead',
    status: 'In development (2026–present)',
    description:
      'On-site LLM access to the hospital clinical data lake: reproducible SQL metadata extraction and ChatDNP-generated dictionaries spanning 6,000+ clinical variables, an agentic Open WebUI assistant with validated read-only SQL tools and audit logging, and synthetic EHR fixtures for off-network development.',
    tags: ['Clinical Data', 'Agentic SQL', 'On-Prem LLM'],
    featured: true,
  },
  {
    name: 'CIC Infrastructure Playbooks',
    repo: 'DouglasNeuroInformatics/ansible-playbooks',
    url: 'https://github.com/DouglasNeuroInformatics/ansible-playbooks',
    category: 'dnp-ai',
    role: 'Lead Developer',
    description:
      'Ansible provisioning and configuration management for the Cerebral Imaging Centre Linux workstations, ZFS/NFS storage servers, Lmod software stacks, and Slurm HPC cluster.',
    tags: ['Ansible', 'Slurm', 'ZFS', 'Linux HPC'],
  },
  {
    name: 'Douglas User Documentation',
    repo: 'DouglasNeuroInformatics/Douglas_User_Documentation',
    url: 'https://github.com/DouglasNeuroInformatics/Douglas_User_Documentation',
    docsUrl: 'https://docs.douglasneuroinformatics.ca',
    category: 'dnp-ai',
    role: 'Project Lead & Contributor',
    description:
      'User handbook and operational documentation for researchers working on the Douglas Neuroinformatics Platform, HPC cluster, and on-premises services.',
    tags: ['Documentation', 'HPC', 'DNP'],
  },
  {
    name: 'cryomech_communicate',
    repo: 'DouglasNeuroInformatics/cryomech_communicate',
    url: 'https://github.com/DouglasNeuroInformatics/cryomech_communicate',
    category: 'dnp-ai',
    role: 'Lead Developer',
    description:
      'Python Modbus TCP telemetry client for monitoring Cryomech cryogenic helium compressors on MRI scanner hardware.',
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
      'Multi-level unbiased template construction and deformation-based morphometry (DBM) pipeline with optimized physical-space image pyramids and qbatch cluster execution for animal and human MRI.',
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
      'Standardized rodent fMRI preprocessing, confound correction, and data-quality platform (published in Nature Communications).',
    tags: ['Python', 'Rodent fMRI', 'BIDS', 'Quality Control'],
  },
  {
    name: 'MAGeTbrain',
    repo: 'CoBrALab/MAGeTbrain',
    url: 'https://github.com/CoBrALab/MAGeTbrain',
    category: 'neuroimaging',
    role: 'Core Contributor',
    description:
      'Multiple Automatically Generated Templates brain segmentation pipeline enabling high-precision neuroanatomical labelling from minimal manual atlases.',
    tags: ['Segmentation', 'MINC', 'ANTs', 'Morphometry'],
  },
  {
    name: 'qbatch',
    repo: 'CoBrALab/qbatch',
    url: 'https://github.com/CoBrALab/qbatch',
    category: 'neuroimaging',
    role: 'Lead Developer & Maintainer',
    description:
      'Lightweight Python tool to execute arbitrary shell command lists in parallel across Slurm, SGE, PBS, LSF, and local multicore environments.',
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
      'High-resolution manual neuroanatomical segmentations (hippocampus, striatum, thalamus, cerebellum, amygdala, white matter) and population averages in MNI space.',
    tags: ['Neuroanatomy', 'Atlases', 'MNI Space'],
  },
  {
    name: 'libBIDS.sh',
    repo: 'CoBrALab/libBIDS.sh',
    url: 'https://github.com/CoBrALab/libBIDS.sh',
    category: 'neuroimaging',
    role: 'Lead Developer & Maintainer',
    description:
      'Zero-dependency Bash library for parsing BIDS neuroimaging datasets into TSV-like structures for clean filtering and iteration inside shell pipelines.',
    tags: ['Bash', 'BIDS', 'Neuroimaging'],
  },
  {
    name: 'antsRegistration_affine_SyN',
    repo: 'CoBrALab/antsRegistration_affine_SyN',
    url: 'https://github.com/CoBrALab/antsRegistration_affine_SyN',
    category: 'neuroimaging',
    role: 'Lead Developer & Maintainer',
    description:
      'Automated multi-octave physical-space affine and SyN registration wrapper for MINC and NIfTI volumes generalized across species.',
    tags: ['ANTs', 'Registration', 'MINC', 'NIfTI'],
  },
  {
    name: 'twolevel_ants_dbm',
    repo: 'CoBrALab/twolevel_ants_dbm',
    url: 'https://github.com/CoBrALab/twolevel_ants_dbm',
    category: 'neuroimaging',
    role: 'Lead Developer & Maintainer',
    description:
      'Longitudinal two-level deformation-based morphometry pipeline built on ANTs for tracking structural brain trajectories over time.',
    tags: ['ANTs', 'Longitudinal MRI', 'DBM'],
  },
  {
    name: 'pvraw',
    repo: 'CoBrALab/pvraw',
    url: 'https://github.com/CoBrALab/pvraw',
    category: 'neuroimaging',
    role: 'Core Contributor',
    description:
      'Python library and CLI converting raw Bruker ParaVision preclinical MRI studies to NIfTI and BIDS with preserved acquisition affines.',
    tags: ['Python', 'Bruker MRI', 'BIDS', 'NIfTI'],
  },
  {
    name: 'PyQC',
    repo: 'CoBrALab/PyQC',
    url: 'https://github.com/CoBrALab/PyQC',
    category: 'neuroimaging',
    role: 'Lead Developer & Maintainer',
    description:
      'Python and Qt5 desktop GUI designed for rapid, reproducible visual quality control across large neuroimaging cohorts.',
    tags: ['Python', 'Qt5', 'Quality Control'],
  },
  {
    name: 'minc-toolkit-extras & iterativeN3',
    repo: 'CoBrALab/minc-toolkit-extras',
    url: 'https://github.com/CoBrALab/minc-toolkit-extras',
    category: 'neuroimaging',
    role: 'Lead Developer & Maintainer',
    description:
      'Preprocessing, registration, tissue classification, brain extraction, and quality-control utilities complementing minc-toolkit and ANTs.',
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
      'Canadian health-tech company delivering a modern, secure, cloud-hosted Electronic Data Capture (EDC) platform purpose-built for academic clinical researchers and trials.',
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
      'One-step Ansible playbook deploying a complete, reproducible Ubuntu neuroimaging workstation with curated toolchains and environment modules.',
    tags: ['Ansible', 'Ubuntu', 'Neuroimaging'],
  },
  {
    name: 'cvmfs-ansible',
    repo: 'Gabriel-Devenyi-Consulting/cvmfs-ansible',
    url: 'https://github.com/Gabriel-Devenyi-Consulting/cvmfs-ansible',
    category: 'infra-commercial',
    role: 'Creator & Maintainer',
    description:
      'Ansible playbook provisioning Ubuntu, Debian, and Arch Linux hosts with CernVM-FS (CVMFS) clients and Lmod software module integration.',
    tags: ['Ansible', 'CVMFS', 'Lmod', 'HPC'],
  },
  {
    name: 'samba-management',
    repo: 'Gabriel-Devenyi-Consulting/samba-management',
    url: 'https://github.com/Gabriel-Devenyi-Consulting/samba-management',
    category: 'infra-commercial',
    role: 'Creator & Maintainer',
    description:
      'Toolkit for provisioning, securing, and managing a Samba Active Directory domain controller on Ubuntu for multi-user lab networks.',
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
      'Web-based memory usage, KV-cache footprint, and token-throughput estimator for Hugging Face GGUF quantized models across consumer and datacentre GPUs.',
    tags: ['GGUF', 'LLM Sizing', 'Web Tool'],
  },
  {
    name: 'ffn-neuron-audit',
    repo: 'gdevenyi/ffn-neuron-audit',
    url: 'https://github.com/gdevenyi/ffn-neuron-audit',
    category: 'personal-ai',
    role: 'Creator',
    description:
      'Data-free FFN dead-neuron, width-scaling, and super-weight outlier audit spanning 22 open-weight LLMs and 9 vision towers (157.8M neurons analyzed).',
    tags: ['LLM Interpretability', 'PyTorch', 'Research'],
  },
  {
    name: 'RabbleFish',
    repo: 'gdevenyi/RabbleFish',
    url: 'https://github.com/gdevenyi/RabbleFish',
    category: 'personal-ai',
    role: 'Creator',
    description:
      'Tames the rabble: live transcription, speaker diarization/identification, and real-time translation running completely locally with open models.',
    tags: ['Local AI', 'ASR', 'Diarization'],
  },
  {
    name: 'mri-signal-vibes',
    repo: 'gdevenyi/mri-signal-vibes',
    url: 'https://github.com/gdevenyi/mri-signal-vibes',
    category: 'personal-ai',
    role: 'Creator',
    description:
      'Interactive browser-based MRI physics calculator exploring tissue signal and contrast behaviour across common pulse sequences.',
    tags: ['MRI Physics', 'Interactive Web', 'Education'],
  },
  {
    name: 'apptainer-exec-wrapper',
    repo: 'gdevenyi/apptainer-exec-wrapper',
    url: 'https://github.com/gdevenyi/apptainer-exec-wrapper',
    category: 'personal-ai',
    role: 'Creator',
    description:
      'Lightweight wrapper enabling seamless native invocation of containerized scientific executables inside Apptainer / Singularity images.',
    tags: ['Apptainer', 'Containers', 'HPC'],
  },
  {
    name: 'android-claude-usage',
    repo: 'gdevenyi/android-claude-usage',
    url: 'https://github.com/gdevenyi/android-claude-usage',
    category: 'personal-ai',
    role: 'Creator',
    description:
      'Android home-screen widget and ongoing status notification tracking Claude subscription usage quotas in real time.',
    tags: ['Android', 'Kotlin', 'AI Tooling'],
  },
  {
    name: 'review-agent & openwebui-tool-skill',
    repo: 'gdevenyi/review-agent',
    url: 'https://github.com/gdevenyi/review-agent',
    category: 'personal-ai',
    role: 'Creator',
    description:
      'Agentic developer workflows: automated GitHub PR draft-review generator for human editing alongside reusable agent skills for writing and testing Open WebUI Python tools.',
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
      'Widely used C++/ITK biomedical image registration and segmentation toolkit. Long-standing contributor to registration stability, build systems, MINC interoperability, and multi-platform CI.',
    tags: ['C++', 'ITK', 'Image Registration'],
  },
  {
    name: 'minc-toolkit-v2',
    repo: 'BIC-MNI/minc-toolkit-v2',
    url: 'https://github.com/BIC-MNI/minc-toolkit-v2',
    category: 'core-upstream',
    role: 'Maintainer & Core Contributor',
    description:
      'Core MINC neuroimaging software distribution, libraries, and cross-platform build system maintained for the Montreal Neurological Institute and neuroimaging community.',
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
