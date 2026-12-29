import { defineConfig } from 'astro/config';

// Site estático: a Vercel detecta o Astro sozinha (build: astro build, saída: dist/).
// Quando tiver o domínio próprio, troque o endereço abaixo.
export default defineConfig({
  site: 'https://lenda-dos-eternos.vercel.app',
});
