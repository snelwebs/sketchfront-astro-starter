// @ts-check
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { selectedTemplate, templateTheme } from './scripts/template-selection.mjs';
import { defineConfig } from 'astro/config';

const template = selectedTemplate();
const defaults = fileURLToPath(new URL('./src/templates/', import.meta.url));

/**
 * A static site (dist/): every web address of the website is a page built from snapshot/ at build time. No server,
 * no API routes, nothing secret in the output: the content key is only used by `npm run fetch`.
 */
export default defineConfig({
  output: 'static',
  integrations: [{
    name: 'sketchfront-template-selection',
    hooks: {
      'astro:config:setup': ({ addWatchFile }) => {
        addWatchFile(new URL('./sketchfront.template.json', import.meta.url));
      },
    },
  }],
  vite: {
    define: { __SKETCHFRONT_THEME__: JSON.stringify(templateTheme()) },
    resolve: {
      alias: [
        { find: '@sketchfront/template/styles.css', replacement: template ? path.join(template.folder, 'styles.css') : path.join(defaults, 'default.css') },
        { find: '@sketchfront/template', replacement: template ? path.join(template.folder, 'template.ts') : path.join(defaults, 'default.ts') },
      ],
    },
  },
  // /about → dist/about/index.html, so any static host serves it; links end in a slash (pageHref).
  trailingSlash: 'always',
  build: { format: 'directory' },
  // No telemetry prompts or dev toolbar in a starter people build on hosts.
  devToolbar: { enabled: false },
});
