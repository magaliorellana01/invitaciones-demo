import { IconoCama } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'

// Hospedaje (Pro): opciones cercanas, cada una con su mapa
export default function Hospedaje({ evento, tema, funciones }) {
  const { textos, assets } = tema

  return (
    <Seccion clase="az-hospedaje" funciones={funciones}>
      <div data-aparece>
        <IconoCama className={`az-icono${funciones?.iconosAnimados ? ' az-traza' : ''}`} />
      </div>
      <h2 className="az-titulo">{textos.hospedaje}</h2>
      {assets.ramito && <img className="az-ramito az-ramo az-hospedaje__ramito" data-aparece src={assets.ramito} alt="" width="520" height="240" loading="lazy" decoding="async" />}
      <ul className="az-hospedaje__lista">
        {evento.hospedaje.map((h) => (
          <li key={h.nombre}>
            <h3 className="az-hospedaje__nombre">{h.nombre}</h3>
            {h.distancia && <p className="az-chico">{h.distancia}</p>}
            <p className="az-hospedaje__texto">{h.texto ?? h.detalle}</p>
            {h.mapsUrl && (
              <a className="az-boton" href={h.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${textos.verMapa}: ${h.nombre} (se abre en una pestaña nueva)`}>
                {textos.verMapa}
              </a>
            )}
          </li>
        ))}
      </ul>
    </Seccion>
  )
}
