import { createContext, useContext } from 'react'

// Todos los textos de interfaz, en los dos idiomas.
// El contenido de proyectos.js y educacion.js se traduce aparte: ver tr().
export const textos = {
  es: {
    // Sidebar
    bioInicio: 'Soy ',
    bioResto:
      ', desarrolladora frontend. Construyo experiencias web rápidas y accesibles.',
    navInicio: 'Inicio',
    navProyectos: 'Experiencia',
    navEducacion: 'Educación',
    navContacto: 'Contacto',
    cvEnlace: 'Curriculum vitae',
    abrirMenu: 'Abrir menú',
    cerrarMenu: 'Cerrar menú',
    cambiarIdioma: 'Switch to English',

    // Hero
    saludo: '¡Hola!',
    meLlamo: 'me llamo',
    lema: 'Convierto ideas en interfaces.',
    descripcion:
      'Ingeniera en Sistemas Computacionales con especialidad en Ciencia de Datos e Inteligencia Artificial. Project management en Cables y Tecnología (CABYTEC) desde enero de 2026.',
    ctaContacto: 'Contáctame',
    ctaProyectos: 'Ver experiencia →',
    fotoAlt: 'Alicia Martínez sosteniendo su título de Ingeniería en Sistemas Computacionales',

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
      ', a frontend developer. I build fast, accessible web experiences.',
    navInicio: 'Home',
    navProyectos: 'Experience',
    navEducacion: 'Education',
    navContacto: 'Contact',
    cvEnlace: 'Résumé',
    abrirMenu: 'Open menu',
    cerrarMenu: 'Close menu',
    cambiarIdioma: 'Cambiar a español',

    // Hero
    saludo: 'Hi!',
    meLlamo: "my name is",
    lema: 'I turn ideas into interfaces.',
    descripcion:
      'Computer Systems Engineer specialized in Data Science and Artificial Intelligence. Project management at Cables y Tecnología (CABYTEC) since January 2026.',
    ctaContacto: 'Get in touch',
    ctaProyectos: 'View experience →',
    fotoAlt: 'Alicia Martínez holding her Computer Systems Engineering degree',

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
