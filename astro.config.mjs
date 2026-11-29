import { defineConfig } from 'astro/config';

// PREVIEW=1 builds flat .html files (used for the shareable preview).
const preview = process.env.PREVIEW === '1';

export default defineConfig({
  site: 'https://nonnaatavola.com',
  build: { format: preview ? 'file' : 'directory', assets: preview ? 'assets' : '_astro' },
  trailingSlash: preview ? 'ignore' : 'always',
});
