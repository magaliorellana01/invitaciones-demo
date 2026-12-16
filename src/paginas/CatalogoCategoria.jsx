import { Link, useParams } from 'react-router-dom'
import { categorias, temasDeCategoria } from '../temas/index.js'
import { planes } from '../planes/planes.js'
import NoEncontrado from './NoEncontrado.jsx'

// Miniatura del tema; si no hay imagen, un rectángulo con los colores de muestra y el nombre
function Miniatura({ tema }) {
  if (tema.assets.miniatura) {
    return <img className="cat__miniatura" src={tema.assets.miniatura} alt={`Diseño ${tema.nombre}`} loading="lazy" />
  }
  return (
    <div className="cat__muestra" data-tema={tema.id} role="img" aria-label={`Diseño ${tema.nombre}`}>
      {tema.coloresMuestra.map((variable) => (
        <i key={variable} style={{ background: `var(${variable})` }} />
      ))}
      <b>{tema.nombre}</b>
    </div>
  )
}

// /:plan/:categoria → grilla de los diseños de la categoría
export default function CatalogoCategoria() {
  const { plan: idPlan, categoria } = useParams()
  if (!Object.hasOwn(planes, idPlan) || !Object.hasOwn(categorias, categoria)) return <NoEncontrado />

  const lista = temasDeCategoria(categoria)

  return (
    <main className="cat">
      <div className="cat__contenido">
        <div className="cat__cabecera">
          <Link className="cat__volver" to={`/${idPlan}`}>
            ← Categorías
          </Link>
          <nav className="cat__planes" aria-label="Plan">
            {Object.entries(planes).map(([id, plan]) => (
              <Link key={id} to={`/${id}/${categoria}`} aria-current={id === idPlan ? 'page' : undefined}>
                {plan.nombre}
              </Link>
            ))}
          </nav>
        </div>
        <h1>{categorias[categoria]}</h1>
        {lista.length === 0 ? (
          <p className="cat__vacio">Muy pronto, nuevos diseños de {categorias[categoria]}</p>
        ) : (
          <ul className="cat__grilla">
            {lista.map((t) => (
              <li key={t.id}>
                <article className="cat__tema">
                  <Miniatura tema={t} />
                  <div className="cat__tema-pie">
                    <strong>{t.nombre}</strong>
                    <span className="cat__tema-plan">{planes[idPlan].descripcion}</span>
                    <Link className="cat__boton" to={`/${idPlan}/${categoria}/${t.id}`}>
                      Ver demo
                    </Link>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}
