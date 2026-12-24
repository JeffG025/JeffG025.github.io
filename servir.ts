import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import { construir } from './construir.ts';

const PUERTO = Number(process.env.PORT) || 5240;
const TIPOS: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

construir();
const raiz = join(import.meta.dirname, 'dist');

// Sirve dist/ como lo hace GitHub Pages, con su 404.html
createServer(async (pedido, respuesta) => {
  const camino = decodeURIComponent(new URL(pedido.url ?? '/', 'http://local').pathname);
  const archivo = normalize(join(raiz, camino.endsWith('/') ? `${camino}index.html` : camino));
  const enviar = (estado: number, nombre: string, datos: Buffer) => {
    respuesta.writeHead(estado, { 'Content-Type': TIPOS[extname(nombre)] ?? 'application/octet-stream', 'Cache-Control': 'no-store' });
    respuesta.end(datos);
  };
  try {
    if (!archivo.startsWith(raiz + sep)) throw new Error('fuera de dist');
    enviar(200, archivo, await readFile(archivo));
  } catch {
    enviar(404, '404.html', await readFile(join(raiz, '404.html')));
  }
}).listen(PUERTO, '127.0.0.1', () => console.log(`http://localhost:${PUERTO}`));
