import { useInvitado } from '../../../logica/useInvitado.js'
import { IconoEntradas } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'

// Pases reservados (Pro): con ?i=CODIGO, el cupo del invitado; sin código, el valor por defecto del tema
export default function Pases({ evento, tema, funciones }) {
  const invitado = useInvitado(evento)
  const { textos } = tema
  const cupo = invitado?.lugares ?? textos.pasesPorDefecto

  return (
    <Seccion clase="az-pases" funciones={funciones}>
      <div data-aparece>
        <IconoEntradas className={`az-icono${funciones?.iconosAnimados ? ' az-traza' : ''}`} />
      </div>
      <h2 className="az-titulo">{textos.pases}</h2>
      <p className="az-chico">{textos.pasesReservados}</p>
      <p className="az-pases__fila">
        <span className="az-chico">{textos.pasesParaTi}</span>
        <b className="az-pases__num" data-aparece>
          {cupo}
        </b>
        <span className="az-chico">{cupo === 1 ? textos.pasesLugar : textos.pasesLugares}</span>
      </p>
    </Seccion>
  )
}
