import { Link } from 'react-router-dom'
import './BarraDemo.css'

// Alto de la barra fija de la demo; la portada y la invitación se corren este tanto hacia abajo
export const ALTO_BARRA = 44

export default function BarraDemo({ plan, idPlan, categoria, idTema }) {
  return (
    <header className="demo-barra">
      <Link to={`/${idPlan}/${categoria}`}>← Más diseños</Link>
      <span>Plan {plan.nombre}</span>
      {plan.funciones?.panel && (
        <Link className="demo-barra__panel" to={`/${idPlan}/${categoria}/${idTema}/panel`}>
          Ver panel de los novios
        </Link>
      )}
    </header>
  )
}
