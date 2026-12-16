import { linkCalendario } from '../../../logica/calendario.js'
import { Pin } from '../Dibujos.jsx'
import Rasgado from '../Rasgado.jsx'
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
      <Rasgado tema={tema} n={2} lado="arriba" />
      {tema.assets.lugar && <img className="at-lugar__foto" src={tema.assets.lugar} alt="Mesa servida en una terraza junto al lago" loading="lazy" decoding="async" />}
      <div className="at-lugar__tarjeta">
        <h2 className="at-lugar__titulo">Lugar de la celebración</h2>
        <p>
          {recepcion.lugar}
          <br />
          {recepcion.direccion}, {recepcion.localidad}
        </p>
        <p>
          Ceremonia {ceremonia.hora} h en{' '}
          <a href={ceremonia.mapsUrl} {...externo} aria-label={`${ceremonia.lugar}: ver en Google Maps (se abre en una pestaña nueva)`}>
            {ceremonia.lugar}
          </a>
          . Fiesta desde las {recepcion.hora} h.
        </p>
        <a className="at-btn" href={recepcion.mapsUrl} {...externo} aria-label="Ver en el mapa (se abre en una pestaña nueva)">
          <Pin /> Ver en el mapa
        </a>
        {calendario && (
          <a className="at-btn" href={calendario} {...externo} aria-label="Agendar en el calendario de Google (se abre en una pestaña nueva)">
            Agendar
          </a>
        )}
      </div>
      <Rasgado tema={tema} n={3} lado="abajo" espejado />
    </Seccion>
  )
}
