import { fechaCorta, fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import FormularioRsvp from './FormularioRsvp.jsx'
import Decoracion from '../Decoracion.jsx'
import { DECORACIONES } from '../decoraciones.js'
import './base.css'
import './Confirmacion.css'

export default function Confirmacion({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
  const d = DECORACIONES.confirmacion
  const [a, b] = evento.nombres
  const pareja = `${a} ${tema.textos.conector} ${b}`
  const confirmar = linkWhatsapp(`¡Hola! Confirmo mi asistencia a la boda de ${pareja} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder acompañarlos en la boda de ${pareja}.`)

  const formulario = Boolean(funciones?.formulario)

  return (
    <section className={`lo-s lo-confirmacion${formulario ? ' lo-confirmacion--formulario' : ''}`} ref={raiz}>
      {formulario ? (
        <>
          <Decoracion tipo="flor" src={tema.assets['flores-abajo']} d={DECORACIONES.confirmacionPro.flores} />
          <div className="lo-oval lo-confirmacion__oval" data-aparece>
            <h2 className="lo-titulo">
              Confirmá tu
              <br />
              asistencia
            </h2>
            <FormularioRsvp evento={evento} />
          </div>
        </>
      ) : (
        <>
        <Decoracion tipo="tul" src={tema.assets.tul} d={d.tulArriba} />
        <Decoracion tipo="flor" src={tema.assets['flores-abajo']} d={d.flores} />

        <div className="lo-arco lo-confirmacion__arco" data-aparece>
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
        </>
      )}

      <footer className="lo-confirmacion__pie">
        {funciones?.enlaces && evento.playlist && (
          <div className="lo-confirmacion__enlaces">
            <a className="lo-btn lo-btn--borde" href={evento.playlist} target="_blank" rel="noopener noreferrer" aria-label="Playlist de la fiesta (se abre en una pestaña nueva)">
              <span aria-hidden="true">♪</span> Playlist
            </a>
          </div>
        )}
        {a} &amp; {b} · {fechaCorta(evento.fecha)}
        <br />
        <span>Invitación hecha por OESTACK</span>
      </footer>

      {!formulario && (
        <>
          <Decoracion tipo="tul" src={tema.assets.tul} d={d.tulAbajo} />
          <Decoracion src={tema.assets['perla-2']} d={d.perlaGrande} />
          <Decoracion src={tema.assets['perla-3']} d={d.perlaChica} />
        </>
      )}
    </section>
  )
}
