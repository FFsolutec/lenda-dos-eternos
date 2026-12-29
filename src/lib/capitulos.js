// Lê os capítulos de src/capitulos/*.md, na ordem do campo "ordem".
// Para publicar um capítulo novo: crie 03-nome.md com o mesmo cabeçalho.
// A tradução fica em src/capitulos/<língua>/03-nome.md, com o cabeçalho traduzido.
// Sem tradução, a página mostra o original em português com um aviso.
import { textos } from '../i18n/index.js';

// Capítulos que deixaram de ter página própria: hoje são partes do capítulo 2.
// Serve ao "continuar lendo" de quem parou num deles. Os endereços antigos são redirecionados em vercel.json.
export const ANTIGOS = Object.fromEntries(
  ['o-menino-e-o-vento', 'a-casa-no-fim-da-cidade', 'a-espada-de-ponta-oca', 'o-segredinho', 'o-lugar-que-se-sabe-de-cor']
    .map((slug) => [slug, 'o-reino-dos-elfos']));

const arquivos = import.meta.glob('../capitulos/**/*.md', { eager: true });
const originais = Object.entries(arquivos).filter(([c]) => /capitulos\/[^/]+\.md$/.test(c));

export const capitulosDe = (lang) => originais
  .map(([caminho, mod]) => {
    const arquivo = caminho.split('/').pop();
    const slug = arquivo.replace(/^\d+-/, '').replace(/\.md$/, '');
    const texto = mod.rawContent ? mod.rawContent() : '';
    const palavras = texto.split(/\s+/).filter(Boolean).length;
    const trad = lang === 'pt' ? null : arquivos[`../capitulos/${lang}/${arquivo}`];
    // cabeçalho traduzido para as línguas em que o texto do capítulo ainda não foi
    const cab = lang === 'pt' ? null : textos(lang).caps?.[slug];
    const extra = cab ? { rotulo: cab[0], titulo: cab[1], resumo: cab[2], epigrafe: cab[3], alt: cab[4] } : {};
    return {
      slug,
      ...mod.frontmatter,
      ...extra,
      ...(trad ? trad.frontmatter : {}),
      minutos: Math.max(1, Math.round(palavras / 220)),
      traduzido: lang === 'pt' || !!trad,
      Conteudo: (trad || mod).Content,
    };
  })
  .sort((a, b) => a.ordem - b.ordem);
