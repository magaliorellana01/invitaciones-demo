import { DivisorAnillos, MarcoAbierto, RamitaEsquina } from '../Adornos.jsx'
import { Cama } from '../Iconos.jsx'
import Seccion from './Seccion.jsx'

export default function Hospedaje({ evento, tema, funciones }) {
  const { textos } = tema

  return (
    <Seccion clase="ed-hospedaje" funciones={funciones}>
      <div data-aparece>
        <DivisorAnillos className="ed-divisor" />
      </div>
      <div data-aparece>
        <Cama className="ed-icono" />
      </div>
      <h2 className="ed-titulo">{textos.hospedaje}</h2>
      <div data-aparece>
        <MarcoAbierto>
          <ul className="ed-hospedaje__lista">
            {evento.hospedaje.map((h) => (
              <li key={h.nombre}>
                <h3 className="ed-hospedaje__nombre">{h.nombre}</h3>
                {h.distancia && <p className="ed-rotulo">{h.distancia}</p>}
                <p>{h.texto ?? h.detalle}</p>
                {h.mapsUrl && (
                  <a className="ed-pildora" href={h.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${textos.comoLlegar}: ${h.nombre} (se abre en una pestaña nueva)`}>
                    {textos.comoLlegar}
                  </a>
                )}
              </li>
            ))}
          </ul>
          <RamitaEsquina className="ed-ramita-esquina" />
        </MarcoAbierto>
      </div>
    </Seccion>
  )
}
