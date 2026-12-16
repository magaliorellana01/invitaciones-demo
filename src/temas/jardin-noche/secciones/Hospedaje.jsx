import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import BordeRasgado from '../BordeRasgado.jsx'
import Rosas from '../Rosas.jsx'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Hospedaje.css'

export default function Hospedaje({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)

  return (
    <section className="jn-s jn-papel jn-hospedaje" ref={raiz}>
      <BordeRasgado tema={tema} lado="arriba" corrida={40} />
      <div data-aparece>
          <Titulo>Hospedaje</Titulo>
          <ul className="jn-hospedaje__lista">
            {evento.hospedaje.map((h) => (
              <li key={h.nombre}>
                <h3>{h.nombre}</h3>
                {h.distancia && <p className="jn-hospedaje__distancia">{h.distancia}</p>}
                <p>{h.texto ?? h.detalle}</p>
                {h.mapsUrl && (
                  <a className="jn-btn jn-btn--borde" href={h.mapsUrl} target="_blank" rel="noopener noreferrer" aria-label={`${h.nombre}: ver mapa (se abre en una pestaña nueva)`}>
                    Ver mapa
                  </a>
                )}
              </li>
            ))}
          </ul>
      </div>
      <BordeRasgado tema={tema} lado="abajo" corrida={60} espejado />
      <Rosas tema={tema} posicion="arriba-der" />
    </section>
  )
}
