import { IdiomaProvider } from './IdiomaProvider'
import Sidebar from './Sidebar'
import Hero from './Hero'
import Proyectos from './Proyectos'
import Educacion from './Educacion'
import Contacto from './Contacto'

function App() {
  return (
    <IdiomaProvider>
      <Sidebar />
      <main className="pt-14 lg:pt-0 lg:pl-[var(--sidebar-width)]">
        <Hero />
        <Proyectos />
        <Educacion />
        <Contacto />
      </main>
    </IdiomaProvider>
  )
}

export default App
