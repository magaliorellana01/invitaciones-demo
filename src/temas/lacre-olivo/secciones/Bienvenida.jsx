import { fechaLarga } from '../../../logica/fechas.js'
import './Bienvenida.css'

// Ramita mínima de separación: tallo con pocas hojas en línea (decorativa)
function Ramita({ className }) {
  const hojas = [-36, -18, 0, 18, 36]
  return (
    <svg className={className} viewBox="-50 -12 100 24" aria-hidden="true" focusable="false">
      <path d="M-46 0 H46" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
      {hojas.map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="-5" rx="3.6" ry="1.7" transform={`rotate(-35 ${x} -5)`} fill="currentColor" />
          <ellipse cx={x} cy="5" rx="3.6" ry="1.7" transform={`rotate(35 ${x} 5)`} fill="currentColor" />
        </g>
      ))}
    </svg>
  )
}

export default function Bienvenida({ evento, tema }) {
  const rama1 = tema.assets['rama-1']
  const rama2 = tema.assets['rama-2']

  return (
    <section className="lo-bienvenida">
      <div className="lo-bienvenida__arco">
        <div className="lo-bienvenida__contenido">
          <h2 className="lo-bienvenida__titulo">
            <span>Queridos</span> <span>invitados</span>
          </h2>
          <p className="lo-bienvenida__frase">{evento.fraseBienvenida}</p>

          <div className="lo-bienvenida__separador" aria-hidden="true">
            <i />
            <Ramita className="lo-bienvenida__ramita" />
            <i />
          </div>

          <div className="lo-bienvenida__acceso">
            <p className="lo-bienvenida__reservado">Hemos reservado</p>
            <p className="lo-bienvenida__lugar">tu lugar</p>
            <hr />
            <p className="lo-bienvenida__fecha">
              {fechaLarga(evento.fecha)} · <span className="lo-bienvenida__hora">{evento.ceremonia.hora}&nbsp;h</span>
            </p>
          </div>
        </div>

        {rama1 && <img className="lo-bienvenida__rama lo-bienvenida__rama--1" src={rama1} alt="" aria-hidden="true" />}
        {rama2 && <img className="lo-bienvenida__rama lo-bienvenida__rama--2" src={rama2} alt="" aria-hidden="true" />}
      </div>

      <Ramita className="lo-bienvenida__cierre" />
    </section>
  )
}
