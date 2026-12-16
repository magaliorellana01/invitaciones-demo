import { useCallback, useEffect, useRef, useState } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import './base.css'
import './Historia.css'

export default function Historia({ evento, tema, funciones }) {
  const raiz = useRef(null)
  const carril = useRef(null)
  const [activa, setActiva] = useState(0)
  const fotos = evento.galeria
  useAparecer(raiz, funciones?.animaciones)

  // Punto activo: la foto más visible dentro del carril
  useEffect(() => {
    const el = carril.current
    if (!el || typeof IntersectionObserver === 'undefined') return undefined
    const obs = new IntersectionObserver(
      (entradas) => {
        const visible = entradas.find((e) => e.isIntersecting)
        if (visible) setActiva(Number(visible.target.dataset.indice))
      },
      { root: el, threshold: 0.6 },
    )
    el.querySelectorAll('figure').forEach((f) => obs.observe(f))
    return () => obs.disconnect()
  }, [])

  const ir = useCallback((indice) => {
    const el = carril.current
    const fig = el?.querySelectorAll('figure')[indice]
    if (!fig) return
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollTo({ left: fig.offsetLeft - (el.clientWidth - fig.offsetWidth) / 2, behavior: reducido ? 'auto' : 'smooth' })
  }, [])

  const mover = (delta) => ir(Math.min(fotos.length - 1, Math.max(0, activa + delta)))
  const teclas = (e) => {
    if (e.key === 'ArrowRight') mover(1)
    else if (e.key === 'ArrowLeft') mover(-1)
    else return
    e.preventDefault()
  }

  return (
    <section className="lo-s lo-historia" ref={raiz}>
      <div data-aparece>
        <h2 className="lo-titulo">Nuestra historia</h2>
        {evento.fotosDeEjemplo && <p className="lo-historia__aviso">Fotos de ejemplo</p>}
      </div>

      <div data-aparece>
        <div
          className="lo-historia__carril"
          ref={carril}
          role="group"
          aria-roledescription="carrusel"
          aria-label="Fotos de nuestra historia"
          tabIndex={0}
          onKeyDown={teclas}
        >
          {fotos.map((f, i) => (
            <figure key={f.texto} data-indice={i} aria-label={`Foto ${i + 1} de ${fotos.length}`}>
              <img
                className={f.ajuste === 'contener' ? 'lo-historia__foto--contener' : undefined}
                src={tema.assets[`historia-${i + 1}`] ?? tema.assets[f.src]}
                alt={f.alt}
                loading="lazy"
                decoding="async"
              />
              <figcaption>{f.texto}</figcaption>
            </figure>
          ))}
        </div>

        <div className="lo-historia__control">
          <button type="button" className="lo-historia__flecha" onClick={() => mover(-1)} disabled={activa === 0} aria-label="Foto anterior">
            <span aria-hidden="true">‹</span>
          </button>
          <div className="lo-historia__puntos" aria-hidden="true">
            {fotos.map((f, i) => (
              <i key={f.texto} className={i === activa ? 'on' : undefined} />
            ))}
          </div>
          <button type="button" className="lo-historia__flecha" onClick={() => mover(1)} disabled={activa === fotos.length - 1} aria-label="Foto siguiente">
            <span aria-hidden="true">›</span>
          </button>
        </div>
      </div>
    </section>
  )
}
