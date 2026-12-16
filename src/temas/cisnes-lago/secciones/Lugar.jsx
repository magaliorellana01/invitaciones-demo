import { useRef } from 'react'
import { linkCalendario } from '../../../logica/calendario.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import Ramita from '../Ramita.jsx'
import './base.css'
import './Lugar.css'

const externo = { target: '_blank', rel: 'noopener noreferrer' }

export default function Lugar({ evento, tema, funciones }) {
  const { ceremonia, recepcion } = evento
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)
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
    <section className={`cl-s cl-lugar${funciones?.iconosAnimados ? ' cl-iconos-vivos' : ''}`} ref={raiz}>
      {tema.assets.paisaje && <img className="cl-lugar__paisaje" src={tema.assets.paisaje} alt="Villa a orillas del lago" loading="lazy" decoding="async" />}
      <span className="cl-lugar__velo" />
      <div className="cl-lugar__encima" data-aparece>
        <h2 className="cl-titulo">Lugar de la celebración</h2>
        <Ramita />
        {funciones?.iconosAnimados && (
          <svg className="cl-lugar__pin" width="30" height="38" viewBox="0 0 24 30" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true" focusable="false">
            <path d="M12 29C5.500 21 2 16 2 11a10 10 0 0 1 20 0c0 5-3.500 10-10 18z" />
            <circle cx="12" cy="11" r="3.500" />
          </svg>
        )}
        <p className="cl-lugar__nombre">{recepcion.lugar}</p>
        <p>
          {recepcion.direccion}, {recepcion.localidad}
        </p>
        <p className="cl-lugar__horarios">
          Ceremonia {ceremonia.hora} h en{' '}
          <a href={ceremonia.mapsUrl} {...externo} aria-label={`${ceremonia.lugar}: ver en Google Maps (se abre en una pestaña nueva)`}>
            {ceremonia.lugar}
          </a>
          <br />
          Fiesta desde las {recepcion.hora} h
        </p>
        <a className="cl-btn cl-btn--pildora" href={recepcion.mapsUrl} {...externo} aria-label="Ver mapa de la recepción (se abre en una pestaña nueva)">
          Ver mapa
        </a>
        {calendario && (
          <a className="cl-btn cl-btn--pildora" href={calendario} {...externo} aria-label="Agendar en el calendario de Google (se abre en una pestaña nueva)">
            Agendar en el calendario
          </a>
        )}
      </div>
    </section>
  )
}
