import { useEffect, useRef, useState } from 'react'
import { fechaCorta } from '../../logica/fechas.js'
import { ALTO_ESCENA, CISNES, NENUFARES, SOBRE } from './composicion.js'
import './Portada.css'

// Portada: lago, texto, cisnes y sobre abierto. Contrato (ver README): con funciones.portadaAnimada
// va la apertura propia del tema (todavía no diseñada); mientras tanto los 3 planes abren con fundido.
const FUNDIDO_MS = 600
const SALTO_DESLIZAR = 40 // px hacia arriba para contar como deslizamiento

const prefiereReducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Portada({ evento, tema, funciones, onAbierta }) {
  const animada = Boolean(funciones?.portadaAnimada)
  const [cerrando, setCerrando] = useState(false)
  const [reducido] = useState(prefiereReducido)
  const timer = useRef(null)
  const inicioToque = useRef(null)
  const { assets, textos } = tema
  const [a, b] = evento.nombres

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (cerrando) return
    // PREMIUM Y PRO (animada && !reducido): acá va la apertura del sobre antes del fundido
    // (la tarjeta, .cl-sobre__tarjeta, sale del sobre).
    setCerrando(true)
    timer.current = setTimeout(onAbierta, FUNDIDO_MS)
  }

  // Deslizar hacia arriba abre igual que un toque (Enter y Espacio los da el botón)
  const alEmpezarToque = (e) => {
    inicioToque.current = e.touches[0].clientY
  }
  const alTerminarToque = (e) => {
    const inicio = inicioToque.current
    inicioToque.current = null
    if (inicio != null && inicio - e.changedTouches[0].clientY > SALTO_DESLIZAR) abrir()
  }

  const clases = ['cl-portada', animada ? 'cl-portada--animada' : 'cl-portada--simple']
  if (cerrando) clases.push('cl-portada--cierre')
  if (reducido) clases.push('cl-portada--rapido')

  const vars = {
    '--alto-escena': ALTO_ESCENA,
    '--cisnes-ancho': CISNES.ancho / 100,
    '--reflejo': CISNES.reflejoOpacidad / 100,
    '--separacion': CISNES.separacion / 100,
    '--sobre-ancho': SOBRE.ancho / 100,
    '--asoma': SOBRE.asoma / 100,
    '--solapa': SOBRE.solapa,
  }

  return (
    <button
      type="button"
      className={clases.join(' ')}
      style={vars}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`)}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {assets.lago && <img className="cl-portada__lago" src={assets.lago} alt="" decoding="async" />}
      <span className="cl-portada__velo" />

      <span className="cl-portada__texto" aria-hidden="true">
        <span className="cl-portada__titulo">{textos.titulo}</span>
        <span className="cl-portada__sub">{textos.subtitulo}</span>
        <span className="cl-portada__linea" />
        <span className="cl-portada__nombres">
          <span>{a}</span>
          <span className="cl-portada__y">{textos.conector}</span>
          <span>{b}</span>
        </span>
        <span className="cl-portada__fecha">{fechaCorta(evento.fecha)}</span>
        <span className="cl-portada__lugar">
          {evento.recepcion.lugar}, {evento.recepcion.localidad}
        </span>
      </span>

      <span className="cl-escena" aria-hidden="true">
        <span className="cl-estanque">
          {assets.nenufares &&
            NENUFARES.map((n) => (
              <img
                key={n.lado}
                className={`cl-nenufares${n.espejado ? ' cl-nenufares--espejado' : ''}`}
                src={assets.nenufares}
                alt=""
                style={{ [n.lado]: `${-n.fuera}%`, width: `${n.ancho}%`, bottom: `${n.abajo}%` }}
              />
            ))}
          {assets.cisnes && (
            <span className="cl-cisnes">
              <img className="cl-cisnes__ave" src={assets.cisnes} alt="" />
              <img className="cl-cisnes__reflejo" src={assets.cisnes} alt="" />
            </span>
          )}
        </span>

        <span className="cl-sobre">
          <span className="cl-sobre__cuerpo">
            {assets['sobre-solapa'] && <img className="cl-sobre__solapa" src={assets['sobre-solapa']} alt="" />}
            {assets['sobre-fondo'] && <img className="cl-sobre__pieza" src={assets['sobre-fondo']} alt="" />}
            {assets.tarjeta && (
              <img className="cl-sobre__tarjeta" src={assets.tarjeta} alt="" style={{ left: `${SOBRE.tarjeta.izq}%`, width: `${SOBRE.tarjeta.ancho}%` }} />
            )}
            {assets['sobre-bolsillo'] && <img className="cl-sobre__pieza" src={assets['sobre-bolsillo']} alt="" />}
            {assets.sello && (
              <img className="cl-sobre__sello" src={assets.sello} alt="" style={{ left: `${SOBRE.sello.izq}%`, top: `${SOBRE.sello.arriba}%`, width: `${SOBRE.sello.ancho}%` }} />
            )}
          </span>
        </span>
      </span>

      <span className="cl-portada__tocar" aria-hidden="true">
        <svg width="22" height="10" viewBox="0 0 22 10" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M1 1l10 8 10-8" />
        </svg>
        {textos.tocar}
      </span>
    </button>
  )
}
