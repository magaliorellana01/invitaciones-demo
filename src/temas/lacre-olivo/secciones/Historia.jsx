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
      // banda central de la columna: la foto que la cruza es la activa
      { root: el, rootMargin: '0px -45% 0px -45%', threshold: 0 },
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

  // Arrastre con el mouse (el dedo ya funciona con el scroll nativo)
  const arrastre = useRef(null)
  const apretar = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    arrastre.current = { x: e.clientX, left: carril.current.scrollLeft, movio: false }
  }
  const arrastrar = (e) => {
    const a = arrastre.current
    if (!a) return
    const dx = e.clientX - a.x
    if (!a.movio && Math.abs(dx) > 4) {
      a.movio = true
      carril.current.classList.add('lo-historia__carril--arrastrando')
    }
    if (a.movio) carril.current.scrollLeft = a.left - dx
  }
  const soltar = () => {
    const a = arrastre.current
    arrastre.current = null
    if (!a?.movio) return
    const el = carril.current
    el.classList.remove('lo-historia__carril--arrastrando')
    // encaja en la foto más cercana al centro
    const centro = el.scrollLeft + el.clientWidth / 2
    const figs = [...el.querySelectorAll('figure')]
    const cerca = figs.reduce((m, f, i) => (Math.abs(f.offsetLeft + f.offsetWidth / 2 - centro) < Math.abs(figs[m].offsetLeft + figs[m].offsetWidth / 2 - centro) ? i : m), 0)
    ir(cerca)
  }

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
          onPointerDown={apretar}
          onPointerMove={arrastrar}
          onPointerUp={soltar}
          onPointerLeave={soltar}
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
