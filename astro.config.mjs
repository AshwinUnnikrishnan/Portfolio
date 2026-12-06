import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

// Local dev: BASE_PATH=/  →  http://localhost:4321/
// Production: default /Portfolio  →  github.io/Portfolio/
const base = process.env.BASE_PATH || '/Portfolio';

export default defineConfig({
  site: 'https://ashwinunnikrishnan.github.io',
  base,
  trailingSlash: 'always',
  output: 'static',
  integrations: [tailwind(), react()],
});
