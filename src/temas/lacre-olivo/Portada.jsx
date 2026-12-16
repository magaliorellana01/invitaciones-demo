import { Component, lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import Portada2D from './Portada2D.jsx'
import { T_ABIERTA, T_CIERRE } from './composicion.js'
import './Portada.css'
import PortadaCSS from './PortadaCSS.jsx'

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

const ESPERA_MAX_3D = 4000 // si la 3D tarda más, se pasa directo a la 2D

// Props: evento, tema, funciones, onAbierta (se llama cuando la portada terminó de ocultarse)
// La 3D es una experiencia animada: sin funciones.portadaAnimada se usa la portada simple.
export default function Portada(props) {
  if (!props.funciones?.portadaAnimada) return <PortadaCSS {...props} />
  return <Portada3DInteractiva {...props} />
}

function Portada3DInteractiva({ evento, tema, onAbierta, onGesto }) {
  const [fase, setFase] = useState('cerrada') // cerrada | abriendo | cerrando
  const [reducido] = useState(prefiereReducido)
  // 3D directo en equipos capaces. La 2D queda de respaldo: gama baja, sin WebGL, error,
  // movimiento reducido o demora excesiva.
  const [sin3d, setSin3d] = useState(() => reducido || esGamaBaja() || !hayWebgl())
  const [listo3d, setListo3d] = useState(false)
  const [rapido, setRapido] = useState(false)
  const [dprMax] = useState(() => (esCelular() ? 1.5 : 2))
  const timers = useRef([])
  const toquePendiente = useRef(false)
  const yaAbre = useRef(false)

  const abrir3d = useCallback(() => {
    if (yaAbre.current) return
    yaAbre.current = true
    setFase('abriendo')
    timers.current.push(setTimeout(() => setFase('cerrando'), T_CIERRE * 1000))
    timers.current.push(setTimeout(onAbierta, T_ABIERTA * 1000))
  }, [onAbierta])

  const abrir2d = useCallback(() => {
    if (yaAbre.current) return
    yaAbre.current = true
    setFase('abriendo')
    setRapido(true)
    timers.current.push(setTimeout(() => setFase('cerrando'), 0))
    timers.current.push(setTimeout(onAbierta, reducido ? 300 : 450))
  }, [onAbierta, reducido])

  // Un toque durante la carga queda registrado: la apertura arranca cuando aparece la 3D
  // o, si se cayó a respaldo, directo con la 2D
  const alListo = useCallback(() => {
    setListo3d(true)
    if (toquePendiente.current) abrir3d()
  }, [abrir3d])
  const alError = useCallback(() => {
    setSin3d(true)
    setListo3d(false)
    if (toquePendiente.current) abrir2d()
  }, [abrir2d])

  // Si la 3D no estuvo lista a tiempo, se reemplaza por la 2D (sin fundido)
  useEffect(() => {
    if (sin3d || listo3d) return undefined
    const id = setTimeout(alError, ESPERA_MAX_3D)
    return () => clearTimeout(id)
  }, [sin3d, listo3d, alError])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const nombres = evento.nombres.join(` ${tema.textos.conector} `)
  const etiqueta = tema.textos.abrirEtiqueta.replace('{nombres}', nombres)

  const alTocar = () => {
    if (fase !== 'cerrada' || toquePendiente.current) return
    toquePendiente.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    if (sin3d) abrir2d()
    else if (listo3d) abrir3d()
  }

  const clases = ['lo-portada']
  if (listo3d && !sin3d) clases.push('lo-portada--3d')
  if (fase !== 'cerrada') clases.push('lo-portada--abriendo')
  if (fase === 'cerrando') clases.push('lo-portada--cierre')
  if (rapido) clases.push('lo-portada--rapido')

  return (
    <button type="button" className={clases.join(' ')} aria-label={etiqueta} onClick={alTocar}>
      {sin3d ? (
        <div className="lo-portada__2d">
          <Portada2D evento={evento} tema={tema} />
        </div>
      ) : (
        <>
          {!listo3d && <span className="lo-portada__cargando" aria-hidden="true" />}
          <Respaldo onError={alError}>
            <Suspense fallback={null}>
              <Escena3D
                evento={evento}
                tema={tema}
                abierta={fase !== 'cerrada'}
                detenido={fase === 'cerrando'}
                dprMax={dprMax}
                onListo={alListo}
                onError={alError}
              />
            </Suspense>
          </Respaldo>
        </>
      )}
      {(sin3d || listo3d) && <span className="lo-portada__ayuda">{tema.textos.abrirAyuda}</span>}
    </button>
  )
}
