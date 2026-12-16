import { useRef } from 'react'
import Titulo from '../Titulo.jsx'
import Seccion from './Seccion.jsx'

// Fotos del tema que ocupan el lugar de las propias hasta que existan assets/historia-N.webp
const PROVISORIAS = ['pareja', 'lugar', 'anillos']

export default function Historia({ evento, tema, funciones }) {
  const carril = useRef(null)

  const mover = (delta) => {
    const el = carril.current
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: delta * el.clientWidth, behavior: reducido ? 'auto' : 'smooth' })
  }

  return (
    <Seccion clase="at-historia" funciones={funciones}>
      <Titulo>Nuestra historia</Titulo>
      <p className="at-p">{tema.textos.historia}</p>
      {evento.fotosDeEjemplo && <p className="at-eb">Fotos de ejemplo</p>}
      <div className="at-historia__carril" ref={carril} role="group" aria-roledescription="carrusel" aria-label="Fotos de nuestra historia" tabIndex={0}>
        {evento.galeria.map((f, i) => {
          const propia = tema.assets[`historia-${i + 1}`]
          return (
            <figure key={f.texto}>
              <img src={propia ?? tema.assets[PROVISORIAS[i % PROVISORIAS.length]]} alt={propia ? f.alt : `Imagen de ejemplo: ${f.texto}`} loading="lazy" decoding="async" />
              <figcaption className="at-mano">{f.texto}</figcaption>
            </figure>
          )
        })}
      </div>
      <div className="at-fila">
        <button type="button" className="at-btn at-btn--borde" onClick={() => mover(-1)} aria-label="Foto anterior">
          ‹
        </button>
        <button type="button" className="at-btn at-btn--borde" onClick={() => mover(1)} aria-label="Foto siguiente">
          ›
        </button>
      </div>
    </Seccion>
  )
}
