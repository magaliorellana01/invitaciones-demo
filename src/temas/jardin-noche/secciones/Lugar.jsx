import { useRef } from 'react'
import { linkCalendario } from '../../../logica/calendario.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import BordeRasgado from '../BordeRasgado.jsx'
import Rosas from '../Rosas.jsx'
import Titulo from '../Titulo.jsx'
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
    <section className={`jn-s jn-foto jn-lugar${funciones?.iconosAnimados ? ' jn-iconos-vivos' : ''}`} ref={raiz}>
      <div className="jn-foto__capa">
        {tema.assets.salon && <img className="jn-foto__img" src={tema.assets.salon} alt="Salón con arañas de cristal y mesas con velas" loading="lazy" decoding="async" />}
        <span className="jn-foto__velo" />
      </div>
      <div className="jn-foto__encima" data-aparece>
        {funciones?.iconosAnimados && (
          <svg className="jn-lugar__pin" width="28" height="35" viewBox="0 0 24 30" fill="none" stroke="currentColor" strokeWidth="1.1" aria-hidden="true" focusable="false">
            <path d="M12 29C5.500 21 2 16 2 11a10 10 0 0 1 20 0c0 5-3.500 10-10 18z" />
            <circle cx="12" cy="11" r="3.500" />
          </svg>
        )}
        <Titulo>Lugar</Titulo>
        <p className="jn-lugar__nombre">{recepcion.lugar}</p>
        <p>
          {recepcion.direccion}, {recepcion.localidad}
        </p>
        <p className="jn-lugar__horarios">
          Ceremonia {ceremonia.hora} h en{' '}
          <a href={ceremonia.mapsUrl} {...externo} aria-label={`${ceremonia.lugar}: ver en Google Maps (se abre en una pestaña nueva)`}>
            {ceremonia.lugar}
          </a>
          <br />
          Fiesta desde las {recepcion.hora} h
        </p>
        <div className="jn-botones">
          <a className="jn-btn jn-btn--claro" href={recepcion.mapsUrl} {...externo} aria-label="Ver mapa de la recepción (se abre en una pestaña nueva)">
            Ver mapa
          </a>
          {calendario && (
            <a className="jn-btn jn-btn--claro" href={calendario} {...externo} aria-label="Agendar en el calendario de Google (se abre en una pestaña nueva)">
              Agendar
            </a>
          )}
        </div>
      </div>
      <BordeRasgado tema={tema} lado="abajo" corrida={20} />
      <Rosas tema={tema} posicion="abajo-der" />
    </section>
  )
}
