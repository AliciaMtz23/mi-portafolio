import { useRef } from 'react'
import { useIdioma } from './i18n'
import { SOBRE_MI, inicio, recurso } from './rutas'

// Cuanto se inclina la foto, en grados, en cada eje.
const INCLINACION = 12

function Hero() {
  const grupo = useRef(null)
  const { t } = useIdioma()

  // Escribimos variables CSS directamente sobre el nodo en vez de usar
  // estado: un setState por cada mousemove re-renderizaria el componente
  // decenas de veces por segundo.
  function alMover(e) {
    const el = grupo.current
    if (!el) return

    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5

    el.style.setProperty('--rx', `${(-y * INCLINACION).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${(x * INCLINACION).toFixed(2)}deg`)
  }

  function alSalir() {
    const el = grupo.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <section
      id="inicio"
      className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-12 overflow-hidden px-6 pt-16 pb-24 lg:min-h-[92vh] lg:flex-row lg:items-end lg:justify-between lg:gap-12 lg:pt-8 lg:pb-0"
    >
      {/* Texto */}
      <div className="w-full lg:max-w-lg lg:self-center lg:pb-20">
        <p className="mb-5 font-heading text-5xl font-bold tracking-wide text-accent sm:text-6xl">
          {t.saludo} <span aria-hidden="true">✌️</span>
        </p>

        <h1 className="mb-2 font-heading text-3xl font-light tracking-wide sm:text-4xl">
          {t.meLlamo} <span className="font-bold">Alicia Martínez</span>
        </h1>

        <p className="mb-7 font-heading text-2xl tracking-wide text-accent sm:text-3xl">
          {t.lema}
        </p>

        <p className="mb-9 max-w-md leading-relaxed tracking-wide text-ink-muted">
          {t.descripcion}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={inicio('#contacto')}
            className="rounded-card bg-accent px-8 py-4 text-sm font-bold tracking-widest text-bg uppercase transition-opacity duration-150 ease-in hover:opacity-85"
          >
            {t.ctaContacto}
          </a>

          <a
            href={SOBRE_MI}
            className="font-medium tracking-wide text-ink underline decoration-accent/45 decoration-1 underline-offset-4 transition-colors duration-150 ease-in hover:text-accent hover:decoration-accent"
          >
            {t.ctaSobreMi}
          </a>
        </div>
      </div>

      {/* Foto */}
      <div className="foto-escena shrink-0">
        <div
          ref={grupo}
          onMouseMove={alMover}
          onMouseLeave={alSalir}
          className="foto-grupo aspect-[9/13] h-[46vh] sm:h-[54vh] lg:h-[88vh] lg:max-w-[33rem]"
        >
          <div aria-hidden="true" className="foto-blob foto-blob-1" />
          <div aria-hidden="true" className="foto-blob foto-blob-2" />
          <div aria-hidden="true" className="foto-blob foto-blob-3" />
          <div aria-hidden="true" className="foto-glow" />
          <img
            src={recurso('/alicia-titulo.png')}
            alt={t.fotoAlt}
            width="900"
            height="1600"
            className="foto-img"
          />
        </div>
      </div>
    </section>
  )
}

export default Hero
