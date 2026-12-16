import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import Titulo from '../Titulo.jsx'
import FormularioRsvp from './FormularioRsvp.jsx'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

export default function Confirmacion({ evento, tema, funciones }) {
  const [a, b] = evento.nombres
  const pareja = `${a} y ${b}`
  const confirmar = linkWhatsapp(`¡Hola! Confirmo mi asistencia a la boda de ${pareja} (${fechaLarga(evento.fecha)}).`)
  const rechazar = linkWhatsapp(`¡Hola! Lamentablemente no vamos a poder acompañarlos en la boda de ${pareja}.`)

  return (
    <Seccion clase="at-confirmacion" funciones={funciones}>
      <Titulo>Confirmá tu asistencia</Titulo>
      {funciones?.formulario ? (
        <FormularioRsvp evento={evento} />
      ) : (
        <>
          <p className="at-p">Por favor, confirmá antes del {fechaDiaMes(evento.fechaLimiteConfirmacion)}.</p>
          <div className="at-botones">
            <a className="at-btn" href={confirmar} {...externo}>
              Confirmar
            </a>
            <a className="at-btn at-btn--borde" href={rechazar} {...externo}>
              No podemos ir
            </a>
          </div>
        </>
      )}
      {funciones?.enlaces && evento.playlist && (
        <p>
          <a className="at-btn at-btn--borde" href={evento.playlist} {...externo} aria-label="Playlist de la fiesta (se abre en una pestaña nueva)">
            <span aria-hidden="true">♪</span> Playlist
          </a>
        </p>
      )}
      <footer className="at-pie">
        <p className="at-mano">{tema.textos.frase}</p>
        <p className="at-destacado">
          {a} &amp; {b}
        </p>
        <p className="at-eb">Invitación hecha por OESTACK</p>
      </footer>
    </Seccion>
  )
}
