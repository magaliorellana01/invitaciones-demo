import { useEffect, useRef, useState } from 'react'
import { APERTURA_PREMIUM, APERTURA_PRO, APERTURA_SIMPLE } from './composicion.js'
import Collage from './secciones/Collage.jsx'
import './Portada.css'

// Portada.
// - Estándar: un sobre bordó cerrado con el lacre y el monograma sobre papel crema, y "Tocá para abrir" debajo. Se funde (600 ms).
// - Premium (funciones.portadaAnimada) "Sobre de recuerdos": el mismo sobre, con un balanceo leve. Al tocar, Enter, Espacio o
//   deslizar hacia arriba (~3,6 s) el lacre se levanta, la solapa se abre y de adentro salen las piezas de la tapa, que giran y
//   caen en su lugar; el sobre baja y se desvanece y queda la tapa idéntica a la de Estándar. Con prefers-reduced-motion: fundido de 600 ms.
// - Pro (además funciones.invitadoPersonal) "Carpeta con moño": la carpeta bordó con una etiqueta de papel colgada del moño ("Para" y el
//   nombre del invitado escrito a mano, o "Con amor"). Al tocar la etiqueta cae, la carpeta se achica y se funde mientras aparece el
//   sobre de Premium, y sigue su misma secuencia (~4,2 s en total).
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, funciones, onAbierta, onGesto, invitado }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const [ia, ib] = evento.iniciales ?? [a?.[0], b?.[0]]
  const animada = Boolean(funciones?.portadaAnimada)
  const pro = animada && Boolean(funciones?.invitadoPersonal)
  const total = pro ? APERTURA_PRO.total : APERTURA_PREMIUM.total
  const reducido = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    setAbriendo(true)
    timer.current = setTimeout(onAbierta, animada && !reducido() ? total : APERTURA_SIMPLE.fundido)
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

  const clases = ['eb-portada', animada ? 'eb-portada--animada' : abriendo && 'eb-portada--fundido', pro && 'eb-portada--pro', animada && abriendo && 'eb-portada--abriendo'].filter(Boolean).join(' ')
  const monograma = (
    <span className="eb-sobre__monograma">
      {ia}
      <i>&amp;</i>
      {ib}
    </span>
  )
  const sobreAnimado = (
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
  )
  const etiqueta = invitado ? invitado.nombre : textos.conAmor

  return (
    <button
      type="button"
      className={clases}
      style={{ '--eb-fundido': `${APERTURA_SIMPLE.fundido}ms`, '--eb-total': `${total}ms`, ...(pro && { '--eb-pre': `${APERTURA_PRO.previa}ms` }) }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`) + (pro && invitado ? `. ${textos.para} ${invitado.nombre}` : '')}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {animada ? (
        <>
          {pro ? (
            <span className="eb-escena">
              <span className="eb-pro-grupo" aria-hidden="true">
                <span className="eb-pro-carpeta">
                  {assets.carpetaSombra && <img className="eb-pro-carpeta__sombra" src={assets.carpetaSombra} alt="" width="780" height="783" decoding="async" />}
                  {assets.carpeta && <img className="eb-pro-carpeta__img" src={assets.carpeta} alt="" width="700" height="703" decoding="async" />}
                </span>
                <svg className="eb-hilo" viewBox="0 0 78 78" preserveAspectRatio="none" focusable="false">
                  <path d="M34 22.7 Q 54 34 74 23.2" />
                </svg>
                <span className="eb-etiqueta">
                  <span className="eb-etiqueta__papel">
                    <i className="eb-etiqueta__ojal" />
                    {invitado && <span className="eb-etiqueta__para">{textos.para}</span>}
                    <span className="eb-etiqueta__nombre">{etiqueta}</span>
                  </span>
                </span>
              </span>
              {sobreAnimado}
            </span>
          ) : (
            sobreAnimado
          )}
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
