import type { Textos } from './tipos.ts';

export const en: Textos = {
  idioma: 'en',
  titulo: 'Jeffrey González, full-stack engineer: Java, React and applied AI',
  descripcion:
    'Portfolio of Jeffrey González, a full-stack engineer in Mexico: Java, Spring Boot, React and applied AI. Seven case studies you can open and try.',
  saltar: 'Skip to content',
  navegacion: 'Main',
  secciones: { trabajo: 'Work', experiencia: 'Experience', contacto: 'Contact' },
  otroIdioma: { nombre: 'Español', etiqueta: 'Ver esta página en español' },
  tema: 'Dark theme',
  linea: 'Full-stack engineer in Mexico. Java and Spring Boot, React, applied AI.',
  encabezado: 'I build software that shows [[where its answers come from.]]',
  entrada:
    'An assistant that cites its source{vera}. A job finder that quotes the posting{criba}. An invoice reader that points at the number that doesn’t add up{foja}. A buy signal I tested, found worse than the market, and said so in public{cryptomind}. A football chatbot that lists the data behind each answer{futbot}. Also print sheets for cake toppers at exact size{hojaldre}, and a party game for up to eight phones{duelo}.',
  fuentes: 'Sources',
  datos: [
    ['Based in', 'Chilpancingo, Mexico (UTC−6)'],
    ['Languages', 'Spanish (native), English (C1)'],
    ['Degree', 'Computer Systems Engineering, December 2026'],
    ['Open to', 'Remote full-stack, backend and AI engineering roles'],
  ],
  cv: { bajar: 'Download CV (PDF)', otro: 'CV in Spanish (PDF)' },
  escribir: 'Write to me',
  trabajo: 'Work',
  etiquetas: { problema: 'Problem', solucion: 'Solution', resultado: 'Result', hechoCon: 'Built with' },
  enlaces: { demo: 'Open the demo', codigo: 'Code', caso: 'Full case study', informe: 'Public audit (in Spanish)' },
  sinPublicar: 'Demo and code are not public yet.',
  casos: {
    vera: {
      nombre: 'Vera',
      tipo: 'AI assistants that answer from a business’s own documents',
      problema:
        'People ask a small business about prices and hours at night, and buy from whoever answers first. A generic chatbot either knows nothing about the business or makes something up.',
      solucion:
        'The business uploads its website, PDFs and FAQs, and adds one script tag to its site. Each answer is built only from that material and cites the fragment it used. If nothing relevant turns up, Vera says it doesn’t know without calling the model. Each business’s data is kept apart twice: in the app and in the database itself.',
      resultado:
        '[[10 of 10 checks passed]] in the first full run of its exam, which includes questions it must not answer. The exam is small, six cases, so it shows when something gets worse; it doesn’t prove Vera never fails. 49 backend tests, and a 12 KB widget.',
    },
    criba: {
      nombre: 'Criba',
      tipo: 'A job finder that compares postings with your CV',
      problema:
        'Many postings say “remote” and only mention near the end that it means remote inside one country. And match scores give a percentage nobody can explain.',
      solucion:
        'Criba gathers postings from 40 public sources and first rules out what you can’t take: country, visa, hours, languages, years. It compares the rest with your CV, and every reason shows the sentence it was read from. There is no percentage, because I have no hiring data to back one up.',
      resultado:
        'In one run, 1,321 postings became [[1,259 jobs]] after merging repeats. Reading those results by hand turned up mistakes the tests had missed. Each one is now a test; there are 72.',
    },
    foja: {
      nombre: 'Foja',
      tipo: 'An invoice reader that says when it’s in doubt',
      problema:
        'AI can read an invoice, and it can also misread one. A wrong total looks the same as a right one.',
      solucion:
        'Foja reads PDFs, photos and Mexican XML invoices, then checks every value with code: the lines add up to the subtotal, the taxes give the total, and what the AI said appears in the PDF’s own text. A person only reviews what doesn’t add up.',
      resultado:
        'On 40 made-up documents it read [[98.9% of the fields]] correctly. Of its nine mistakes, five came with a warning and four got through, all of them labels: no amount, date or tax ID. It also caught the five totals that were printed wrong. Real invoices may do worse.',
    },
    cryptomind: {
      nombre: 'CryptoMind',
      tipo: 'Market analysis that publishes its own track record',
      problema:
        'My app said whether a coin would go up and put a “reliability” percentage next to it. Nobody had compared that number with what happened afterwards.',
      solucion:
        'I replayed the same logic over five years of prices for 10 coins: 16,250 decisions. Its strongest buy signal was right less often than the market on its own. So I changed the question, from whether a price will go up to how far it can move in seven days.',
      resultado:
        'When the new range promises 80%, the price stays inside it [[82.9% of the time]], measured on data it had never seen. The original signal’s failure is still published on the app’s transparency page.',
    },
    futbot: {
      nombre: 'FutBot',
      tipo: 'A football chatbot that shows the data behind each answer',
      problema:
        'Ask a language model who won last weekend and it will give you a score, right or wrong. In football, where people know the results, one invented score is enough to lose their trust.',
      solucion:
        'It’s a chat you add to any website. The model doesn’t answer from memory: it picks among 15 lookups, such as tables, goals or line-ups, the server fetches the data, and the answer lists what was looked up. If the data isn’t available, it says so. Limits per visitor and per day keep it within the free quotas.',
      resultado:
        'The demo has 16 answers recorded from the real bot. A test checks 14 of them number by number: [[every number was in the question or the data]]. The other two, about upcoming matches, stay out of that test. 65 backend tests, and a 12 KB widget.',
    },
    hojaldre: {
      nombre: 'Hojaldre',
      tipo: 'Print sheets for cake toppers, at exact size',
      problema:
        'Cake toppers are printed on expensive sheets, such as edible wafer paper. Placing them by hand in PowerPoint means measuring and copying each one, and a wrong size is only noticed after printing.',
      solucion:
        'You drop in the images; the browser cuts them out, packs them and gives you a PDF at real size, an editable PowerPoint and the cutting lines. Equal circles are solved with a formula, and stars and other shapes are packed by their real outline. No image leaves the computer.',
      resultado:
        '[[Eight 8 cm circles]] on a 30 × 21 cm sheet, where a plain grid fits six. Its 34 tests check, among other things, that no piece overlaps another or leaves the sheet.',
      nota: 'The interface is in Spanish.',
    },
    duelo: {
      nombre: 'Duelo Express',
      tipo: 'A real-time party game for up to eight phones',
      problema:
        'A group wants to play right now, each on their own phone. Everyone has to see the same thing at the same moment, and someone always loses signal halfway through a round.',
      solucion:
        'One person opens a room and the rest join with a four-letter code, a link or a QR. The room lives in a Cloudflare Durable Object that keeps the game, so whoever drops comes back to the same round. Voice goes straight from phone to phone.',
      resultado:
        'Online on Cloudflare’s free plan, with [[23 minigames]] plus drawing, word and party games and a TV view. The tests play complete games, in pairs and in groups, with reconnections halfway through a round.',
      nota: 'The game is in Spanish and its code is private.',
    },
  },
  piezas: {
    vera: {
      pregunta: 'A customer asks',
      respuesta: 'Vera answers',
      fuente: 'The fragment it used',
      sinRespuesta: 'When the documents don’t say, it doesn’t call the model (0 tokens)',
      pie: 'Recorded from the real engine, which here works in Spanish. The business and its documents are made up.',
      traducciones: {
        pregunta: 'How long do I have to return something?',
        respuesta:
          'You have up to 30 days after the purchase to return a product you’re not happy with [1]. Just remember to keep the receipt and the original packaging [1].',
        sinPregunta: 'Do you have customer parking?',
        sinRespuesta:
          'I don’t have that information in what Patitas Felices shared with me. If you like, I’ll pass you to someone on the team.',
      },
    },
    criba: {
      alt: 'A job posting in Criba. Three columns list what you’re missing, what to confirm and what you have, each with the sentence quoted from the posting.',
      pie: 'Each reason quotes the posting. The person and the jobs in this demo are fictional.',
      titulo: 'Mistakes I found by reading real results',
      dijo: 'Criba said',
      decia: 'The posting said',
      filas: [
        ['You have Git', '“GitLab is where careers grow”, written by GitLab'],
        ['Asks for a degree', '“engineering across every industry”'],
        ['$60,000 to $96,000 a month', 'That was the yearly salary'],
      ],
    },
    foja: {
      factura: 'The invoice',
      altFactura: 'An invoice in Spanish: subtotal 3,266.00, 16% tax 522.56 and a total of 3,978.56, highlighted in yellow.',
      revision: 'Foja’s check',
      altRevision: 'Foja’s form with the same amounts and a warning under the total: the math gives 3,788.56, but it says 3,978.56. Difference: 190.00.',
      pie: 'The printed total is wrong by 190 pesos. Foja keeps what the invoice says and points at it. The invoice is made up.',
    },
    cryptomind: {
      antes: 'Before: will it go up?',
      senal: 'My strongest buy signal',
      mercado: 'The market on its own',
      despues: 'Now: how far can it move in seven days?',
      prometido: (porcentaje) => `Promised ${porcentaje}%`,
      ayuda: 'The dashed line is what was promised.',
      columnas: ['Measure', 'Times it was right'],
      app: 'In the app, with Bitcoin on December 24, 2026',
      alt: 'Expected range for the next seven days: $41,574 to $57,318 with 80% confidence, and a badge that says verified, hits 82.9%.',
      pie: 'Ten coins, five years of daily prices. The ranges were tested on the most recent 30% of the data. With stocks, the 80% range was right 80.8% of the time.',
    },
    futbot: {
      pregunta: 'Someone asks',
      consulta: 'What the bot looked up',
      columnas: ['Minute', 'Goal'],
      respuesta: 'FutBot answers',
      sinDatos: 'When it can’t get the data, it doesn’t guess',
      pie: 'Recorded from the real bot. Match data from API-Football.',
    },
    hojaldre: {
      cuadricula: 'Plain grid: 6 circles',
      formula: 'Hojaldre: 8 circles',
      alt: 'A sheet in Hojaldre with rulers in centimeters: three donuts, four cupcakes and three stars, turned so they fit between one another.',
      pie: 'Above, equal circles solved by formula. Below, ten pieces packed by their real outline.',
    },
    duelo: {
      dibuja: 'Ana’s phone: she has to draw a cake and has drawn one, with candles.',
      adivina: 'Leo’s phone: the same drawing appears live, and he is typing his guess.',
      pie: 'Two phones in the same round: Ana draws, Leo guesses.',
    },
  },
  otros: {
    titulo: 'Also built',
    lista: {
      'mic-check': {
        nombre: 'Mic Check',
        texto:
          'Rehearse technical interviews out loud, in English or Spanish. It measures length and pauses with plain code; with a Gemini key it also transcribes and corrects.',
      },
      'cloud-commerce': {
        nombre: 'CloudCommerce',
        texto:
          'An online store with a Spring Boot API and a React front end: catalog, cart, inventory, and Stripe payments in test mode.',
      },
    },
  },
  experiencia: [
    {
      fecha: 'Aug – Dec 2026',
      titulo: 'Software developer, professional residency',
      lugar: 'Dessert shop (small business), Guerrero, Mexico',
      texto:
        'A web system for a real business: orders, inventory and costing by recipe, in Spring Boot and MySQL. I led the full cycle with the client: requirements, process modeling, database design, prototypes, backend and frontend, and user acceptance testing.',
    },
    {
      fecha: 'Expected Dec 2026',
      titulo: 'B.Eng. in Computer Systems Engineering',
      lugar: 'Instituto Tecnológico de Chilpancingo (TecNM)',
      texto: 'Specialization in Enterprise Application Development.',
    },
  ],
  herramientas: {
    titulo: 'What I work with',
    grupos: [
      ['Languages', 'Java 21, TypeScript, JavaScript, Python, SQL'],
      ['Backend', 'Spring Boot, Spring Security, JPA / Hibernate, Flyway, Node, Express'],
      ['Frontend', 'React, Vite, Thymeleaf, embeddable widgets, Android (Java)'],
      ['Data', 'PostgreSQL with pgvector, MySQL, Oracle, SQLite, Supabase'],
      ['Applied AI', 'Gemini, Groq, retrieval with citations (RAG), YOLO11'],
      ['Delivery', 'Docker, GitHub Actions, Cloudflare, Vercel, Render, Stripe'],
    ],
  },
  contacto: {
    titulo: 'Write to me',
    texto: 'I’m open to remote full-stack, backend and AI engineering roles. Write in English or Spanish.',
  },
  noExiste: { titulo: 'This page doesn’t exist', texto: 'The link may be old, or the project isn’t published yet.', volver: 'See all the work' },
};
