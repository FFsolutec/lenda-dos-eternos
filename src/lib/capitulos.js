// Lê os capítulos de src/capitulos/*.md, na ordem do campo "ordem".
// Para publicar um capítulo novo: crie 07-nome.md com o mesmo cabeçalho.
const arquivos = import.meta.glob('../capitulos/*.md', { eager: true });

export const capitulos = Object.entries(arquivos)
  .map(([caminho, mod]) => {
    const slug = caminho.split('/').pop().replace(/^\d+-/, '').replace(/\.md$/, '');
    const texto = mod.rawContent ? mod.rawContent() : '';
    const palavras = texto.split(/\s+/).filter(Boolean).length;
    return {
      slug,
      ...mod.frontmatter,
      minutos: Math.max(1, Math.round(palavras / 220)),
      Conteudo: mod.Content,
    };
  })
  .sort((a, b) => a.ordem - b.ordem);
