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
