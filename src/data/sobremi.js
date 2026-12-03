// Contenido de la pagina "Sobre mi" (sobre-mi.html).
//
// Igual que proyectos.js y educacion.js: anade '<campo>_en' para la
// version en ingles. Si falta, se muestra el texto en espanol.

export const intro = {
  texto:
    'Me llamo Rosa Alicia, aunque todo el mundo me dice Alicia. Soy ingeniera en Sistemas Computacionales con especialidad en Ciencia de Datos e Inteligencia Artificial, y lo que de verdad me engancha no es una tecnología concreta: es el momento en que algo que escribí deja de ser código y empieza a servirle a alguien.',
  texto_en:
    "My name is Rosa Alicia, though everyone calls me Alicia. I'm a Computer Systems Engineer specialized in Data Science and Artificial Intelligence, and what really hooks me isn't any particular technology: it's the moment something I wrote stops being code and starts being useful to someone.",
}

export const segundoParrafo = {
  texto:
    'Por eso he acabado trabajando en sitios bastante distintos del mapa: una tienda en línea con pasarela de pagos, un clasificador de razas de perros y gatos con redes neuronales, firmware multitarea en un microcontrolador y una consola de almacén que escribe movimientos directamente en Odoo. Parecen mundos aparte, pero en todos hay la misma pregunta: qué necesita de verdad la persona que va a usar esto, y qué sobra.',
  texto_en:
    'That is how I ended up working in very different places on the map: an online store with a payment gateway, a cat and dog breed classifier built on neural networks, multitasking firmware on a microcontroller, and a warehouse console that posts movements straight into Odoo. They look like separate worlds, but they all come down to the same question: what does the person using this actually need, and what is just noise.',
}

// Las tres areas en las que trabajo. 'icono' es el nombre de una
// tecnologia: se busca en iconosTecnologias.js.
export const areas = [
  {
    id: 1,
    icono: 'React',
    titulo: 'Desarrollo web full-stack',
    titulo_en: 'Full-stack web development',
    texto:
      'Aplicaciones completas, de la interfaz a la base de datos: catálogos, autenticación, paneles de administración y pagos. Me gusta esta parte porque se ve: alguien entra, hace clic, y la cosa responde.',
    texto_en:
      'Complete applications, from interface to database: catalogs, authentication, admin panels and payments. I like this part because you can see it: someone opens it, clicks, and the thing responds.',
  },
  {
    id: 2,
    icono: 'PyTorch',
    titulo: 'Ciencia de datos e IA',
    titulo_en: 'Data science and AI',
    texto:
      'Mi especialidad de carrera, y la que elegí porque quise. Visión por computadora sobre todo: ajustar redes preentrenadas, preparar datasets y pelearme con los resultados hasta entender por qué fallan.',
    texto_en:
      'My degree specialization, and the one I chose because I wanted to. Mostly computer vision: fine-tuning pre-trained networks, preparing datasets, and wrestling with the results until I understand why they fail.',
  },
  {
    id: 3,
    icono: 'ESP32',
    titulo: 'Sistemas embebidos',
    titulo_en: 'Embedded systems',
    texto:
      'Firmware sobre ESP32 con FreeRTOS: tareas con prioridades, mutex y colas de comandos. Aquí el error no es un mensaje en la consola, es un LED que no enciende. Eso me divierte.',
    texto_en:
      'ESP32 firmware with FreeRTOS: prioritized tasks, mutexes and command queues. Here a bug is not a console message, it is an LED that stays off. I enjoy that.',
  },
]

export const camino = [
  {
    id: 1,
    periodo: '2019 — 2021',
    titulo: 'Empecé por el oficio',
    titulo_en: 'I started with the craft',
    texto:
      'Entré a Técnico en Programación en el CBTIS 246 sin tener del todo claro a qué iba. Salí sabiendo escribir código, todavía sin saber muy bien para qué servía todo aquello.',
    texto_en:
      'I started the Programming Technician track at CBTIS 246 without being entirely sure what I was getting into. I came out able to write code, still not quite sure what it was all for.',
  },
  {
    id: 2,
    periodo: '2021 — 2026',
    titulo: 'Y después por la ingeniería',
    titulo_en: 'And then with the engineering',
    texto:
      'Cinco años de Ingeniería en Sistemas Computacionales en el Instituto Tecnológico José Mario Molina Pasquel y Henríquez. La especialidad en Ciencia de Datos e Inteligencia Artificial la elegí yo, y fue donde por fin le encontré el sentido.',
    texto_en:
      'Five years of Computer Systems Engineering at Instituto Tecnológico José Mario Molina Pasquel y Henríquez. The Data Science and Artificial Intelligence specialization was my own choice, and it is where it finally clicked.',
  },
  {
    id: 3,
    periodo: '2026 —',
    titulo: 'Ahora, con un pie en cada lado',
    titulo_en: 'Now, with a foot on each side',
    texto:
      'Project management en Cables y Tecnología (CABYTEC), además de Certified IPC Trainer en la norma J-STD-001 de ensambles electrónicos soldados. Una pata en el software y otra en el hardware: resultó ser un sitio cómodo para estar.',
    texto_en:
      'Project management at Cables y Tecnología (CABYTEC), plus Certified IPC Trainer in the J-STD-001 standard for soldered electronic assemblies. One foot in software and the other in hardware: it turned out to be a comfortable place to stand.',
  },
]

export const herramientas = [
  {
    id: 1,
    grupo: 'Lenguajes',
    grupo_en: 'Languages',
    lista: ['Python', 'JavaScript', 'TypeScript', 'PHP', 'C++', 'SQL'],
  },
  {
    id: 2,
    grupo: 'Web',
    grupo_en: 'Web',
    lista: ['React', 'Vite', 'Node', 'Express', 'HTML', 'CSS', 'Tailwind'],
  },
  {
    id: 3,
    grupo: 'Datos e IA',
    grupo_en: 'Data and AI',
    lista: ['PyTorch', 'Torchvision', 'Colab'],
  },
  {
    id: 4,
    grupo: 'Otros',
    grupo_en: 'Other',
    lista: ['MySQL', 'Odoo', 'ESP32', 'FreeRTOS', 'Arduino', 'Git', 'JWT'],
  },
]

// Fuera del codigo. Esta seccion SOLO aparece en la pagina si la lista
// tiene al menos un elemento: mientras este vacia, no se renderiza nada.
//
// Cada elemento es una tarjeta corta. 'icono' es opcional y se busca
// igual que en areas (iconosTecnologias.js); si no pones icono, la
// tarjeta sale sin icono.
//
// Ejemplo de como se llena:
//
//   {
//     id: 1,
//     titulo: 'Lo que me saca de la pantalla',
//     texto: 'Dos o tres lineas, en tus palabras.',
//   },
export const personal = []
