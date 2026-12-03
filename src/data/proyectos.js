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
    anio: 2025,
    titulo: 'Nombre del proyecto',
    descripcion: 'Descripcion breve: que hace y para quien.',
    tecnologias: ['JavaScript'],
    github: '',
    demo: '',
  },
  {
    id: 4,
    anio: 2025,
    titulo: 'Nombre del proyecto',
    descripcion: 'Descripcion breve: que hace y para quien.',
    tecnologias: ['HTML', 'CSS'],
    github: '',
    demo: '',
  },
  {
    id: 5,
    anio: 2024,
    titulo: 'Nombre del proyecto',
    descripcion: 'Descripcion breve: que hace y para quien.',
    tecnologias: ['JavaScript', 'API'],
    github: '',
    demo: '',
  },
]
