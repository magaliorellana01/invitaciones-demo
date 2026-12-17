import { Pin } from '../Dibujos.jsx'
import Titulo from '../Titulo.jsx'
import Seccion from './Seccion.jsx'
import './Hospedaje.css'

export default function Hospedaje({ evento, tema, funciones }) {
  return (
    <Seccion clase="at-hospedaje" funciones={funciones}>
      <Titulo>{tema.textos.hospedaje}</Titulo>
      <ul className="at-hospedaje__lista">
        {evento.hospedaje.map((h) => (
          <li key={h.nombre}>
            <h3>{h.nombre}</h3>
            {h.distancia && <p className="at-hospedaje__distancia">{h.distancia}</p>}
            <p className="at-p">{h.texto ?? h.detalle}</p>
            {h.mapsUrl && (
              <a className="at-btn" href={h.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${h.nombre}: ver en el mapa (se abre en una pestaña nueva)`}>
                <Pin /> Ver en el mapa
              </a>
            )}
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
