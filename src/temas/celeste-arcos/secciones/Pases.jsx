import { useInvitado } from '../../../logica/useInvitado.js'
import { IconoEntradas } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'

// Pases reservados (Pro): con ?i=CODIGO, el cupo del invitado; sin código, el valor por defecto del tema
export default function Pases({ evento, tema, funciones }) {
  const invitado = useInvitado(evento)
  const { textos } = tema
  const cupo = invitado?.lugares ?? textos.pasesPorDefecto

  return (
    <Seccion clase="ca-pases" funciones={funciones}>
      <div data-aparece>
        <IconoEntradas className={`ca-icono${funciones?.iconosAnimados ? ' ca-traza' : ''}`} />
      </div>
      <h2 className="ca-caligrafia ca-caligrafia--titulo">{textos.pases}</h2>
      <p className="ca-chico">{textos.pasesReservados}</p>
      <p className="ca-pases__circulo" data-aparece>
        <b className="ca-pases__num">{cupo}</b>
        <span className="ca-chico">{cupo === 1 ? textos.pasesLugar : textos.pasesLugares}</span>
      </p>
    </Seccion>
  )
}
