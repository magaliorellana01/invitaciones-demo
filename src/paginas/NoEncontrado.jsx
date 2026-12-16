import { Link } from 'react-router-dom'

export default function NoEncontrado() {
  return (
    <main className="no-encontrado">
      <h1>Página no encontrada</h1>
      <p>El tema o el plan que buscás no existe.</p>
      <Link to="/">Volver al inicio</Link>
    </main>
  )
}
