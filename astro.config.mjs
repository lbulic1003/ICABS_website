import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.icabs.eu',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
