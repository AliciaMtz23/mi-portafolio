// Cada objeto es una fila de la seccion Proyectos.
//
//   id           numero unico, no se muestra (solo lo usa React)
//   anio         opcional; si lo borras, la fila no muestra la columna del ano
//   titulo       nombre del proyecto; enlaza a github (o a demo si no hay github)
//   descripcion  1 linea, breve: que hace y para quien
//   tecnologias  opcional; array de strings, se muestran en rosa separadas por ·
//   github       opcional; URL del repo
//   demo         opcional; URL del sitio en vivo
//
// Para la version en ingles, anade '<campo>_en' al mismo objeto, p.ej.
// titulo_en o descripcion_en. Si falta, se muestra el texto en espanol.
//
// Los campos opcionales vacios ('' o []) simplemente no se renderizan.
// El orden del array es el orden en pantalla: deja arriba lo mas reciente.

export const proyectos = [
  {
    id: 5,
    anio: 2026,
    titulo: 'Almacén — Control de inventario con Odoo',
    titulo_en: 'Warehouse — Odoo inventory control',
    descripcion:
      'Consola para tablet que registra los retiros de almacén directamente en Odoo vía JSON-RPC: transferencias pendientes por tipo de operación, consulta de existencias por lote, firma en pantalla y acceso con PIN cifrado.',
    descripcion_en:
      'Tablet console that posts warehouse withdrawals straight into Odoo over JSON-RPC: pending transfers by operation type, stock lookup by lot, on-screen signature and encrypted PIN access.',
    tecnologias: ['React', 'TypeScript', 'Vite', 'Tailwind', 'Express', 'Odoo'],
    github: 'https://github.com/AliciaMtz23/Control_de_inventario',
    demo: '',
  },
  {
    id: 1,
    anio: 2025,
    titulo: 'Pet Classification with ResNet-18',
    descripcion:
      'Clasifica imágenes en 37 razas de perros y gatos con una ResNet-18 preentrenada y ajustada sobre el dataset Oxford-IIIT Pet.',
    descripcion_en:
      'Classifies images into 37 cat and dog breeds using a pre-trained ResNet-18 fine-tuned on the Oxford-IIIT Pet dataset.',
    tecnologias: ['Python', 'PyTorch', 'Torchvision', 'Colab'],
    github: 'https://github.com/AliciaMtz23/resnet18-pet-classification',
    demo: '',
  },
  {
    id: 2,
    anio: 2026,
    titulo: 'KOAH WH — Tienda de arneses de seguridad',
    titulo_en: 'KOAH WH — Safety harness store',
    descripcion:
      'Tienda en línea full-stack con catálogo, carrito, autenticación, pasarela de pagos y panel de administración.',
    descripcion_en:
      'Full-stack online store with product catalog, cart, authentication, payment gateway and admin panel.',
    tecnologias: ['React', 'Vite', 'Node', 'Express', 'MySQL', 'JWT'],
    github: 'https://github.com/AliciaMtz23/KOAH-WH',
    demo: 'https://clg-eight.vercel.app',
  },
  {
    id: 3,
    anio: 2026,
    titulo: 'LDR Cars — Sistema de renta de vehículos',
    titulo_en: 'LDR Cars — Vehicle rental system',
    descripcion:
      'Plataforma web de renta de coches con catálogo dinámico, registro de usuarios, reservas, selección de ubicaciones de entrega y panel de administración.',
    descripcion_en:
      'Car rental web platform with a dynamic catalog, user registration, bookings, pickup location selection and an admin panel.',
    tecnologias: ['PHP', 'MySQL', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/AliciaMtz23/LDR-Cars',
    demo: '',
  },
  {
    id: 4,
    anio: 2025,
    titulo: 'Control de LEDs con ESP32 y FreeRTOS',
    titulo_en: 'LED control with ESP32 and FreeRTOS',
    descripcion:
      'Firmware multitarea que controla cinco LEDs desde un servidor web embebido: prioridades de tareas, sincronización con mutex, cola de comandos y modo RGB animado.',
    descripcion_en:
      'Multitasking firmware driving five LEDs from an embedded web server: task priorities, mutex synchronization, a command queue and an animated RGB mode.',
    tecnologias: ['C++', 'ESP32', 'FreeRTOS', 'Arduino'],
    github: 'https://github.com/AliciaMtz23/Control-de-LEDs-con-ESP32-y-FreeRTOS',
    demo: '',
  },
]
