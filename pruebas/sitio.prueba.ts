import assert from 'node:assert/strict';
import { existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { construir } from '../construir.ts';
import { en } from '../contenido/en.ts';
import { es } from '../contenido/es.ts';
import { CASOS, OTROS, SITIO, enlacesDe } from '../contenido/proyectos.ts';

const raiz = mkdtempSync(join(tmpdir(), 'portafolio-'));
after(() => rmSync(raiz, { recursive: true, force: true }));
const publicado = join(raiz, 'publicado');
const vacio = join(raiz, 'vacio');
construir(publicado, () => true);
construir(vacio, () => false);

const leer = (sitio: string, archivo: string) => readFileSync(join(sitio, archivo), 'utf8');
const PAGINAS = ['index.html', 'es/index.html'];
const TODAS = [...PAGINAS, '404.html'];
const todos = (html: string, patron: RegExp) => [...html.matchAll(patron)].map((m) => m[1]);
const visible = (html: string) => html.replace(/<(script|style)[^]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');

for (const pagina of TODAS) {
  const html = leer(publicado, pagina);

  test(`${pagina}: un solo h1 y ningún id repetido`, () => {
    assert.equal(todos(html, /<(h1)[ >]/g).length, 1);
    const ids = todos(html, / id="([^"]+)"/g);
    assert.equal(new Set(ids).size, ids.length);
  });

  test(`${pagina}: cada ancla y cada archivo propio existe`, () => {
    const ids = new Set(todos(html, / id="([^"]+)"/g));
    for (const ancla of todos(html, /href="#([^"]+)"/g)) assert.ok(ids.has(ancla), `falta #${ancla}`);
    const propios = [...todos(html, /(?:href|src|srcset)="(\/[^"]*)"/g), ...todos(html, /url\('(\/[^']+)'\)/g)];
    assert.ok(propios.length > 3);
    for (const archivo of propios) assert.ok(existsSync(join(publicado, archivo.endsWith('/') ? `${archivo}index.html` : archivo)), `falta ${archivo}`);
  });

  test(`${pagina}: cada imagen trae descripción y medidas`, () => {
    for (const imagen of todos(html, /(<img [^>]+>)/g)) assert.match(imagen, /alt="[^"]{10,}".* width="\d+" height="\d+"/);
  });

  test(`${pagina}: no quedan marcas sin convertir`, () => assert.doesNotMatch(visible(html), /\[\[|\]\]|[{}]|undefined|NaN/));

  test(`${pagina}: nada privado a la vista`, () => {
    assert.doesNotMatch(html, /JeffG025\/duelo-express|tel:|localhost/i);
    assert.doesNotMatch(visible(html), /(\d[ -]?){10,}/);
  });
}

test('cada versión se declara a sí misma y a la otra', () => {
  for (const [pagina, propia] of [['index.html', SITIO], ['es/index.html', `${SITIO}es/`]] as const) {
    const html = leer(publicado, pagina);
    assert.deepEqual(todos(html, /rel="canonical" href="([^"]+)"/g), [propia]);
    assert.deepEqual(todos(html, /hreflang="(?:en|es|x-default)" href="(http[^"]+)"/g), [SITIO, `${SITIO}es/`, SITIO]);
    assert.ok(leer(publicado, 'sitemap.xml').includes(`<loc>${propia}</loc>`));
  }
});

test('la imagen para compartir existe y mide 1200 × 630', () => {
  for (const pagina of PAGINAS) {
    const [url] = todos(leer(publicado, pagina), /property="og:image" content="([^"]+)"/g);
    const png = readFileSync(join(publicado, url.replace(SITIO, '')));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630]);
  }
});

test('un enlace que no abre no se enseña, y el proyecto lo dice', () => {
  for (const [pagina, t] of [['index.html', en], ['es/index.html', es]] as const) {
    const urls = Object.values(enlacesDe(t.idioma)).flatMap((e) => Object.values(e).map(({ url }) => url));
    const lleno = leer(publicado, pagina);
    const sin = leer(vacio, pagina);
    for (const url of urls) {
      assert.ok(lleno.includes(`href="${url.replaceAll('&', '&amp;')}"`), url);
      assert.ok(!sin.includes(`href="${url.replaceAll('&', '&amp;')}"`), url);
    }
    assert.equal(sin.split(t.sinPublicar).length - 1, CASOS.length + OTROS.length);
  }
});

test('los dos idiomas dan las mismas cifras', () => {
  const cifras = (...textos: string[]) => (textos.join(' ').match(/\d[\d.,]*\d|\d/g) ?? []).sort();
  for (const id of CASOS) {
    const de = ({ problema, solucion, resultado }: typeof en.casos.vera) => cifras(problema, solucion, resultado);
    assert.deepEqual(de(en.casos[id]), de(es.casos[id]), id);
  }
  for (const id of OTROS) assert.deepEqual(cifras(en.otros.lista[id].texto), cifras(es.otros.lista[id].texto), id);
});

test('la página y sus imágenes son ligeras', () => {
  for (const pagina of PAGINAS) assert.ok(statSync(join(publicado, pagina)).size < 60_000);
  for (const imagen of readdirSync(join(publicado, 'img'))) assert.ok(statSync(join(publicado, 'img', imagen)).size < 80_000, imagen);
});
