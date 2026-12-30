import { defineConfig } from 'astro/config';

// Site estático: a Vercel detecta o Astro sozinha (build: astro build, saída: dist/).
// O inglês usa o domínio próprio dele (ver Base.astro).
export default defineConfig({
  site: 'https://lendadoseternos.com',
});
