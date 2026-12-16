import { linkCalendario } from '../../../logica/calendario.js'
import Titulo from '../Titulo.jsx'
import Seccion from './Seccion.jsx'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

export default function Lugar({ evento, tema, funciones }) {
  const { ceremonia, recepcion } = evento
  const [a, b] = evento.nombres
  const calendario = funciones?.calendario
    ? linkCalendario({
        titulo: `Boda de ${a} y ${b}`,
        fecha: evento.fecha,
        horaInicio: ceremonia.hora,
        horaFin: evento.finFiesta,
        lugar: `${recepcion.lugar}, ${recepcion.direccion}, ${recepcion.localidad}`,
        detalles: `Ceremonia: ${ceremonia.lugar} (${ceremonia.hora} h). Recepción: ${recepcion.lugar} (${recepcion.hora} h).`,
      })
    : null

  return (
    <Seccion clase="at-lugar" funciones={funciones}>
      <Titulo>Lugar</Titulo>
      {tema.assets.lugar && <img className="at-foto" src={tema.assets.lugar} alt="El lugar de la fiesta" loading="lazy" decoding="async" />}
      <p className="at-destacado">{recepcion.lugar}</p>
      <p className="at-p">
        {recepcion.direccion}, {recepcion.localidad}
      </p>
      <p className="at-p">
        Ceremonia {ceremonia.hora} h en{' '}
        <a href={ceremonia.mapsUrl} {...externo} aria-label={`${ceremonia.lugar}: ver en Google Maps (se abre en una pestaña nueva)`}>
          {ceremonia.lugar}
        </a>
        <br />
        Fiesta desde las {recepcion.hora} h
      </p>
      <div className="at-botones">
        <a className="at-btn" href={recepcion.mapsUrl} {...externo} aria-label="Ver mapa de la recepción (se abre en una pestaña nueva)">
          Ver mapa
        </a>
        {calendario && (
          <a className="at-btn at-btn--borde" href={calendario} {...externo} aria-label="Agendar en el calendario de Google (se abre en una pestaña nueva)">
            Agendar
          </a>
        )}
      </div>
    </Seccion>
  )
}
