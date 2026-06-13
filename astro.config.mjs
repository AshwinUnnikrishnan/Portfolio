import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';

// Local dev: BASE_PATH=/  →  http://localhost:4321/
// Production: default /portfolio  →  github.io/portfolio/
const base = process.env.BASE_PATH || '/portfolio';

export default defineConfig({
  site: 'https://ashwinunnikrishnan.github.io',
  base,
  output: 'static',
  integrations: [tailwind(), react()],
});
