import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import Portada2D from './Portada2D.jsx'
import './PortadaLacreOlivo.css'

// La escena 3D (three + R3F) va en su propio chunk
const Escena3D = lazy(() => import('./PortadaLacreOlivo3D.jsx'))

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

export default function PortadaLacreOlivo({ evento, tema, onAbierta }) {
  const [fase, setFase] = useState('cerrada') // cerrada | abriendo | cerrando
  const [listo3d, setListo3d] = useState(false)
  const [sin3d, setSin3d] = useState(() => !hayWebgl())
  const [reducido] = useState(prefiereReducido)
  const [rapido, setRapido] = useState(false)
  const timers = useRef([])

  // Mientras la portada está cerrada el body no scrollea
  useEffect(() => {
    const previo = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previo
    }
  }, [])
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
    const con3d = listo3d && !sin3d && !reducido
    setFase('abriendo')
    if (con3d) {
      timers.current.push(setTimeout(() => setFase('cerrando'), 1700))
      timers.current.push(setTimeout(onAbierta, 2300))
    } else {
      setRapido(true)
      timers.current.push(setTimeout(() => setFase('cerrando'), 0))
      timers.current.push(setTimeout(onAbierta, reducido ? 300 : 450))
      if (!reducido) setSin3d(true)
    }
  }

  const clases = ['portada']
  if (listo3d && !sin3d) clases.push('portada--3d')
  if (fase !== 'cerrada') clases.push('portada--abriendo')
  if (fase === 'cerrando') clases.push('portada--cierre')
  if (rapido) clases.push('portada--rapido')

  return (
    <button type="button" className={clases.join(' ')} aria-label={etiqueta} onClick={abrir}>
      <div className="portada__2d">
        <Portada2D evento={evento} tema={tema} />
      </div>
      {!sin3d && (
        <Respaldo onError={alError}>
          <Suspense fallback={null}>
            <Escena3D
              evento={evento}
              tema={tema}
              abierta={fase !== 'cerrada'}
              reducido={reducido}
              onListo={alListo}
              onError={alError}
            />
          </Suspense>
        </Respaldo>
      )}
      <span className="portada__ayuda">{tema.textos.abrirAyuda}</span>
    </button>
  )
}
