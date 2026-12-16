import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import Portada2D from './Portada2D.jsx'
import './Portada.css'

// La escena 3D (three + R3F) va en su propio chunk y solo se pide si hace falta
const Escena3D = lazy(() => import('./Portada3D.jsx'))

class Respaldo extends Component {
  state = { error: false }
  static getDerivedStateFromError() {
    return { error: true }
  }
  componentDidCatch(e) {
    this.props.onError?.(e)
  }
  render() {
    return this.state.error ? null : this.props.children
  }
}

const hayWebgl = () => {
  try {
    const k = document.createElement('canvas')
    return Boolean(k.getContext('webgl2') || k.getContext('webgl'))
  } catch {
    return false
  }
}

const prefiereReducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// Gama baja: pocos núcleos o poca memoria. Si el navegador no informa el dato, no se descarta.
const esGamaBaja = () =>
  (navigator.hardwareConcurrency ?? Infinity) <= 4 || (navigator.deviceMemory ?? Infinity) <= 3

const esCelular = () => window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 768

// Props: evento, tema, onAbierta (se llama cuando la portada terminó de ocultarse)
export default function Portada({ evento, tema, onAbierta }) {
  const [fase, setFase] = useState('cerrada') // cerrada | abriendo | cerrando
  const [reducido] = useState(prefiereReducido)
  // 2D siempre; la 3D solo si hay WebGL, el equipo no es de gama baja y no pidió menos movimiento
  const [sin3d, setSin3d] = useState(() => reducido || esGamaBaja() || !hayWebgl())
  const [pedir3d, setPedir3d] = useState(false)
  const [listo3d, setListo3d] = useState(false)
  const [rapido, setRapido] = useState(false)
  const [dprMax] = useState(() => (esCelular() ? 1.5 : 2))
  const timers = useRef([])

  // La 2D se pinta primero; recién después se pide el chunk 3D
  useEffect(() => {
    if (sin3d) return undefined
    const pedir = () => setPedir3d(true)
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(pedir, { timeout: 1500 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(pedir, 300)
    return () => clearTimeout(id)
  }, [sin3d])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const alListo = useCallback(() => setListo3d(true), [])
  const alError = useCallback(() => {
    setSin3d(true)
    setListo3d(false)
  }, [])

  const nombres = evento.nombres.join(` ${tema.textos.conector} `)
  const etiqueta = tema.textos.abrirEtiqueta.replace('{nombres}', nombres)

  const abrir = () => {
    if (fase !== 'cerrada') return
    const con3d = listo3d && !sin3d
    setFase('abriendo')
    if (con3d) {
      timers.current.push(setTimeout(() => setFase('cerrando'), 1700))
      timers.current.push(setTimeout(onAbierta, 2300))
    } else {
      // Tocó antes de que la 3D estuviera lista: se abre la 2D y no se carga la 3D
      setRapido(true)
      setSin3d(true)
      timers.current.push(setTimeout(() => setFase('cerrando'), 0))
      timers.current.push(setTimeout(onAbierta, reducido ? 300 : 450))
    }
  }

  const clases = ['lo-portada']
  if (listo3d && !sin3d) clases.push('lo-portada--3d')
  if (fase !== 'cerrada') clases.push('lo-portada--abriendo')
  if (fase === 'cerrando') clases.push('lo-portada--cierre')
  if (rapido) clases.push('lo-portada--rapido')

  return (
    <button type="button" className={clases.join(' ')} aria-label={etiqueta} onClick={abrir}>
      <div className="lo-portada__2d">
        <Portada2D evento={evento} tema={tema} />
      </div>
      {!sin3d && pedir3d && (
        <Respaldo onError={alError}>
          <Suspense fallback={null}>
            <Escena3D
              evento={evento}
              tema={tema}
              abierta={fase !== 'cerrada'}
              detenido={fase === 'cerrando'}
              reducido={reducido}
              dprMax={dprMax}
              onListo={alListo}
              onError={alError}
            />
          </Suspense>
        </Respaldo>
      )}
      <span className="lo-portada__ayuda">{tema.textos.abrirAyuda}</span>
    </button>
  )
}
