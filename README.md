# A Lenda dos Eternos: site

Site estático feito com [Astro](https://astro.build). O texto de cada capítulo fica em `src/capitulos/`.

## Rodar no computador
```
npm install
npm run dev
```
Abre em http://localhost:4321

## Publicar um capítulo novo
1. Crie `src/capitulos/07-nome-do-capitulo.md` copiando o cabeçalho de um capítulo existente.
2. Ajuste `titulo`, `rotulo` (ex.: "Capítulo 7") e `ordem: 7`. `epigrafe`, `imagem` e `alt` são opcionais.
3. Imagens vão em `public/img/` (de preferência `.webp`, 1600 px de largura).
4. Faça commit e push: a Vercel publica sozinha.

## Estrutura
- `src/capitulos/`: os capítulos em Markdown
- `src/pages/`: páginas (início, capítulo, personagens, 404)
- `src/layouts/Base.astro`: topo, rodapé, modo noite e barra de leitura
- `src/styles/global.css`: visual (cores da arte oficial)
- `astro.config.mjs`: troque `site` pelo domínio definitivo
