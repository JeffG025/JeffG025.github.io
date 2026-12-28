import type { Textos } from './tipos.ts';

export const es: Textos = {
  idioma: 'es',
  titulo: 'Jeffrey González, desarrollador full-stack: Java, React e IA aplicada',
  descripcion:
    'Portafolio de Jeffrey González, desarrollador full-stack en México: Java, Spring Boot, React e IA aplicada. Siete casos que puedes abrir y probar.',
  saltar: 'Ir al contenido',
  navegacion: 'Principal',
  secciones: { trabajo: 'Proyectos', experiencia: 'Experiencia', contacto: 'Contacto' },
  otroIdioma: { nombre: 'English', etiqueta: 'See this page in English' },
  tema: 'Tema oscuro',
  linea: 'Desarrollador full-stack en México. Java y Spring Boot, React e IA aplicada.',
  encabezado: 'Hago software que enseña [[de dónde salen sus respuestas.]]',
  entrada:
    'Un asistente que cita su fuente{vera}. Un buscador de empleo que muestra la frase de la vacante{criba}. Un lector de facturas que señala la cifra que no cuadra{foja}. Una señal de compra que probé, salió peor que el mercado y así lo publiqué{cryptomind}. Un chatbot de fútbol que enseña los datos de cada respuesta{futbot}. También hojas de impresión para toppers a tamaño exacto{hojaldre} y un juego de fiesta para hasta ocho celulares{duelo}.',
  fuentes: 'Fuentes',
  datos: [
    ['Vivo en', 'Chilpancingo, México (UTC−6)'],
    ['Idiomas', 'Español (nativo), inglés (C1)'],
    ['Carrera', 'Ingeniería en Sistemas Computacionales, diciembre de 2026'],
    ['Busco', 'Trabajo remoto full-stack, de backend o de ingeniería de IA'],
  ],
  cv: { bajar: 'Descargar CV (PDF)', otro: 'CV en inglés (PDF)' },
  escribir: 'Escríbeme',
  trabajo: 'Proyectos',
  etiquetas: { problema: 'Problema', solucion: 'Solución', resultado: 'Resultado', hechoCon: 'Hecho con' },
  enlaces: { demo: 'Abrir la demo', codigo: 'Código', caso: 'Caso completo', informe: 'Auditoría pública' },
  sinPublicar: 'La demo y el código todavía no son públicos.',
  casos: {
    vera: {
      nombre: 'Vera',
      tipo: 'Asistentes con IA que responden con los documentos del negocio',
      problema:
        'La gente pregunta precios y horarios de noche, y compra con quien contesta primero. Un chatbot genérico no sabe nada del negocio, o inventa.',
      solucion:
        'El negocio sube su página, sus PDF y sus preguntas frecuentes, y pega una línea de código en su sitio. Cada respuesta sale solo de ese material y cita el fragmento que usó. Si no encuentra nada que sirva, Vera dice que no sabe sin llamar al modelo. Los datos de cada negocio se separan dos veces: en la aplicación y en la propia base de datos.',
      resultado:
        '[[Pasó 10 de 10 revisiones]] en la primera corrida completa de su examen, que incluye preguntas que no debe contestar. Es un examen chico, de seis casos: sirve para notar si algo empeora, no para asegurar que Vera nunca falla. 49 pruebas del servidor y un widget de 12 KB.',
    },
    criba: {
      nombre: 'Criba',
      tipo: 'Buscador de empleo que compara las vacantes con tu CV',
      problema:
        'Muchas vacantes dicen «remoto» y casi al final aclaran que es solo dentro de un país. Y los porcentajes de compatibilidad nadie los puede explicar.',
      solucion:
        'Criba junta vacantes de 40 fuentes públicas y primero descarta las que no puedes tomar: por país, visa, horario, idiomas o años. Las demás las compara con tu CV, y cada razón muestra la frase de donde salió. No hay porcentaje, porque no tengo datos de contratación que lo respalden.',
      resultado:
        'En una corrida, 1,321 publicaciones quedaron en [[1,259 vacantes]] al juntar las repetidas. Leer esos resultados a mano sacó errores que las pruebas no veían. Cada uno es ahora una prueba; van 72.',
    },
    foja: {
      nombre: 'Foja',
      tipo: 'Lector de facturas que avisa cuando duda',
      problema: 'La IA puede leer una factura, y también puede leerla mal. Un total equivocado se ve igual que uno correcto.',
      solucion:
        'Foja lee PDF, fotos y XML de CFDI, y luego revisa cada dato con código: que los renglones sumen el subtotal, que los impuestos den el total y que lo que dijo la IA aparezca en el texto del PDF. La persona solo revisa lo que no cuadra.',
      resultado:
        'En 40 documentos inventados leyó bien el [[98.9% de los datos]]. De sus nueve errores, cinco dieron aviso y cuatro pasaron, todos en nombres: ningún importe, fecha ni RFC. También detectó los cinco totales mal impresos. Con facturas reales puede salir peor.',
    },
    cryptomind: {
      nombre: 'CryptoMind',
      tipo: 'Análisis de mercado que publica sus propios aciertos y fallas',
      problema:
        'Mi aplicación decía si una moneda iba a subir y ponía al lado un porcentaje de «confiabilidad». Nadie había comparado ese número con lo que pasaba después.',
      solucion:
        'Repetí la misma lógica sobre cinco años de precios de 10 monedas: 16,250 decisiones. Su señal de compra más fuerte acertaba menos que el mercado por sí solo. Entonces cambié la pregunta: de si el precio va a subir, a cuánto se puede mover en siete días.',
      resultado:
        'Cuando el nuevo rango promete 80%, el precio queda dentro [[82.9% de las veces]], medido con datos que no había visto. La falla de la señal original sigue publicada en la página de transparencia de la aplicación.',
    },
    futbot: {
      nombre: 'FutBot',
      tipo: 'Chatbot de fútbol que enseña los datos de cada respuesta',
      problema:
        'Si le preguntas a un modelo de lenguaje quién ganó el fin de semana, te da un marcador, sea cierto o no. En el fútbol la gente se sabe los resultados: un solo marcador inventado basta para que ya no le crean.',
      solucion:
        'Es un chat que se agrega a cualquier página. El modelo no contesta de memoria: elige entre 15 consultas, como tablas, goles o alineaciones, el servidor trae los datos y la respuesta dice qué se consultó. Si no puede conseguir el dato, lo dice. Los límites por visitante y por día lo mantienen dentro de los planes gratuitos.',
      resultado:
        'La demo tiene 16 respuestas grabadas del bot real. Una prueba revisa 14 cifra por cifra: [[todas estaban en la pregunta o en los datos]]. Las otras dos, sobre próximos partidos, quedan fuera de esa prueba. 65 pruebas del servidor y un widget de 12 KB.',
    },
    hojaldre: {
      nombre: 'Hojaldre',
      tipo: 'Hojas de impresión para toppers, a tamaño exacto',
      problema:
        'Los toppers de pastel se imprimen en hojas caras, como la oblea comestible. Acomodarlos a mano en PowerPoint es medir y copiar uno por uno, y el tamaño equivocado se nota hasta que ya se imprimió.',
      solucion:
        'Sueltas las imágenes; el navegador las recorta, las acomoda y te da un PDF a tamaño real, un PowerPoint editable y las líneas de corte. Los círculos iguales se resuelven con una fórmula, y las estrellas y otras figuras se acomodan por su contorno real. Ninguna imagen sale de la computadora.',
      resultado:
        '[[Ocho círculos de 8 cm]] en una hoja de 30 × 21 cm, donde una cuadrícula simple mete seis. Sus 34 pruebas revisan, entre otras cosas, que ninguna pieza se encime ni se salga de la hoja.',
    },
    duelo: {
      nombre: 'Duelo Express',
      tipo: 'Juego de fiesta en tiempo real para hasta ocho celulares',
      problema:
        'Un grupo quiere jugar ya, cada quien en su celular. Todos tienen que ver lo mismo al mismo tiempo, y siempre hay alguien que pierde la señal a media ronda.',
      solucion:
        'Una persona abre la sala y los demás entran con un código de cuatro letras, un enlace o un QR. La sala vive en un Durable Object de Cloudflare que guarda la partida, así que quien se cae vuelve a la misma ronda. La voz va directo de un celular a otro.',
      resultado:
        'En línea en el plan gratuito de Cloudflare, con [[23 minijuegos]] además de dibujo, Basta, juegos de fiesta y vista para la tele. Las pruebas juegan partidas completas, en pareja y en grupo, con reconexiones a media ronda.',
      nota: 'El código es privado.',
    },
  },
  piezas: {
    vera: {
      pregunta: 'Un cliente pregunta',
      respuesta: 'Vera contesta',
      fuente: 'El fragmento que usó',
      sinRespuesta: 'Si los documentos no lo dicen, no llama al modelo (0 tokens)',
      pie: 'Grabado con el motor real. El negocio y sus documentos son inventados.',
    },
    criba: {
      alt: 'Una vacante en Criba. Tres columnas dicen qué te falta, qué hay que confirmar y qué tienes, cada una con la frase citada de la vacante.',
      pie: 'Cada razón cita la vacante. La persona y las vacantes de esta demo son ficticias.',
      titulo: 'Errores que encontré al leer resultados reales',
      dijo: 'Criba decía',
      decia: 'La vacante decía',
      filas: [
        ['Tienes Git', '«GitLab is where careers grow», escrito por GitLab'],
        ['Pide título', '«engineering across every industry»'],
        ['$60,000 a $96,000 al mes', 'Era el sueldo anual'],
      ],
    },
    foja: {
      factura: 'La factura',
      altFactura: 'Una factura: subtotal 3,266.00, IVA 522.56 y un total de 3,978.56 resaltado en amarillo.',
      revision: 'La revisión de Foja',
      altRevision: 'El formulario de Foja con los mismos importes y un aviso bajo el total: las cuentas dan 3,788.56, pero dice 3,978.56. Diferencia: 190.00.',
      pie: 'El total impreso está mal por 190 pesos. Foja conserva lo que dice la factura y lo señala. La factura es inventada.',
    },
    cryptomind: {
      antes: 'Antes: ¿va a subir?',
      senal: 'Mi señal de compra más fuerte',
      mercado: 'El mercado por sí solo',
      despues: 'Ahora: ¿cuánto se puede mover en siete días?',
      prometido: (porcentaje) => `Promete ${porcentaje}%`,
      ayuda: 'La línea punteada es lo prometido.',
      columnas: ['Medida', 'Veces que acertó'],
      app: 'En la app, con Bitcoin el 24 de diciembre de 2026',
      alt: 'Rango esperado para los siguientes siete días: de USD 41,574 a USD 57,318 con 80% de confianza, y una etiqueta que dice verificado, acierta 82.9%.',
      pie: 'Diez monedas, cinco años de precios diarios. Los rangos se probaron con el 30% más reciente de los datos. En acciones, el rango de 80% acertó 80.8% de las veces.',
    },
    futbot: {
      pregunta: 'Alguien pregunta',
      consulta: 'Lo que consultó el bot',
      columnas: ['Minuto', 'Gol'],
      respuesta: 'FutBot contesta',
      sinDatos: 'Si no puede conseguir el dato, no lo inventa',
      pie: 'Grabado con el bot real. Datos del partido de API-Football.',
    },
    hojaldre: {
      cuadricula: 'Cuadrícula simple: 6 círculos',
      formula: 'Hojaldre: 8 círculos',
      alt: 'Una hoja en Hojaldre con reglas en centímetros: tres donas, cuatro cupcakes y tres estrellas, giradas para que quepan unas entre otras.',
      pie: 'Arriba, círculos iguales resueltos con la fórmula. Abajo, diez piezas acomodadas por su contorno real.',
    },
    duelo: {
      dibuja: 'El celular de Ana: le toca dibujar un pastel y ya lo dibujó, con velas.',
      adivina: 'El celular de Leo: ve el mismo dibujo en vivo y está escribiendo su respuesta.',
      pie: 'Dos celulares en la misma ronda: Ana dibuja y Leo adivina.',
    },
  },
  otros: {
    titulo: 'También hice',
    lista: {
      'mic-check': {
        nombre: 'Mic Check',
        texto:
          'Para ensayar entrevistas técnicas en voz alta, en inglés o español. Mide duración y pausas con código; con una clave de Gemini también transcribe y corrige.',
      },
      'cloud-commerce': {
        nombre: 'CloudCommerce',
        texto:
          'Tienda en línea con API en Spring Boot y frontend en React: catálogo, carrito, inventario y pagos con Stripe en modo de prueba.',
      },
    },
  },
  experiencia: [
    {
      fecha: 'Ago – dic 2026',
      titulo: 'Desarrollador de software, residencia profesional',
      lugar: 'Repostería (pequeña empresa), Guerrero, México',
      texto:
        'Un sistema web para un negocio real: pedidos, inventario y costeo por receta, en Spring Boot y MySQL. Llevé el ciclo completo con el cliente: requerimientos, modelado de procesos, diseño de la base de datos, prototipos, backend y frontend, y pruebas de aceptación con el usuario.',
    },
    {
      fecha: 'Egreso: dic 2026',
      titulo: 'Ingeniería en Sistemas Computacionales',
      lugar: 'Instituto Tecnológico de Chilpancingo (TecNM)',
      texto: 'Especialidad en Desarrollo de Aplicaciones Empresariales.',
    },
  ],
  herramientas: {
    titulo: 'Con qué trabajo',
    grupos: [
      ['Lenguajes', 'Java 21, TypeScript, JavaScript, Python, SQL'],
      ['Backend', 'Spring Boot, Spring Security, JPA / Hibernate, Flyway, Node, Express'],
      ['Frontend', 'React, Vite, Thymeleaf, widgets embebibles, Android (Java)'],
      ['Datos', 'PostgreSQL con pgvector, MySQL, Oracle, SQLite, Supabase'],
      ['IA aplicada', 'Gemini, Groq, búsqueda con citas (RAG), YOLO11'],
      ['Entrega', 'Docker, GitHub Actions, Cloudflare, Vercel, Render, Stripe'],
    ],
  },
  contacto: {
    titulo: 'Escríbeme',
    texto: 'Busco trabajo remoto full-stack, de backend o de ingeniería de IA. Contesto en español o en inglés.',
  },
  noExiste: { titulo: 'Esta página no existe', texto: 'Puede ser un enlace viejo, o un proyecto que todavía no se publica.', volver: 'Ver todos los proyectos' },
};
