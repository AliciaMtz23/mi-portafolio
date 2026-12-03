import { useState } from 'react'
import { FaLinkedin, FaGithub } from 'react-icons/fa6'
import { useIdioma } from './i18n'
import {
  IconoCasa,
  IconoMaletin,
  IconoLibro,
  IconoSobre,
  IconoDisquete,
  IconoMenu,
  IconoCerrar,
  IconoPersona,
} from './IconosPixel'
import { CV } from './data/educacion'
import { SOBRE_MI, inicio } from './rutas'

const redes = [
  {
    nombre: 'Email',
    href: 'mailto:rosaaliciame23@gmail.com',
    Icono: IconoSobre,
    externo: false,
  },
  {
    nombre: 'GitHub',
    href: 'https://github.com/AliciaMtz23',
    Icono: FaGithub,
    externo: true,
  },
  {
    nombre: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rosa-alicia-martinez-estrada/',
    Icono: FaLinkedin,
    externo: true,
  },
]

function Sidebar() {
  const { idioma, t, alternar: alternarIdioma } = useIdioma()
  const [abierto, setAbierto] = useState(false)

  const enlaces = [
    { href: inicio('#inicio'), texto: t.navInicio, Icono: IconoCasa },
    { href: inicio('#experiencia'), texto: t.navProyectos, Icono: IconoMaletin },
    { href: SOBRE_MI, texto: t.navSobreMi, Icono: IconoPersona },
    { href: inicio('#educacion'), texto: t.navEducacion, Icono: IconoLibro },
    { href: inicio('#contacto'), texto: t.navContacto, Icono: IconoSobre },
  ]

  const controles = (
    <BotonIdioma idioma={idioma} alternar={alternarIdioma} t={t} />
  )

  return (
    <>
      {/* Barra superior — solo movil */}
      <div className="fixed top-0 right-0 left-0 z-50 flex h-14 items-center justify-between border-b border-line bg-bg px-4 lg:hidden">
        <a
          href={inicio('#inicio')}
          className="flex items-center gap-2 font-mono font-bold text-ink-strong"
        >
          <IconoDisquete className="h-5 w-5 shrink-0" /> alicia.dev
        </a>
        <div className="flex items-center gap-1">
          {controles}
          <button
            type="button"
            onClick={() => setAbierto(!abierto)}
            aria-label={abierto ? t.cerrarMenu : t.abrirMenu}
            aria-expanded={abierto}
            className="rounded p-2 text-ink transition-colors duration-150 ease-in hover:bg-tag"
          >
            {abierto ? (
              <IconoCerrar className="h-5 w-5" />
            ) : (
              <IconoMenu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {abierto && (
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => setAbierto(false)}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex w-[var(--sidebar-width)] flex-col border-r border-line bg-bg px-5 py-6 transition-transform duration-200 ease-in lg:translate-x-0 ${
          abierto ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between">
          <a
            href={inicio('#inicio')}
            onClick={() => setAbierto(false)}
            className="flex items-center gap-2 font-mono text-lg font-bold text-ink-strong"
          >
            <IconoDisquete className="h-5 w-5 shrink-0" /> alicia.dev
          </a>
          <div className="hidden items-center gap-1 lg:flex">{controles}</div>
        </div>

        <hr className="my-5 border-0 border-t border-line" />

        <p className="text-sm leading-relaxed text-ink-muted">
          {t.bioInicio}
          <span className="font-medium text-ink-strong">Alicia</span>
          {t.bioResto} <span aria-hidden="true">🌱</span>
        </p>

        <hr className="my-5 border-0 border-t border-line" />

        <nav>
          <ul className="flex list-none flex-col gap-1 p-0">
            {enlaces.map(({ href, texto, Icono }) => (
              <li key={href}>
                <a
                  href={href}
                  onClick={() => setAbierto(false)}
                  className="flex items-center gap-3 rounded px-2 py-1.5 font-medium text-ink transition-colors duration-150 ease-in hover:bg-tag hover:text-ink-strong"
                >
                  <Icono className="h-5 w-5 shrink-0 text-ink-muted" />
                  {texto}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex-1" />

        <ul className="flex list-none items-center gap-4 p-0 pt-6">
          {redes.map(({ nombre, href, Icono, externo }) => (
            <li key={nombre}>
              <a
                href={href}
                aria-label={nombre}
                title={nombre}
                {...(externo
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="block text-lg text-ink-muted transition-colors duration-150 ease-in hover:text-accent"
              >
                <Icono aria-hidden="true" className="h-5 w-5" />
              </a>
            </li>
          ))}
        </ul>

        <a
          href={CV}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 border-t border-line pt-4 text-sm font-medium text-ink-muted transition-colors duration-150 ease-in hover:text-accent"
        >
          {t.cvEnlace} ↗
        </a>
      </aside>
    </>
  )
}

// Muestra el idioma AL QUE se cambia, no el actual: es lo que el usuario
// busca cuando no entiende la pagina que esta viendo.
function BotonIdioma({ idioma, alternar, t }) {
  return (
    <button
      type="button"
      onClick={alternar}
      aria-label={t.cambiarIdioma}
      title={t.cambiarIdioma}
      lang={idioma === 'es' ? 'en' : 'es'}
      className="rounded px-2 py-1.5 font-mono text-xs font-bold tracking-wider text-ink-muted transition-colors duration-150 ease-in hover:bg-tag hover:text-ink-strong"
    >
      {idioma === 'es' ? 'EN' : 'ES'}
    </button>
  )
}

export default Sidebar
