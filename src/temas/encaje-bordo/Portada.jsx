import { useEffect, useRef, useState } from 'react'
import { APERTURA_PREMIUM, APERTURA_SIMPLE } from './composicion.js'
import Collage from './secciones/Collage.jsx'
import './Portada.css'

// Portada.
// - Estándar: un sobre bordó cerrado con el lacre y el monograma sobre papel crema, y "Tocá para abrir" debajo. Se funde (600 ms).
// - Premium y Pro (funciones.portadaAnimada) "Sobre de recuerdos": el mismo sobre, con un balanceo leve. Al tocar, Enter, Espacio o
//   deslizar hacia arriba (~3,6 s) el lacre se levanta, la solapa se abre y de adentro salen las piezas de la tapa, que giran y
//   caen en su lugar; el sobre baja y se desvanece y queda la tapa idéntica a la de Estándar. Con prefers-reduced-motion: fundido de 600 ms.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, funciones, onAbierta, onGesto }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const [ia, ib] = evento.iniciales ?? [a?.[0], b?.[0]]
  const animada = Boolean(funciones?.portadaAnimada)
  const reducido = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    setAbriendo(true)
    timer.current = setTimeout(onAbierta, animada && !reducido() ? APERTURA_PREMIUM.total : APERTURA_SIMPLE.fundido)
  }

  const alEmpezarToque = (e) => {
    inicio.current = e.touches[0]
  }
  const alTerminarToque = (e) => {
    const desde = inicio.current
    inicio.current = null
    if (!desde) return
    const hasta = e.changedTouches[0]
    const dx = hasta.clientX - desde.clientX
    const dy = hasta.clientY - desde.clientY
    if (animada) {
      // la portada animada pide deslizar hacia arriba
      if (-dy > SALTO_DESLIZAR && -dy > Math.abs(dx)) abrir()
    } else if (Math.hypot(dx, dy) > SALTO_DESLIZAR) abrir()
  }

  const clases = ['eb-portada', animada ? 'eb-portada--animada' : abriendo && 'eb-portada--fundido', animada && abriendo && 'eb-portada--abriendo'].filter(Boolean).join(' ')
  const monograma = (
    <span className="eb-sobre__monograma">
      {ia}
      <i>&amp;</i>
      {ib}
    </span>
  )

  return (
    <button
      type="button"
      className={clases}
      style={{ '--eb-fundido': `${APERTURA_SIMPLE.fundido}ms`, '--eb-total': `${APERTURA_PREMIUM.total}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`)}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {animada ? (
        <>
          <span className="eb-sobre eb-sobre--animado" aria-hidden="true">
            <span className="eb-sobre__fondo" />
            <span className="eb-sobre__frente">
              <svg viewBox="0 0 100 70" preserveAspectRatio="none" focusable="false">
                <path d="M0 70 L38 33 M100 70 L62 33" />
              </svg>
            </span>
            <span className="eb-sobre__solapa">
              <span className="eb-sobre__cara eb-sobre__cara--frente">
                <svg viewBox="0 0 100 70" preserveAspectRatio="none" focusable="false">
                  <path d="M0 0 L50 40 L100 0" />
                </svg>
                {monograma}
              </span>
              <span className="eb-sobre__cara eb-sobre__cara--dorso" />
            </span>
            {assets.lacre && <img className="eb-sobre__lacre" src={assets.lacre} alt="" width="240" height="240" decoding="async" />}
          </span>
          <span className="eb-portada__piezas" aria-hidden="true">
            <Collage evento={evento} tema={tema} portada />
          </span>
        </>
      ) : (
        <span className="eb-sobre" aria-hidden="true">
          <svg className="eb-sobre__lineas" viewBox="0 0 100 70" preserveAspectRatio="none" focusable="false">
            <path d="M0 0 L50 40 L100 0" />
            <path d="M0 70 L38 33 M100 70 L62 33" />
          </svg>
          {monograma}
          {assets.lacre && <img className="eb-sobre__lacre" src={assets.lacre} alt="" width="240" height="240" decoding="async" />}
        </span>
      )}
      <span className="eb-portada__tocar">{textos.tocar}</span>
    </button>
  )
}
