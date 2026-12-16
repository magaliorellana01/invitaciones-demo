import { Link, useParams } from 'react-router-dom'
import { categorias, temasDeCategoria } from '../temas/index.js'
import { planes } from '../planes/planes.js'
import NoEncontrado from './NoEncontrado.jsx'

// /:plan → las categorías disponibles para el plan elegido
export default function CatalogoPlan() {
  const { plan: idPlan } = useParams()
  if (!Object.hasOwn(planes, idPlan)) return <NoEncontrado />

  return (
    <main className="cat">
      <div className="cat__contenido">
        <h1>Diseños {planes[idPlan].nombre}</h1>
        <ul className="cat__grilla">
          {Object.entries(categorias).map(([id, nombre]) => {
            const cantidad = temasDeCategoria(id).length
            return (
              <li key={id}>
                <Link className="cat__categoria" to={`/${idPlan}/${id}`}>
                  <strong>{nombre}</strong>
                  <span>{cantidad === 1 ? '1 diseño' : `${cantidad} diseños`}</span>
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </main>
  )
}
