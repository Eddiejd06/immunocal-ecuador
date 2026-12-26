// Interfaces en TypeScript estricto (100% en español)
export const DESCUENTO_SUSCRIPCION = 0.25;

/**
 * Calcula el precio con 25 % de descuento por suscripción redondeado a 2 decimales.
 */
export function calcularPrecioSuscripcion(precioMenor: number): number {
  return Math.round(precioMenor * (1 - DESCUENTO_SUSCRIPCION) * 100) / 100;
}

/**
 * Formatea un monto numérico en dólares estadounidenses (ej. "$117.00 USD").
 */
export function formatearPrecioUsd(monto: number): string {
  return `$${monto.toFixed(2)} USD`;
}

export interface TestimonioAsesor {
  nombre: string;
  ciudad: string;
  cita: string;
}

export interface DatosAsesor {
  nombre: string;
  titulo: string;
  ciudadBase: string;
  fotoAsesor: string;
  aniosExperiencia: string;
  frasePersonal: string;
  telefonoWhatsapp: string; // Formato Ecuador sin "+": 5939XXXXXXXX
  telefonoLlamadas: string; // Teléfono visible para llamadas directas (enlace tel:)
  mensajeGeneralWhatsapp: string;
  enlaceTiendaOficial: string; // Opcional: dejar vacío "" si solo usarás WhatsApp
  descripcionCorta: string;
  garantias: string[];
  testimonios: TestimonioAsesor[];
}

export interface RespaldoEcuador {
  ciudadDespacho: string;
  referenciaDespacho: string;
  garantiaDevolucion: string;
  notaArcsa: string;
  registroArcsa?: string;
}

export interface EnlaceNavegacion {
  etiqueta: string;
  destino: string;
}

// Cada tarjeta de la sección de problemas puede tener un formato distinto
export type TarjetaProblema =
  | { formato: 'subtitulo'; titulo: string; descripcion: string }
  | { formato: 'parrafo'; texto: string }
  | { formato: 'dato'; cifra: string; texto: string; fuente?: string };

export interface PuntoCiencia {
  cifra: string;
  etiqueta: string;
  detalle: string;
}

export type IdProductoImmunocal =
  | 'regular'
  | 'platinum'
  | 'sport'
  | 'optimizer-rojos-verdes'
  | 'optimizer-performance';

export interface ProductoImmunocal {
  id: IdProductoImmunocal;
  categoria: 'principal' | 'potenciador';
  nombre: string;
  etiqueta: string;
  paraQuien: string; // Una sola línea breve que se muestra debajo del nombre
  insigniaImagen?: string;
  imagenPrincipal?: string;
  imagenSecundaria?: string;
  textoAlternativo?: string;
  presentacion?: string;
  precioMenor: number;
  resumen: string;
  beneficios: string[];
  mensajeWhatsapp: string;
  destacado?: boolean;
}

export interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
}

export interface ConfiguracionSitio {
  seo: {
    titulo: string;
    descripcion: string;
    urlSitio: string;
    idioma: string;
    idGoogleAnalytics: string;
    idMetaPixel: string;
  };
  asesor: DatosAsesor;
  respaldoEcuador: RespaldoEcuador;
  navegacion: EnlaceNavegacion[];
  portada: {
    etiquetaSuperior: string;
    tituloPrincipal: string;
    subtitulo: string;
    textoBotonPrimario: string;
    textoBotonSecundario: string;
    sellosConfianza: string[];
  };
  problemas: {
    titulo: string;
    subtitulo: string;
    tarjetas: TarjetaProblema[];
  };
  ciencia: {
    etiqueta: string;
    titulo: string;
    descripcion: string;
    puntos: PuntoCiencia[];
  };
  productos: ProductoImmunocal[];
  diagnostico: {
    titulo: string;
    subtitulo: string;
    objetivos: {
      id: string;
      texto: string;
      productoRecomendado: 'regular' | 'platinum' | 'sport';
    }[];
    perfiles: { id: string; texto: string }[];
    ciudadesSugeridas: string[];
  };
  preguntasFrecuentes: PreguntaFrecuente[];
  pieDePagina: {
    avisoLegalIndependiente: string;
    avisoBienestar: string;
  };
}

export const configuracionSitio: ConfiguracionSitio = {
  seo: {
    titulo: 'Immunocal en Ecuador | Asesor Independiente Autorizado',
    descripcion:
      'Asesoría gratuita sobre Immunocal en Ecuador con despacho oficial a las 24 provincias. Conoce cada presentación y recibe orientación por WhatsApp.',
    urlSitio: 'https://immunocal-ecuador.pages.dev',
    idioma: 'es-EC',
    idGoogleAnalytics: '',
    idMetaPixel: '',
  },

  asesor: {
    nombre: 'Eddison Terán',
    titulo: 'Consultor Independiente de Immunotec en Ecuador',
    ciudadBase: 'Quevedo, Los Ríos',
    fotoAsesor: '/imagenes/asesor.webp',
    aniosExperiencia: '[EDITAR: años]',
    frasePersonal: '[EDITAR: frase personal]',
    telefonoWhatsapp: '593984142356', // Formato internacional sin "+": 593 + 9 dígitos
    telefonoLlamadas: '+593 98 414 2356',
    mensajeGeneralWhatsapp:
      'Hola, quiero recibir asesoría gratuita sobre Immunocal en Ecuador.',
    enlaceTiendaOficial: 'https://www.immunotec.com/es-EC/edissonteran/products',
    descripcionCorta:
      'Te atiendo yo mismo desde Quevedo y coordino envíos a las 24 provincias. Te ayudo a elegir la presentación que te conviene, te explico cómo prepararla sin dañar la proteína y sigo tu pedido hasta que llegue.',
    garantias: [
      'Producto original, sellado de fábrica y con lote vigente.',
      'Despacho desde los centros de distribución oficiales de Immunotec en Ecuador.',
      'Envío con número de guía a Costa, Sierra, Amazonía y Galápagos.',
      'Asesoría gratuita antes y después de tu compra.',
    ],
    testimonios: [
      {
        nombre: 'Katty Ortiz',
        ciudad: 'Quito, Ecuador',
        cita: 'Recibí mis cajas selladas en 48 horas y Eddison me explicó paso a paso cómo mezclar Immunocal en frío para aprovechar cada sobre.',
      },
      {
        // Ejemplo: reemplazar con un testimonio real o eliminar este bloque antes de publicar
        nombre: '[EDITAR: nombre]',
        ciudad: '[EDITAR: ciudad, Ecuador]',
        cita: '[EDITAR CON TESTIMONIO REAL: qué le gustó del servicio o del producto]',
      },
    ],
  },

  respaldoEcuador: {
    ciudadDespacho: '[EDITAR: referencia o ciudad de bodega/despacho]',
    referenciaDespacho:
      'Los pedidos salen sellados desde los centros de distribución oficiales de Immunotec en Ecuador y llegan por courier autorizado a las 24 provincias.',
    garantiaDevolucion:
      'Tu compra está cubierta por la garantía de satisfacción y la política de devolución oficial de Immunotec en Ecuador ([EDITAR: plazo vigente en días]).',
    notaArcsa:
      'Producto comercializado legalmente en Ecuador con Notificación Sanitaria vigente ante la ARCSA (Agencia Nacional de Regulación, Control y Vigilancia Sanitaria).',
    registroArcsa: '[EDITAR: código de Notificación Sanitaria ARCSA del envase]',
  },

  navegacion: [
    { etiqueta: 'Ciencia', destino: '#ciencia' },
    { etiqueta: 'Productos', destino: '#productos' },
    { etiqueta: 'Cotizador', destino: '#cotizador' },
    { etiqueta: 'Test rápido', destino: '#diagnostico' },
    { etiqueta: 'Preguntas', destino: '#preguntas' },
  ],

  portada: {
    etiquetaSuperior: 'Asesor Independiente en Ecuador • Producto 100% Original',
    tituloPrincipal: 'Más salud y energía para tu día a día con Immunocal',
    subtitulo:
      'Cada sobre trae 9 g de proteína de suero sin desnaturalizar que tu cuerpo usa para fabricar su propio glutatión. Te asesoro gratis y tu pedido sale de los centros oficiales de Immunotec en Ecuador.',
    textoBotonPrimario: 'Pedir asesoría por WhatsApp',
    textoBotonSecundario: 'Hacer test de 30 segundos',
    sellosConfianza: [
      'Sellado de fábrica',
      'Centros oficiales EC',
      'Notificación ARCSA',
      'Asesoría gratuita',
    ],
  },

  problemas: {
    titulo: 'Tu glutatión baja con los años y con el estrés diario',
    subtitulo:
      'Tu cuerpo fabrica menos glutatión a medida que envejeces, sobre todo después de los 40, y el estrés oxidativo de cada día (mal descanso, tensión, ejercicio intenso, contaminación) lo consume más rápido.',
    tarjetas: [
      {
        formato: 'dato',
        cifra: '−46 %',
        texto:
          'En un estudio con adultos sanos, las personas mayores tenían casi la mitad de glutatión en sus glóbulos rojos que los adultos jóvenes.',
        fuente: 'Sekhar y col., American Journal of Clinical Nutrition, 2011',
      },
      {
        formato: 'subtitulo',
        titulo: 'Jornadas largas, poco descanso',
        descripcion:
          'Dormir mal y vivir con prisa aumenta el estrés oxidativo, y tu cuerpo gasta más glutatión para compensarlo.',
      },
      {
        formato: 'subtitulo',
        titulo: 'Si entrenas fuerte',
        descripcion:
          'El ejercicio intenso también genera estrés oxidativo. Recuperarte bien depende de la proteína y de los nutrientes que le des a tu cuerpo.',
      },
      {
        formato: 'parrafo',
        texto:
          'Después de los 40 muchas personas notan que les cuesta más recuperarse de una mala noche o de una gripe. Parte de eso tiene que ver con que el cuerpo ya no fabrica glutatión al mismo ritmo que antes.',
      },
    ],
  },

  ciencia: {
    etiqueta: 'Investigación originada en la Universidad McGill',
    titulo: 'Immunocal le da a tu cuerpo lo que necesita para fabricar su propio glutatión',
    descripcion:
      'Tomar glutatión en cápsulas sirve de poco: la mayor parte se degrada en la digestión antes de llegar a tus células. Immunocal funciona de otra forma. Es un precursor natural de glutatión: aporta cisteína enlazada, protegida dentro de la proteína de suero sin desnaturalizar, para que tus propias células lo produzcan. Cada sobre de 10 g contiene 9 g de esa proteína.',
    puntos: [
      {
        cifra: 'McGill',
        etiqueta: 'Universidad McGill, Montreal (Canadá)',
        detalle:
          'La investigación que dio origen a Immunocal la inició el Dr. Gustavo Bounous en la Universidad McGill.',
      },
      {
        cifra: 'PDR',
        etiqueta: 'Physicians’ Desk Reference (EE. UU.)',
        detalle:
          'Immunocal aparece en el PDR, la referencia de productos que consultan los médicos en Estados Unidos.',
      },
      {
        cifra: 'CPS',
        etiqueta: 'Compendium of Pharmaceuticals and Specialties (Canadá)',
        detalle:
          'También figura en el CPS, el compendio de referencia que usan médicos y farmacéuticos en Canadá.',
      },
    ],
  },

  productos: [
    {
      id: 'regular',
      categoria: 'principal',
      nombre: 'Immunocal Regular',
      etiqueta: 'Fórmula Clásica (Caja Azul)',
      paraQuien: 'Para familias que empiezan',
      insigniaImagen: 'Más vendido',
      imagenPrincipal: '/imagenes/productos/regular-caja.webp',
      imagenSecundaria: '/imagenes/productos/regular-sobre.webp',
      textoAlternativo: 'Caja y sobre de Immunocal Regular',
      precioMenor: 117,
      resumen:
        'Un sobre en la mañana con agua fría o jugo, lo agitas y listo. Es la forma más sencilla de empezar y la que toma casi toda la familia.',
      beneficios: [
        '9 g de proteína de suero sin desnaturalizar por sobre.',
        'Apoya tus defensas todos los días.',
        'Sin sabor fuerte: se mezcla fácil con agua o jugo.',
      ],
      mensajeWhatsapp:
        'Hola, quiero información y precio en Ecuador de Immunocal Regular (Caja Azul).',
    },
    {
      id: 'platinum',
      categoria: 'principal',
      nombre: 'Immunocal Platinum',
      etiqueta: 'Con minerales CMP y RMF',
      paraQuien: 'Para quienes ya tienen más de 35',
      imagenPrincipal: '/imagenes/productos/platinum-caja.webp',
      imagenSecundaria: '/imagenes/productos/platinum-sobre.webp',
      textoAlternativo:
        'Caja y sobre de Immunocal Platinum con minerales moduladores',
      precioMenor: 167,
      resumen:
        'La misma proteína de Immunocal Regular con minerales moduladores (CMP y RMF). Está pensado para cuidar tu vitalidad, tu energía y tus huesos a medida que pasan los años.',
      beneficios: [
        'Proteína de suero sin desnaturalizar más minerales CMP y RMF.',
        'Ayuda a mantener el equilibrio ácido-base del cuerpo.',
        'Apoya la energía diaria y la salud ósea después de los 35.',
      ],
      mensajeWhatsapp:
        'Hola, quiero información y precio en Ecuador de Immunocal Platinum.',
      destacado: true,
    },
    {
      id: 'sport',
      categoria: 'principal',
      nombre: 'Immunocal Sport',
      etiqueta: 'Con Nitro Boost',
      paraQuien: 'Para deportistas y rutinas exigentes',
      imagenPrincipal: '/imagenes/productos/sport-caja.webp',
      imagenSecundaria: '/imagenes/productos/sport-sobre.webp',
      textoAlternativo: 'Caja y sobre de Immunocal Sport para rendimiento físico',
      precioMenor: 178,
      resumen:
        'Entrenas duro, recupérate mejor. Proteína de suero sin desnaturalizar con Nitro Boost (precursores de óxido nítrico) y extracto de cereza ácida.',
      beneficios: [
        'Nitro Boost para apoyar el flujo de nutrientes mientras entrenas.',
        'Cereza ácida para la recuperación muscular.',
        'La misma proteína que cuida tus defensas.',
      ],
      mensajeWhatsapp:
        'Hola, quiero información y precio en Ecuador de Immunocal Sport.',
    },
    {
      id: 'optimizer-rojos-verdes',
      categoria: 'potenciador',
      nombre: 'Immunocal Optimizer',
      etiqueta: 'Rojos y Verdes • Superalimento',
      paraQuien: 'Para quienes no alcanzan a comer suficientes frutas y verduras',
      imagenPrincipal: '/imagenes/productos/optimizer-caja.webp',
      imagenSecundaria: '/imagenes/productos/optimizer-sobre.webp',
      textoAlternativo: 'Caja y sobre de Immunocal Optimizer Rojos y Verdes',
      presentacion:
        '30 sobres de 6 g c/u (180 g) • Sabor cítrico frutos del bosque',
      precioMenor: 87,
      resumen:
        'Sabe a frutos del bosque y se mezcla en el mismo vaso que tu Immunocal, así la toma de la mañana se vuelve algo que dan ganas de tomar. Lleva extracto de semillas de brócoli y más de 50 frutas y vegetales.',
      beneficios: [
        'Fitonutrientes de más de 50 frutas y vegetales.',
        'Extracto de semillas de brócoli.',
        'Mejora el sabor de tu sobre diario de Immunocal.',
      ],
      mensajeWhatsapp:
        'Hola, quiero información sobre Immunocal Optimizer (Rojos y Verdes) en Ecuador.',
    },
    {
      id: 'optimizer-performance',
      categoria: 'potenciador',
      nombre: 'Optimizer Performance',
      etiqueta: 'Energía Saludable • Catalizador Nrf2™',
      paraQuien: 'Para tardes largas de trabajo o estudio',
      imagenPrincipal: '/imagenes/productos/performance-caja.webp',
      imagenSecundaria: '/imagenes/productos/performance-sobre.webp',
      textoAlternativo: 'Caja y sobres de Optimizer Performance',
      presentacion: '14 sobres prácticos',
      precioMenor: 56,
      resumen:
        'Es el sobre que guardas en la mochila para media tarde, cuando el día todavía no termina y no quieres otra taza de café. Combina Catalizador Nrf2™ con té verde, semilla de café verde y guaraná.',
      beneficios: [
        'Energía a partir de té verde, café verde y guaraná.',
        'Catalizador Nrf2™ para complementar tu Immunocal.',
        'Sobres individuales para la oficina, el viaje o el gimnasio.',
      ],
      mensajeWhatsapp:
        'Hola, quiero información sobre Optimizer Performance (14 sobres) en Ecuador.',
    },
  ],

  diagnostico: {
    titulo: '¿Cuál Immunocal se adapta mejor a ti?',
    subtitulo:
      'Responde estas 3 preguntas rápidas y te indicaremos la presentación sugerida con un mensaje listo para consultar por WhatsApp.',
    objetivos: [
      {
        id: 'defensas',
        texto: 'Apoyar mis defensas y mi energía diaria',
        productoRecomendado: 'regular',
      },
      {
        id: 'energia-madurez',
        texto: 'Mantener mi vitalidad después de los 35',
        productoRecomendado: 'platinum',
      },
      {
        id: 'deporte',
        texto: 'Mejorar mi rendimiento y recuperación física',
        productoRecomendado: 'sport',
      },
    ],
    perfiles: [
      { id: 'joven-adulto', texto: 'Joven o adulto (18 a 34 años)' },
      { id: 'adulto-35', texto: 'Adulto (35 a 55 años)' },
      { id: 'adulto-mayor', texto: 'Adulto mayor (+55 años)' },
      { id: 'deportista', texto: 'Entreno o hago deporte con frecuencia' },
    ],
    ciudadesSugeridas: [
      'Quito',
      'Guayaquil',
      'Cuenca',
      'Quevedo',
      'Manta',
      'Ambato',
      'Santo Domingo',
      'Machala',
      'Loja',
      'Otra ciudad de Ecuador',
    ],
  },

  preguntasFrecuentes: [
    {
      pregunta: '¿Cómo sé que el producto es 100% original?',
      respuesta:
        'Todos los pedidos salen de los centros de distribución oficiales de Immunotec en Ecuador. Recibes las cajas selladas de fábrica, con número de lote, fecha de caducidad vigente y Notificación Sanitaria ARCSA.',
    },
    {
      pregunta: '¿Cómo se prepara para no dañar la proteína?',
      respuesta:
        'Mezcla el sobre en un vaso mezclador o en un frasco con tapa, con agua o jugo frío o a temperatura ambiente, y agítalo. No uses licuadora ni líquidos calientes: el calor y el batido fuerte desnaturalizan la proteína. Tómalo apenas lo prepares.',
    },
    {
      pregunta: '¿Cuánto demora el envío dentro de Ecuador?',
      respuesta:
        'A las ciudades principales suele llegar en [EDITAR: días hábiles] desde que se confirma el pago. A zonas rurales y a Galápagos puede tardar un poco más. Siempre recibes número de guía para rastrear tu paquete.',
    },
    {
      pregunta: '¿Qué formas de pago aceptan?',
      respuesta:
        '[EDITAR: formas de pago aceptadas]. Si prefieres pagar con tarjeta, también puedes comprar directo en la tienda oficial de Immunotec desde el enlace de esta página.',
    },
    {
      pregunta:
        '¿Cuál es la diferencia entre Immunocal Regular, Platinum y Sport?',
      respuesta:
        'Regular es la fórmula clásica, con 9 g de proteína sin desnaturalizar por sobre. Platinum añade minerales moduladores (CMP y RMF) y está pensado para mayores de 35. Sport suma Nitro Boost y extracto de cereza ácida para quienes entrenan.',
    },
    {
      pregunta: '¿Immunocal es un medicamento?',
      respuesta:
        'No. Immunocal es un suplemento alimenticio a base de proteína de suero de leche sin desnaturalizar. No reemplaza una alimentación equilibrada ni el tratamiento que te indique tu médico.',
    },
    {
      pregunta:
        '¿Cómo funciona el 25 % de descuento con Suscripción en Ecuador?',
      respuesta:
        'Al activar la modalidad de Suscripción oficial de Immunotec obtienes un 25 % de descuento sobre el precio al por menor en tus productos. Puedes usar el cotizador de esta página para calcular tu ahorro exacto y enviarme tu pedido por WhatsApp para ayudarte a configurarlo.',
    },
  ],

  pieDePagina: {
    avisoLegalIndependiente:
      'Este sitio web pertenece a un Consultor Independiente de Immunotec en Ecuador y NO es el sitio web corporativo oficial de Immunotec Inc. Todas las marcas registradas pertenecen a sus respectivos propietarios.',
    avisoBienestar:
      'Immunocal es un suplemento alimenticio con Notificación Sanitaria ARCSA en Ecuador. Este producto no está destinado a diagnosticar, tratar, curar ni prevenir ninguna enfermedad. Consulte con su profesional de la salud ante cualquier duda sobre su alimentación.',
  },
};
