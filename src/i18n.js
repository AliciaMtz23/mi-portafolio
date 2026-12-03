import { createContext, useContext } from 'react'

// Todos los textos de interfaz, en los dos idiomas.
// El contenido de proyectos.js y educacion.js se traduce aparte: ver tr().
export const textos = {
  es: {
    // Sidebar
    bioInicio: 'Soy ',
    bioResto:
      ', ingeniera en sistemas. Construyo software de principio a fin y coordino los proyectos que lo rodean.',
    navInicio: 'Inicio',
    navProyectos: 'Experiencia',
    navSobreMi: 'Sobre mí',
    navEducacion: 'Educación',
    navContacto: 'Contacto',
    cvEnlace: 'Curriculum vitae',
    abrirMenu: 'Abrir menú',
    cerrarMenu: 'Cerrar menú',
    cambiarIdioma: 'Switch to English',

    // Hero
    saludo: '¡Hola!',
    meLlamo: 'me llamo',
    lema: 'Del dato al producto terminado.',
    descripcion:
      'Ingeniera en Sistemas Computacionales con especialidad en Ciencia de Datos e Inteligencia Artificial. Desarrollo web full-stack, modelos de visión por computadora y sistemas embebidos. Desde enero de 2026 llevo project management en Cables y Tecnología (CABYTEC).',
    ctaContacto: 'Contáctame',
    ctaSobreMi: 'Sobre mí →',
    fotoAlt: 'Alicia Martínez sosteniendo su título de Ingeniería en Sistemas Computacionales',

    // Sobre mi (pagina aparte: sobre-mi.html)
    sobreMiTitulo: 'Sobre mí',
    sobreMiAreas: 'A qué me dedico',
    sobreMiCamino: 'Mi camino',
    sobreMiPersonal: 'Fuera del código',
    sobreMiHerramientas: 'Con qué trabajo',
    sobreMiCierreTitulo: '¿Trabajamos juntos?',
    sobreMiCierreTexto:
      'Estoy abierta a proyectos y a propuestas de trabajo. Escríbeme y te contesto.',
    sobreMiVerTrabajo: 'Ver lo que he hecho →',

    // Proyectos — en pantalla se titula "Experiencia" (decidido el 2026-11-24).
    // Las claves y los archivos conservan el nombre 'proyectos'.
    proyectosTitulo: 'Experiencia',
    proyectosIntro: 'Cosas que he construido a lo largo del tiempo.',

    // Educacion
    educacionTitulo: 'Educación',
    educacionIntro: 'Mi formación y certificaciones.',
    verCredencial: 'Ver credencial',
    cvTitulo: 'Curriculum vitae',
    cvSubtitulo: 'Consúltalo en línea o descárgalo en PDF.',
    cvVer: 'Ver CV',
    cvDescargar: 'Descargar',

    // Contacto
    contactoTitulo: 'Contáctame',
    contactoIntro: '¿Tienes un proyecto en mente? Encuéntrame en mis redes.',
  },

  en: {
    // Sidebar
    bioInicio: "I'm ",
    bioResto:
      ', a systems engineer. I build software end to end and coordinate the projects around it.',
    navInicio: 'Home',
    navProyectos: 'Experience',
    navSobreMi: 'About me',
    navEducacion: 'Education',
    navContacto: 'Contact',
    cvEnlace: 'Résumé',
    abrirMenu: 'Open menu',
    cerrarMenu: 'Close menu',
    cambiarIdioma: 'Cambiar a español',

    // Hero
    saludo: 'Hi!',
    meLlamo: "my name is",
    lema: 'From raw data to finished product.',
    descripcion:
      'Computer Systems Engineer specialized in Data Science and Artificial Intelligence. Full-stack web development, computer vision models and embedded systems. Since January 2026 I handle project management at Cables y Tecnología (CABYTEC).',
    ctaContacto: 'Get in touch',
    ctaSobreMi: 'About me →',
    fotoAlt: 'Alicia Martínez holding her Computer Systems Engineering degree',

    // Sobre mi (pagina aparte: sobre-mi.html)
    sobreMiTitulo: 'About me',
    sobreMiAreas: 'What I do',
    sobreMiCamino: 'How I got here',
    sobreMiPersonal: 'Outside the code',
    sobreMiHerramientas: 'What I work with',
    sobreMiCierreTitulo: 'Want to work together?',
    sobreMiCierreTexto:
      "I'm open to projects and job offers. Drop me a line and I'll get back to you.",
    sobreMiVerTrabajo: 'See what I have built →',

    // Proyectos — se titula "Experience" en pantalla
    proyectosTitulo: 'Experience',
    proyectosIntro: "Things I've built over the years.",

    // Educacion
    educacionTitulo: 'Education',
    educacionIntro: 'My education and certifications.',
    verCredencial: 'View credential',
    cvTitulo: 'Résumé',
    cvSubtitulo: 'Read it online or download the PDF.',
    cvVer: 'View CV',
    cvDescargar: 'Download',

    // Contacto
    contactoTitulo: 'Get in touch',
    contactoIntro: 'Got a project in mind? Find me on these channels.',
  },
}

export const IdiomaContexto = createContext(null)

export function useIdioma() {
  const ctx = useContext(IdiomaContexto)
  if (!ctx) throw new Error('useIdioma debe usarse dentro de <IdiomaProvider>')
  return ctx
}

// Traduce un campo de los archivos de datos. Busca '<campo>_en' cuando el
// idioma es ingles y, si no existe, cae al texto en espanol. Asi puedes ir
// traduciendo proyectos y educacion poco a poco sin romper nada.
export function tr(obj, campo, idioma) {
  if (idioma === 'en' && obj[`${campo}_en`]) return obj[`${campo}_en`]
  return obj[campo]
}
