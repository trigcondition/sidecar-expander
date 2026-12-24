// @ts-check
// Sidecar | Expander documentation site. Built into _site/ (dist/ holds the release packages).
// public/patcher/ and public/console/ are copied as they are, so /patcher/ and /console/ keep their URLs.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightVersions from 'starlight-versions';
import { codeThemes } from './src/styles/code-themes.mjs';

export default defineConfig({
  site: 'https://trigcondition.github.io',
  base: '/sidecar-expander',
  outDir: './_site',
  trailingSlash: 'always',
  integrations: [
    starlight({
      title: 'Sidecar | Expander',
      description: 'A voice and feature expander for the Analog Rytm MKII.',
      favicon: '/favicon.svg',
      customCss: ['./src/styles/custom.css'],
      components: { SiteTitle: './src/components/SiteTitle.astro' },
      // the picture and its text in a link preview (Discord, forums): every page
      head: [
        { tag: 'script', attrs: { src: '/sidecar-expander/stats.js', defer: true } },   // visitor counts, no cookies (about/privacy)
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://trigcondition.github.io/sidecar-expander/share.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'Your Rytm, expanded: a drawing of the Analog Rytm MKII with a Sidecar page on its screen' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://trigcondition.github.io/sidecar-expander/share.png' } },
      ],
      expressiveCode: { themes: codeThemes, useStarlightUiThemeColors: true },
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/trigcondition/sidecar-expander' }],
      editLink: { baseUrl: 'https://github.com/trigcondition/sidecar-expander/edit/main/' },
      lastUpdated: false,
      plugins: [
        starlightVersions({ current: { label: '0.6 (latest)' }, versions: [{ slug: '0.5', label: '0.5' }, { slug: '0.4', label: '0.4' }, { slug: '0.3', label: '0.3' }, { slug: '0.2', label: '0.2' }] }),
        starlightLinksValidator({ exclude: ['/sidecar-expander/patcher/', '/sidecar-expander/console/', '/sidecar-expander/patcher/**', '/sidecar-expander/console/**'] })],
      sidebar: [
        { label: 'Introduction', items: [{ autogenerate: { directory: 'introduction' } }] },
        { label: 'Getting started', items: [{ autogenerate: { directory: 'getting-started' } }] },
        { label: 'Using Sidecar', items: [{ autogenerate: { directory: 'using' } }] },
        { label: 'Developers', items: [{ autogenerate: { directory: 'developers' } }] },
        { label: 'Release notes', link: '/release-notes/' },
        { label: 'Roadmap', link: '/roadmap/' },
        { label: 'About', items: [{ autogenerate: { directory: 'about' } }] },
        {
          label: 'Tools',
          items: [
            { label: 'Rytm patcher', link: '/patcher/' },
            { label: 'Card config editor', link: '/getting-started/config-editor/' },
          ],
        },
      ],
    }),
  ],
});
