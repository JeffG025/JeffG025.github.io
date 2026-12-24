import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { en } from './contenido/en.ts';
import { es } from './contenido/es.ts';
import { CASOS, SITIO } from './contenido/proyectos.ts';
import { noExiste, pagina, ruta, type Entorno } from './plantilla.ts';

const leer = (archivo: string): string => readFileSync(new URL(archivo, import.meta.url), 'utf8');

const compactar = (css: string): string => css.replace(/\/\*[^]*?\*\//g, '').replace(/\s+/g, ' ').replace(/ ?([{};,]) ?/g, '$1').trim();

// Al pasar por una cita se ilumina su fuente
const citas = CASOS.map((id) => `.inicio:has(.cita[href='#${id}']:is(:hover, :focus-visible)) .fuentes [href='#${id}']`).join(',');

// Solo se enseñan los enlaces que respondieron en la última revisión; ENLACES=todos los enseña todos
function revisados(): Entorno['abre'] {
  if (process.env.ENLACES === 'todos') return () => true;
  const estado: Record<string, boolean> = JSON.parse(leer('./contenido/enlaces.json'));
  return (url) => estado[url] === true;
}

export function construir(destino = join(import.meta.dirname, 'dist'), abre = revisados()): void {
  const entorno: Entorno = {
    css: compactar(`${leer('./estilos.css')}${citas}{background:var(--panel)}`),
    foto: existsSync(new URL('./estatico/foto.jpg', import.meta.url)) ? '/foto.jpg' : null,
    abre,
  };
  rmSync(destino, { recursive: true, force: true });
  cpSync(new URL('./estatico/', import.meta.url), destino, { recursive: true });
  mkdirSync(`${destino}/es`);
  for (const t of [en, es]) writeFileSync(`${destino}/${ruta(t.idioma)}index.html`, pagina(t, entorno));
  writeFileSync(`${destino}/404.html`, noExiste(en, es, entorno.css));
  writeFileSync(`${destino}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${SITIO}sitemap.xml\n`);
  writeFileSync(
    `${destino}/sitemap.xml`,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[en, es].map((t) => `  <url><loc>${SITIO}${ruta(t.idioma)}</loc></url>`).join('\n')}\n</urlset>\n`,
  );
}

if (import.meta.main) construir();
