import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);

export function readTemplate(selection) {
  const manifestPath = selection.startsWith('.') || path.isAbsolute(selection)
    ? path.resolve(root, selection, 'package.json')
    : require.resolve(selection + '/package.json');
  const folder = path.dirname(manifestPath);
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));
  if (manifest.sketchfront?.framework !== 'astro' || manifest.sketchfront.templateApi !== 1) {
    throw new Error(`Template "${selection}" must declare Sketchfront Astro template API 1 in package.json.`);
  }

  for (const file of ['template.ts', 'styles.css']) {
    if (!existsSync(path.join(folder, file))) throw new Error(`Template "${selection}" is missing ${file}.`);
  }
  return { folder, manifest };
}

function readConfig() {
  const configPath = path.join(root, 'sketchfront.template.json');
  return existsSync(configPath) ? JSON.parse(readFileSync(configPath, 'utf8')) : {};
}

const colorKeys = new Set(['primary', 'secondary', 'accent', 'neutralGray', 'success', 'warning', 'error']);
const hexColor = /^#(?:[\da-f]{3}|[\da-f]{6})$/i;

/** Palette values supplied locally. Missing keys retain the website's CMS values. */
export function templateTheme() {
  const { theme = {} } = readConfig();
  if (!theme || typeof theme !== 'object' || Array.isArray(theme)) {
    throw new Error('sketchfront.template.json: "theme" must be an object.');
  }
  for (const [key, value] of Object.entries(theme)) {
    if (key === 'baseBackground') {
      if (value !== 'light' && value !== 'dark') {
        throw new Error('sketchfront.template.json: theme.baseBackground must be "light" or "dark".');
      }
    } else if (!colorKeys.has(key) || typeof value !== 'string' || !hexColor.test(value)) {
      throw new Error(`sketchfront.template.json: theme.${key} must name a supported color and use a hex value such as "#315C4C".`);
    }
  }
  return theme;
}

export function selectedTemplate() {
  const config = readConfig();
  const selection = process.env.SKETCHFRONT_TEMPLATE ?? config.template ?? 'default';
  if (typeof selection !== 'string' || !selection.trim()) {
    throw new Error('Select "default", a local template directory, or an installed template package.');
  }
  return selection === 'default' ? null : readTemplate(selection);
}
