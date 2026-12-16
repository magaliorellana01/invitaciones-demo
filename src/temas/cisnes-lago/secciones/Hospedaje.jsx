import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Hospedaje.css'

export default function Hospedaje({ evento, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)

  return (
    <section className="cl-s cl-hospedaje" ref={raiz}>
      <div data-aparece>
        <Titulo>Hospedaje</Titulo>
        <ul className="cl-hospedaje__lista">
          {evento.hospedaje.map((h) => (
            <li key={h.nombre}>
              <h3>{h.nombre}</h3>
              {h.distancia && <p className="cl-hospedaje__distancia">{h.distancia}</p>}
              <p>{h.texto ?? h.detalle}</p>
              {h.mapsUrl && (
                <a
                  className="cl-btn cl-btn--pildora"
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
      </div>
    </section>
  )
}
