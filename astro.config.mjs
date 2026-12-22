import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

const legacy = JSON.parse(
  fs.readFileSync(new URL('./src/data/legacy-redirects.json', import.meta.url), 'utf-8')
);

/** @type {Record<string, string>} */
const redirects = {
  '/about': '/',
  '/resume': '/cv/',
  '/curriculumvitae': '/cv/',
  '/year-archive': '/posts/',
  '/teaching': '/talks/',
  '/sitemap': '/sitemap-index.xml',
};

for (const pubPath of legacy.publications) {
  redirects[pubPath] = '/publications/';
}
for (const talkPath of legacy.talks) {
  redirects[talkPath] = '/talks/';
}

export default defineConfig({
  site: 'https://gabriel.devenyi.ca',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  redirects,
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    shikiConfig: {
      themes: {
        light: 'github-light',
        dark: 'github-dark',
      },
    },
  },
});
