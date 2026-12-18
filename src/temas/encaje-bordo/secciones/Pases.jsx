import { useInvitado } from '../../../logica/useInvitado.js'
import { IconoPase } from './Iconos.jsx'
import IconoAnimado from './IconoAnimado.jsx'
import Seccion from './Seccion.jsx'

// Pases reservados (Pro): tarjeta crema claro con filete bordó y el cupo del invitado; sin código, el valor por defecto del tema
export default function Pases({ evento, tema, funciones }) {
  const invitado = useInvitado(evento)
  const { textos } = tema
  const cupo = invitado?.lugares ?? textos.pasesPorDefecto

  return (
    <Seccion clase="eb-pases" id="eb-pases" funciones={funciones}>
      <div className="eb-tarjeta-claro eb-pases__tarjeta">
        <div>
          <IconoAnimado icono={IconoPase} funciones={funciones} />
          <h2 className="eb-pases__titulo">{textos.pases}</h2>
          <p className="eb-pases__texto">{textos.pasesReservados}</p>
          <p className="eb-pases__cupo" data-aparece>
            <b className="eb-pases__num">{cupo}</b>
            <span>{cupo === 1 ? textos.pasesLugar : textos.pasesLugares}</span>
          </p>
        </div>
      </div>
    </Seccion>
  )
}
