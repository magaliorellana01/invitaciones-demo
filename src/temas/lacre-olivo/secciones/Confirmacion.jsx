import { fechaCorta, fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import Decoracion from '../Decoracion.jsx'
import { DECORACIONES } from '../decoraciones.js'
import './base.css'
import './Confirmacion.css'

export default function Confirmacion({ evento, tema }) {
  const d = DECORACIONES.confirmacion
  const [a, b] = evento.nombres
  const pareja = `${a} ${tema.textos.conector} ${b}`
  const confirmar = linkWhatsapp(`¡Hola! Confirmo mi asistencia a la boda de ${pareja} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder acompañarlos en la boda de ${pareja}.`)

  return (
    <section className="lo-s lo-confirmacion">
      <Decoracion tipo="tul" src={tema.assets.tul} d={d.tulArriba} />
      <Decoracion tipo="flor" src={tema.assets['flores-abajo']} d={d.flores} />

      <div className="lo-arco lo-confirmacion__arco">
        <h2 className="lo-titulo">
          ¿Nos
          <br />
          acompañás?
        </h2>
        <p className="lo-p lo-confirmacion__texto">
          Confirmá tu asistencia antes del {fechaDiaMes(evento.fechaLimiteConfirmacion)} así te guardamos tu lugar.
        </p>
        <div className="lo-confirmacion__fila">
          <a className="lo-btn" href={confirmar} target="_blank" rel="noopener noreferrer">
            Confirmar por WhatsApp <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="lo-confirmacion__fila lo-confirmacion__fila--2">
          <a className="lo-btn lo-btn--borde" href={rechazar} target="_blank" rel="noopener noreferrer">
            No podemos ir
          </a>
        </div>
      </div>

      <footer className="lo-confirmacion__pie">
        {a} &amp; {b} · {fechaCorta(evento.fecha)}
        <br />
        <span>Invitación hecha por OESTACK</span>
      </footer>

      <Decoracion tipo="tul" src={tema.assets.tul} d={d.tulAbajo} />
      <Decoracion src={tema.assets['perla-2']} d={d.perlaGrande} />
      <Decoracion src={tema.assets['perla-3']} d={d.perlaChica} />
    </section>
  )
}
