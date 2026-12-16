import { Link, useParams } from 'react-router-dom'
import { categorias, temasDeCategoria } from '../temas/index.js'
import { planes } from '../planes/planes.js'
import NoEncontrado from './NoEncontrado.jsx'
import './Categoria.css'

export default function Categoria() {
  const { categoria } = useParams()
  if (!Object.hasOwn(categorias, categoria)) return <NoEncontrado />

  const lista = temasDeCategoria(categoria)

  return (
    <main className="categoria">
      <h1>{categorias[categoria]}</h1>
      {lista.length === 0 && <p>Todavía no hay diseños en esta categoría.</p>}
      <ul>
        {lista.map((t) => (
          <li key={t.id}>
            <h2>{t.nombre}</h2>
            <ul>
              {Object.entries(planes).map(([idPlan, plan]) => (
                <li key={idPlan}>
                  <Link to={`/${categoria}/${t.id}/${idPlan}`}>{plan.nombre}</Link>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </main>
  )
}
