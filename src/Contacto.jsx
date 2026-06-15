import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa6"

function Contacto() {
  return (
    <section id="contacto" className="py-24 px-6 max-w-4xl mx-auto">
      <h2 className="text-4xl font-bold text-zinc-900 mb-4">Contáctame</h2>
      <p className="text-zinc-500 text-lg mb-10">
        ¿Tienes un proyecto en mente? Encuéntrame en mis redes.
      </p>

      <div className="flex flex-wrap gap-4">

        
        <a  href="mailto:rosaaliciame23@gmail.com"
          className="flex items-center gap-3 border border-zinc-200 text-zinc-700 font-medium px-6 py-3 rounded-full hover:border-orange-400 transition-colors"
        >
          <FaEnvelope /> Email
        </a>

        
        <a  href="https://www.linkedin.com/in/rosa-alicia-martinez-estrada/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 border bordmailto:tu@email.comer-zinc-200 text-zinc-700 font-medium px-6 py-3 rounded-full hover:border-orange-400 transition-colors"
        >
          <FaLinkedin /> LinkedIn
        </a>

        
        <a  href="https://github.com/AliciaMtz23"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 border border-zinc-200 text-zinc-700 font-medium px-6 py-3 rounded-full hover:border-orange-400 transition-colors"
        >
          <FaGithub /> GitHub
        </a>

      </div>
    </section>
  )
}

export default Contacto