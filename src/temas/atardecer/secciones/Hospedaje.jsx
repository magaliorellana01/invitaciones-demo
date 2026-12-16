import Titulo from '../Titulo.jsx'
import Seccion from './Seccion.jsx'

export default function Hospedaje({ evento, funciones }) {
  return (
    <Seccion clase="at-hospedaje" funciones={funciones}>
      <Titulo>Hospedaje</Titulo>
      <ul className="at-hospedaje__lista">
        {evento.hospedaje.map((h) => (
          <li key={h.nombre}>
            <h3>{h.nombre}</h3>
            {h.distancia && <p className="at-eb">{h.distancia}</p>}
            <p className="at-p">{h.texto ?? h.detalle}</p>
            {h.mapsUrl && (
              <a className="at-btn at-btn--borde" href={h.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${h.nombre}: ver mapa (se abre en una pestaña nueva)`}>
                Ver mapa
              </a>
            )}
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
