import Navbar from './Navbar'
import Hero from './Hero'
import Proyectos from './Proyectos'
import Contacto from './Contacto'
import './index.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Hero />
        <Proyectos />
        <Contacto />
      </main>
    </div>
  )
}

export default App
