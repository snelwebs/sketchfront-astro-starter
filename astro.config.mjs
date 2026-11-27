// @ts-check
import { defineConfig } from 'astro/config';

/**
 * A static site (dist/): every web address of the website is a page built from snapshot/ at build time. No server,
 * no API routes, nothing secret in the output: the content key is only used by `npm run fetch`.
 */
export default defineConfig({
  output: 'static',
  // /about → dist/about/index.html, so any static host serves it; links end in a slash (pageHref).
  trailingSlash: 'always',
  build: { format: 'directory' },
  // No telemetry prompts or dev toolbar in a starter people build on hosts.
  devToolbar: { enabled: false },
});
