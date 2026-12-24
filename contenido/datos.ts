// Aciertos medidos de CryptoMind (docs/case-study.md)
export const SENAL = { propia: 44.5, mercado: 47.2 };
export const RANGOS = [
  { prometido: 50, real: 51.6 },
  { prometido: 80, real: 82.9 },
  { prometido: 95, real: 96.4 },
];

// Centros que calcula Hojaldre (src/lib/acomodo.ts) para círculos de 8 cm en una hoja de 30 × 21
export const HOJA = { ancho: 30, alto: 21, diametro: 8 };
export const CUADRICULA = [[4, 4], [12, 4], [20, 4], [4, 12], [12, 12], [20, 12]];
export const FORMULA = [[4, 4], [17.856, 4], [10.928, 8], [24.785, 8], [4, 12], [17.856, 12], [10.928, 16], [24.785, 16]];

// Respuestas grabadas del motor real de Vera (vera/widget/demo-publica/respuestas.json)
export const VERA = {
  pregunta: 'cuanto tiempo tengo para devolver algo',
  respuesta:
    'Tienes hasta 30 días siguientes a la compra para devolver un producto si algo no te convence [1]. Solo recuerda que debes conservar el comprobante y el empaque original [1].',
  titulo: 'Devoluciones',
  fragmento:
    'Si algo no te convence, puedes regresarlo [[dentro de los 30 días siguientes a la compra]], siempre que [[conserves el comprobante y el empaque original]].',
  sinPregunta: 'tienen estacionamiento para clientes',
  sinRespuesta:
    'No tengo esa información en lo que Patitas Felices me compartió. Si quieres, te paso con una persona del equipo.',
};
