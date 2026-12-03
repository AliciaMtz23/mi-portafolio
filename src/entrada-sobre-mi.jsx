// Punto de entrada de sobre-mi.html. Es una pagina aparte de verdad: su
// propio documento, su propia URL y su propio arranque de React. Comparte
// con la principal el proveedor de idioma, la barra lateral y los estilos.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { IdiomaProvider } from './IdiomaProvider'
import Sidebar from './Sidebar'
import SobreMi from './PaginaSobreMi'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <IdiomaProvider>
      <Sidebar />
      <main className="pt-14 lg:pt-0 lg:pl-[var(--sidebar-width)]">
        <SobreMi />
      </main>
    </IdiomaProvider>
  </StrictMode>,
)
