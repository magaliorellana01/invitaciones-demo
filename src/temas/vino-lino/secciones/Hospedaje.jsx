import { Separador } from '../Adornos.jsx'
import { Pin } from '../Iconos.jsx'
import Seccion from './Seccion.jsx'
import './pro.css'

export default function Hospedaje({ evento, tema, funciones }) {
  const { textos, assets } = tema

  return (
    <Seccion clase="vl-hospedaje" funciones={funciones}>
      <Separador className="vl-corte" />
      <h2 className="vl-subtitulo">{textos.hospedaje}</h2>
      <ul className="vl-hospedaje__lista">
        {evento.hospedaje.map((h) => (
          <li key={h.nombre}>
            <Pin tam={40} className="vl-icono vl-pin" />
            <h3 className="vl-bloque">{h.nombre}</h3>
            {h.distancia && <p className="vl-hospedaje__distancia">{h.distancia}</p>}
            <p>{h.texto ?? h.detalle}</p>
            {h.mapsUrl && (
              <a className="vl-btn" href={h.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${textos.comoLlegar} a ${h.nombre} (se abre en una pestaña nueva)`}>
                {textos.comoLlegar}
              </a>
            )}
          </li>
        ))}
      </ul>
      {assets['flores-rama'] && <img className="vl-flores vl-hospedaje__flores" src={assets['flores-rama']} alt="" loading="lazy" decoding="async" />}
    </Seccion>
  )
}
