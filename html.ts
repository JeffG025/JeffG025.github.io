import { CASOS } from './contenido/proyectos.ts';
import type { Caso } from './contenido/tipos.ts';

export const esc = (texto: string): string =>
  texto.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]!);

export const numero = (caso: Caso): number => CASOS.indexOf(caso) + 1;

// Convierte [[...]] en marcador y {caso} en una cita que lleva a ese caso
export const rico = (texto: string, nombres: Record<Caso, { nombre: string }>): string =>
  esc(texto)
    .replace(/\[\[(.+?)\]\]/g, '<mark>$1</mark>')
    .replace(/\{(\w+)\}/g, (_, caso: Caso) => {
      const n = numero(caso);
      if (!n) throw new Error(`No existe el caso {${caso}}`);
      return `<sup><a class="cita" href="#${caso}" aria-label="${n}: ${esc(nombres[caso].nombre)}">[${n}]</a></sup>`;
    });

export const plano = (texto: string): string => texto.replace(/\[\[|\]\]|\{\w+\}/g, '');
