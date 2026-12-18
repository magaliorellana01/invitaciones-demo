import { useEffect, useRef, useState } from 'react'
import { Monograma } from './Adornos.jsx'
import './Portada.css'

// Portada simple: papel blanco con el ramo en la esquina y el arreglo abajo, el monograma en el centro.
// Al tocar, Enter, Espacio o deslizar se funde (600 ms, también con prefers-reduced-motion).
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento
const FUNDIDO = 600

export default function Portada({ evento, tema, onAbierta, onGesto }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { textos, assets } = tema
  const [a, b] = evento.nombres

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.()
    setAbriendo(true)
    timer.current = setTimeout(onAbierta, FUNDIDO)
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
      className={`az-portada${abriendo ? ' az-portada--fundido' : ''}`}
      style={{ '--az-fundido': `${FUNDIDO}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`)}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {assets.ramoEsquina && <img className="az-portada__esquina" src={assets.ramoEsquina} alt="" width="680" height="787" />}
      <span className="az-portada__centro">
        <Monograma iniciales={evento.iniciales} />
        <span className="az-portada__nos">{textos.nosCasamos}</span>
        <span className="az-portada__tocar">{textos.tocar}</span>
      </span>
      {assets.ramoPie && <img className="az-portada__pie" src={assets.ramoPie} alt="" width="1100" height="360" />}
    </button>
  )
}
