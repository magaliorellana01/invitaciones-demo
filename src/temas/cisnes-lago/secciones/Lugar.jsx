import { useRef } from 'react'
import { linkCalendario } from '../../../logica/calendario.js'
import { useAparecer } from '../../../logica/useAparecer.js'
import Ramita from '../Ramita.jsx'
import './base.css'
import './Lugar.css'

function IconoUbicacion() {
  return (
    <svg className="cl-lugar__pin" width="14" height="18" viewBox="0 0 14 18" aria-hidden="true" focusable="false">
      <path d="M7 17s6-6.2 6-10A6 6 0 0 0 1 7c0 3.8 6 10 6 10z" fill="none" stroke="currentColor" />
      <circle cx="7" cy="7" r="2" fill="none" stroke="currentColor" />
    </svg>
  )
}

function Ficha({ etiqueta, hora, nombre, direccion, mapsUrl, de, children }) {
  return (
    <div className="cl-lugar__ficha" data-aparece>
      <p className="cl-eb">
        {etiqueta} · {hora} h
      </p>
      <p className="cl-lugar__nombre">{nombre}</p>
      <p className="cl-lugar__direccion">
        <IconoUbicacion />
        {direccion}
      </p>
      <a className="cl-btn cl-btn--borde" href={mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`Cómo llegar ${de} en Google Maps (se abre en una pestaña nueva)`}>
        Cómo llegar
      </a>
      {children}
    </div>
  )
}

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
      <div className="cl-lugar__portal">
        {tema.assets.paisaje && <img src={tema.assets.paisaje} alt="Villa a orillas del lago" loading="lazy" decoding="async" />}
        <div className="cl-lugar__encima">
          <h2 className="cl-titulo">Lugar</h2>
          <Ramita />
          <a className="cl-btn cl-btn--claro" href={recepcion.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Ver mapa de la recepción (se abre en una pestaña nueva)">
            Ver mapa
          </a>
        </div>
      </div>

      <Ficha etiqueta="Ceremonia" hora={ceremonia.hora} nombre={ceremonia.lugar} direccion={`${ceremonia.localidad}, ${ceremonia.provincia}`} mapsUrl={ceremonia.mapsUrl} de="a la ceremonia" />
      <Ficha etiqueta="Recepción" hora={recepcion.hora} nombre={recepcion.lugar} direccion={`${recepcion.direccion}, ${recepcion.localidad}`} mapsUrl={recepcion.mapsUrl} de="a la recepción">
        {calendario && (
          <div className="cl-lugar__agendar">
            <a className="cl-btn cl-btn--borde" href={calendario} target="_blank" rel="noopener noreferrer" aria-label="Agendar en el calendario de Google (se abre en una pestaña nueva)">
              Agendar en el calendario
            </a>
          </div>
        )}
      </Ficha>
    </section>
  )
}
