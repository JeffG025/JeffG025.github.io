import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import type { AddressInfo } from 'node:net';
import { after, before, test } from 'node:test';
import { enlacesDe } from '../contenido/proyectos.ts';
import { revisar } from '../enlaces.ts';

const intentos: Record<string, number> = {};
const permisos: (string | undefined)[] = [];
const servidor = createServer((pedido, respuesta) => {
  const camino = pedido.url ?? '';
  intentos[camino] = (intentos[camino] ?? 0) + 1;
  permisos.push(pedido.headers.authorization);
  const estado = camino === '/no-esta' ? 404 : camino === '/vacio' ? 409 : camino === '/caido' || (camino === '/tropieza' && intentos[camino] < 2) ? 503 : 200;
  respuesta.writeHead(estado, { 'Content-Type': camino.endsWith('.json') ? 'application/json' : 'text/html' }).end('hola');
});
let base = '';
before(async () => {
  await new Promise<void>((listo) => servidor.listen(0, '127.0.0.1', listo));
  base = `http://127.0.0.1:${(servidor.address() as AddressInfo).port}`;
});
after(() => servidor.close());

test('distingue lo que abre, lo que no existe y lo que no se supo', async () => {
  assert.equal(await revisar({ url: `${base}/abre` }, 1), true);
  assert.equal(await revisar({ url: `${base}/no-esta` }, 1), false);
  assert.equal(await revisar({ url: `${base}/vacio` }, 1), false);
  assert.equal(await revisar({ url: `${base}/caido` }, 1), null);
  assert.equal(intentos['/caido'], 3);
});

test('un tropiezo pasajero no da por caído el sitio', async () => {
  assert.equal(await revisar({ url: `${base}/tropieza` }, 1), true);
});

test('si un sitio responde 200 a todo, manda el tipo del archivo de prueba', async () => {
  const conPrueba = (archivo: string) => revisar({ url: `${base}/abre`, prueba: { url: `${base}/${archivo}`, tipo: 'application/json' } }, 1);
  assert.equal(await conPrueba('datos.json'), true);
  assert.equal(await conPrueba('datos'), false);
});

test('el permiso de GitHub no se manda a otros sitios', async () => {
  process.env.GITHUB_TOKEN = 'de-prueba';
  await revisar({ url: `${base}/abre` }, 1);
  delete process.env.GITHUB_TOKEN;
  assert.equal(permisos.at(-1), undefined);
});

test('lo de GitHub se pregunta a su API, porque la página de un repositorio vacío también contesta 200', () => {
  for (const idioma of ['en', 'es'] as const)
    for (const { codigo, caso } of Object.values(enlacesDe(idioma)))
      for (const enlace of [codigo, caso]) if (enlace) assert.match(enlace.prueba?.url ?? '', /^https:\/\/api\.github\.com\/repos\/JeffG025\//);
});
