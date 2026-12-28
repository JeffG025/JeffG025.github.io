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

// Respuestas grabadas del bot real de FutBot (futbot/widget/demo/respuestas.json); los goles son los que devolvió la consulta
export const FUTBOT = {
  herramienta: 'goles_de_partido',
  partido: 'Real Madrid 0 – 4 Barcelona',
  goles: [
    ['54', 'R. Lewandowski'],
    ['56', 'R. Lewandowski'],
    ['77', 'Lamine Yamal'],
    ['84', 'Raphinha'],
  ],
  en: {
    pregunta: 'Who scored in Barcelona\'s match on matchday 11 of La Liga 2024-25?',
    respuesta: 'Real Madrid 0 - 4 Barcelona (Matchday 11, La Liga 2024-25):',
    lista: ['R. Lewandowski: [[54\', 56\']]', 'Lamine Yamal: [[77\']]', 'Raphinha: [[84\']]'],
    sinPregunta: 'Show me the La Liga table from 2008-09',
    sinRespuesta:
      'I\'m sorry, but the current data plan does not provide access to the La Liga standings for the 2008-09 season. It only includes more recent seasons; earlier ones require a paid plan upgrade.',
  },
  es: {
    pregunta: '¿Quién metió gol en el partido del Barcelona en la jornada 11 de La Liga 2024-25?',
    respuesta: 'En el partido de la jornada 11 de La Liga 2024-25 entre el Real Madrid y el Barcelona (0-4), los goles del Barcelona fueron anotados por:',
    lista: ['R. Lewandowski (minuto [[54]])', 'R. Lewandowski (minuto [[56]])', 'Lamine Yamal (minuto [[77]])', 'Raphinha (minuto [[84]])'],
    sinPregunta: 'Muéstrame la tabla de La Liga 2008-09',
    sinRespuesta:
      'El plan de datos actual no da acceso a la tabla de posiciones de La Liga en la temporada 2008. Solo incluye las temporadas más recientes; las anteriores requieren un plan de pago.',
  },
};
