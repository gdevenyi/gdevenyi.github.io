#!/usr/bin/env node
/**
 * Syncs publication bibliographies, bibliometrics, software stats, and CV PDFs
 * from https://github.com/gdevenyi/curriculumvitae (single source of truth),
 * plus lightweight GitHub metadata for featured personal/consulting repos.
 *
 * Gracefully falls back to existing committed snapshots if offline or if any
 * remote fetch fails.
 */

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DATA_PATH = path.join(ROOT, 'src', 'data', 'synced-cv.json');
const FILES_DIR = path.join(ROOT, 'public', 'files');

const CV_RAW_BASE = 'https://raw.githubusercontent.com/gdevenyi/curriculumvitae/master';

const EXTRA_GITHUB_REPOS = [
  'gdevenyi/huggingface-estimate',
  'gdevenyi/ffn-neuron-audit',
  'gdevenyi/RabbleFish',
  'gdevenyi/mri-signal-vibes',
  'gdevenyi/apptainer-exec-wrapper',
  'gdevenyi/android-claude-usage',
  'gdevenyi/review-agent',
  'gdevenyi/openwebui-tool-skill',
  'Gabriel-Devenyi-Consulting/cvmfs-ansible',
  'Gabriel-Devenyi-Consulting/samba-management',
  'DouglasNeuroInformatics/Douglas_User_Documentation',
];

async function fetchText(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'gabriel.devenyi.ca-sync/2.0' },
    signal: AbortSignal.timeout(20000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return res.text();
}

async function fetchBuffer(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'gabriel.devenyi.ca-sync/2.0' },
    signal: AbortSignal.timeout(30000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

/**
 * Clean LaTeX escapes and protective braces to clean Unicode text.
 */
function cleanLatex(raw) {
  if (!raw) return '';
  let s = raw.replace(/\s+/g, ' ').trim();

  // Common LaTeX macros
  s = s.replace(/\\LaTeX\b\s*/g, 'LaTeX ');
  s = s.replace(/\\TeX\b\s*/g, 'TeX ');
  s = s.replace(/\\textbeta\{\}|\\textbeta\b/g, 'β');
  s = s.replace(/\\textalpha\{\}|\\textalpha\b/g, 'α');
  s = s.replace(/\\textgamma\{\}|\\textgamma\b/g, 'γ');
  s = s.replace(/\\textmu\{\}|\\textmu\b|\\mu\b/g, 'μ');
  s = s.replace(/\\&/g, '&');
  s = s.replace(/\\%/g, '%');
  s = s.replace(/\\_/g, '_');
  s = s.replace(/\\\$/g, '$');
  s = s.replace(/\\#/g, '#');
  s = s.replace(/\\textendash\{\}|\\textendash\b/g, '–');
  s = s.replace(/\\textemdash\{\}|\\textemdash\b/g, '—');
  s = s.replace(/---/g, '—');
  s = s.replace(/--/g, '–');
  s = s.replace(/``/g, '“').replace(/''/g, '”');
  s = s.replace(/~/g, ' ');

  // Common LaTeX diacritics
  const accents = {
    "'": { a: 'á', e: 'é', i: 'í', o: 'ó', u: 'ú', y: 'ý', c: 'ć', n: 'ń', A: 'Á', E: 'É', I: 'Í', O: 'Ó', U: 'Ú' },
    '`': { a: 'à', e: 'è', i: 'ì', o: 'ò', u: 'ù', A: 'À', E: 'È', I: 'Ì', O: 'Ò', U: 'Ù' },
    '^': { a: 'â', e: 'ê', i: 'î', o: 'ô', u: 'û', A: 'Â', E: 'Ê', I: 'Î', O: 'Ô', U: 'Û' },
    '"': { a: 'ä', e: 'ë', i: 'ï', o: 'ö', u: 'ü', y: 'ÿ', A: 'Ä', E: 'Ë', I: 'Ï', O: 'Ö', U: 'Ü' },
    '~': { a: 'ã', n: 'ñ', o: 'õ', A: 'Ã', N: 'Ñ', O: 'Õ' },
    c: { c: 'ç', C: 'Ç', s: 'ş', S: 'Ş' },
    v: { c: 'č', s: 'š', z: 'ž', r: 'ř', e: 'ě', C: 'Č', S: 'Š', Z: 'Ž' },
    u: { g: 'ğ', a: 'ă', G: 'Ğ' },
    '=': { a: 'ā', e: 'ē', i: 'ī', o: 'ō', u: 'ū' },
  };
  s = s.replace(/\\(['`^"~cvu=])\{?([a-zA-Z])\}?/g, (_m, acc, ch) => accents[acc]?.[ch] ?? ch);
  s = s.replace(/\\o\b/g, 'ø').replace(/\\O\b/g, 'Ø');
  s = s.replace(/\\l\b/g, 'ł').replace(/\\L\b/g, 'Ł');
  s = s.replace(/\\aa\b/g, 'å').replace(/\\AA\b/g, 'Å');
  s = s.replace(/\\ss\b/g, 'ß');
  s = s.replace(/\\i\b/g, 'i');

  // Unwrap \emph{...}, \textit{...}, \textbf{...}, \textrm{...}, \textsuperscript{...}
  s = s.replace(/\\(?:emph|textit|textbf|textrm|textsf|texttt|textsuperscript|textsubscript)\{([^{}]*)\}/g, '$1');

  // Strip protective curly braces
  while (/[{}]/.test(s)) {
    const next = s.replace(/\{([^{}]*)\}/g, '$1');
    if (next === s) break;
    s = next;
  }
  s = s.replace(/[{}]/g, '');

  // Clean stray double spaces
  return s.replace(/\s+/g, ' ').trim();
}

/**
 * Parse a BibTeX/BibLaTeX string into structured entries with preserved raw BibTeX.
 */
function parseBibtex(text) {
  const entries = [];
  const len = text.length;
  let i = 0;

  while (i < len) {
    const atIdx = text.indexOf('@', i);
    if (atIdx === -1) break;

    // Read entry type
    let p = atIdx + 1;
    while (p < len && /[a-zA-Z]/.test(text[p])) p++;
    const type = text.slice(atIdx + 1, p).toLowerCase();

    // Skip whitespace to opening brace
    while (p < len && /\s/.test(text[p])) p++;
    if (text[p] !== '{') {
      i = p + 1;
      continue;
    }

    // Match closing brace for entire entry
    const startBrace = p;
    let depth = 0;
    let inQuotes = false;
    while (p < len) {
      const ch = text[p];
      if (ch === '"' && text[p - 1] !== '\\' && depth === 1) {
        inQuotes = !inQuotes;
      } else if (!inQuotes) {
        if (ch === '{') depth++;
        else if (ch === '}') {
          depth--;
          if (depth === 0) {
            p++;
            break;
          }
        }
      }
      p++;
    }

    const rawEntry = text.slice(atIdx, p).trim();
    i = p;

    if (type === 'comment' || type === 'preamble' || type === 'string') continue;

    const body = text.slice(startBrace + 1, p - 1).trim();
    const commaIdx = body.indexOf(',');
    if (commaIdx === -1) continue;

    const key = body.slice(0, commaIdx).trim();
    const fieldsStr = body.slice(commaIdx + 1);
    const fields = parseFields(fieldsStr);

    entries.push({ key, type, fields, raw: rawEntry });
  }

  return entries;
}

function parseFields(str) {
  const fields = {};
  const len = str.length;
  let i = 0;

  while (i < len) {
    while (i < len && /[\s,]/.test(str[i])) i++;
    if (i >= len) break;

    // Field name
    const nameStart = i;
    while (i < len && /[a-zA-Z0-9_-]/.test(str[i])) i++;
    const name = str.slice(nameStart, i).toLowerCase();
    if (!name) {
      i++;
      continue;
    }

    while (i < len && /\s/.test(str[i])) i++;
    if (str[i] !== '=') {
      while (i < len && str[i] !== ',') i++;
      continue;
    }
    i++; // skip '='
    while (i < len && /\s/.test(str[i])) i++;

    let val = '';
    if (str[i] === '{') {
      let depth = 0;
      const start = i + 1;
      while (i < len) {
        if (str[i] === '{') depth++;
        else if (str[i] === '}') {
          depth--;
          if (depth === 0) {
            val = str.slice(start, i);
            i++;
            break;
          }
        }
        i++;
      }
    } else if (str[i] === '"') {
      i++;
      const start = i;
      while (i < len) {
        if (str[i] === '"' && str[i - 1] !== '\\') {
          val = str.slice(start, i);
          i++;
          break;
        }
        i++;
      }
    } else {
      const start = i;
      while (i < len && str[i] !== ',' && str[i] !== '\n') i++;
      val = str.slice(start, i).trim();
    }

    fields[name] = val;
  }

  return fields;
}

/**
 * Split BibTeX author field at top-level " and " (respecting braces) and format nicely.
 */
function parseAuthors(authorField) {
  if (!authorField) return [];
  const normalized = authorField.replace(/\s+/g, ' ').trim();
  const parts = [];
  let depth = 0;
  let start = 0;

  for (let i = 0; i < normalized.length; i++) {
    if (normalized[i] === '{') depth++;
    else if (normalized[i] === '}') depth--;
    else if (depth === 0 && normalized.slice(i, i + 5).toLowerCase() === ' and ') {
      parts.push(normalized.slice(start, i).trim());
      start = i + 5;
      i += 4;
    }
  }
  parts.push(normalized.slice(start).trim());

  return parts.filter(Boolean).map((raw) => {
    const cleaned = cleanLatex(raw);
    let display = cleaned;
    if (cleaned.includes(',')) {
      const [family, ...rest] = cleaned.split(',').map((x) => x.trim());
      const given = rest.join(' ').trim();
      display = given ? `${given} ${family}` : family;
    }
    const isSelf = /\bdevenyi\b/i.test(cleaned);
    return { name: display, isSelf };
  });
}

function parseDate(fields) {
  const rawDate = (fields.date || fields.year || '').trim();
  const m = rawDate.match(/^(\d{4})(?:-(\d{1,2}))?(?:-(\d{1,2}))?/);
  if (!m) return { year: 0, month: 0, day: 0, iso: '' };
  const year = Number(m[1]);
  const month = m[2] ? Number(m[2]) : 0;
  const day = m[3] ? Number(m[3]) : 0;
  const iso = [
    String(year).padStart(4, '0'),
    month ? String(month).padStart(2, '0') : null,
    day ? String(day).padStart(2, '0') : null,
  ]
    .filter(Boolean)
    .join('-');
  return { year, month, day, iso };
}

function normalizeEntry(entry, category) {
  const f = entry.fields;
  const authors = parseAuthors(f.author || '');
  const dateInfo = parseDate(f);
  const title = cleanLatex(f.title || '');
  const venue = cleanLatex(
    f.journaltitle ||
      f.journal ||
      f.eventtitle ||
      f.booktitle ||
      f.howpublished ||
      f.publisher ||
      f.holder ||
      f.institution ||
      ''
  );
  const location = cleanLatex(f.venue || f.location || '');
  const doi = (f.doi || '').trim().replace(/^https?:\/\/(?:dx\.)?doi\.org\//i, '');
  let url = (f.url || '').trim();
  if (!url && doi) url = `https://doi.org/${doi}`;
  // Prefer https for doi links
  if (doi) url = `https://doi.org/${doi}`;

  const isFirstAuthor = authors.length > 0 && authors[0].isSelf;
  const isSeniorAuthor = authors.length > 1 && authors[authors.length - 1].isSelf;

  return {
    key: entry.key,
    category,
    type: entry.type,
    title,
    authors,
    isFirstAuthor,
    isSeniorAuthor,
    year: dateInfo.year,
    month: dateInfo.month,
    day: dateInfo.day,
    date: dateInfo.iso,
    venue,
    location,
    volume: cleanLatex(f.volume || ''),
    issue: cleanLatex(f.issue || f.number || ''),
    pages: cleanLatex(f.pages || ''),
    doi,
    pmid: (f.pmid || '').trim(),
    url,
    raw: entry.raw,
  };
}

function sortDesc(a, b) {
  if (b.year !== a.year) return b.year - a.year;
  if (b.month !== a.month) return b.month - a.month;
  if (b.day !== a.day) return b.day - a.day;
  return a.title.localeCompare(b.title);
}

function parsePubStatsTex(tex) {
  const stats = {};
  const re = /\\expandafter\\def\\csname pub@([^\\]+)\\endcsname\{((?:[^{}]|\{[^{}]*\})*)\}/g;
  let m;
  while ((m = re.exec(tex)) !== null) {
    const val = m[2].replace(/\{,\}/g, ',').trim();
    const num = Number(val.replace(/,/g, ''));
    stats[m[1]] = Number.isFinite(num) && /^\d[\d,]*$/.test(val) ? num : val;
  }
  const sel = tex.match(/\\def\\selectedkeys\{([^}]*)\}/);
  const selectedKeys = sel
    ? sel[1]
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
    : [];
  return { stats, selectedKeys };
}

function parseSoftwareStatsTex(tex) {
  const repos = {};
  const user = {};
  const orgs = {};
  const pypi = {};

  const re = /\\expandafter\\def\\csname sw@([^@]+)@([^\\]+)\\endcsname\{((?:[^{}]|\{[^{}]*\})*)\}/g;
  let m;
  while ((m = re.exec(tex)) !== null) {
    const scope = m[1];
    const field = m[2];
    const rawVal = m[3].replace(/\{,\}/g, ',').trim();
    const num = Number(rawVal.replace(/,/g, ''));
    const val = Number.isFinite(num) && /^\d[\d,]*$/.test(rawVal) ? num : rawVal;

    if (scope === 'user') {
      user[field] = val;
    } else if (scope.startsWith('org/')) {
      const orgName = scope.slice(4);
      orgs[orgName] ??= {};
      orgs[orgName][field] = val;
    } else if (scope.startsWith('pypi/')) {
      const pkgName = scope.slice(5);
      pypi[pkgName] ??= {};
      pypi[pkgName][field] = val;
    } else {
      repos[scope] ??= {};
      repos[scope][field] = val;
    }
  }
  return { repos, user, orgs, pypi };
}

async function fetchExtraGithubStats(existingRepos = {}) {
  const result = { ...existingRepos };
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'gabriel.devenyi.ca-sync/2.0',
  };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  for (const slug of EXTRA_GITHUB_REPOS) {
    try {
      const res = await fetch(`https://api.github.com/repos/${slug}`, {
        headers,
        signal: AbortSignal.timeout(10000),
      });
      if (!res.ok) {
        console.warn(`  [warn] GitHub API ${res.status} for ${slug} (keeping cached)`);
        continue;
      }
      const data = await res.json();
      result[slug] = {
        stars: data.stargazers_count ?? 0,
        forks: data.forks_count ?? 0,
        language: data.language ?? '',
        pushedAt: data.pushed_at ? data.pushed_at.slice(0, 10) : '',
        homepage: data.homepage || '',
      };
    } catch (err) {
      console.warn(`  [warn] GitHub fetch failed for ${slug}: ${err.message}`);
    }
  }
  return result;
}

async function loadExistingData() {
  try {
    return JSON.parse(await fs.readFile(DATA_PATH, 'utf-8'));
  } catch {
    return null;
  }
}

async function main() {
  console.log('Syncing data from gdevenyi/curriculumvitae...');
  const previous = await loadExistingData();

  const bibConfigs = [
    { file: 'papers.bib', key: 'papers' },
    { file: 'preprints.bib', key: 'preprints' },
    { file: 'datasets.bib', key: 'datasets' },
    { file: 'patents.bib', key: 'patents' },
    { file: 'invited.bib', key: 'invited' },
    { file: 'contributed.bib', key: 'contributed' },
  ];

  const output = previous
    ? structuredClone(previous)
    : {
        syncedAt: new Date().toISOString(),
        sourceRepo: 'gdevenyi/curriculumvitae',
        pubStats: {},
        selectedKeys: [],
        softwareStats: { repos: {}, user: {}, orgs: {}, pypi: {} },
        extraRepos: {},
        publications: {
          papers: [],
          preprints: [],
          datasets: [],
          patents: [],
          invited: [],
          contributed: [],
        },
      };

  let anyUpdated = false;

  // 1. Fetch BibTeX files
  for (const { file, key } of bibConfigs) {
    try {
      const text = await fetchText(`${CV_RAW_BASE}/${file}`);
      const parsed = parseBibtex(text).map((e) => normalizeEntry(e, key)).sort(sortDesc);
      output.publications[key] = parsed;
      anyUpdated = true;
      console.log(`  ✓ ${file}: ${parsed.length} entries`);
    } catch (err) {
      console.warn(`  [fallback] ${file}: ${err.message}`);
    }
  }

  // 2. Fetch pub_stats.tex
  try {
    const tex = await fetchText(`${CV_RAW_BASE}/pub_stats.tex`);
    const { stats, selectedKeys } = parsePubStatsTex(tex);
    output.pubStats = stats;
    output.selectedKeys = selectedKeys;
    anyUpdated = true;
    console.log(
      `  ✓ pub_stats.tex: ${stats.papers} papers, ${stats.citations} citations, h-index ${stats.hindex}`
    );
  } catch (err) {
    console.warn(`  [fallback] pub_stats.tex: ${err.message}`);
  }

  // 3. Fetch software_stats.tex
  try {
    const tex = await fetchText(`${CV_RAW_BASE}/software_stats.tex`);
    output.softwareStats = parseSoftwareStatsTex(tex);
    anyUpdated = true;
    console.log(
      `  ✓ software_stats.tex: ${Object.keys(output.softwareStats.repos).length} tracked repos, ${output.softwareStats.user.mergedprs} merged PRs`
    );
  } catch (err) {
    console.warn(`  [fallback] software_stats.tex: ${err.message}`);
  }

  // 4. Fetch extra personal/consulting GitHub repo stats
  output.extraRepos = await fetchExtraGithubStats(output.extraRepos || {});
  console.log(`  ✓ extraRepos: ${Object.keys(output.extraRepos).length} repos`);

  // 5. Fetch CV PDFs
  await fs.mkdir(FILES_DIR, { recursive: true });
  for (const pdf of ['cv.pdf', 'cv-short.pdf']) {
    try {
      const buf = await fetchBuffer(`${CV_RAW_BASE}/${pdf}`);
      await fs.writeFile(path.join(FILES_DIR, pdf), buf);
      if (pdf === 'cv.pdf') {
        // Keep legacy URL working for older bookmarks/links
        await fs.writeFile(path.join(FILES_DIR, 'GADevenyi_CV.pdf'), buf);
      }
      console.log(`  ✓ ${pdf}: ${(buf.length / 1024).toFixed(1)} KB`);
    } catch (err) {
      console.warn(`  [fallback] ${pdf}: ${err.message}`);
    }
  }

  if (anyUpdated) {
    output.syncedAt = new Date().toISOString();
  }

  await fs.mkdir(path.dirname(DATA_PATH), { recursive: true });
  await fs.writeFile(DATA_PATH, JSON.stringify(output, null, 2) + '\n', 'utf-8');
  console.log(`Wrote ${path.relative(ROOT, DATA_PATH)}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
