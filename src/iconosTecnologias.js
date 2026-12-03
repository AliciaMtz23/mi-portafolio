import {
  SiArduino,
  SiBootstrap,
  SiCplusplus,
  SiCss,
  SiDocker,
  SiEspressif,
  SiExpress,
  SiFigma,
  SiFlask,
  SiJsonwebtokens,
  SiGit,
  SiGithub,
  SiGooglecolab,
  SiHtml5,
  SiJavascript,
  SiJupyter,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiNumpy,
  SiOdoo,
  SiOpencv,
  SiPandas,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiReact,
  SiReactrouter,
  SiSass,
  SiScikitlearn,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVercel,
  SiVite,
} from 'react-icons/si'
import { FaCode } from 'react-icons/fa6'

// Clave normalizada -> icono. Varios alias apuntan al mismo icono para que
// puedas escribir la tecnologia como quieras en proyectos.js.
const ICONOS = {
  arduino: SiArduino,
  bootstrap: SiBootstrap,
  c: SiCplusplus,
  colab: SiGooglecolab,
  cpp: SiCplusplus,
  'c++': SiCplusplus,
  css: SiCss,
  css3: SiCss,
  docker: SiDocker,
  esp32: SiEspressif,
  espressif: SiEspressif,
  express: SiExpress,
  figma: SiFigma,
  flask: SiFlask,
  git: SiGit,
  github: SiGithub,
  googlecolab: SiGooglecolab,
  html: SiHtml5,
  html5: SiHtml5,
  javascript: SiJavascript,
  jwt: SiJsonwebtokens,
  js: SiJavascript,
  jupyter: SiJupyter,
  mongodb: SiMongodb,
  mysql: SiMysql,
  node: SiNodedotjs,
  nodejs: SiNodedotjs,
  numpy: SiNumpy,
  odoo: SiOdoo,
  opencv: SiOpencv,
  pandas: SiPandas,
  php: SiPhp,
  postgresql: SiPostgresql,
  python: SiPython,
  pytorch: SiPytorch,
  react: SiReact,
  reactrouter: SiReactrouter,
  sass: SiSass,
  scikitlearn: SiScikitlearn,
  sklearn: SiScikitlearn,
  tailwind: SiTailwindcss,
  tailwindcss: SiTailwindcss,
  tensorflow: SiTensorflow,
  // FreeRTOS no tiene logo en Simple Icons: cae en el icono generico de
  // codigo, igual que cualquier tecnologia sin marca reconocida.
  // Torchvision no tiene logo propio: es parte del ecosistema PyTorch
  torchvision: SiPytorch,
  typescript: SiTypescript,
  ts: SiTypescript,
  vercel: SiVercel,
  vite: SiVite,
}

// Quita espacios, puntos, guiones y acentos para que 'Node.js', 'node js'
// y 'NodeJS' encuentren la misma entrada.
function normalizar(nombre) {
  return nombre
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9+]/g, '')
}

// Devuelve siempre un componente: FaCode para lo que no tenga logo propio
// (p. ej. 'API' o 'REST'), asi todas las pastillas se ven igual de completas.
export function iconoDe(tecnologia) {
  return ICONOS[normalizar(tecnologia)] ?? FaCode
}
