import { useEffect, useRef, useState } from 'react'
import { fechaCorta } from '../../logica/fechas.js'
import './Portada.css'

// Portada: lago, texto y sobre cerrado. Contrato (ver README): con funciones.portadaAnimada va la
// apertura propia del tema (todavía no diseñada); mientras tanto los 3 planes abren con un fundido.
const FUNDIDO_MS = 600
const FUNDIDO_REDUCIDO_MS = 300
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
    // (se levanta la solapa, sale la tarjeta con assets.tarjeta).
    setCerrando(true)
    timer.current = setTimeout(onAbierta, reducido ? FUNDIDO_REDUCIDO_MS : FUNDIDO_MS)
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

  return (
    <button
      type="button"
      className={clases.join(' ')}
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
          {evento.recepcion.lugar} · {evento.recepcion.localidad}
        </span>
      </span>

      <span className="cl-sobre" aria-hidden="true">
        {assets['sobre-fondo'] && <img className="cl-sobre__fondo" src={assets['sobre-fondo']} alt="" />}
        {/* la tarjeta que sale del sobre va acá, entre el fondo y el bolsillo */}
        {assets['sobre-bolsillo'] && <img className="cl-sobre__bolsillo" src={assets['sobre-bolsillo']} alt="" />}
        {assets['sobre-solapa'] && <img className="cl-sobre__solapa" src={assets['sobre-solapa']} alt="" />}
        {assets.sello && <img className="cl-sobre__sello" src={assets.sello} alt="" />}
      </span>

      <span className="cl-portada__tocar" aria-hidden="true">
        {textos.tocar}
      </span>
    </button>
  )
}
