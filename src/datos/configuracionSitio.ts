// Interfaces en TypeScript estricto (100% en español)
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
  telefonoWhatsapp: string; // Formato Ecuador sin "+": 5939XXXXXXXX
  telefonoLlamadas: string; // Teléfono visible para llamadas directas (enlace tel:)
  mensajeGeneralWhatsapp: string;
  enlaceTiendaOficial: string; // Opcional: dejar vacío "" si solo usarás WhatsApp
  descripcionCorta: string;
  garantias: string[];
  testimonio: TestimonioAsesor;
}

export interface RespaldoEcuador {
  referenciaDespacho: string;
  garantiaDevolucion: string;
  notaArcsa: string;
  registroArcsa?: string;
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
  casoReal: string;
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
    ciudadBase: 'Quevedo, Los Ríos — Envíos a las 24 provincias de Ecuador',
    fotoAsesor: '/imagenes/asesor.webp',
    telefonoWhatsapp: '593984142356', // Formato internacional sin "+": 593 + 9 dígitos
    telefonoLlamadas: '+593 98 414 2356',
    mensajeGeneralWhatsapp:
      'Hola, quiero recibir asesoría gratuita sobre Immunocal en Ecuador.',
    enlaceTiendaOficial: 'https://www.immunotec.com/es-EC/edissonteran/products',
    descripcionCorta:
      'Soy Eddison Terán y te atiendo directamente desde Quevedo, Los Ríos, coordinando envíos seguros a las 24 provincias del Ecuador. Llevo [EDITAR: años de experiencia] asesorando a personas y familias sobre cómo incorporar Immunocal en su día a día. [EDITAR: historia personal breve]. Mi compromiso es ayudarte a elegir la presentación adecuada, explicarte la preparación correcta en frío para cuidar la proteína y gestionar tu pedido directo desde los centros de distribución oficiales de Immunotec en Ecuador.',
    garantias: [
      'Producto 100% original, sellado de fábrica y con lote vigente.',
      'Despacho directo desde los centros de distribución oficiales de Immunotec en Ecuador.',
      'Envíos seguros con número de guía a las 24 provincias (Costa, Sierra, Amazonía y Galápagos).',
      'Asesoría personalizada gratuita sobre preparación en frío y consumo diario.',
    ],
    testimonio: {
      nombre: '[EDITAR CON TESTIMONIO REAL: Nombre del cliente]',
      ciudad: '[EDITAR: Ciudad, Ecuador]',
      cita: '[EDITAR CON TESTIMONIO REAL: Ejemplo — "Recibí mis cajas selladas en 48 horas y Eddison me explicó paso a paso cómo mezclar Immunocal en frío para aprovechar cada sobre."]',
    },
  },

  respaldoEcuador: {
    referenciaDespacho:
      'Todos los pedidos se despachan sellados desde los centros de distribución oficiales de Immunotec en Ecuador ([EDITAR: referencia o ciudad de bodega/despacho]), con entrega por courier autorizado a las 24 provincias.',
    garantiaDevolucion:
      'Tu pedido cuenta con la garantía de satisfacción y política de devolución oficial de Immunotec en Ecuador ([EDITAR: plazo vigente en días]) para compras realizadas por canales autorizados.',
    notaArcsa:
      'Producto comercializado legalmente en Ecuador con Notificación Sanitaria vigente ante la ARCSA (Agencia Nacional de Regulación, Control y Vigilancia Sanitaria).',
    registroArcsa: '[EDITAR: código de Notificación Sanitaria ARCSA del envase]',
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
      'Apoya tus defensas y tu energía todos los días con Immunocal',
    subtitulo:
      'Proteína de suero sin desnaturalizar (9 g por sobre de 10 g) que ayuda a tu cuerpo a producir glutatión. Recibe orientación gratuita y despacho desde los centros oficiales de Immunotec en Ecuador a las 24 provincias.',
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
    titulo: 'El estrés cotidiano reduce tus niveles de glutatión',
    subtitulo:
      'El ritmo diario, el desgaste físico y el paso de los años disminuyen de forma natural la cantidad de glutatión que producen tus células.',
    tarjetas: [
      {
        titulo: 'Desgaste y cansancio acumulado',
        descripcion:
          'Jornadas largas, poco descanso y estrés diario te quitan energía y dificultan mantener un buen ritmo durante la semana.',
      },
      {
        titulo: 'Defensas expuestas todos los días',
        descripcion:
          'Tu sistema inmunológico necesita proteína y nutrientes clave de forma constante para responder bien frente al desgaste cotidiano.',
      },
      {
        titulo: 'Cambios a partir de los 35–40 años',
        descripcion:
          'Con el paso de los años baja la producción natural de glutatión y se vuelve más importante cuidar la fuerza, la energía y la masa muscular.',
      },
      {
        titulo: 'Recuperación física exigente',
        descripcion:
          'Si entrenas o tienes un trabajo físicamente demandante, tu cuerpo necesita proteína de calidad para recuperarse entre sesiones.',
      },
    ],
  },

  ciencia: {
    etiqueta: 'Investigación originada en la Universidad McGill',
    titulo: 'Ciencia aplicada a tu alimentación diaria',
    descripcion:
      'Formulado con ingredientes estudiados en publicaciones médicas como el PDR y el CPS. A partir de las investigaciones iniciadas en la Universidad McGill (Montreal, Canadá) por el Dr. Gustavo Bounous, cada sobre de 10 g aporta 9 g de proteína de suero sin desnaturalizar con cisteína enlazada para que tu cuerpo produzca glutatión.',
    puntos: [
      {
        cifra: 'McGill',
        etiqueta: 'Origen en investigación universitaria',
        detalle:
          'Fórmula derivada de los estudios iniciados en la Universidad McGill (Montreal, Canadá) por el Dr. Gustavo Bounous sobre proteína de suero sin desnaturalizar.',
      },
      {
        cifra: 'PDR y CPS',
        etiqueta: 'Presencia en referencias médicas',
        detalle:
          'Formulado con ingredientes estudiados en publicaciones médicas como el Physicians’ Desk Reference (PDR) de EE. UU. y el CPS de Canadá.',
      },
      {
        cifra: '9 g / 10 g',
        etiqueta: 'Proteína sin desnaturalizar por sobre',
        detalle:
          'Cada sobre de 10 g entrega 9 g de proteína de suero rica en cisteína enlazada, sin estimulantes artificiales, pensada para uso diario.',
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
        'La opción práctica para empezar cada mañana: 9 g de proteína de suero sin desnaturalizar por sobre de 10 g, fácil de mezclar en frío para apoyar tus defensas todos los días.',
      casoReal:
        'Ana, 42 años, mezcla un sobre en su vaso mezclador con agua fría antes de salir al trabajo porque busca apoyar sus defensas y sostener su energía durante jornadas largas sin estimulantes.',
      beneficios: [
        'Aporta 9 g de proteína de suero sin desnaturalizar por sobre de 10 g.',
        'Entrega cisteína enlazada para que tu cuerpo produzca glutatión de forma natural.',
        'Fácil de sumar al desayuno diario en jóvenes y adultos.',
      ],
      mensajeWhatsapp:
        'Hola, quiero información y precio en Ecuador de Immunocal Regular (Caja Azul).',
    },
    {
      id: 'platinum',
      categoria: 'principal',
      nombre: 'Immunocal Platinum',
      etiqueta: 'Para quienes quieren sentirse con más energía',
      imagenPrincipal: '/imagenes/productos/platinum-caja.webp',
      imagenSecundaria: '/imagenes/productos/platinum-sobre.webp',
      textoAlternativo:
        'Caja y sobre de Immunocal Platinum con minerales moduladores',
      resumen:
        'Para mantener tu vitalidad después de los 35: suma minerales moduladores (CMP y RMF) a la proteína de suero sin desnaturalizar para acompañar tu ritmo diario con mayor respaldo.',
      casoReal:
        'Carlos, 54 años, cambió a Platinum cuando notó que le costaba más sostener el ritmo entre semana; valora que combine proteína precursora de glutatión con minerales pensados para su edad.',
      beneficios: [
        'Conserva la proteína de suero sin desnaturalizar como base precursora de glutatión.',
        'Incorpora minerales moduladores (CMP y RMF) orientados al equilibrio ácido-base.',
        'Pensado para mantener tu vitalidad, fuerza y cuidado óseo después de los 35 años.',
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
        'Fórmula directa para entrenamientos exigentes: une la proteína precursora de glutatión con precursores de óxido nítrico (Nitro Boost) y extracto de cereza ácida para responder mejor antes y después de entrenar.',
      casoReal:
        'Mateo, 29 años, entrena cinco días a la semana y toma Sport en su rutina para sostener el rendimiento y llegar con menos fatiga muscular a la siguiente sesión.',
      beneficios: [
        'Integra precursores de óxido nítrico (Nitro Boost) para apoyar el flujo de nutrientes al entrenar.',
        'Incluye extracto de cereza ácida orientado a la recuperación muscular post-ejercicio.',
        'Mantiene el apoyo a tus defensas y la proteína de suero sin desnaturalizar.',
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
        'El complemento vegetal para tu sobre diario de Immunocal: combina extracto de semillas de brócoli con más de 50 frutas y vegetales en un sabor cítrico fácil de tomar.',
      casoReal:
        'Lucía, 38 años, añade un sobre de Rojos y Verdes junto a su Immunocal de la mañana porque sus horarios no siempre le permiten comer suficientes frutas y vegetales frescos.',
      beneficios: [
        'Suma fitonutrientes de más de 50 frutas y vegetales seleccionados en cada sobre.',
        'Incluye extracto de semillas de brócoli como complemento antioxidante diario.',
        'Se mezcla directo con tu sobre de Immunocal y mejora el sabor de la toma matutina.',
      ],
      mensajeWhatsapp:
        'Hola, quiero información sobre Immunocal Optimizer (Rojos y Verdes) en Ecuador.',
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
        'Pensado para complementar tu rutina en días largos de trabajo o estudio: combina Catalizador Nrf2™ con extractos de té verde, semilla de café verde y guaraná en sobres listos para llevar.',
      casoReal:
        'Diego, 34 años, lleva un sobre en su mochila para media tarde cuando tiene entregas o viajes largos y quiere mantener enfoque sin depender de bebidas energizantes con exceso de azúcar.',
      beneficios: [
        'Aporta energía sostenida a partir de té verde, semilla de café verde y guaraná.',
        'Incluye Catalizador Nrf2™ para complementar tu toma diaria de Immunocal.',
        'Formato de 14 sobres individuales práctico para oficina, viaje o gimnasio.',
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
        texto: 'Para mantener tu vitalidad después de los 35',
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
        'Todos los pedidos se gestionan y despachan directamente desde los centros de distribución oficiales de Immunotec en Ecuador. Recibes tus cajas completamente selladas de fábrica, con número de lote, fecha de caducidad vigentes y Notificación Sanitaria ARCSA.',
    },
    {
      pregunta: '¿Realizan envíos a todo el Ecuador?',
      respuesta:
        'Sí. Los pedidos salen directamente desde los centros de distribución oficiales de Immunotec en Ecuador hacia las 24 provincias (Costa, Sierra, Amazonía y Galápagos) mediante courier autorizado, con número de guía para rastrear tu paquete.',
    },
    {
      pregunta:
        '¿Cuál es la diferencia entre Immunocal Regular, Platinum y Sport?',
      respuesta:
        'Immunocal Regular es la fórmula clásica de 9 g de proteína sin desnaturalizar por sobre de 10 g para apoyar tus defensas cada día. Immunocal Platinum añade minerales moduladores (CMP y RMF) para mantener tu vitalidad después de los 35. Immunocal Sport integra precursores de óxido nítrico (Nitro Boost) y extracto de cereza ácida para quienes entrenan y buscan mejor recuperación física.',
    },
    {
      pregunta: '¿Cómo se prepara y consume Immunocal?',
      respuesta:
        'Se mezcla en un vaso mezclador con líquido frío o a temperatura ambiente (agua o jugo natural), nunca con líquidos calientes ni en licuadora para no desnaturalizar la proteína. Al adquirirlo te envío una guía clara de preparación.',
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
      'Immunocal es un suplemento alimenticio con Notificación Sanitaria ARCSA en Ecuador. Este producto no está destinado a diagnosticar, tratar, curar ni prevenir ninguna enfermedad. Consulte con su profesional de la salud ante cualquier duda sobre su alimentación.',
  },
};
