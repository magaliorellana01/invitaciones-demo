import { useEffect, useRef, useState } from 'react'
import { useParalaje } from '../../comun/3d/useParalaje.js'
import { fechaCorta } from '../../logica/fechas.js'
import { CINTA_ROT_GRADOS, CINTA_Y, RAMAS, T_ABIERTA, T_CIERRE } from './composicion.js'
import './Portada.css'
import './PortadaCSS.css'

// Versión HTML/CSS de la portada, para comparar con la 3D (se elige con ?portada=css).
// Misma composición y mismos tiempos; sin Three.js. Para descartarla: borrar este archivo,
// PortadaCSS.css y la rama ?portada=css de tema.js.

const prefiereReducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const proporcion = () => Math.min(0.8, Math.max(0.4, Math.min(window.innerWidth, 460) / window.innerHeight))

export default function PortadaCSS({ evento, tema, onAbierta }) {
  const [fase, setFase] = useState('cerrada') // cerrada | abriendo | cerrando
  const [reducido] = useState(prefiereReducido)
  const [A] = useState(proporcion)
  const par = useRef(null)
  const timers = useRef([])
  const objetivo = useParalaje({ activo: !reducido, maxGrados: 4 })

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  // Paralaje suave: se acerca al objetivo en cada cuadro y se detiene al cerrar
  useEffect(() => {
    if (reducido || fase === 'cerrando') return undefined
    let id = 0
    let ultimo = performance.now()
    const actual = { x: 0, y: 0 }
    const paso = (ahora) => {
      const dt = Math.min(0.05, (ahora - ultimo) / 1000)
      ultimo = ahora
      const k = 1 - Math.exp(-dt * 4)
      actual.x += (objetivo.current.x - actual.x) * k
      actual.y += (objetivo.current.y - actual.y) * k
      const el = par.current
      if (el) {
        el.style.setProperty('--rx', `${(-actual.x * 180) / Math.PI}deg`)
        el.style.setProperty('--ry', `${(actual.y * 180) / Math.PI}deg`)
        el.style.setProperty('--py', `${Math.sin(ahora / 1000 * 1.1) * 0.006}`)
      }
      id = requestAnimationFrame(paso)
    }
    id = requestAnimationFrame(paso)
    return () => cancelAnimationFrame(id)
  }, [reducido, fase, objetivo])

  const nombres = evento.nombres.join(` ${tema.textos.conector} `)
  const etiqueta = tema.textos.abrirEtiqueta.replace('{nombres}', nombres)
  const [a, b] = evento.nombres.map((n) => n.toLocaleUpperCase('es-AR'))
  const { papel, sello } = tema.assets

  const abrir = () => {
    if (fase !== 'cerrada') return
    setFase('abriendo')
    if (reducido) {
      timers.current.push(setTimeout(() => setFase('cerrando'), 0))
      timers.current.push(setTimeout(onAbierta, 300))
    } else {
      timers.current.push(setTimeout(() => setFase('cerrando'), T_CIERRE * 1000))
      timers.current.push(setTimeout(onAbierta, T_ABIERTA * 1000))
    }
  }

  const clases = ['lo-portada', 'lc-portada']
  if (fase !== 'cerrada') clases.push('lo-portada--abriendo')
  if (fase === 'cerrando') clases.push('lo-portada--cierre')
  if (reducido) clases.push('lo-portada--rapido')

  return (
    <button type="button" className={clases.join(' ')} aria-label={etiqueta} onClick={abrir}>
      <div className="lc-escena" aria-hidden="true" style={{ '--A': A, '--cinta-y': CINTA_Y, '--cinta-rot': `${-CINTA_ROT_GRADOS}deg` }}>
        <div className="lc-par" ref={par}>
          <div className="lc-tarjeta">
            <div className="lc-tapa">
              <div className="lc-cara lc-frente">
                {papel && <img className="lc-papel" src={papel} alt="" />}
                <div className="lc-arco" />
                <p className="lc-monograma">
                  <span>{evento.iniciales[0]}</span>
                  <span>{evento.iniciales[1]}</span>
                </p>
                <p className="lc-nombre lc-nombre--1">{a}</p>
                <p className="lc-conector">{tema.textos.conector}</p>
                <p className="lc-nombre lc-nombre--2">{b}</p>
                <p className="lc-fecha">
                  <i /> <span>{fechaCorta(evento.fecha)}</span> <i />
                </p>
              </div>
              <div className="lc-cara lc-dorso">{papel && <img className="lc-papel" src={papel} alt="" />}</div>
            </div>

            <div className="lc-cinta">
              <div className="lc-cinta__mitad lc-cinta__mitad--i" />
              <div className="lc-cinta__mitad lc-cinta__mitad--d" />
            </div>

            <div className="lc-sello-sombra" />
            {sello ? (
              <img className="lc-sello" src={sello} alt="" />
            ) : (
              <div className="lc-sello lc-sello--css">
                <span>
                  {evento.iniciales[0]}
                  {evento.iniciales[1]}
                </span>
              </div>
            )}

            {RAMAS.map((r) => {
              const src = tema.assets[r.nombre]
              if (!src) return null
              const [ex, ey] = r.esq
              // La rama se ancla por su centro, medido desde la esquina hacia adentro
              const pos = {
                [ex < 0 ? 'left' : 'right']: `${r.cx * 100}%`,
                [ey > 0 ? 'top' : 'bottom']: `${r.cy * 100}%`,
                '--dx': ex * 0.7,
                '--dy': -ey * 0.7,
                '--z': r.z,
                '--ancho': r.ancho,
                '--giro': `rotate(${-r.rot}deg) scaleX(${r.espejo ? -1 : 1})`,
              }
              return (
                <div key={r.nombre} className="lc-rama" style={pos}>
                  <img src={src} alt="" />
                </div>
              )
            })}
          </div>
        </div>
      </div>
      <span className="lo-portada__ayuda">{tema.textos.abrirAyuda}</span>
    </button>
  )
}
