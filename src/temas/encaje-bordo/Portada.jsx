import { useEffect, useRef, useState } from 'react'
import { APERTURA_SIMPLE } from './composicion.js'
import './Portada.css'

// Portada simple: un sobre bordó cerrado con el lacre y el monograma sobre papel crema, y "Tocá para abrir" debajo.
// Al tocar, Enter, Espacio o deslizar se funde (600 ms, también con prefers-reduced-motion).
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, onAbierta, onGesto }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const [ia, ib] = evento.iniciales ?? [a?.[0], b?.[0]]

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
      className={`eb-portada${abriendo ? ' eb-portada--fundido' : ''}`}
      style={{ '--eb-fundido': `${APERTURA_SIMPLE.fundido}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`)}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <span className="eb-sobre" aria-hidden="true">
        <svg className="eb-sobre__lineas" viewBox="0 0 100 70" preserveAspectRatio="none" focusable="false">
          <path d="M0 0 L50 40 L100 0" />
          <path d="M0 70 L38 33 M100 70 L62 33" />
        </svg>
        <span className="eb-sobre__monograma">
          {ia}
          <i>&amp;</i>
          {ib}
        </span>
        {assets.lacre && <img className="eb-sobre__lacre" src={assets.lacre} alt="" width="240" height="240" decoding="async" />}
      </span>
      <span className="eb-portada__tocar">{textos.tocar}</span>
    </button>
  )
}
