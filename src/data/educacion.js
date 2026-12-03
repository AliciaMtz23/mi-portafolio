import { recurso } from '../rutas'

// Cada objeto es una tarjeta de la seccion Educacion.
//
//   id           numero unico, no se muestra (solo lo usa React como key)
//   periodo      texto libre: '2021 — 2026', '2025', 'En curso'...
//   titulo       nombre del grado, certificacion o curso
//   institucion  quien lo expide
//   detalle      opcional; 1 linea con especialidad, mencion o enfoque
//   credencial   opcional; URL al certificado o diploma en linea
//
// Para la version en ingles, anade '<campo>_en' al mismo objeto, p.ej.
// titulo_en. Si falta, se muestra el texto en espanol.
//
// El orden del array es el orden en pantalla.

export const educacion = [
  {
    id: 1,
    periodo: '2021 — 2026',
    titulo: 'Ingeniería en Sistemas Computacionales',
    titulo_en: 'Computer Systems Engineering',
    institucion:
      'Instituto Tecnológico José Mario Molina Pasquel y Henríquez — Tecnológico Nacional de México',
    institucion_en:
      'Instituto Tecnologico Jose Mario Molina Pasquel y Henriquez — Tecnologico Nacional de Mexico',
    detalle: 'Especialidad en Ciencia de Datos e Inteligencia Artificial.',
    detalle_en: 'Specialization in Data Science and Artificial Intelligence.',
    credencial: '',
  },
  {
    id: 2,
    periodo: '2026 — 2028',
    titulo: 'Certified IPC Trainer (CIT) — IPC J-STD-001',
    institucion: 'IPC — Global Electronics Association',
    detalle:
      'Requirements for Soldered Electrical and Electronic Assemblies. Impartida por Sinectech Training SAPI de C.V. Vigente hasta noviembre de 2028 · Serie J001T-26112059840.',
    detalle_en:
      'Requirements for Soldered Electrical and Electronic Assemblies. Delivered by Sinectech Training SAPI de C.V. Valid until November 2028 · Serial J001T-26112059840.',
    credencial: '',
  },
  {
    id: 3,
    periodo: '2025',
    titulo: 'SQL Foundations',
    institucion: 'Microsoft — Coursera',
    detalle: 'Curso en línea de Microsoft impartido a través de Coursera.',
    detalle_en: 'Online course by Microsoft, delivered through Coursera.',
    credencial:
      'https://www.coursera.org/account/accomplishments/certificate/BIO13OEDKCHD',
  },
  {
    id: 4,
    periodo: '2019 — 2021',
    titulo: 'Técnico en Programación',
    titulo_en: 'Programming Technician',
    institucion: 'CBTIS 246',
    detalle: 'Enfocado en programación orientada a objetos.',
    detalle_en: 'Focused on object-oriented programming.',
    credencial: '',
  },
]

// Ruta del CV dentro de /public. Cambia aqui el nombre si usas otro archivo.
export const CV = recurso('/cv-alicia-martinez.pdf')
