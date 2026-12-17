import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://ggrowb.github.io',
  base: '/izoAqua',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    assets: '_astro',
  },
  vite: {
    plugins: [tailwindcss()],
    build: {
      cssCodeSplit: true,
      assetsInlineLimit: 4096,
    },
  },
});
