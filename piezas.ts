import { readFileSync } from 'node:fs';
import { CUADRICULA, FORMULA, FUTBOT, HOJA, RANGOS, SENAL, VERA } from './contenido/datos.ts';
import type { Caso, Textos } from './contenido/tipos.ts';
import { esc } from './html.ts';

const marcas = (texto: string): string => esc(texto).replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>');

// Lee el tamaño dentro del propio WebP para que la página no salte al cargarlo
function medida(archivo: string): string {
  const datos = readFileSync(new URL(`./estatico/img/${archivo}`, import.meta.url));
  if (datos.toString('latin1', 12, 16) !== 'VP8 ') throw new Error(`${archivo} no es un WebP simple`);
  return `width="${datos.readUInt16LE(26) & 0x3fff}" height="${datos.readUInt16LE(28) & 0x3fff}"`;
}

const imagen = (nombre: string, alt: string): string =>
  `<img src="/img/${nombre}.webp" alt="${esc(alt)}" ${medida(`${nombre}.webp`)} loading="lazy" decoding="async">`;

// En el celular se enseña la captura del celular, que ahí sí se alcanza a leer
const foto = (nombre: string, alt: string): string => `<picture>
      <source media="(max-width: 40rem)" srcset="/img/${nombre}-movil.webp" ${medida(`${nombre}-movil.webp`)}>
      ${imagen(nombre, alt)}
    </picture>`;

const muestra = (rotulo: string, dentro: string): string => `<div class="muestra"><p class="rotulo">${esc(rotulo)}</p>${dentro}</div>`;

const figura = (id: Caso, dentro: string, pie: string): string => `<figure class="pieza pieza-${id}">
    <div class="lienzo">${dentro}</div>
    <figcaption>${esc(pie)}</figcaption>
  </figure>`;

function vera(t: Textos): string {
  const p = t.piezas.vera;
  const traducir = (texto?: string) => (texto ? `<span class="traduccion" lang="en">${esc(texto)}</span>` : '');
  const cita = (texto: string) => esc(texto).replace(/\[1\]/g, '<span class="cita-vera">[1]</span>');
  return figura(
    'vera',
    `<div class="charla" lang="es">
      <p class="rotulo" lang="${t.idioma}">${esc(p.pregunta)}</p>
      <p class="globo cliente">${esc(VERA.pregunta)}${traducir(p.traducciones?.pregunta)}</p>
      <p class="rotulo" lang="${t.idioma}">${esc(p.respuesta)}</p>
      <p class="globo">${cita(VERA.respuesta)}${traducir(p.traducciones?.respuesta)}</p>
      <p class="rotulo" lang="${t.idioma}">${esc(p.fuente)}</p>
      <p class="fragmento"><b>[1] ${esc(VERA.titulo)}</b> ${marcas(VERA.fragmento)}</p>
      <p class="rotulo aparte" lang="${t.idioma}">${esc(p.sinRespuesta)}</p>
      <p class="globo cliente">${esc(VERA.sinPregunta)}${traducir(p.traducciones?.sinPregunta)}</p>
      <p class="globo">${esc(VERA.sinRespuesta)}${traducir(p.traducciones?.sinRespuesta)}</p>
    </div>`,
    p.pie,
  );
}

function criba(t: Textos): string {
  const p = t.piezas.criba;
  return figura(
    'criba',
    `${foto(`criba-${t.idioma}`, p.alt)}
    <table class="errores">
      <caption>${esc(p.titulo)}</caption>
      <thead><tr><th scope="col">${esc(p.dijo)}</th><th scope="col">${esc(p.decia)}</th></tr></thead>
      <tbody>${p.filas.map(([dijo, decia]) => `<tr><td>${esc(dijo)}</td><td>${esc(decia)}</td></tr>`).join('')}</tbody>
    </table>`,
    p.pie,
  );
}

function foja(t: Textos): string {
  const p = t.piezas.foja;
  return figura(
    'foja',
    muestra(p.factura, foto('foja-factura', p.altFactura)) + muestra(p.revision, foto(`foja-${t.idioma}`, p.altRevision)),
    p.pie,
  );
}

function cryptomind(t: Textos): string {
  const p = t.piezas.cryptomind;
  const fila = (nombre: string, valor: number, clase: string, meta?: number) =>
    `<tr><th scope="row">${esc(nombre)}</th><td><span class="via" aria-hidden="true"><span class="barra-valor ${clase}" style="width:${valor}%"></span>${meta ? `<span class="meta" style="left:${meta}%"></span>` : ''}</span><span class="valor">${valor}%</span></td></tr>`;
  const tabla = (titulo: string, ayuda: string, filas: string) =>
    `<table class="aciertos"><caption>${esc(titulo)}${ayuda ? ` <span>${esc(ayuda)}</span>` : ''}</caption><thead class="oculto"><tr>${p.columnas.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead><tbody>${filas}</tbody></table>`;
  return figura(
    'cryptomind',
    tabla(p.antes, '', fila(p.senal, SENAL.propia, 'propia') + fila(p.mercado, SENAL.mercado, 'ajena')) +
      tabla(p.despues, p.ayuda, RANGOS.map((r) => fila(p.prometido(r.prometido), r.real, 'propia', r.prometido)).join('')) +
      muestra(p.app, foto(`cryptomind-${t.idioma}`, p.alt)),
    p.pie,
  );
}

function futbot(t: Textos): string {
  const p = t.piezas.futbot;
  const r = FUTBOT[t.idioma];
  return figura(
    'futbot',
    `<div class="charla">
      <p class="rotulo">${esc(p.pregunta)}</p>
      <p class="globo cliente">${esc(r.pregunta)}</p>
      <p class="rotulo">${esc(p.consulta)}</p>
      <table class="consulta">
        <caption><code>${FUTBOT.herramienta}</code> ${esc(FUTBOT.partido)}</caption>
        <thead><tr>${p.columnas.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>
        <tbody>${FUTBOT.goles.map(([minuto, jugador]) => `<tr><td>${marcas(`[[${minuto}]]`)}</td><td>${esc(jugador)}</td></tr>`).join('')}</tbody>
      </table>
      <p class="rotulo">${esc(p.respuesta)}</p>
      <div class="globo"><p>${esc(r.respuesta)}</p><ul>${r.lista.map((gol) => `<li>${marcas(gol)}</li>`).join('')}</ul></div>
      <p class="rotulo aparte">${esc(p.sinDatos)}</p>
      <p class="globo cliente">${esc(r.sinPregunta)}</p>
      <p class="globo">${esc(r.sinRespuesta)}</p>
    </div>`,
    p.pie,
  );
}

function hojaldre(t: Textos): string {
  const p = t.piezas.hojaldre;
  const { ancho, alto, diametro } = HOJA;
  const hoja = (titulo: string, centros: number[][]) => `<div class="hoja">
        <svg viewBox="0 0 ${ancho} ${alto}" role="img" aria-label="${esc(titulo)}">${centros.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${diametro / 2 - 0.08}"/>`).join('')}</svg>
        <p aria-hidden="true">${esc(titulo)}</p>
      </div>`;
  return figura(
    'hojaldre',
    `<div class="hojas">
      ${hoja(p.cuadricula, CUADRICULA)}
      ${hoja(p.formula, FORMULA)}
    </div>
    ${imagen('hojaldre', p.alt)}`,
    p.pie,
  );
}

function duelo(t: Textos): string {
  const p = t.piezas.duelo;
  return figura('duelo', imagen('duelo-dibuja', p.dibuja) + imagen('duelo-adivina', p.adivina), p.pie);
}

export function pieza(id: Caso, t: Textos): string {
  switch (id) {
    case 'vera':
      return vera(t);
    case 'criba':
      return criba(t);
    case 'foja':
      return foja(t);
    case 'cryptomind':
      return cryptomind(t);
    case 'futbot':
      return futbot(t);
    case 'hojaldre':
      return hojaldre(t);
    case 'duelo':
      return duelo(t);
  }
}
