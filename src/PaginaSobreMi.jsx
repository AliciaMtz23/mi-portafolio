// Contenido de la pagina Sobre mi. El nombre del archivo NO es SobreMi.jsx
// a proposito: Windows no distingue mayusculas de minusculas y chocaria con
// el punto de entrada entrada-sobre-mi.jsx si se llamaran igual.
import {
  intro,
  segundoParrafo,
  areas,
  camino,
  personal,
  herramientas,
} from './data/sobremi'
import { iconoDe } from './iconosTecnologias'
import { useIdioma, tr } from './i18n'
import { inicio } from './rutas'

function SobreMi() {
  const { idioma, t } = useIdioma()

  return (
    <article className="mx-auto max-w-5xl px-6 pt-16 pb-24 lg:pt-24">
      <header className="mb-14 max-w-2xl">
        <h1 className="mb-6 text-[2.2rem] leading-tight font-bold sm:text-[3rem]">
          {t.sobreMiTitulo}
        </h1>
        <p className="mb-5 text-lg leading-relaxed text-ink">
          {tr(intro, 'texto', idioma)}
        </p>
        <p className="leading-relaxed text-ink-muted">
          {tr(segundoParrafo, 'texto', idioma)}
        </p>
      </header>

      {/* A que me dedico */}
      <section className="mb-16">
        <h2 className="mb-8 text-[1.4rem] font-semibold sm:text-[1.7rem]">
          {t.sobreMiAreas}
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 md:grid-cols-3">
          {areas.map((a) => {
            const Icono = iconoDe(a.icono)
            return (
              <li
                key={a.id}
                className="rounded-card border-2 border-card-border bg-card p-5"
              >
                <Icono aria-hidden="true" className="mb-3 text-2xl text-accent" />
                <h3 className="mb-2 font-semibold text-ink-strong">
                  {tr(a, 'titulo', idioma)}
                </h3>
                <p className="text-sm leading-relaxed text-ink-muted">
                  {tr(a, 'texto', idioma)}
                </p>
              </li>
            )
          })}
        </ul>
      </section>

      {/* Mi camino */}
      <section className="mb-16">
        <h2 className="mb-8 text-[1.4rem] font-semibold sm:text-[1.7rem]">
          {t.sobreMiCamino}
        </h2>
        <ol className="m-0 list-none border-t border-line p-0">
          {camino.map((c) => (
            <li
              key={c.id}
              className="flex flex-col gap-1 border-b border-line py-7 sm:flex-row sm:gap-10"
            >
              <span className="shrink-0 font-mono text-sm tabular-nums text-ink-muted sm:w-28 sm:pt-1">
                {c.periodo}
              </span>
              <div className="flex-1 sm:max-w-2xl">
                <h3 className="font-semibold text-ink-strong">
                  {tr(c, 'titulo', idioma)}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {tr(c, 'texto', idioma)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Fuera del codigo. No se renderiza si la lista esta vacia. */}
      {personal.length > 0 && (
        <section className="mb-16">
          <h2 className="mb-8 text-[1.4rem] font-semibold sm:text-[1.7rem]">
            {t.sobreMiPersonal}
          </h2>
          <ul className="m-0 grid list-none grid-cols-1 gap-4 p-0 sm:grid-cols-2">
            {personal.map((p) => {
              const Icono = p.icono ? iconoDe(p.icono) : null
              return (
                <li
                  key={p.id}
                  className="rounded-card border-2 border-card-border bg-card p-5"
                >
                  {Icono && (
                    <Icono aria-hidden="true" className="mb-3 text-2xl text-accent" />
                  )}
                  <h3 className="mb-2 font-semibold text-ink-strong">
                    {tr(p, 'titulo', idioma)}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {tr(p, 'texto', idioma)}
                  </p>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {/* Con que trabajo */}
      <section className="mb-16">
        <h2 className="mb-8 text-[1.4rem] font-semibold sm:text-[1.7rem]">
          {t.sobreMiHerramientas}
        </h2>
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {herramientas.map((h) => (
            <div key={h.id}>
              <h3 className="mb-3 font-mono text-xs tracking-widest text-accent uppercase">
                {tr(h, 'grupo', idioma)}
              </h3>
              <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                {h.lista.map((tec) => {
                  const Icono = iconoDe(tec)
                  return (
                    <li
                      key={tec}
                      className="flex items-center gap-1.5 rounded bg-tag px-2 py-0.5 font-mono text-xs text-ink-muted"
                    >
                      <Icono aria-hidden="true" className="text-[0.85em]" />
                      {tec}
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Cierre */}
      <section className="rounded-card border-2 border-card-border bg-card p-7">
        <h2 className="mb-2 text-xl font-semibold">{t.sobreMiCierreTitulo}</h2>
        <p className="mb-6 max-w-xl text-ink-muted">{t.sobreMiCierreTexto}</p>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={inicio('#contacto')}
            className="rounded-card bg-accent px-7 py-3.5 text-sm font-bold tracking-widest text-bg uppercase transition-opacity duration-150 ease-in hover:opacity-85"
          >
            {t.ctaContacto}
          </a>
          <a
            href={inicio('#experiencia')}
            className="font-medium tracking-wide text-ink underline decoration-accent/45 decoration-1 underline-offset-4 transition-colors duration-150 ease-in hover:text-accent hover:decoration-accent"
          >
            {t.sobreMiVerTrabajo}
          </a>
        </div>
      </section>
    </article>
  )
}

export default SobreMi
