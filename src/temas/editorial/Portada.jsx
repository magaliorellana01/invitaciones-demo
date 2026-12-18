import { useEffect, useRef, useState } from 'react'
import Cabecera from './Cabecera.jsx'
import { APERTURA_SIMPLE } from './composicion.js'
import './Portada.css'

// Portada: la foto a pantalla completa. Al tocar, Enter, Espacio o deslizar, se funde (también con
// prefers-reduced-motion). La animada de Premium y Pro todavía no está diseñada.
const SALTO_DESLIZAR = 40 // px en cualquier dirección para contar como deslizamiento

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
    onGesto?.() // dentro del gesto: acá arranca la música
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
      className={`ed-portada${abriendo ? ' ed-portada--abriendo' : ''}`}
      style={{ '--ed-fundido': `${APERTURA_SIMPLE.fundido}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`)}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <Cabecera evento={evento} tema={tema}>
        <span className="ed-portada__tocar">{textos.tocar}</span>
      </Cabecera>
    </button>
  )
}
