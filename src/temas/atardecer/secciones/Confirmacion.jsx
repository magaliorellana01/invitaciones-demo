import { fechaDiaMes, fechaLarga } from '../../../logica/fechas.js'
import { linkWhatsapp } from '../../../logica/whatsapp.js'
import { Corazon } from '../Dibujos.jsx'
import Rasgado from '../Rasgado.jsx'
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
      {funciones?.formulario ? (
        <>
          <Titulo sub={tema.textos.rsvpSub}>{tema.textos.rsvpTitulo}</Titulo>
          <FormularioRsvp evento={evento} tema={tema} />
        </>
      ) : (
        <>
          <Titulo sub="tu asistencia">Confirmá</Titulo>
          <p className="at-p">Por favor, confirmá antes del {fechaDiaMes(evento.fechaLimiteConfirmacion)}.</p>
          <div className="at-botones">
            <a className="at-btn" href={confirmar} {...externo}>
              Confirmar
            </a>
            <a className="at-btn" href={rechazar} {...externo}>
              No podemos ir
            </a>
          </div>
        </>
      )}
      {funciones?.enlaces && evento.playlist && (
        <p>
          <a className="at-btn" href={evento.playlist} {...externo} aria-label="Playlist de la fiesta (se abre en una pestaña nueva)">
            <span aria-hidden="true">♪</span> Playlist
          </a>
        </p>
      )}
      <Corazon />
      <p className="at-gracias">{tema.textos.gracias}</p>
      <footer className="at-pie">
        <Rasgado tema={tema} n={2} />
        <div className="at-pie__texto">
          <p className="at-eb">Invitación hecha por OESTACK</p>
          <p className="at-destacado">
            {a} &amp; {b}
          </p>
        </div>
        {tema.assets['gipsofila-esquina'] && <img className="at-pie__ramo" src={tema.assets['gipsofila-esquina']} alt="" loading="lazy" decoding="async" />}
      </footer>
    </Seccion>
  )
}
