function Hero() {
  return (
    <section id="inicio" className="min-h-screen flex flex-col md:flex-row items-center px-6 max-w-5xl mx-auto pt-16">

      {/* Texto izquierda */}
      <div className="flex-1">
        <h1 className="text-5xl font-bold text-zinc-900 leading-tight mb-6">
          Hola, soy Alicia
        </h1>
        <p className="text-xl text-zinc-500 max-w-xl mb-10">
          Desarrolladora frontend apasionada por crear experiencias web rápidas y accesibles.
        </p>
        <div className="flex gap-4 flex-wrap">
          
          <a  href="#proyectos"
            style={{ backgroundColor: '#bf9af261' }}
            className="text-white font-medium px-6 py-3 rounded-full"
          >
            Ver proyectos →
          </a>
          
          <a  href="#contacto"
            className="border border-zinc-300 text-zinc-700 font-medium px-6 py-3 rounded-full"
          >
            Contáctame
          </a>
        </div>
      </div>

      {/* Foto */}
      <div className="flex justify-center md:block md:flex-shrink-0 md:ml-16 mt-10 md:mt-0">
        <img
          src="/me.jpeg"
          alt="Foto de Alicia"
          className="w-72 h-72 object-cover border-4 border-orange-100"
        />
      </div>

    </section>
  )
}

export default Hero