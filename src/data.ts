import { NewsItem, TramiteItem, HealthCenter, JobItem, BusinessItem } from './types';

export const COMPONENT_THEME = {
  primary: 'bg-indigo-600 hover:bg-indigo-700 text-white',
  primaryText: 'text-indigo-600',
  secondaryBg: 'bg-slate-50',
  border: 'border-slate-200',
  accent: 'indigo',
  typographyHeader: 'font-sans font-semibold tracking-tight text-slate-900',
  typographyMono: 'font-mono text-xs text-slate-500',
};

export const CITIES_LIST = [
  { value: 'All', label: 'Todo el Norte' },
  { value: 'Piura', label: 'Piura' },
  { value: 'Trujillo', label: 'La Libertad (Trujillo)' },
  { value: 'Chiclayo', label: 'Lambayeque (Chiclayo)' },
  { value: 'Cajamarca', label: 'Cajamarca' },
  { value: 'Tumbes', label: 'Tumbes' },
  { value: 'Tarapoto', label: 'San Martín (Tarapoto)' },
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: 'n1',
    title: 'Nueva sede de Migraciones en Piura acelera la entrega de pasaportes con citas semanales',
    excerpt: 'Autoridades habilitan un nuevo sistema de citas en línea exclusivo para residentes de la región Piura para reducir colas y tiempos de espera de 3 meses a solo 5 días.',
    content: 'La Jefatura Zonal de Migraciones en Piura anunció la ampliación de sus ventanillas de atención en su sede central. Con este cambio, el sistema de citas para la obtención del pasaporte electrónico habilitará un lote especial de 1,200 citas adicionales cada sábado a las 8:00 AM. Se priorizará a ciudadanos que tengan viajes de urgencia programados en los próximos 15 días, reduciendo de manera radical los trámites burocráticos y agilizando la experiencia del ciudadano.',
    category: 'Trámites',
    city: 'Piura',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80',
    publishedAt: '2026-05-25',
    author: 'Redacción NorteHub Piura',
    readTime: '3 min de lectura',
    views: 1240,
    featured: true,
  },
  {
    id: 'n2',
    title: 'Campaña contra el Dengue: Calendario de fumigación en Trujillo y distritos aledaños',
    excerpt: 'El Ministerio de Salud implementa un cronograma de fumigación obligatoria y control de larvas en los distritos de El Porvenir, La Esperanza y Laredo.',
    content: 'La Red de Salud de Trujillo emitió una alerta preventiva y programó un masivo despliegue de brigadas de salud. Las visitas sanitarias e intervenciones de fumigación se realizarán casa por casa entre las 6:00 AM y las 11:00 AM. Se exhorta a los vecinos a facilitar el ingreso de los inspectores debidamente identificados y a tapar recipientes con agua para frenar el ciclo de reproducción del mosquito transmisor.',
    category: 'Salud',
    city: 'Trujillo',
    imageUrl: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80',
    publishedAt: '2026-05-24',
    author: 'Área Médica NorteHub',
    readTime: '4 min de lectura',
    views: 890,
  },
  {
    id: 'n3',
    title: 'Chiclayo abre convocatoria para 450 puestos de trabajo en el sector agroindustrial',
    excerpt: 'Empresas agroexportadoras abren vacantes con todos los beneficios de ley en Lambayeque para la campaña de arándano y palta orgánica.',
    content: 'El Ministerio de Trabajo, a través de la Dirección Regional de Lambayeque, presentará este miércoles una feria extraordinaria de empleo en la Explanada de la Biblioteca Eufemio Lora. Varias de las principales agroexportadoras del norte del país buscan ingenieros de campo, controladores de calidad, operarios de packing y supervisores. Todos los puestos ofrecen planilla directa, CTS, gratificaciones de ley y transporte gratuito desde Chiclayo hacia los campos de cultivo.',
    category: 'Trabajo',
    city: 'Chiclayo',
    imageUrl: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=600&q=80',
    publishedAt: '2026-05-23',
    author: 'Sección Empleos Chiclayo',
    readTime: '3 min de lectura',
    views: 2450,
    featured: true,
  },
  {
    id: 'n4',
    title: 'Cajamarca promueve el turismo rural y digitalización de artesanos en Baños del Inca',
    excerpt: 'La Municipalidad de Baños del Inca lanza plataforma de comercio electrónico para que artesanos locales envíen sus tejidos a todo el Perú de forma directa.',
    content: 'Con el objetivo de reactivar los ingresos familiares e internacionalizar la cultura cajamarquina, la Gerencia de Desarrollo Económico implementó talleres de marketing en WhatsApp Business y pasarelas de pago digitales para más de 80 asociaciones de artesanos. Ahora, los turistas que visiten Baños del Inca podrán adquirir telares con códigos QR y coordinar envíos nacionales automáticos integrados con agencias locales de transporte.',
    category: 'General',
    city: 'Cajamarca',
    imageUrl: 'https://images.unsplash.com/photo-1627856013091-fed6e4e30025?auto=format&fit=crop&w=600&q=80',
    publishedAt: '2026-05-22',
    author: 'Turismo NorteHub',
    readTime: '5 min de lectura',
    views: 1120,
  },
  {
    id: 'n5',
    title: 'Tumbes: Terminal terrestre fortalece controles de transporte formal hacia las playas',
    excerpt: 'SUTRAN intensifica operativos contra colectivos piratas que operan rutas informales hacia Zorritos, Punta Sal y Máncora.',
    content: 'Para garantizar la seguridad vial y el orden en la temporada de mayor afluencia de viajeros, inspectores de la SUTRAN en coordinación con la Policía Nacional iniciaron inspecciones aleatorias en el eje de la Panamericana Norte. Se multará gravemente a choferes sin licencia profesional y de vehículos sin SOAT de transporte de pasajeros. La recomendación es usar exclusivamente los counters del Terminal Terrestre Municipal de Tumbes.',
    category: 'Economía',
    city: 'Tumbes',
    imageUrl: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
    publishedAt: '2026-05-20',
    author: 'Vías y Transporte',
    readTime: '2 min de lectura',
    views: 740,
  },
  {
    id: 'n6',
    title: 'Tarapoto: Proyecto Huallaga impulsa conservación de cuencas e infraestructura hídrica',
    excerpt: 'Inversión público-privada de s/ 24 millones asegurará el abastecimiento de agua potable para Lamas y Morales en épocas de estiaje.',
    content: 'El Gobierno Regional de San Martín suscribió un acuerdo de pre-inversión para reforestar más de 3,000 hectáreas de la cuenca alta del río Cumbaza. Con este programa se busca frenar la degradación de los suelos rústicos y garantizar el caudal de agua que nutre a las plantas de tratamiento locales, mitigando los cortes intempestivos de agua en Tarapoto y los caseríos de la provincia.',
    category: 'General',
    city: 'Tarapoto',
    imageUrl: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
    publishedAt: '2026-05-18',
    author: 'San Martín Verde',
    readTime: '3 min de lectura',
    views: 950,
  }
];

export const MOCK_TRAMITES: TramiteItem[] = [
  {
    id: 't1',
    title: 'Emisión de Pasaporte Electrónico de Urgencia',
    description: 'Guía detallada para solicitar el pasaporte peruano de urgencia dentro de las 48 horas previas al vuelo internacional internacional en el local de Piura y el aeropuerto.',
    category: 'Documentos',
    city: 'Piura',
    duration: '48 horas antes de viajar',
    price: 'S/ 98.60',
    requirements: [
      'Boleto aéreo emitido con fecha de viaje real (no pre-reserva).',
      'DNI físico vigente, sin deudas de multas electorales ante ONPE.',
      'Recibo de pago en Banco de la Nación (código de tasa 01810) por S/ 98.60.',
      'No contar con impedimento judicial de salida o arraigo en el país.'
    ],
    steps: [
      {
        number: 1,
        title: 'Efectuar el Pago en Banco de la Nación o Pagalo.pe',
        description: 'Ingresa a pagalo.pe o asiste presencialmente al Banco de la Nación para abonar la tasa de S/ 98.60 utilizando el código de trámite 01810 con tu número de DNI vigente.'
      },
      {
        number: 2,
        title: 'Validar Pasaje en Migraciones de Piura',
        description: 'Preséntate en el local de la Jefatura Zonal Piura (Av. Sullana oeste cuadra 3) con tu boleto de avión impreso, DNI y comprobante original. No necesitas separar cita ordinaria.',
        isOnline: false
      },
      {
        number: 3,
        title: 'Toma de Datos Biométricos',
        description: 'El personal validará la documentación y tomará tu huella dactilar, firma electrónica y fotografía oficial del pasaporte (se recomienda no usar lentes o accesorios llamativos).'
      },
      {
        number: 4,
        title: 'Recojo del Documento',
        description: 'Espera en sala aproximadamente de 1 a 2 horas para recibir tu pasaporte físico impreso y totalmente activado en el sistema internacional de aerolíneas.',
        isOnline: false
      }
    ],
    officialUrl: 'https://www.gob.pe/migraciones',
    contactNumber: '(073) 304322'
  },
  {
    id: 't2',
    title: 'Renovación y Duplicado de Licencia de Conducir (Clase A-1)',
    description: 'Requisitos y pasos para renovar el brevete particular en Chiclayo (Lambayeque) a través de los centros autorizados del MTC y la Gerencia Regional de Transportes.',
    category: 'Transporte',
    city: 'Chiclayo',
    duration: '1 a 3 días hábiles',
    price: 'S/ 24.50 (tasa) + S/ 80.00 (Examen médico)',
    requirements: [
      'DNI vigente, original y copia legible.',
      'Aprobar el Examen Médico para Brevete en un centro autorizado por el MTC.',
      'Comprobante de pago al Banco de la Nación de S/ 24.50 por concepto de emisión física.',
      'No contar con multas pendientes de pago registradas en el SNT de SUTRAN.'
    ],
    steps: [
      {
        number: 1,
        title: 'Pasar el Examen Psicosomático Médico',
        description: 'Asiste a una clínica aprobada por el MTC en Chiclayo (revisa la lista oficial del MTC o la Gerencia Regional de Transportes de Lambayeque) para pasar pruebas de oído, vista y psicología.'
      },
      {
        number: 2,
        title: 'Pagar la Tasa Administrativa',
        description: 'Realiza el abono de S/ 24.50 usando la plataforma web Págalo.pe o presencialmente en el Banco de la Nación al código de trámite tributario 1600.'
      },
      {
        number: 3,
        title: 'Solicitar Cita de Recojo o Trámite Online',
        description: 'Dirígete a la mesa de partes presencial de la Gerencia de Transportes de Lambayeque (Km 4.5 de la carretera Pimentel) o ingresa al portal digital regional para presentar tus documentos y seleccionar horario.',
        isOnline: true
      },
      {
        number: 4,
        title: 'Recepción del Brevete',
        description: 'Acude el día acordado para la entrega. Si solicitaste el brevete electrónico, este llegará a tu correo electrónico en un enlace seguro de descarga en un plazo máximo de 24 horas.',
        isOnline: false
      }
    ],
    officialUrl: 'https://licencias.mtc.gob.pe',
    contactNumber: '(074) 223592'
  },
  {
    id: 't3',
    title: 'Obtención de Licencia de Funcionamiento Municipal Express',
    description: 'Procedimiento simplificado para negocios de bajo riesgo (Régimen Especial MYPE) en el Centro Histórico e inmediaciones de Trujillo.',
    category: 'Negocios',
    city: 'Trujillo',
    duration: '24 a 48 horas útiles',
    price: 'S/ 120.00 de tasa administrativa',
    requirements: [
      'Ficha RUC activa e inscrita en la provincia de Trujillo con dirección fiscal exacta.',
      'Croquis simple de distribución y señalización de seguridad de tu establecimiento comercial.',
      'Copia simple de declaración jurada de Defensa Civil (Admite autoevaluación de bajo riesgo).',
      'Copia del título de propiedad o contrato de alquiler del inmueble comercial.'
    ],
    steps: [
      {
        number: 1,
        title: 'Completar Declaración de Auto-Evaluación',
        description: 'Descarga de la web de la Municipalidad de Trujillo el formulario ITSE gratuito de bajo riesgo que declara contar con extintor cargado, pozo de tierra y llaves termomagnéticas operativas.'
      },
      {
        number: 2,
        title: 'Efectuar el pago Tributario Municipal',
        description: 'Acude al SATT (Servicio de Administración Tributaria de Trujillo) en Jirón Bolívar 360 para pagar la tasa proporcional por s/ 120 por derecho de evaluación rápida.',
        isOnline: false
      },
      {
        number: 3,
        title: 'Presentación en Mesa de Partes',
        description: 'Presenta el expediente unificado en el Palacio Municipal (Plaza de Armas de Trujillo) o en el campus virtual del portal municipal para revisión digital automática.',
        isOnline: true
      },
      {
        number: 4,
        title: 'Inspección posterior e impresión',
        description: 'Una vez ingresado, el sistema emite un código provisorio descargable. Inspector fiscal visitará tu local comercial de forma aleatoria en los siguientes 15 días hábiles.',
        isOnline: false
      }
    ],
    officialUrl: 'https://www.munitrujillo.gob.pe',
    contactNumber: '(044) 223455'
  }
];

export const MOCK_HEALTH: HealthCenter[] = [
  {
    id: 'h1',
    name: 'Hospital Regional José Cayetano Heredia de Piura',
    type: 'Hospital',
    city: 'Piura',
    address: 'Av. Independencia s/n, Urb. Miraflores, Castilla (Frente a la UNP)',
    phone: '(073) 345900',
    schedule: 'Atención de Emergencias 24h / Consultas externas: Lun a Sáb 7:00 AM - 7:00 PM',
    isEmergency24h: true,
    mapsLink: 'https://maps.google.com/?q=Hospital+José+Cayetano+Heredia+Piura'
  },
  {
    id: 'h2',
    name: 'Farmacia de Turno "Señor de los Milagros" - Chiclayo Centro',
    type: 'Farmacia',
    city: 'Chiclayo',
    address: 'Av. Balta 1045, Chiclayo (Esquina con Av. Bolognesi)',
    phone: '(074) 432311',
    schedule: 'Abierto lunes a domingo de 7:00 AM a 11:30 PM (Guardia nocturna 24h esta semana)',
    isEmergency24h: true,
    onDutyThisWeek: true,
    mapsLink: 'https://maps.google.com/?q=Av.+Balta+1045+Chiclayo'
  },
  {
    id: 'h3',
    name: 'Clínica Sanna San Felipe - Sede Trujillo El Golf',
    type: 'Clínica',
    city: 'Trujillo',
    address: 'Av. El Golf 452, Urb. El Golf, Trujillo',
    phone: '(044) 607500',
    schedule: 'Atención médica general y hospitalización las 24 horas del día',
    isEmergency24h: true,
    mapsLink: 'https://maps.google.com/?q=Clínica+Sanna+El+Golf+Trujillo'
  },
  {
    id: 'h4',
    name: 'Hospital Regional Docente de Cajamarca',
    type: 'Hospital',
    city: 'Cajamarca',
    address: 'Av. Mario Urteaga 1012, Cajamarca (Cerca al Complejo Qhapaq Ñan)',
    phone: '(076) 363012',
    schedule: 'Emergencias médicas permanentes 24h / Consultorio de especialidades',
    isEmergency24h: true,
    mapsLink: 'https://maps.google.com/?q=Hospital+Regional+Docente+de+Cajamarca'
  },
  {
    id: 'h5',
    name: 'Farmacia Alfa Tumbes - Sede Principal Zorritos',
    type: 'Farmacia',
    city: 'Tumbes',
    address: 'Malecón Grau 344, Zorritos (Frente a la Municipalidad)',
    phone: '(072) 523091',
    schedule: 'Abierto diario de 8:00 AM a 10:00 PM',
    isEmergency24h: false,
    onDutyThisWeek: false,
    mapsLink: 'https://maps.google.com/?q=Zorritos+Tumbes'
  }
];

export const MOCK_JOBS: JobItem[] = [
  {
    id: 'j1',
    title: 'Analista de Control de Calidad Agroindustrial (Palta y Arándano)',
    company: 'Agroexportadora Camposol S.A.',
    city: 'Chiclayo',
    salary: 'S/ 2,800 - S/ 3,500 mensual',
    type: 'Full-time',
    experience: 'Mínimo 2 años en control agroindustrial o packing exportador',
    description: 'Camposol está en búsqueda de profesional técnico o universitario de carreras de Industrias Alimentarias, Agropecuaria o Agronomía para liderar los procesos de recepción de materia prima, aseguramiento de temperatura, muestreos fitosanitarios y empaque final.',
    postedAt: 'Hace 2 días',
    requirements: [
      'Residente en Chiclayo o zonas aledañas en Lambayeque.',
      'Conocimientos vigentes en sistemas de inocuidad alimentaria (HACCP, Global GAP).',
      'Manejo de herramientas de reportería digital (Excel nivel intermedio o avanzado).'
    ],
    benefitList: [
      'Ingreso directo a planilla agropecuaria de exportación con todos los beneficios de ley.',
      'Uso de buses corporativos gratuitos ida y regreso desde Chiclayo centro.',
      'Capacitaciones continuas en BPA (Buenas Prácticas Agrícolas).'
    ],
    contactEmail: 'talentonorte@camposol.com.pe'
  },
  {
    id: 'j2',
    title: 'Supervisor Corporativo de Operaciones Logísticas',
    company: 'Distribuidora del Norte - Grupo Ransa',
    city: 'Piura',
    salary: 'S/ 4,000 - S/ 4,500 mensual',
    type: 'Híbrido',
    experience: '3 años de experiencia en bodegaje, inventarios y distribución',
    description: 'Buscamos un Bachiller en Ingeniería Industrial, Administración o carreras afines para optimizar procesos de picking, ruteo de camiones y despacho regional en el departamento de Piura y Tumbes.',
    postedAt: 'Hace 1 día',
    requirements: [
      'Licencia de conducir activa (Imprescindible para visitas técnicas a sucursales).',
      'Experiencia demostrada en sistemas integrados SAP o WMS de despacho.',
      'Capacidad de liderazgo de equipos operativos de almacén.'
    ],
    benefitList: [
      'Contrato a plazo indeterminado con 14 sueldos anuales completos.',
      'Bonificación especial trimestral por cumplimiento de KPIs logísticos.',
      'Seguro médico particular (EPS cubierto al 75% para titular y familia).'
    ],
    contactEmail: 'talentopiura@ransa.net'
  },
  {
    id: 'j3',
    title: 'Desarrollador Web Full Stack React / NodeJS (SaaS de Gestión)',
    company: 'Valle Grande Tech (Startup Fintech de Facturación)',
    city: 'Trujillo',
    salary: 'S/ 5,000 - S/ 6,200 mensual',
    type: 'Remoto',
    experience: '2+ años programando con Javascript/Typescript comercialmente',
    description: 'Forma parte de la startup fintech líder en facturación electrónica para microempresarios en La Libertad. Desarrollarás interfaces rápidas para nuestros paneles inteligentes y portales de reportes tributarios asociados con SUNAT.',
    postedAt: 'Hace 3 días',
    requirements: [
      'Excelente dominio de React.js, Tailwind CSS, empaquetadores como Vite y base de datos relacionales.',
      'Orientación de código estructurado en Typescript (clean code/clean architecture).',
      'Residir en Trujillo o contar con zona de trabajo óptima para teletrabajo.'
    ],
    benefitList: [
      'Flexibilidad total horaria con foco estricto en entregas ágiles de producto.',
      'Laptop de última tecnología enviada a domicilio y bonos de internet.',
      'Presupuesto para formación continua (Udemy, Platzi, AWS Academy).'
    ],
    contactEmail: 'careers@vallegrandetech.com'
  }
];

export const MOCK_BUSINESSES: BusinessItem[] = [
  {
    id: 'b1',
    name: 'Cevichería "Ceviche y Mar" - Piura Centro',
    category: 'Restaurante',
    city: 'Piura',
    rating: 4.8,
    reviewCount: 340,
    description: 'El auténtico sabor piurano con pescados frescos del día traídos directamente del puerto de Paita. Especialidades en ceviche de mero, sudado norteño y nuestro icónico majado de yuca.',
    phone: '(073) 492019',
    address: 'Av. Ramón Castilla 409, Piura',
    imageUrl: 'https://images.unsplash.com/photo-1534080391025-a77d018f64e4?auto=format&fit=crop&w=500&q=80',
    featured: true,
  },
  {
    id: 'b2',
    name: 'Hotel Boutique "Arena Blanca" - Máncora Playa',
    category: 'Turismo',
    city: 'Tumbes', // Mancora is Piura but near Tumbes; let's put it as tourist resource
    rating: 4.9,
    reviewCount: 220,
    description: 'El refugio ideal frente al mar del norte peruano. Habitaciones minimalistas rústicas con terrazas privadas, piscina infinita y cócteles premium a base de pisco.',
    phone: '984-567-890',
    address: 'Malecón Pasaje de las Gaviotas s/n, Máncora',
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=500&q=80',
    featured: true,
  },
  {
    id: 'b3',
    name: 'Agencia de Envíos "NorteExpress" Trujillo',
    category: 'Servicios',
    city: 'Trujillo',
    rating: 4.5,
    reviewCount: 160,
    description: 'La flota líder en Courier para encomiendas e importaciones express entre las ciudades del norte (Trujillo, Chiclayo, Piura, Cajamarca). Entrega garantizada en menos de 24 horas.',
    phone: '(044) 341256',
    address: 'Jirón Gamarra 561, Trujillo centro',
    imageUrl: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=500&q=80',
  }
];

export const FAQS_LIST = [
  {
    question: '¿Qué es NorteHub?',
    answer: 'NorteHub es la primera súper plataforma digital regional para el norte peruano. Es una herramienta libre e independiente que agrupa noticias confiables de servicio público, guías rápidas de trámites ciudadanos en municipalidades y ministerios, índices de salud actualizados (como farmacias de turno registradas) y un buscador local inteligente conectado con asistencia de Inteligencia Artificial.',
  },
  {
    question: '¿Cómo funciona la asistencia regional inteligente "NorteBot"?',
    answer: 'NorteBot utiliza la última generación de modelos de lenguaje de Google (Gemini 3.5 Flash) configurado con instrucciones contextualizadas sobre la geografía, léxico, cultura y marcos burocráticos del norte de Perú (Piura, Chiclayo, Trujillo, Cajamarca, Tumbes y San Martín). Puede guiarte paso a paso sobre cómo realizar tus trámites sin perderte.',
  },
  {
    question: '¿Los trámites mostrados aquí son oficiales?',
    answer: 'Todas nuestras guías de trámites están estructuradas según las normativas y portales oficiales del Estado Peruano (GOB.PE), las municipalidades correspondientes y los ministerios del sector público. Incluimos enlaces directos a sus ventanillas digitales de atención oficial para garantizar tu seguridad y evitar estafas.',
  },
  {
    question: '¿Puedo postular a los empleos directamente?',
    answer: '¡Sí! Al abrir una vacante laboral en nuestra Bolsa de Empleo, se te proporcionarán los requisitos obligatorios, canales y correos oficiales de Recursos Humanos de cada empresa (como Camposol, Ransa, etc.) para que envíes tu currículum de forma directa y segura, sin comisiones ni intermediarios.',
  }
];

export const MOCK_WEATHER = {
  Piura: { temp: '32°C', status: 'Soleado intenso', code: 'Sunny', hum: '60%', wind: '18 km/h' },
  Trujillo: { temp: '22°C', status: 'Llovizna matutina / Nublado', code: 'Cloudy', hum: '82%', wind: '12 km/h' },
  Chiclayo: { temp: '25°C', status: 'Vientos fuertes / Despejado', code: 'Windy', hum: '70%', wind: '22 km/h' },
  Cajamarca: { temp: '16°C', status: 'Cielo nuboso / Seco', code: 'Rain', hum: '55%', wind: '8 km/h' },
  Tumbes: { temp: '30°C', status: 'Parcialmente nublado / Tropical', code: 'Sunny', hum: '74%', wind: '14 km/h' },
  Tarapoto: { temp: '29°C', status: 'Lluvias aisladas', code: 'Rain', hum: '88%', wind: '6 km/h' }
};
