import { IconoCama } from '../Adornos.jsx'
import Panel from './Panel.jsx'

// Hospedaje (Pro): panel blanco con arco de borde fino celeste y las opciones cercanas, cada una con su mapa
export default function Hospedaje({ evento, tema, funciones }) {
  const { textos } = tema

  return (
    <Panel clase="ca-panel--blanco ca-hospedaje" funciones={funciones}>
      <div data-aparece>
        <IconoCama className={`ca-icono${funciones?.iconosAnimados ? ' ca-traza' : ''}`} />
      </div>
      <h2 className="ca-caligrafia ca-caligrafia--titulo">{textos.hospedaje}</h2>
      <ul className="ca-hospedaje__lista">
        {evento.hospedaje.map((h) => (
          <li key={h.nombre}>
            <h3 className="ca-hospedaje__nombre">{h.nombre}</h3>
            {h.distancia && <p className="ca-chico">{h.distancia}</p>}
            <p className="ca-hospedaje__texto">{h.texto ?? h.detalle}</p>
            {h.mapsUrl && (
              <a className="ca-boton" href={h.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${textos.verMapa}: ${h.nombre} (se abre en una pestaña nueva)`}>
                {textos.verMapa}
              </a>
            )}
          </li>
        ))}
      </ul>
    </Panel>
  )
}
