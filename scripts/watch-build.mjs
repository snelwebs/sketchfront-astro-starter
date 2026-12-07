import { spawn } from 'node:child_process';
import { readdirSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { selectedTemplate } from './template-selection.mjs';

const root = new URL('../', import.meta.url);
const cwd = fileURLToPath(root);
const astro = fileURLToPath(new URL('node_modules/astro/bin/astro.mjs', root));
const configFiles = ['sketchfront.template.json', 'astro.config.mjs', 'tsconfig.json'];
const ignored = new Set(['node_modules', '.git', '.astro', '.DS_Store']);

let activeBuild;
let pending = false;
let stopping = false;

function filesIn(directory) {
  try {
    return readdirSync(directory, { withFileTypes: true })
      .filter((entry) => !ignored.has(entry.name))
      .flatMap((entry) => {
        const file = path.join(directory, entry.name);
        return entry.isDirectory() ? filesIn(file) : [file];
      });
  } catch (error) {
    if (error.code !== 'ENOENT') throw error;
    return [];
  }
}

function signature() {
  let templateFolder;
  try {
    templateFolder = selectedTemplate()?.folder;
  } catch {
    // Astro reports invalid selections. Keep checking the config so the next edit can recover.
  }
  const files = [
    ...configFiles.map((name) => path.join(cwd, name)),
    ...filesIn(path.join(cwd, 'src')),
    ...(templateFolder ? filesIn(templateFolder) : []),
  ];
  return JSON.stringify(files.sort().map((file) => {
    const stat = statSync(file, { throwIfNoEntry: false });
    return [file, stat?.mtimeMs, stat?.ctimeMs, stat?.size];
  }));
}

function build() {
  if (stopping || activeBuild) return;
  pending = false;
  activeBuild = spawn(process.execPath, [astro, 'build', ...process.argv.slice(2)], { cwd, stdio: 'inherit' });
  activeBuild.on('close', (code) => {
    activeBuild = undefined;
    if (stopping) return;
    console.log(code === 0 ? 'Build complete. Watching for changes.' : 'Build failed. Watching for a fix.');
    if (pending) build();
  });
}

let previous = signature();
// Poll only build inputs, including the selected package outside the project when applicable.
const interval = setInterval(() => {
  const current = signature();
  if (current === previous) return;
  previous = current;
  pending = true;
  build();
}, 500);

function stop() {
  stopping = true;
  clearInterval(interval);
  activeBuild?.kill();
}

process.once('SIGINT', stop);
process.once('SIGTERM', stop);

console.log('Watching Astro source, template selection, and the selected package.');
build();
