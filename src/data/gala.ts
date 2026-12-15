export const concepts = [
  {
    slug: 'umbral',
    title: 'Umbral boreal',
    description: 'La invitación abre bajo un arco verde y azul. El birrete da paso al retrato y la estatua recorre los cinco años.',
    accent: '#c9eda2',
    cover: 'gala/aurora.webp',
  },
  {
    slug: 'retrato',
    title: 'Retrato panorámico',
    description: 'Una franja de aurora abre la invitación. Después, las dos fotos recorren el grupo antes de entrar en la historia.',
    accent: '#b4dbf7',
    cover: 'promocion/casacas-840.webp',
  },
  {
    slug: 'constelacion',
    title: 'Constelación de gala',
    description: 'Una noche de gala con tipografía dorada. Los cinco años pasan antes de reunirse en las dos fotos.',
    accent: '#f5cd90',
    cover: 'birrete/03-frente.webp',
  },
  {
    slug: 'prisma',
    title: 'Prisma Innova',
    description: 'La aurora corta la portada en diagonal. El birrete, el retrato y la estatua aparecen en capítulos definidos por el color.',
    accent: '#bce479',
    cover: 'gala/aurora.webp',
  },
  {
    slug: 'archivo',
    title: 'Archivo de la noche',
    description: 'Una ventana de aurora enmarca el título. La cronología abre el recorrido y el retrato aparece justo antes de la despedida.',
    accent: '#f4d3ac',
    cover: 'estatua-libertad/000-frente.webp',
  },
] as const;

export type Concept = typeof concepts[number];

export const event = {
  title: 'Gala de Promoción Aeternum 2026',
  date: '2026-12-18',
  day: 'Viernes',
  dateLabel: '18 de diciembre',
  time: '19:00',
  timeZone: 'America/Lima',
  venue: 'Villa Teo',
  address: 'Carr. Industrial 8, Víctor Larco Herrera 13007',
  coordinates: '-8.1250065,-79.0085357',
  mapsCid: '8471729600851750056',
};

export const dressCode = {
  guests: 'Vestimenta elegante. Evita el vino borgoña y el azul noche.',
  women: 'Vestido en tono vino borgoña.',
  men: 'Terno azul noche y corbata del color del vestido de su pareja.',
};

export const dressCodeLines = [
  'Promoción', 'Damas', dressCode.women, 'Varones', dressCode.men,
  'Invitados', dressCode.guests,
];

export const eventStart = new Date(`${event.date}T${event.time}:00-05:00`);
export const calendarStamp = (date: Date) => date.toISOString().replace(/[-:]|\.\d{3}/g, '');

export const schoolChapters = [
  {
    title: 'Innova Schools en Trujillo',
    text: 'El Golf forma parte de la red de Innova Schools en Trujillo, junto a las sedes Santa y San Isidro. Aquí, en la zona de la avenida Carretera Industrial, Aeternum hizo su secundaria.',
    url: 'https://www.innovaschools.edu.pe/sedes/trujillo/trujillo/trujillo-el-golf',
    source: 'Ficha oficial de la sede',
  },
  {
    title: 'Un reconocimiento en El Golf',
    text: 'En 2022, la Universidad Privada Antenor Orrego reconoció a la sede por los promedios que obtuvieron sus egresados en su primer año universitario en 2021.',
    url: 'https://www.prensatotal.com/colegio-trujillano-recibe-reconocimiento-de-alto-rendimiento-academico/',
    source: 'Reconocimiento de la UPAO',
  },
  {
    title: 'El sentido de Aeternum',
    text: 'Aeternum es una forma del latín aeternus, «eterno». La expresión in aeternum significa «para siempre». Como nombre de la promoción, evoca lo que nos llevamos de estos cinco años.',
    url: 'https://www.alatius.com/ls/index.php?l=aeternum',
    source: 'Diccionario latino de Lewis y Short',
  },
];

export const years = [
  {
    year: 2022,
    grade: '1.º de secundaria',
    title: 'El comienzo',
    context: 'Trujillo celebró la primavera con ferias artesanales y actividades de arte e historia local.',
    source: 'https://www.gob.pe/institucion/munitrujillo/noticias/653485-mpt-trujillo-se-vestira-de-colores-con-festival-de-la-primavera',
  },
  {
    year: 2023,
    grade: '2.º de secundaria',
    title: 'El recorrido continúa',
    context: 'El Corso Internacional cerró la edición 71 del Festival de Primavera.',
    source: 'https://andina.pe/agencia/noticia-trujillo-conozca-a-los-ganadores-del-corso-internacional-primavera-957443.aspx',
  },
  {
    year: 2024,
    grade: '3.º de secundaria',
    title: 'A mitad del camino',
    context: 'Durante el mantenimiento del Monumento a la Libertad, se documentaron nuevas inscripciones del escultor Edmund Möller.',
    source: 'https://www.gob.pe/institucion/cultura/noticias/1066339-ministerio-de-cultura-registran-hallazgo-en-monumento-en-plaza-de-armas-de-trujillo',
  },
  {
    year: 2025,
    grade: '4.º de secundaria',
    title: 'El penúltimo año',
    context: 'El 29 de diciembre, Trujillo conmemoró 205 años de su independencia.',
    source: 'https://www.gob.pe/institucion/munitrujillo/noticias/1323565-trujillo-conmemoro-su-205-aniversario-de-independencia',
  },
  {
    year: 2026,
    grade: '5.º de secundaria',
    title: 'Promoción Aeternum',
    context: 'La ciudad celebró «Trujillo es Marinera». Para Aeternum, el año cierra con la gala de promoción el 18 de diciembre.',
    source: 'https://www.gob.pe/institucion/munitrujillo/noticias/1358849-el-concurso-de-marinera-seguira-siendo-del-pueblo',
  },
];
