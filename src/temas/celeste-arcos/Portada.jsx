import { useEffect, useRef, useState } from 'react'
import Cabecera from './Cabecera.jsx'
import { APERTURA_SIMPLE } from './composicion.js'
import './Portada.css'

// Portada simple: la foto con base en arco, los nombres y la fecha, y "Tocá para abrir" debajo.
// Al tocar, Enter, Espacio o deslizar se funde (600 ms, también con prefers-reduced-motion).
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, onAbierta, onGesto }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { textos } = tema
  const [a, b] = evento.nombres

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.()
    setAbriendo(true)
    timer.current = setTimeout(onAbierta, APERTURA_SIMPLE.fundido)
  }

  const alEmpezarToque = (e) => {
    inicio.current = e.touches[0]
  }
  const alTerminarToque = (e) => {
    const desde = inicio.current
    inicio.current = null
    if (!desde) return
    const hasta = e.changedTouches[0]
    if (Math.hypot(hasta.clientX - desde.clientX, hasta.clientY - desde.clientY) > SALTO_DESLIZAR) abrir()
  }

  return (
    <button
      type="button"
      className={`ca-portada${abriendo ? ' ca-portada--fundido' : ''}`}
      style={{ '--ca-fundido': `${APERTURA_SIMPLE.fundido}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`)}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <Cabecera evento={evento} tema={tema} className="ca-cab--portada" />
      <span className="ca-portada__tocar">{textos.tocar}</span>
    </button>
  )
}
