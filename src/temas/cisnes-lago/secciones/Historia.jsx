import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Historia.css'

// Pinturas del tema que ocupan el lugar de las fotos hasta que existan assets/historia-N.webp
const PROVISORIAS = ['paisaje', 'tarjeta', 'lago']

export default function Historia({ evento, tema, funciones }) {
  const raiz = useRef(null)
  const carril = useRef(null)
  useAparecer(raiz, funciones?.animaciones)

  const mover = (delta) => {
    const el = carril.current
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: delta * el.clientWidth, behavior: reducido ? 'auto' : 'smooth' })
  }

  return (
    <section className="cl-s cl-historia" ref={raiz}>
      <div data-aparece>
        <Titulo>Nuestra historia</Titulo>
        <p className="cl-p">{tema.textos.historia}</p>
        {evento.fotosDeEjemplo && <p className="cl-eb cl-historia__aviso">Fotos de ejemplo</p>}
        <div className="cl-historia__carril" ref={carril} role="group" aria-roledescription="carrusel" aria-label="Fotos de nuestra historia" tabIndex={0}>
          {evento.galeria.map((f, i) => {
            const propia = tema.assets[`historia-${i + 1}`]
            return (
              <figure key={f.texto}>
                <img src={propia ?? tema.assets[PROVISORIAS[i % PROVISORIAS.length]]} alt={propia ? f.alt : `Imagen de ejemplo: ${f.texto}`} loading="lazy" decoding="async" />
                <figcaption>{f.texto}</figcaption>
              </figure>
            )
          })}
        </div>
        <div className="cl-historia__control">
          <button type="button" className="cl-btn cl-btn--borde" onClick={() => mover(-1)} aria-label="Foto anterior">
            ‹
          </button>
          <button type="button" className="cl-btn cl-btn--borde" onClick={() => mover(1)} aria-label="Foto siguiente">
            ›
          </button>
        </div>
      </div>
    </section>
  )
}
