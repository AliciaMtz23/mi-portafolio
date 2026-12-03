// Contenido de la pagina "Sobre mi" (sobre-mi.html).
//
// Igual que proyectos.js y educacion.js: anade '<campo>_en' para la
// version en ingles. Si falta, se muestra el texto en espanol.

export const intro = {
  texto:
    'Soy ingeniera en Sistemas Computacionales por el Tecnológico Nacional de México, con especialidad en Ciencia de Datos e Inteligencia Artificial. Me interesa el tramo completo: entender el problema, construir la solución y dejarla funcionando en manos de quien la va a usar.',
  texto_en:
    "I'm a Computer Systems Engineer from Tecnológico Nacional de México, specialized in Data Science and Artificial Intelligence. What interests me is the whole stretch: understanding the problem, building the solution and leaving it working in the hands of whoever will use it.",
}

export const segundoParrafo = {
  texto:
    'Eso me ha llevado a trabajar en sitios muy distintos del mapa: una tienda en línea con pasarela de pagos, un clasificador de imágenes con redes neuronales y firmware multitarea corriendo en un microcontrolador. Son dominios diferentes, pero el método es el mismo.',
  texto_en:
    'That has taken me to very different places on the map: an online store with a payment gateway, an image classifier built on neural networks, and multitasking firmware running on a microcontroller. Different domains, same method.',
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
      'Aplicaciones completas, de la interfaz a la base de datos: catálogos, autenticación, paneles de administración y pasarelas de pago. React y Node, o PHP y MySQL según lo que pida el proyecto.',
    texto_en:
      'Complete applications, from interface to database: catalogs, authentication, admin panels and payment gateways. React and Node, or PHP and MySQL depending on what the project calls for.',
  },
  {
    id: 2,
    icono: 'PyTorch',
    titulo: 'Ciencia de datos e IA',
    titulo_en: 'Data science and AI',
    texto:
      'Mi especialidad de carrera. Trabajo con visión por computadora: ajuste de redes preentrenadas, preparación de datasets y evaluación de resultados en Python con PyTorch.',
    texto_en:
      'My degree specialization. I work on computer vision: fine-tuning pre-trained networks, preparing datasets and evaluating results in Python with PyTorch.',
  },
  {
    id: 3,
    icono: 'ESP32',
    titulo: 'Sistemas embebidos',
    titulo_en: 'Embedded systems',
    texto:
      'Firmware sobre ESP32 con FreeRTOS: multitarea con prioridades, sincronización con mutex y colas de comandos. Software que tiene que responder en tiempo real y con memoria contada.',
    texto_en:
      'ESP32 firmware with FreeRTOS: prioritized multitasking, mutex synchronization and command queues. Software that has to respond in real time with counted memory.',
  },
]

export const camino = [
  {
    id: 1,
    periodo: '2019 — 2021',
    titulo: 'Empecé por el oficio',
    titulo_en: 'I started with the craft',
    texto:
      'Técnico en Programación en el CBTIS 246, orientado a programación orientada a objetos. Ahí aprendí a escribir código antes de saber por qué.',
    texto_en:
      'Programming Technician at CBTIS 246, focused on object-oriented programming. That is where I learned to write code before I knew why.',
  },
  {
    id: 2,
    periodo: '2021 — 2026',
    titulo: 'Y después por la ingeniería',
    titulo_en: 'And then with the engineering',
    texto:
      'Ingeniería en Sistemas Computacionales en el Instituto Tecnológico José Mario Molina Pasquel y Henríquez, con especialidad en Ciencia de Datos e Inteligencia Artificial.',
    texto_en:
      'Computer Systems Engineering at Instituto Tecnológico José Mario Molina Pasquel y Henríquez, specializing in Data Science and Artificial Intelligence.',
  },
  {
    id: 3,
    periodo: '2026 —',
    titulo: 'Ahora, coordinando',
    titulo_en: 'Now, coordinating',
    texto:
      'Project management en Cables y Tecnología (CABYTEC). Además soy Certified IPC Trainer en la norma J-STD-001, de ensambles electrónicos soldados: una pata en el software y otra en el hardware.',
    texto_en:
      'Project management at Cables y Tecnología (CABYTEC). I am also a Certified IPC Trainer in the J-STD-001 standard for soldered electronic assemblies: one foot in software and the other in hardware.',
  },
]

export const herramientas = [
  {
    id: 1,
    grupo: 'Lenguajes',
    grupo_en: 'Languages',
    lista: ['Python', 'JavaScript', 'PHP', 'C++', 'SQL'],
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
    lista: ['MySQL', 'ESP32', 'FreeRTOS', 'Arduino', 'Git', 'JWT'],
  },
]
