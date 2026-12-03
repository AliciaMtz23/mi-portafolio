// Prefija las rutas de /public con la base del sitio.
//
// Por que hace falta: Vite reescribe las rutas que aparecen en index.html,
// pero NO las cadenas sueltas dentro del JavaScript. Si el sitio se publica
// en un subdirectorio —como pasa en GitHub Pages, donde queda en
// /mi-portafolio/— una ruta escrita a mano como '/alicia-titulo.png'
// apunta a la raiz del dominio y da 404.
//
// import.meta.env.BASE_URL vale '/' en desarrollo y lo que se configure en
// vite.config.js al compilar, asi que esto funciona en los dos casos.

export function recurso(ruta) {
  return import.meta.env.BASE_URL.replace(/\/$/, '') + ruta
}

// El sitio tiene dos paginas de verdad, cada una con su HTML:
//   index.html      la principal
//   sobre-mi.html   Sobre mi
//
// Los enlaces del menu apuntan a secciones de la principal. Desde la
// principal basta con el ancla ('#contacto'): el navegador se desplaza sin
// recargar. Desde Sobre mi hay que dar la ruta completa, porque '#contacto'
// buscaria una seccion que en esa pagina no existe.
export function inicio(ancla = '') {
  return enPaginaPrincipal() ? ancla : import.meta.env.BASE_URL + ancla
}

export function enPaginaPrincipal() {
  if (typeof window === 'undefined') return true
  return !window.location.pathname.endsWith(PAGINA_SOBRE_MI)
}

const PAGINA_SOBRE_MI = 'sobre-mi.html'

export const SOBRE_MI = recurso('/' + PAGINA_SOBRE_MI)
