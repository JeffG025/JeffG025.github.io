import { CASOS, CORREO, GITHUB, NOMBRE, NOMBRE_COMPLETO, OTROS, SITIO, TECNOLOGIAS, enlacesDe } from './contenido/proyectos.ts';
import type { Caso, ClaseEnlace, Enlaces, Proyecto, Textos } from './contenido/tipos.ts';
import { esc, numero, plano, rico } from './html.ts';
import { pieza } from './piezas.ts';

export interface Entorno {
  css: string;
  foto: string | null;
  abre: (url: string) => boolean;
}

const ORDEN: ClaseEnlace[] = ['demo', 'codigo', 'caso', 'informe'];
export const ruta = (idioma: Textos['idioma']): string => (idioma === 'en' ? '' : 'es/');

function enlaces(t: Textos, proyecto: Proyecto, nombre: string, todos: Enlaces, entorno: Entorno): string {
  const vivos = ORDEN.flatMap((clase) => {
    const enlace = todos[clase];
    return enlace && entorno.abre(enlace.url) ? [{ clase, url: enlace.url }] : [];
  });
  if (!vivos.length) return `<p class="sin-publicar">${esc(t.sinPublicar)}</p>`;
  const links = vivos.map(({ clase, url }) => {
    const texto = esc(t.enlaces[clase]);
    return `<a${clase === 'demo' ? ' class="boton"' : ''} href="${esc(url)}" aria-label="${texto}: ${esc(nombre)}">${texto}</a>`;
  });
  return `<p class="enlaces" data-proyecto="${proyecto}">${links.join('\n')}</p>`;
}

function caso(t: Textos, id: Caso, entorno: Entorno): string {
  const c = t.casos[id];
  const fila = (nombre: string, texto: string) => `<div><dt>${esc(nombre)}</dt><dd>${rico(texto, t.casos)}</dd></div>`;
  return `
<article class="caso" id="${id}" aria-labelledby="titulo-${id}">
  <header>
    <h3 id="titulo-${id}"><span class="numero" aria-hidden="true">${numero(id)}</span>${esc(c.nombre)}</h3>
    <p class="tipo">${esc(c.tipo)}</p>
  </header>
  ${pieza(id, t)}
  <div class="detalle">
    <dl>
      ${fila(t.etiquetas.problema, c.problema)}
      ${fila(t.etiquetas.solucion, c.solucion)}
      ${fila(t.etiquetas.resultado, c.resultado)}
    </dl>
    <p class="hecho">${esc(t.etiquetas.hechoCon)} ${esc(TECNOLOGIAS[id])}.${c.nota ? ` ${esc(c.nota)}` : ''}</p>
    ${enlaces(t, id, c.nombre, enlacesDe(t.idioma)[id], entorno)}
  </div>
</article>`;
}

function cabeza(t: Textos, css: string): string {
  const url = SITIO + ruta(t.idioma);
  const persona = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    inLanguage: t.idioma,
    mainEntity: {
      '@type': 'Person',
      name: NOMBRE,
      alternateName: NOMBRE_COMPLETO,
      url: SITIO,
      jobTitle: t.idioma === 'en' ? 'Full-stack engineer' : 'Desarrollador full-stack',
      description: t.descripcion,
      sameAs: [GITHUB],
      address: { '@type': 'PostalAddress', addressLocality: 'Chilpancingo', addressRegion: 'Guerrero', addressCountry: 'MX' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Instituto Tecnológico de Chilpancingo' },
      knowsLanguage: ['es', 'en'],
      knowsAbout: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'Retrieval-augmented generation'],
    },
  };
  return `<!doctype html>
<html lang="${t.idioma}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.titulo)}</title>
<meta name="description" content="${esc(t.descripcion)}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="en" href="${SITIO}">
<link rel="alternate" hreflang="es" href="${SITIO}es/">
<link rel="alternate" hreflang="x-default" href="${SITIO}">
<meta property="og:type" content="profile">
<meta property="og:site_name" content="${NOMBRE}">
<meta property="og:title" content="${esc(t.titulo)}">
<meta property="og:description" content="${esc(t.descripcion)}">
<meta property="og:url" content="${url}">
<meta property="og:locale" content="${t.idioma === 'en' ? 'en_US' : 'es_MX'}">
<meta property="og:locale:alternate" content="${t.idioma === 'en' ? 'es_MX' : 'en_US'}">
<meta property="og:image" content="${SITIO}compartir-${t.idioma}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(plano(t.encabezado))}">
<meta name="twitter:card" content="summary_large_image">
${arranque(css)}
<script type="application/ld+json">${JSON.stringify(persona).replace(/</g, '\\u003c')}</script>
</head>`;
}

// Lo que comparten las páginas: iconos, letra, estilos y el tema guardado antes de pintar
const arranque = (css: string): string => `<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#10131a" media="(prefers-color-scheme: dark)">
<link rel="icon" href="/icono.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/icono-180.png">
<link rel="preload" href="/schibsted-grotesk.woff2" as="font" type="font/woff2" crossorigin>
<script>try{const t=localStorage.getItem('tema');if(t)document.documentElement.dataset.tema=t}catch{}</script>
<style>${css}</style>`;

const guion = `<script>
{
  const raiz = document.documentElement
  const boton = document.querySelector('.tema')
  const oscuro = () => (raiz.dataset.tema ? raiz.dataset.tema === 'oscuro' : matchMedia('(prefers-color-scheme: dark)').matches)
  const avisar = () => boton.setAttribute('aria-pressed', oscuro())
  boton.hidden = false
  boton.addEventListener('click', () => {
    raiz.dataset.tema = oscuro() ? 'claro' : 'oscuro'
    try { localStorage.setItem('tema', raiz.dataset.tema) } catch {}
    avisar()
  })
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', avisar)
  avisar()
}
</script>`;

const iconoTema = `<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>`;

export function pagina(t: Textos, entorno: Entorno): string {
  const otro = t.idioma === 'en' ? 'es' : 'en';
  const cv = (idioma: string) => `/cv-jeffrey-gonzalez-${idioma}.pdf`;
  return `${cabeza(t, entorno.css)}
<body>
<a class="saltar" href="#contenido">${esc(t.saltar)}</a>
<header class="barra">
  <a class="marca" href="/${ruta(t.idioma)}">${NOMBRE}</a>
  <nav aria-label="${esc(t.navegacion)}">
    <a href="#trabajo">${esc(t.secciones.trabajo)}</a>
    <a href="#experiencia">${esc(t.secciones.experiencia)}</a>
    <a href="#contacto">${esc(t.secciones.contacto)}</a>
  </nav>
  <div class="ajustes">
    <a href="/${ruta(otro)}" lang="${otro}" hreflang="${otro}" aria-label="${esc(t.otroIdioma.nombre)}: ${esc(t.otroIdioma.etiqueta)}">${esc(t.otroIdioma.nombre)}</a>
    <button class="tema" type="button" aria-label="${esc(t.tema)}" aria-pressed="false" hidden>${iconoTema}</button>
  </div>
</header>
<main id="contenido">
<section class="inicio">
  <div class="tesis">
    <div class="quien">${entorno.foto ? `<img class="foto" src="${entorno.foto}" alt="${NOMBRE}" width="80" height="80">` : ''}<p>${esc(t.linea)}</p></div>
    <h1>${rico(t.encabezado, t.casos)}</h1>
    <p class="entrada">${rico(t.entrada, t.casos)}</p>
    <p class="enlaces">
      <a class="boton" href="${cv(t.idioma)}">${esc(t.cv.bajar)}</a>
      <a href="mailto:${CORREO}">${esc(t.escribir)}</a>
      <a href="${GITHUB}">GitHub</a>
    </p>
  </div>
  <nav class="fuentes" aria-labelledby="fuentes">
    <h2 id="fuentes">${esc(t.fuentes)}</h2>
    <ol>
      ${CASOS.map((id) => `<li><a href="#${id}" data-caso="${id}"><span class="numero" aria-hidden="true">${numero(id)}</span><span><b>${esc(t.casos[id].nombre)}</b> ${esc(t.casos[id].tipo)}</span></a></li>`).join('\n      ')}
    </ol>
  </nav>
  <dl class="datos">
    ${t.datos.map(([nombre, valor]) => `<div><dt>${esc(nombre)}</dt><dd>${esc(valor)}</dd></div>`).join('\n    ')}
  </dl>
</section>
<section id="trabajo" aria-labelledby="titulo-trabajo">
  <h2 class="oculto" id="titulo-trabajo">${esc(t.trabajo)}</h2>
  ${CASOS.map((id) => caso(t, id, entorno)).join('\n')}
</section>
<section class="otros" aria-labelledby="titulo-otros">
  <h2 id="titulo-otros">${esc(t.otros.titulo)}</h2>
  <ul>
    ${OTROS.map((id) => {
      const o = t.otros.lista[id];
      return `<li><h3>${esc(o.nombre)}</h3><p>${esc(o.texto)}</p><p class="hecho">${esc(t.etiquetas.hechoCon)} ${esc(TECNOLOGIAS[id])}.</p>${enlaces(t, id, o.nombre, enlacesDe(t.idioma)[id], entorno)}</li>`;
    }).join('\n    ')}
  </ul>
</section>
<section class="trayectoria" id="experiencia" aria-labelledby="titulo-experiencia">
  <div>
    <h2 id="titulo-experiencia">${esc(t.secciones.experiencia)}</h2>
    ${t.experiencia.map((e) => `<div class="puesto"><h3>${esc(e.titulo)}</h3><p class="lugar">${esc(e.lugar)}<br>${esc(e.fecha)}</p><p>${esc(e.texto)}</p></div>`).join('\n    ')}
  </div>
  <div>
    <h2>${esc(t.herramientas.titulo)}</h2>
    <dl class="herramientas">
      ${t.herramientas.grupos.map(([nombre, lista]) => `<div><dt>${esc(nombre)}</dt><dd>${esc(lista)}</dd></div>`).join('\n      ')}
    </dl>
  </div>
</section>
<section class="contacto" id="contacto" aria-labelledby="titulo-contacto">
  <h2 id="titulo-contacto">${esc(t.contacto.titulo)}</h2>
  <p class="correo"><a href="mailto:${CORREO}">${CORREO.replace('@', '<wbr>@')}</a></p>
  <p>${esc(t.contacto.texto)}</p>
  <p class="enlaces">
    <a href="${GITHUB}">github.com/JeffG025</a>
    <a href="${cv(t.idioma)}">${esc(t.cv.bajar)}</a>
    <a href="${cv(otro)}" hreflang="${otro}">${esc(t.cv.otro)}</a>
  </p>
</section>
</main>
<footer><p>${NOMBRE_COMPLETO}. Chilpancingo, Guerrero, México.</p></footer>
${guion}
</body>
</html>
`;
}

// GitHub Pages enseña esta página en cualquier dirección que no exista, también de otros proyectos
export function noExiste(en: Textos, es: Textos, css: string): string {
  const bloque = (t: Textos) => `<div lang="${t.idioma}"><h${t.idioma === 'en' ? 1 : 2}>${esc(t.noExiste.titulo)}</h${t.idioma === 'en' ? 1 : 2}><p>${esc(t.noExiste.texto)}</p><p class="enlaces"><a class="boton" href="/${ruta(t.idioma)}">${esc(t.noExiste.volver)}</a></p></div>`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(en.noExiste.titulo)}</title>
<meta name="robots" content="noindex">
${arranque(css)}
</head>
<body>
<main class="no-existe">${bloque(en)}${bloque(es)}</main>
</body>
</html>
`;
}
