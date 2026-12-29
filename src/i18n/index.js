// Para acrescentar uma língua: crie xx.js com o mesmo formato de pt.js e ponha uma linha em LINGUAS.
const mods = import.meta.glob('./??.js', { eager: true });
export const LINGUAS = [
  { c: 'pt', html: 'pt-BR', nome: 'Português' },
  { c: 'en', html: 'en', nome: 'English' },
  { c: 'es', html: 'es', nome: 'Español' },
  { c: 'fr', html: 'fr', nome: 'Français' },
  { c: 'de', html: 'de', nome: 'Deutsch' },
  { c: 'it', html: 'it', nome: 'Italiano' },
  { c: 'ru', html: 'ru', nome: 'Русский' },
  { c: 'zh', html: 'zh-Hans', nome: '简体中文' },
  { c: 'ja', html: 'ja', nome: '日本語' },
  { c: 'ko', html: 'ko', nome: '한국어' },
  { c: 'hi', html: 'hi', nome: 'हिन्दी' },
  { c: 'ar', html: 'ar', nome: 'العربية', dir: 'rtl' },
].filter((l) => mods[`./${l.c}.js`]);

export const textos = (lang) => mods[`./${lang}.js`].default;
export const url = (lang, caminho) => (lang === 'pt' ? caminho : `/${lang}${caminho === '/' ? '' : caminho}`);
// O português fica na raiz do site (/mundo); as outras línguas em /en/mundo, /ja/mundo...
export const rotas = () => LINGUAS.map((l) => ({ params: { lang: l.c === 'pt' ? undefined : l.c }, props: { lang: l.c } }));
