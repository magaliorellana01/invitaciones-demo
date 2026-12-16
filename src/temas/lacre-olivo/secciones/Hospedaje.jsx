import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import Decoracion from '../Decoracion.jsx'
import { DECORACIONES } from '../decoraciones.js'
import './base.css'
import './Hospedaje.css'

export default function Hospedaje({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)

  return (
    <section className="lo-s lo-hospedaje" ref={raiz}>
      <div data-aparece>
        <h2 className="lo-titulo">Hospedaje</h2>
        <p className="lo-eb lo-hospedaje__sub">y traslados</p>
      </div>
      <ul className="lo-hospedaje__lista" data-aparece>
        {evento.hospedaje.map((h) => (
          <li key={h.nombre}>
            <b>{h.nombre}</b>
            {h.distancia && <small className="lo-hospedaje__distancia">{h.distancia}</small>}
            <small>{h.texto ?? h.detalle}</small>
            {h.mapsUrl && (
              <a
                className="lo-btn lo-btn--borde"
                href={h.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${h.nombre}: ver mapa (se abre en una pestaña nueva)`}
              >
                Ver mapa
              </a>
            )}
          </li>
        ))}
      </ul>
      <Decoracion tipo="flor" src={tema.assets['flores-vertical']} d={DECORACIONES.hospedaje.flores} />
    </section>
  )
}
