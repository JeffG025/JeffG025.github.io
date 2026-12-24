import { readFileSync, writeFileSync } from 'node:fs';
import { enlacesDe } from './contenido/proyectos.ts';
import type { Enlace } from './contenido/tipos.ts';

// Abre, no existe, o no se supo: un sitio caído un momento conserva lo que se sabía de él
export async function revisar({ url, prueba }: Enlace, espera = 1500): Promise<boolean | null> {
  for (let intento = 1; intento <= 3; intento++) {
    try {
      const r = await fetch(prueba?.url ?? url, { signal: AbortSignal.timeout(20_000) });
      await r.body?.cancel();
      if (r.status === 404 || r.status === 410) return false;
      if (r.ok) return !prueba || (r.headers.get('content-type') ?? '').startsWith(prueba.tipo);
    } catch {
      // Sin red o fuera de tiempo: se intenta otra vez
    }
    if (intento < 3) await new Promise((listo) => setTimeout(listo, espera * intento));
  }
  return null;
}

if (import.meta.main) {
  const archivo = new URL('./contenido/enlaces.json', import.meta.url);
  const antes: Record<string, boolean> = JSON.parse(readFileSync(archivo, 'utf8'));
  const todos = new Map<string, Enlace>();
  for (const idioma of ['en', 'es'] as const)
    for (const enlaces of Object.values(enlacesDe(idioma))) for (const enlace of Object.values(enlaces)) todos.set(enlace.url, enlace);

  const ahora: Record<string, boolean> = {};
  for (const [url, abre] of await Promise.all([...todos.values()].map(async (e) => [e.url, await revisar(e)] as const))) {
    ahora[url] = abre ?? antes[url] ?? false;
    console.log(`${abre === null ? 'sin respuesta' : abre ? 'abre' : 'no existe'}  ${url}`);
  }
  writeFileSync(archivo, `${JSON.stringify(ahora, null, 2)}\n`);
}
