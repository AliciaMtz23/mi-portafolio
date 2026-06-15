import { proyectos } from './data/proyectos'

function Proyectos() {
  return (
    <section id="proyectos" className="section">
      <h2>Proyectos</h2>
      <div className="grid">
        {proyectos.map((p) => (
          <div key={p.id} className="card">
            <h3>{p.titulo}</h3>
            <p>{p.descripcion}</p>
            <div className="tags">
              {p.tecnologias.map((t) => (
                <span key={t} className="tag">{t}</span>
              ))}
            </div>
            <div className="card-links">
              <a href={p.github}>GitHub</a>
              <a href={p.demo}>Demo</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Proyectos    