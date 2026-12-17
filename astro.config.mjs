import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://oltdataprevpb.org.br',
  integrations: [tailwind()],
  output: 'static',
});
