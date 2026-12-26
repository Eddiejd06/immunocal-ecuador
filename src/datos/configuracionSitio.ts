// Interfaces en TypeScript estricto (100% en español)
export interface DatosAsesor {
  nombre: string;
  titulo: string;
  ciudadBase: string;
  telefonoWhatsapp: string; // Formato Ecuador sin "+": 5939XXXXXXXX
  mensajeGeneralWhatsapp: string;
  enlaceTiendaOficial: string; // Opcional: dejar vacío "" si solo usarás WhatsApp
  descripcionCorta: string;
  garantias: string[];
}

export interface EnlaceNavegacion {
  etiqueta: string;
  destino: string;
}

export interface TarjetaProblema {
  titulo: string;
  descripcion: string;
}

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
  insigniaImagen?: string;
  imagenPrincipal?: string;
  imagenSecundaria?: string;
  textoAlternativo?: string;
  presentacion?: string;
  resumen: string;
  idealPara: string;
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
      'Asesoría gratuita sobre Immunocal Regular, Platinum, Sport y Optimizer en Ecuador. Producto 100% original sellado con despacho desde bodega oficial a las 24 provincias.',
    urlSitio: 'https://immunocal-ecuador.pages.dev',
    idioma: 'es-EC',
    idGoogleAnalytics: '',
    idMetaPixel: '',
  },

  asesor: {
    nombre: 'Eddison Terán',
    titulo: 'Consultor Independiente de Immunotec en Ecuador',
    ciudadBase: 'Ecuador — Envíos a las 24 provincias',
    telefonoWhatsapp: '593984142356', // Reemplazar por tu número real (593 + 9 dígitos sin el 0 inicial)
    mensajeGeneralWhatsapp:
      'Hola, Quiero recibir asesoría gratuita sobre Immunocal en Ecuador.',
    enlaceTiendaOficial: 'https://www.immunotec.com/es-EC/edissonteran/products',
    descripcionCorta:
      'Te acompaño paso a paso para elegir la presentación de Immunocal adecuada para tus objetivos de bienestar, verificar precios vigentes en Ecuador y coordinar tu pedido directo desde bodega oficial.',
    garantias: [
      'Producto 100% original, sellado y con lote vigente.',
      'Despacho directo desde bodega oficial en Ecuador.',
      'Envíos seguros a las 24 provincias (Costa, Sierra, Amazonía y Galápagos).',
      'Asesoría personalizada gratuita sobre preparación y consumo diario.',
    ],
  },

  navegacion: [
    { etiqueta: 'Ciencia', destino: '#ciencia' },
    { etiqueta: 'Productos', destino: '#productos' },
    { etiqueta: 'Test rápido', destino: '#diagnostico' },
    { etiqueta: 'Preguntas', destino: '#preguntas' },
  ],

  portada: {
    etiquetaSuperior: 'Asesor Independiente en Ecuador • Producto 100% Original',
    tituloPrincipal:
      'Respalda tu bienestar celular y tus defensas todos los días con Immunocal',
    subtitulo:
      'Aislado de proteína de suero sin desnaturalizar, formulado como precursor natural de glutatión. Recibe asesoría personalizada sin costo y envío seguro a las 24 provincias del Ecuador.',
    textoBotonPrimario: 'Pedir asesoría por WhatsApp',
    textoBotonSecundario: 'Hacer test de 30 segundos',
    sellosConfianza: [
      'Sellado de fábrica',
      'Bodega oficial Ecuador',
      'Envíos a 24 provincias',
      'Asesoría gratuita',
    ],
  },

  problemas: {
    titulo: '¿Por qué tantas personas buscan elevar su glutatión?',
    subtitulo:
      'El ritmo actual, el estrés cotidiano y el paso de los años reducen naturalmente los niveles de glutatión en nuestras células.',
    tarjetas: [
      {
        titulo: 'Desgaste y cansancio acumulado',
        descripcion:
          'Jornadas largas, falta de descanso y estrés oxidativo afectan tu vitalidad y rendimiento diario.',
      },
      {
        titulo: 'Necesidad de respaldar tus defensas',
        descripcion:
          'Un sistema inmunológico bien nutrido requiere nutrientes clave para responder ante los retos cotidianos.',
      },
      {
        titulo: 'Cambios a partir de los 35–40 años',
        descripcion:
          'Con la edad disminuye la capacidad natural del cuerpo para mantener niveles óptimos de glutatión y masa muscular.',
      },
      {
        titulo: 'Recuperación física exigente',
        descripcion:
          'Quienes entrenan o tienen alta demanda física buscan nutrir sus células para recuperarse mejor entre sesiones.',
      },
    ],
  },

  ciencia: {
    etiqueta: 'Respaldo científico internacional',
    titulo: '¿Qué hace diferente a Immunocal?',
    descripcion:
      'El glutatión es conocido como el "antioxidante maestro" del cuerpo, pero consumirlo directamente suele degradarse en la digestión. Immunocal aporta cisteína enlazada de alta biodisponibilidad para que tus propias células produzcan glutatión de forma natural.',
    puntos: [
      {
        cifra: '+45 años',
        etiqueta: 'De investigación científica',
        detalle:
          'Desarrollo continuo centrado en nutrición celular y proteína de suero no desnaturalizada.',
      },
      {
        cifra: '+80',
        etiqueta: 'Estudios publicados',
        detalle:
          'Respaldo documentado en publicaciones científicas y referencias médicas internacionales.',
      },
      {
        cifra: '100%',
        etiqueta: 'Precursor natural',
        detalle:
          'Fórmula libre de estimulantes artificiales, diseñada para integrarse a tu rutina diaria.',
      },
    ],
  },

  productos: [
    {
      id: 'regular',
      categoria: 'principal',
      nombre: 'Immunocal Regular',
      etiqueta: 'Fórmula Clásica (Caja Azul)',
      insigniaImagen: 'Más vendido',
      imagenPrincipal: '/imagenes/productos/regular-caja.webp',
      imagenSecundaria: '/imagenes/productos/regular-sobre.webp',
      textoAlternativo: 'Caja y sobre de Immunocal Regular precursor de glutatión',
      resumen:
        'Aislado de proteína de suero sin desnaturalizar con cisteína enlazada para nutrir tus defensas y tu bienestar diario.',
      idealPara:
        'Familias, jóvenes, adultos y personas que inician con Immunocal.',
      beneficios: [
        'Precursor natural de glutatión de uso diario.',
        'Respalda el funcionamiento normal del sistema inmunológico.',
        'Aporta proteína de alto valor biológico de fácil absorción.',
      ],
      mensajeWhatsapp:
        'Hola, quiero información y precio en Ecuador de Immunocal Regular (Caja Azul).',
    },
    {
      id: 'platinum',
      categoria: 'principal',
      nombre: 'Immunocal Platinum',
      etiqueta: 'Más recomendado (+35 años)',
      imagenPrincipal: '/imagenes/productos/platinum-caja.webp',
      imagenSecundaria: '/imagenes/productos/platinum-sobre.webp',
      textoAlternativo:
        'Caja y sobre de Immunocal Platinum con minerales moduladores',
      resumen:
        'Toda la base de Immunocal Regular reforzada con minerales moduladores (CMP y RMF) para un envejecimiento activo y saludable.',
      idealPara:
        'Adultos mayores de 35 años, personas activas y quienes buscan un respaldo integral.',
      beneficios: [
        'Incluye todos los beneficios precursores de glutatión de la fórmula base.',
        'Enriquecido con minerales que ayudan a mantener el equilibrio del pH.',
        'Respalda la vitalidad, la salud ósea y el bienestar en adultos.',
      ],
      mensajeWhatsapp:
        'Hola, quiero información y precio en Ecuador de Immunocal Platinum.',
      destacado: true,
    },
    {
      id: 'sport',
      categoria: 'principal',
      nombre: 'Immunocal Sport',
      etiqueta: 'Rendimiento y Recuperación',
      imagenPrincipal: '/imagenes/productos/sport-caja.webp',
      imagenSecundaria: '/imagenes/productos/sport-sobre.webp',
      textoAlternativo: 'Caja y sobre de Immunocal Sport para rendimiento físico',
      resumen:
        'Combina el precursor de glutatión con precursores de óxido nítrico (Nitro Boost) y extracto de cereza ácida.',
      idealPara:
        'Deportistas, personas que entrenan con frecuencia y estilos de vida de alta exigencia física.',
      beneficios: [
        'Respalda el rendimiento físico y el flujo de nutrientes durante el ejercicio.',
        'Contribuye a una mejor recuperación muscular post-entrenamiento.',
        'Mantiene el respaldo inmunológico y antioxidante celular.',
      ],
      mensajeWhatsapp:
        'Hola, quiero información y precio en Ecuador de Immunocal Sport.',
    },
    {
      id: 'optimizer-rojos-verdes',
      categoria: 'potenciador',
      nombre: 'Immunocal Optimizer',
      etiqueta: 'Rojos y Verdes • Superalimento',
      imagenPrincipal: '/imagenes/productos/optimizer-caja.webp',
      imagenSecundaria: '/imagenes/productos/optimizer-sobre.webp',
      textoAlternativo: 'Caja y sobre de Immunocal Optimizer Rojos y Verdes',
      presentacion:
        '30 sobres de 6 g c/u (180 g) • Sabor cítrico frutos del bosque',
      resumen:
        'Suplemento alimenticio a base de extracto de semillas de brócoli con una selección de más de 50 frutas y vegetales ricos en fitonutrientes.',
      idealPara:
        'Quienes desean potenciar su rutina con Immunocal y sumar antioxidantes vegetales diarios.',
      beneficios: [
        'Integra más de 50 frutas y vegetales seleccionados en cada porción.',
        'Contiene extracto de semillas de brócoli como respaldo antioxidante celular.',
        'Fácil de mezclar junto a tu sobre diario de Immunocal.',
      ],
      mensajeWhatsapp:
        'Hola, quiero información sobre Immunocal Optimizer (Rojos y Verdes) y cómo obtener el 25% de descuento por suscripción en Ecuador.',
    },
    {
      id: 'optimizer-performance',
      categoria: 'potenciador',
      nombre: 'Optimizer Performance',
      etiqueta: 'Energía Saludable • Catalizador Nrf2™',
      imagenPrincipal: '/imagenes/productos/performance-caja.webp',
      imagenSecundaria: '/imagenes/productos/performance-sobre.webp',
      textoAlternativo: 'Caja y sobres de Optimizer Performance',
      presentacion: '14 sobres prácticos',
      resumen:
        'Suplemento alimenticio en polvo con Catalizador Nrf2™ y extractos de hojas de té verde, semilla de café verde y semillas de guaraná.',
      idealPara:
        'Personas con jornadas intensas que buscan energía saludable y enfoque durante el día.',
      beneficios: [
        'Aporta energía saludable a partir de té verde, café verde y guaraná.',
        'Formulado con Catalizador Nrf2™ para complementar tu nutrición celular.',
        'Presentación práctica de 14 sobres para llevar a cualquier lugar.',
      ],
      mensajeWhatsapp:
        'Hola, quiero información sobre Optimizer Performance (14 sobres) y cómo obtener el 25% de descuento por suscripción en Ecuador.',
    },
  ],

  diagnostico: {
    titulo: '¿Cuál Immunocal se adapta mejor a ti?',
    subtitulo:
      'Responde estas 3 preguntas rápidas y te indicaremos la presentación sugerida con un mensaje listo para consultar por WhatsApp.',
    objetivos: [
      {
        id: 'defensas',
        texto: 'Respaldar mis defensas y bienestar general diario',
        productoRecomendado: 'regular',
      },
      {
        id: 'energia-madurez',
        texto: 'Mantener vitalidad, energía y envejecimiento saludable',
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
        'Todos los pedidos se gestionan y despachan directamente desde la bodega oficial de Immunotec en Ecuador. Recibes tus cajas completamente selladas de fábrica, con número de lote y fecha de caducidad vigentes.',
    },
    {
      pregunta: '¿Realizan envíos a todo el Ecuador?',
      respuesta:
        'Sí. Se coordinan envíos seguros a las 24 provincias del Ecuador (Costa, Sierra, Amazonía y Galápagos) mediante courier autorizado, con número de guía para rastrear tu paquete.',
    },
    {
      pregunta:
        '¿Cuál es la diferencia entre Immunocal Regular, Platinum y Sport?',
      respuesta:
        'Immunocal Regular es la fórmula base precursora de glutatión ideal para el bienestar diario. Immunocal Platinum añade minerales moduladores pensados especialmente para adultos mayores de 35 años. Immunocal Sport integra precursores de óxido nítrico y extracto de cereza ácida para quienes entrenan y buscan mejor recuperación física.',
    },
    {
      pregunta: '¿Cómo se prepara y consume Immunocal?',
      respuesta:
        'Se mezcla en un vaso mezclador con líquido frío o a temperatura ambiente (agua o jugo natural), nunca con líquidos calientes ni en licuadora para no dañar la proteína. Al adquirirlo te envío una guía clara de preparación.',
    },
    {
      pregunta: '¿Immunocal es un medicamento?',
      respuesta:
        'No. Immunocal es un suplemento alimenticio a base de aislado de proteína de suero de leche sin desnaturalizar. No sustituye una alimentación equilibrada ni el seguimiento o tratamiento indicado por un profesional de la salud.',
    },
    {
      pregunta:
        '¿Cómo puedo conocer los precios actuales y promociones en Ecuador?',
      respuesta:
        'Toca cualquiera de los botones de WhatsApp en esta página y te compartiré la lista de precios vigentes en Ecuador, paquetes disponibles y opciones de compra preferente sin compromiso.',
    },
  ],

  pieDePagina: {
    avisoLegalIndependiente:
      'Este sitio web pertenece a un Consultor Independiente de Immunotec en Ecuador y NO es el sitio web corporativo oficial de Immunotec Inc. Todas las marcas registradas pertenecen a sus respectivos propietarios.',
    avisoBienestar:
      'Immunocal es un suplemento alimenticio. Este producto no está destinado a diagnosticar, tratar, curar ni prevenir ninguna enfermedad. Consulte con su profesional de la salud ante cualquier duda sobre su alimentación.',
  },
};