import { useState } from 'react'

function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-zinc-100">
      <nav className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <a href="/" className="font-bold text-xl">
          Alicia<span style={{ color: '#f57fd3' }}>Martinez</span>
        </a>

        {/* Links — solo visibles en pantallas medianas+ */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium list-none">
          <li><a href="#servicios">Servicios</a></li>
          <li><a href="#proyectos">Proyectos</a></li>
          <li><a href="#sobre-mi">Sobre mí</a></li>
          <li><a href="#contacto">Contacto</a></li>
        </ul>

        {/* Botón — oculto en móvil */}
        
        <a  href="#contacto"
          style={{ backgroundColor: '#f57fd3' }}
          className="hidden md:inline-flex text-white text-sm font-medium px-5 py-2 rounded-full"
        >
          Contrátame →
        </a>

        {/* Botón hamburguesa — solo en móvil */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMenuAbierto(!menuAbierto)}
          aria-label="Abrir menú"
        >
          <span className="w-6 h-0.5 bg-zinc-800 block"></span>
          <span className="w-6 h-0.5 bg-zinc-800 block"></span>
          <span className="w-6 h-0.5 bg-zinc-800 block"></span>
        </button>

      </nav>

      {/* Menú móvil desplegable */}
      {menuAbierto && (
        <div className="md:hidden bg-white border-t border-zinc-100 px-6 py-4">
          <ul className="flex flex-col gap-4 text-sm font-medium list-none">
            <li><a href="#servicios" onClick={() => setMenuAbierto(false)}>Servicios</a></li>
            <li><a href="#proyectos" onClick={() => setMenuAbierto(false)}>Proyectos</a></li>
            <li><a href="#sobre-mi" onClick={() => setMenuAbierto(false)}>Sobre mí</a></li>
            <li><a href="#contacto" onClick={() => setMenuAbierto(false)}>Contacto</a></li>
          </ul>
        </div>
      )}
    </header>
  )
}

export default Navbar