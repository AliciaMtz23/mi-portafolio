import { IconoEnlaceExterno } from './IconosPixel'
// CV desactivado: para reactivarlo vuelve a importar FaDownload aqui
import { educacion } from './data/educacion'
// ...y CV desde './data/educacion' aqui
import { useIdioma, tr } from './i18n'

function Educacion() {
  const { idioma, t } = useIdioma()

  return (
    <section id="educacion" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="mb-2 text-[1.6rem] font-semibold sm:text-[2rem]">
        {t.educacionTitulo}
      </h2>
      <p className="mb-12 text-ink-muted">
        {t.educacionIntro}
      </p>

      <ol className="m-0 list-none border-t border-line p-0">
        {educacion.map((e) => (
          <li
            key={e.id}
            className="flex flex-col gap-1 border-b border-line py-8 sm:flex-row sm:gap-10"
          >
            {e.periodo && (
              <span className="shrink-0 font-mono text-sm tabular-nums text-ink-muted sm:w-28 sm:pt-1">
                {e.periodo}
              </span>
            )}

            <div className="flex-1">
              <h3 className="text-lg font-semibold text-ink-strong">
                {tr(e, 'titulo', idioma)}
              </h3>

              <p className="mt-1 text-ink">{tr(e, 'institucion', idioma)}</p>

              {e.detalle && (
                <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                  {tr(e, 'detalle', idioma)}
                </p>
              )}

              {e.credencial && (
                <a
                  href={e.credencial}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-accent underline decoration-accent/45 decoration-1 underline-offset-4 transition-colors duration-150 ease-in hover:decoration-accent"
                >
                  {t.verCredencial}
                  <IconoEnlaceExterno className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ol>

      {/* ---- CV desactivado temporalmente. Para reactivarlo: quita este
           comentario y el cierre de mas abajo, restaura los imports de
           FaDownload y CV, y vuelve a poner los asteriscos del comentario
           interno marcado con guiones bajos. ----
      <div className="mt-12 flex flex-col gap-4 rounded-card border-2 border-card-border bg-card p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <img
            src="/icono-cv.png"
            alt=""
            aria-hidden="true"
            width="512"
            height="512"
            className="h-14 w-14 shrink-0"
          />
          <div>
            <p className="font-semibold text-ink-strong">{t.cvTitulo}</p>
            <p className="text-sm text-ink-muted">
              {t.cvSubtitulo}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-3">
          <a
            href={CV}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-card bg-accent px-5 py-2.5 text-sm font-bold tracking-widest text-bg uppercase transition-opacity duration-150 ease-in hover:opacity-85"
          >
            {t.cvVer}
            <IconoEnlaceExterno className="h-3.5 w-3.5" />
          </a>

          {/_ download hace que el navegador lo guarde en vez de abrirlo _/}
          <a
            href={CV}
            download
            className="inline-flex items-center gap-2 rounded-card border-2 border-card-border px-5 py-2.5 text-sm font-medium text-ink transition-colors duration-150 ease-in hover:border-accent hover:text-accent"
          >
            <FaDownload aria-hidden="true" /> {t.cvDescargar}
          </a>
        </div>
      </div>
      ---- */}
    </section>
  )
}

export default Educacion
