import { linkCalendario } from '../../../logica/calendario.js'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// Hora y lugar. Si la ceremonia y la fiesta son en el mismo lugar se muestra un solo bloque.
// Con funciones.calendario, cada bloque suma "Agregar al calendario".
export default function Lugar({ evento, tema, funciones }) {
  const { textos } = tema
  const { ceremonia, recepcion } = evento
  const [a, b] = evento.nombres
  const mismoLugar = ceremonia.lugar === recepcion.lugar
  const direccion = (l) => [l.lugar, l.direccion, l.localidad].filter(Boolean).join(', ')
  const bloques = mismoLugar
    ? [{ titulo: textos.ceremoniaYRecepcion, lugar: recepcion, horaFin: evento.finFiesta }]
    : [
        { titulo: textos.ceremonia, lugar: ceremonia, horaFin: recepcion.hora },
        { titulo: textos.recepcion, lugar: recepcion, horaFin: evento.finFiesta },
      ]

  return (
    <Seccion clase="az-lugar" funciones={funciones}>
      {bloques.map(({ titulo, lugar, horaFin }) => {
        const agenda = funciones?.calendario
          ? linkCalendario({ titulo: `${titulo}: boda de ${a} y ${b}`, fecha: evento.fecha, horaInicio: lugar.hora, horaFin, lugar: direccion(lugar) })
          : null
        return (
          <div key={titulo} className="az-lugar__bloque">
            <p className="az-lugar__hora">{lugar.hora} hs</p>
            <h2 className="az-titulo">{titulo}</h2>
            <p className="az-lugar__nombre">{lugar.lugar}</p>
            <p className="az-lugar__direccion">{[lugar.direccion, lugar.localidad].filter(Boolean).join(', ')}</p>
            <div className="az-lugar__botones">
              <a className="az-boton" href={lugar.mapsUrl} {...externo} aria-label={`${textos.verUbicacion}: ${lugar.lugar} (se abre en una pestaña nueva)`}>
                {textos.verUbicacion}
              </a>
              {agenda && (
                <a className="az-boton az-boton--borde" href={agenda} {...externo} aria-label={`${textos.agendar}: ${titulo} (se abre en una pestaña nueva)`}>
                  {textos.agendar}
                </a>
              )}
            </div>
          </div>
        )
      })}
    </Seccion>
  )
}
