import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://icabs.eu',
  trailingSlash: 'always',
  build: { format: 'directory' },
});
