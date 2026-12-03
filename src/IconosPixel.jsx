// Iconos pixel-art de la navegacion.
//
// Vienen de Pixelarticons (https://pixelarticons.com), de Gerrit Halfmann,
// licencia MIT. Estan copiados aqui en vez de instalarse como dependencia:
// son nueve trazos, no merece la pena un paquete entero.
//
// Todos son 24x24 y pintan con `currentColor`, asi que heredan el color del
// texto y funcionan igual en cualquier estado (hover, foco, etc.). Por
// defecto miden 1em, como los de react-icons, asi que se pueden usar sin
// pasarles tamano; una clase de Tailwind (h-5 w-5) tiene prioridad.
//
// shapeRendering="crispEdges" evita que el navegador suavice los bordes al
// escalarlos: sin eso, a 20px los pixeles salen con halo gris y se pierde
// el aire retro.

function Pixel({ children, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      width="1em"
      height="1em"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  )
}

export function IconoCasa(props) {
  return (
    <Pixel {...props}>
      <path
        d="M14 2h-4v2H8v2H6v2H4v2H2v2h2v10h7v-6h2v6h7V12h2v-2h-2V8h-2V6h-2V4h-2V2zm0 2v2h2v2h2v2h2v2h-2v8h-3v-6H9v6H6v-8H4v-2h2V8h2V6h2V4h4z"
        fill="currentColor"
      />
    </Pixel>
  )
}

export function IconoMaletin(props) {
  return (
    <Pixel {...props}>
      <path
        d="M8 3h8v4h6v14H2V7h6V3zm2 4h4V5h-4v2zM4 9v10h16V9H4z"
        fill="currentColor"
      />
    </Pixel>
  )
}

// Alternativa para Educacion: una pizarra con profesor. A 20px se lee
// peor que el libro, pero esta aqui por si quieres cambiarla.
export function IconoPizarra(props) {
  return (
    <Pixel {...props}>
      <path
        d="M9 2H5v4h4V2zm7 7V7H2v9h2v6h2v-6h2v6h2V9h6zm-5-7h11v14H11v-2h9V4h-9V2z"
        fill="currentColor"
      />
    </Pixel>
  )
}

export function IconoSobre(props) {
  return (
    <Pixel {...props}>
      <path
        d="M22 4H2v16h20V4zM4 18V6h16v12H4zM8 8H6v2h2v2h2v2h4v-2h2v-2h2V8h-2v2h-2v2h-4v-2H8V8z"
        fill="currentColor"
      />
    </Pixel>
  )
}

export function IconoDisquete(props) {
  return (
    <Pixel {...props}>
      <path
        d="M4 2h14v2H4v16h2v-6h12v6h2V6h2v16H2V2h2zm4 18h8v-4H8v4zM20 6h-2V4h2v2zM6 6h9v4H6V6z"
        fill="currentColor"
      />
    </Pixel>
  )
}

export function IconoLibro(props) {
  return (
    <Pixel {...props}>
      <path
        d="M3 3h8v2H3v12h8V5h2v12h8V5h-8V3h10v16H13v2h-2v-2H1V3h2zm16 7h-4v2h4v-2zm-4-3h4v2h-4V7zm2 6h-2v2h2v-2z"
        fill="currentColor"
      />
    </Pixel>
  )
}

export function IconoMenu(props) {
  return (
    <Pixel {...props}>
      <path
        d="M4 6h16v2H4V6zm0 5h16v2H4v-2zm16 5H4v2h16v-2z"
        fill="currentColor"
      />
    </Pixel>
  )
}

export function IconoCerrar(props) {
  return (
    <Pixel {...props}>
      <path
        d="M5 5h2v2H5V5zm4 4H7V7h2v2zm2 2H9V9h2v2zm2 0h-2v2H9v2H7v2H5v2h2v-2h2v-2h2v-2h2v2h2v2h2v2h2v-2h-2v-2h-2v-2h-2v-2zm2-2v2h-2V9h2zm2-2v2h-2V7h2zm0 0V5h2v2h-2z"
        fill="currentColor"
      />
    </Pixel>
  )
}

// Flechita de "esto abre en otra pestana"
export function IconoEnlaceExterno(props) {
  return (
    <Pixel {...props}>
      <path
        d="M21 11V3h-8v2h4v2h-2v2h-2v2h-2v2H9v2h2v-2h2v-2h2V9h2V7h2v4h2zM11 5H3v16h16v-8h-2v6H5V7h6V5z"
        fill="currentColor"
      />
    </Pixel>
  )
}

export function IconoDescargar(props) {
  return (
    <Pixel {...props}>
      <path
        d="M13 17V3h-2v10H9v-2H7v2h2v2h2v2h2zm8 2v-4h-2v4H5v-4H3v6h18v-2zm-8-6v2h2v-2h2v-2h-2v2h-2z"
        fill="currentColor"
      />
    </Pixel>
  )
}

export function IconoPersona(props) {
  return (
    <Pixel {...props}>
      <path
        d="M15 2H9v2H7v6h2V4h6V2zm0 8H9v2h6v-2zm0-6h2v6h-2V4zM4 16h2v-2h12v2H6v4h12v-4h2v6H4v-6z"
        fill="currentColor"
      />
    </Pixel>
  )
}
