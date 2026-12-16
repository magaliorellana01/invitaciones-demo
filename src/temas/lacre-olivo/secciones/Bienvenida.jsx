import { fechaLarga } from '../../../logica/fechas.js'
import Decoracion from '../Decoracion.jsx'
import { DECORACIONES } from '../decoraciones.js'
import Ramita from '../Ramita.jsx'
import './base.css'
import './Bienvenida.css'

export default function Bienvenida({ evento, tema }) {
  const d = DECORACIONES.bienvenida

  return (
    <section className="lo-s lo-bienvenida">
      <Decoracion tipo="flor" src={tema.assets['flores-esquina']} d={d.flores} />
      <Decoracion tipo="tul" src={tema.assets.tul} d={d.tul} />

      <div className="lo-arco">
        <h2 className="lo-titulo">
          Queridos
          <br />
          invitados
        </h2>
        <Ramita className="lo-bienvenida__ramita" />
        <p className="lo-p">{evento.fraseBienvenida}</p>
        <div className="lo-bienvenida__acceso">
          <p className="lo-bienvenida__reservado">Hemos reservado</p>
          <p className="lo-bienvenida__lugar">tu lugar</p>
          <hr />
          <p className="lo-bienvenida__fecha">
            {fechaLarga(evento.fecha)} · {evento.ceremonia.hora}&nbsp;h
          </p>
        </div>
      </div>

      <Decoracion src={tema.assets['perla-2']} d={d.perla} />
    </section>
  )
}
