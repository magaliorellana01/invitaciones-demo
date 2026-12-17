import { useEffect, useRef, useState } from 'react'
import { fechaCorta, fechaLarga } from '../../logica/fechas.js'
import { APERTURA_ANIMADA, APERTURA_SIMPLE, PAUSA_REDUCIDA, PRESENTADA, SOBRE } from './composicion.js'
import { Corazon } from './Iconos.jsx'
import './Portada.css'

// Portada: un sobre cerrado sobre lino. Al tocar, Enter, Espacio o deslizar se va el sello, se abre la solapa,
// sale una tarjeta que crece hasta ocupar la pantalla y todo se funde. Con prefers-reduced-motion, solo el fundido.
// Con funciones.portadaAnimada (Premium y Pro), antes respira una luz cálida y en la tarjeta se revela la foto
// como en un cuarto oscuro y se escriben los nombres (con movimiento reducido, los dos completos).
const SALTO_DESLIZAR = 40 // px en cualquier dirección para contar como deslizamiento

const pct = (valor, total) => `${(valor / total) * 100}%`
const { tarjeta } = SOBRE
const VARIABLES = {
  ...Object.fromEntries(Object.entries(APERTURA_SIMPLE).map(([etapa, ms]) => [`--vl-${etapa}`, `${ms}ms`])),
  '--vl-tarjeta-x': pct(tarjeta.x, SOBRE.ancho),
  '--vl-tarjeta-y': pct(tarjeta.y, SOBRE.alto),
  '--vl-tarjeta-ancho': pct(tarjeta.ancho, SOBRE.ancho),
  '--vl-tarjeta-alto': pct(tarjeta.alto, SOBRE.alto),
  '--vl-tarjeta-salida': pct(tarjeta.salidaY, SOBRE.alto),
}

const sumar = (tiempos) => Object.values(tiempos).reduce((suma, ms) => suma + ms, 0)

// duración (--va-x) y comienzo (--va-desde-x) de cada etapa de la animada
const VARIABLES_ANIMADA = {
  ...Object.fromEntries(
    Object.entries(APERTURA_ANIMADA).flatMap(([etapa, ms], i, etapas) => [
      [`--va-${etapa}`, `${ms}ms`],
      [`--va-desde-${etapa}`, `${sumar(Object.fromEntries(etapas.slice(0, i)))}ms`],
    ]),
  ),
  ...Object.fromEntries(Object.entries(PRESENTADA).map(([nombre, fraccion]) => [`--vl-presentada-${nombre}`, fraccion])),
}

export default function Portada({ evento, tema, funciones, onAbierta, onGesto, invitado }) {
  const animada = Boolean(funciones?.portadaAnimada)
  const [apertura, setApertura] = useState(null) // null | 'sobre' | 'fundido' | 'cuarto' | 'quieta'
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const sobre = useRef(null)
  const { assets, textos } = tema
  const [a, b] = evento.nombres

  useEffect(() => () => clearTimeout(timer.current), [])

  // cuánto le falta a la tarjeta para cubrir la portada, medido desde el sobre
  const medir = (portada) => {
    const p = portada.getBoundingClientRect()
    const s = sobre.current.getBoundingClientRect()
    const medidas = { x: p.left - s.left, y: p.top - s.top, ancho: p.width, alto: p.height }
    for (const [nombre, valor] of Object.entries(medidas)) portada.style.setProperty(`--vl-pantalla-${nombre}`, `${valor}px`)
  }

  const abrir = (portada) => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    const reducido = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reducido || animada) medir(portada)
    if (animada) {
      setApertura(reducido ? 'quieta' : 'cuarto')
      timer.current = setTimeout(onAbierta, reducido ? PAUSA_REDUCIDA + APERTURA_ANIMADA.fundido : sumar(APERTURA_ANIMADA))
    } else {
      setApertura(reducido ? 'fundido' : 'sobre')
      timer.current = setTimeout(onAbierta, reducido ? APERTURA_SIMPLE.fundido : sumar(APERTURA_SIMPLE))
    }
  }

  const alEmpezarToque = (e) => {
    inicio.current = e.touches[0]
  }
  const alTerminarToque = (e) => {
    const desde = inicio.current
    inicio.current = null
    if (!desde) return
    const hasta = e.changedTouches[0]
    if (Math.hypot(hasta.clientX - desde.clientX, hasta.clientY - desde.clientY) > SALTO_DESLIZAR) abrir(e.currentTarget)
  }

  return (
    <button
      type="button"
      className={`vl-portada${animada ? ' vl-portada--animada' : ''}${apertura ? ` vl-portada--${apertura}` : ''}`}
      style={animada ? { ...VARIABLES, ...VARIABLES_ANIMADA, '--va-reducida': `${PAUSA_REDUCIDA}ms` } : VARIABLES}
      aria-label={`${textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`)}${invitado ? `. ${textos.para.replace('{nombre}', invitado.nombre)}` : ''}`}
      onClick={(e) => abrir(e.currentTarget)}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {/* las capas, de atrás hacia adelante; la solapa pasa detrás del fondo cuando supera los 90° */}
      <span ref={sobre} className="vl-envio" style={{ aspectRatio: `${SOBRE.ancho} / ${SOBRE.alto}` }}>
        <img className="vl-envio__fondo" src={assets['sobre-fondo']} alt="" />
        <span className={`vl-tarjeta${animada ? ' vl-tarjeta--foto' : ''}`}>
          {animada && (
            <span className="vl-revelado">
              <img src={assets.portada} alt="" />
            </span>
          )}
          <span className="vl-tarjeta__sobretitulo">{textos.subtitulo}</span>
          <span className="vl-tarjeta__nombres">
            {a} &amp; {b}
          </span>
          {animada && invitado && <span className="vl-tarjeta__para">{textos.para.replace('{nombre}', invitado.nombre)}</span>}
        </span>
        <img className="vl-envio__frente" src={assets['sobre-frente']} alt="" />
        <img
          className="vl-envio__solapa"
          src={assets['sobre-solapa']}
          alt=""
          style={{ top: pct(SOBRE.solapaY, SOBRE.alto), height: pct(SOBRE.solapaAlto, SOBRE.alto) }}
        />
        <img
          className="vl-envio__sello"
          src={assets.sello}
          alt=""
          style={{ left: pct(SOBRE.sello.x, SOBRE.ancho), top: pct(SOBRE.sello.y, SOBRE.alto), width: pct(SOBRE.sello.ancho, SOBRE.ancho) }}
        />
      </span>
      <span className="vl-cabecera__nombres">
        {a} &amp; {b}
      </span>
      <time className="vl-cabecera__fecha" dateTime={evento.fecha} aria-label={fechaLarga(evento.fecha)}>
        {fechaCorta(evento.fecha).replaceAll('.', ' . ')}
      </time>
      <span className="vl-portada__tocar">
        {textos.tocar}
        <Corazon tam={18} grosor={2.8} />
      </span>
    </button>
  )
}
