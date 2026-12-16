import { Link } from 'react-router-dom'

export default function NoEncontrado() {
  return (
    <main className="no-encontrado">
      <h1>Página no encontrada</h1>
      <p>La página que buscás no existe.</p>
      <Link to="/estandar">Volver al catálogo</Link>
    </main>
  )
}
