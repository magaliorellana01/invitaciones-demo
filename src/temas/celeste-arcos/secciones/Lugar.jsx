import { linkCalendario } from '../../../logica/calendario.js'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

// Foto del lugar con la tarjeta blanca "Ubicación" que la solapa. Si la ceremonia y la fiesta son en el mismo lugar,
// un solo bloque; si no, los dos.
// Con funciones.calendario, cada bloque suma "Agregar al calendario".
export default function Lugar({ evento, tema, funciones }) {
  const { textos, assets } = tema
  const { ceremonia, recepcion } = evento
  const [a, b] = evento.nombres
  const mismoLugar = ceremonia.lugar === recepcion.lugar
  const direccion = (l) => [l.lugar, l.direccion, l.localidad].filter(Boolean).join(', ')
  const bloques = mismoLugar
    ? [{ titulo: textos.ubicacion, lugar: recepcion, horaFin: evento.finFiesta }]
    : [
        { titulo: textos.ceremonia, lugar: ceremonia, horaFin: recepcion.hora },
        { titulo: textos.recepcion, lugar: recepcion, horaFin: evento.finFiesta },
      ]

  return (
    <Seccion base="" clase="ca-lugar" funciones={funciones}>
      {assets.lugar && <img className="ca-lugar__foto" data-aparece src={assets.lugar} alt="" width="864" height="1152" loading="lazy" decoding="async" />}
      <div className="ca-lugar__tarjeta">
        {bloques.map(({ titulo, lugar, horaFin }) => {
          const agenda = funciones?.calendario
            ? linkCalendario({ titulo: `${titulo}: boda de ${a} y ${b}`, fecha: evento.fecha, horaInicio: lugar.hora, horaFin, lugar: direccion(lugar) })
            : null
          const ubicacion = (
            <a className="ca-boton" href={lugar.mapsUrl} {...externo} aria-label={`${textos.verUbicacion}: ${lugar.lugar} (se abre en una pestaña nueva)`}>
              {textos.verUbicacion}
            </a>
          )
          return (
          <div key={titulo} className="ca-lugar__bloque">
            <h2 className="ca-caligrafia ca-caligrafia--titulo">{titulo}</h2>
            <p className="ca-lugar__hora">{lugar.hora} hs</p>
            <p className="ca-lugar__nombre">{lugar.lugar}</p>
            <p className="ca-lugar__direccion">{[lugar.direccion, lugar.localidad].filter(Boolean).join(', ')}</p>
            {agenda ? (
              <div className="ca-lugar__botones">
                {ubicacion}
                <a className="ca-boton ca-boton--borde" href={agenda} {...externo} aria-label={`${textos.agendar}: ${titulo} (se abre en una pestaña nueva)`}>
                  {textos.agendar}
                </a>
              </div>
            ) : (
              ubicacion
            )}
          </div>
          )
        })}
      </div>
    </Seccion>
  )
}
