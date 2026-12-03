import { FaLinkedin, FaGithub } from 'react-icons/fa6'
import { IconoSobre } from './IconosPixel'
import { useIdioma } from './i18n'

const redes = [
  {
    nombre: 'Email',
    href: 'mailto:rosaaliciame23@gmail.com',
    Icono: IconoSobre,
    externo: false,
  },
  {
    nombre: 'LinkedIn',
    href: 'https://www.linkedin.com/in/rosa-alicia-martinez-estrada/',
    Icono: FaLinkedin,
    externo: true,
  },
  {
    nombre: 'GitHub',
    href: 'https://github.com/AliciaMtz23',
    Icono: FaGithub,
    externo: true,
  },
]

function Contacto() {
  const { t } = useIdioma()

  return (
    <section id="contacto" className="mx-auto max-w-5xl px-6 py-20">
      <h2 className="mb-2 text-[1.6rem] font-semibold sm:text-[2rem]">
        {t.contactoTitulo}
      </h2>
      <p className="mb-8 text-ink-muted">
        {t.contactoIntro}
      </p>

      <ul className="flex list-none flex-wrap gap-3 p-0">
        {redes.map(({ nombre, href, Icono, externo }) => (
          <li key={nombre}>
            <a
              href={href}
              {...(externo
                ? { target: '_blank', rel: 'noopener noreferrer' }
                : {})}
              className="flex items-center gap-2.5 rounded-card border-2 border-card-border bg-card px-5 py-2.5 font-medium text-ink transition-colors duration-150 ease-in hover:border-accent hover:text-accent"
            >
              <Icono aria-hidden="true" /> {nombre}
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Contacto
