export const CATEGORIAS = [
  'Todo',
  'Calculadoras',
  'Tablets',
  'Celulares',
  'Accesorios'
];

export const PRODUCTOS_INICIALES = [
  {
    id: 1,
    sku: 'CAS-991-ES',
    nombre: 'Casio fx-991ES PLUS 2nd Edition',
    categoria: 'Calculadoras',
    precio: 48000,
    precioTransferencia: 44500,
    stock: true,
    destacado: true,
    resumen: '417 funciones · Original en caja · Ideal facultad y exactas',
    descripcion: 'Calculadora científica original de segunda edición con pantalla natural V.P.A.M. Resuelve matrices, integrales, derivadas, ecuaciones y números complejos.',
    specs: [
      '417 funciones científicas',
      'Alimentación dual (solar + pila)',
      'Apta para parciales y finales',
      'Incluye tapa rígida y manual'
    ],
    imagen: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    sku: 'XIA-RP2-128',
    nombre: 'Redmi Pad 2 (128GB)',
    categoria: 'Tablets',
    precio: 345000,
    precioTransferencia: 325000,
    stock: true,
    destacado: true,
    resumen: 'Pantalla amplia · Ideal apuntes y PDFs · Nueva en caja',
    descripcion: 'Excelente fluidez para tomar apuntes, leer bibliografía pesada, usar Obsidian o Freenotes y mirar clases sin lag.',
    specs: [
      '128GB almacenamiento interno',
      'Batería de larga duración',
      'Compatible con Redmi Smart Pen',
      'Sellada de fábrica'
    ],
    imagen: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    sku: 'LEN-ITAB-128',
    nombre: 'Lenovo Idea Tab',
    categoria: 'Tablets',
    precio: 320000,
    precioTransferencia: 300000,
    stock: true,
    destacado: false,
    resumen: 'Gran pantalla · Multitarea · Estudio y trabajo',
    descripcion: 'Tablet equilibrada para quienes buscan una pantalla cómoda para dividir apps, leer apuntes y trabajar desde cualquier lugar.',
    specs: [
      '128GB almacenamiento',
      'Diseño liviano para mochila',
      'Audio estéreo nítido',
      'Garantía por escrito'
    ],
    imagen: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 4,
    sku: 'XIA-PEN-01',
    nombre: 'Redmi Smart Pen',
    categoria: 'Accesorios',
    precio: 79000,
    precioTransferencia: 74000,
    stock: true,
    destacado: false,
    resumen: 'Baja latencia · Sensibilidad a la presión · Original',
    descripcion: 'Lápiz óptico ideal para escribir fórmulas, subrayar PDFs y dibujar diagramas con trazo preciso y natural.',
    specs: [
      'Baja latencia de escritura',
      'Botones de acceso rápido',
      'Carga rápida por USB-C',
      'Punta de repuesto incluida'
    ],
    imagen: 'https://images.unsplash.com/photo-1585792180666-f7347c490ee2?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 5,
    sku: 'CEL-PRO-256',
    nombre: 'Smartphone Gama Media 5G (256GB)',
    categoria: 'Celulares',
    precio: 490000,
    precioTransferencia: 465000,
    stock: false,
    destacado: false,
    resumen: '256GB · Carga rápida · Consultar colores disponibles',
    descripcion: 'Equipos nuevos en caja sellada, libres de fábrica para cualquier compañía. Consultanos modelos en stock esta semana.',
    specs: [
      '256GB / 8GB RAM',
      'Pantalla AMOLED 120Hz',
      'Liberado de fábrica',
      'Entrega inmediata a coordinar'
    ],
    imagen: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80'
  }
];

export const FAQS = [
  {
    q: '¿Los productos son nuevos y originales?',
    a: 'Sí, todos los equipos, tablets, lápices y calculadoras son 100% originales y se entregan nuevos en su caja.'
  },
  {
    q: '¿Dónde y cómo se entrega?',
    a: 'Coordinamos entregas en el día en puntos de encuentro en CABA, facultades y universidades, retiro a convenir o envíos por mensajería.'
  },
  {
    q: '¿Qué medios de pago aceptan?',
    a: 'Aceptamos efectivo, transferencia bancaria (con precio promocional) y otras opciones a coordinar por WhatsApp.'
  },
  {
    q: '¿No sabés qué modelo elegir para tu carrera?',
    a: 'Escribinos por WhatsApp contando qué estudiás o para qué la necesitás y te asesoramos sin compromiso.'
  }
];

export const RESENAS_INICIALES = [
  {
    id: 1,
    cliente: 'Lucas M.',
    zona: 'CABA',
    producto: 'Casio fx-991ES PLUS 2nd Edition',
    estrellas: 5,
    comentario: 'Coordinamos en la puerta de la facu entre clases. Original en caja, me salvó para el parcial.',
    foto: 'https://images.unsplash.com/photo-1587145820266-a5951ee6f620?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 2,
    cliente: 'Valentina R.',
    zona: 'Caballito, CABA',
    producto: 'Redmi Pad 2 + Smart Pen',
    estrellas: 5,
    comentario: 'La uso todos los días para tomar apuntes y leer PDFs. Me asesoraron re bien antes de comprar y la entrega fue en el día.',
    foto: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 3,
    cliente: 'Tomás G.',
    zona: 'Flores, CABA',
    producto: 'Lenovo Idea Tab',
    estrellas: 5,
    comentario: 'Excelente precio pagando por transferencia. Vino sellada y con todo impecable.',
    foto: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=600&q=80'
  }
];