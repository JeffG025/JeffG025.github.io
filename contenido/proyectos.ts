import type { Caso, Enlace, Enlaces, Idioma, Otro, Proyecto } from './tipos.ts';

// Dirección final de la página; si cambia, solo se toca aquí
export const SITIO = 'https://jeffg025.github.io/';
export const NOMBRE = 'Jeffrey González';
export const NOMBRE_COMPLETO = 'Ian Jeffrey González Rosas';
export const CORREO = 'jeffreygonzalez025@gmail.com';
export const GITHUB = 'https://github.com/JeffG025';

export const CASOS: Caso[] = ['vera', 'criba', 'foja', 'cryptomind', 'futbot', 'hojaldre', 'duelo'];
export const OTROS: Otro[] = ['mic-check', 'cloud-commerce'];

export const TECNOLOGIAS: Record<Proyecto, string> = {
  vera: 'Java 21, Spring Boot 4, PostgreSQL, pgvector, React, Preact, Docker, Gemini',
  criba: 'TypeScript, React, Node, SQLite, Docker, Gemini',
  foja: 'Java, Spring Boot 4, PostgreSQL, React, TypeScript, Gemini',
  cryptomind: 'Node, Express, React, Supabase, Groq, Stripe, Telegram',
  futbot: 'Java 21, Spring Boot 4, React, Preact, Gemini',
  hojaldre: 'TypeScript, React, Canvas, IndexedDB, pdf-lib',
  duelo: 'JavaScript, WebSocket, WebRTC, Cloudflare Workers, Durable Objects',
  'mic-check': 'TypeScript, React, Node, Gemini',
  'cloud-commerce': 'Java 21, Spring Boot, React, MySQL, Stripe, Docker',
};

// La página de un repositorio vacío abre como cualquier otra; la API de GitHub sí dice si tiene algo
const enGitHub = (url: string, consulta: string): Enlace => ({
  url,
  prueba: { url: `https://api.github.com/repos/JeffG025/${consulta}`, tipo: 'application/json' },
});
const repositorio = (nombre: string): Enlace => enGitHub(`${GITHUB}/${nombre}`, `${nombre}/commits?per_page=1`);
const pagina = (nombre: string, resto = ''): Enlace => ({ url: `https://jeffg025.github.io/${nombre}/${resto}` });
const estudio = (nombre: string, idioma: Idioma): Enlace => {
  const ruta = `docs/${idioma === 'es' ? 'caso-de-estudio' : 'case-study'}.md`;
  return enGitHub(`${GITHUB}/${nombre}/blob/main/${ruta}`, `${nombre}/contents/${ruta}`);
};

export const enlacesDe = (idioma: Idioma): Record<Proyecto, Enlaces> => ({
  vera: { demo: pagina('vera-assistant', `?lang=${idioma}`), codigo: repositorio('vera-assistant') },
  criba: { demo: pagina('criba'), codigo: repositorio('criba'), caso: estudio('criba', idioma) },
  foja: { demo: pagina('foja'), codigo: repositorio('foja'), caso: estudio('foja', idioma) },
  cryptomind: {
    demo: {
      url: `https://crypto-analista-ia.vercel.app/demo?lang=${idioma}`,
      prueba: { url: 'https://crypto-analista-ia.vercel.app/sample/analysis.json', tipo: 'application/json' },
    },
    codigo: repositorio('crypto-analista-ia'),
    caso: estudio('crypto-analista-ia', idioma),
    informe: { url: 'https://crypto-analista-ia.vercel.app/transparencia' },
  },
  futbot: { demo: pagina('futbot', `?lang=${idioma}`), codigo: repositorio('futbot') },
  hojaldre: { demo: pagina('hojaldre'), codigo: repositorio('hojaldre') },
  duelo: { demo: { url: 'https://duelo-express.pages.dev/' } },
  'mic-check': { demo: pagina('mic-check'), codigo: repositorio('mic-check') },
  'cloud-commerce': { codigo: repositorio('cloud-commerce') },
});
