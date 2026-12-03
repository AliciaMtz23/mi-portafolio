import { FaGithub } from 'react-icons/fa6'
import { IconoEnlaceExterno } from './IconosPixel'
import { proyectos } from './data/proyectos'
import { useIdioma, tr } from './i18n'
import { iconoDe } from './iconosTecnologias'

function Proyectos() {
  const { idioma, t } = useIdioma()

  return (
    <section id="experiencia" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="mb-2 text-[1.6rem] font-semibold sm:text-[2rem]">
        {t.proyectosTitulo}
      </h2>
      <p className="mb-8 text-ink-muted">
        {t.proyectosIntro}
      </p>

      <div className="grid gap-2 md:grid-cols-2 md:gap-4 xl:grid-cols-3">
        {proyectos.map((p) => {
          const enlace = p.github || p.demo

          return (
            <article
              key={p.id}
              className="rounded-card border-2 border-card-border bg-card p-3 shadow-[var(--shadow-card)] transition-colors duration-150 ease-in hover:border-accent xl:p-4"
            >
              {p.anio && (
                <time className="mb-1 block font-mono text-sm text-ink-muted">
                  {p.anio}
                </time>
              )}

              <h3 className="text-base font-semibold xl:text-[1.1rem]">
                {enlace ? (
                  <a
                    href={enlace}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent transition-colors duration-150 ease-in hover:underline hover:decoration-2 hover:underline-offset-[3px]"
                  >
                    {tr(p, 'titulo', idioma)}
                  </a>
                ) : (
                  <span className="text-ink-strong">{tr(p, 'titulo', idioma)}</span>
                )}
              </h3>

              <p className="mt-2 mb-4 leading-relaxed text-ink">
                {tr(p, 'descripcion', idioma)}
              </p>

              {p.tecnologias?.length > 0 && (
                <ul className="mb-4 flex list-none flex-wrap gap-1.5 p-0">
                  {p.tecnologias.map((t) => {
                    const Icono = iconoDe(t)
                    return (
                      <li
                        key={t}
                        className="flex items-center gap-1.5 rounded bg-tag px-2 py-0.5 font-mono text-xs text-ink-muted"
                      >
                        <Icono aria-hidden="true" className="text-[0.85em]" />
                        {t}
                      </li>
                    )
                  })}
                </ul>
              )}

              {(p.github || p.demo) && (
                <div className="flex items-center gap-4 text-sm">
                  {p.demo && (
                    <a
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-1.5 font-medium text-accent"
                    >
                      <IconoEnlaceExterno aria-hidden="true" className="h-4 w-4 shrink-0" />
                      <span className="underline decoration-accent/45 decoration-1 underline-offset-[3px] transition-colors duration-150 ease-in group-hover:decoration-accent">
                        Demo
                      </span>
                    </a>
                  )}
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-1.5 font-medium text-accent"
                    >
                      <FaGithub aria-hidden="true" className="h-4 w-4 shrink-0" />
                      <span className="underline decoration-accent/45 decoration-1 underline-offset-[3px] transition-colors duration-150 ease-in group-hover:decoration-accent">
                        Source
                      </span>
                    </a>
                  )}
                </div>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Proyectos
