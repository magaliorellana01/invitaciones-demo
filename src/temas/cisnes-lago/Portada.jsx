import { useEffect, useRef, useState } from 'react'
import { fechaCorta } from '../../logica/fechas.js'
import { ALTO_ESCENA, AMBIENTE, APERTURA, CISNES, NENUFARES, SOBRE, TARJETA_ANIMADA } from './composicion.js'
import './Portada.css'

// Portada: lago, texto, cisnes y sobre. Contrato (ver README):
//   sin funciones.portadaAnimada: sobre abierto y fundido al tocar
//   con funciones.portadaAnimada: ambiente, sobre cerrado y apertura (sello, solapa, tarjeta, fundido)
// Con prefers-reduced-motion no hay ambiente ni apertura: solo el fundido.
// invitado (solo plan Pro con ?i= válido): su nombre aparece sobre la tarjeta que sale del sobre.
const SALTO_DESLIZAR = 40 // px hacia arriba para contar como deslizamiento

const prefiereReducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Portada({ evento, tema, funciones, onAbierta, onGesto, invitado }) {
  const animada = Boolean(funciones?.portadaAnimada)
  const [fase, setFase] = useState('cerrada') // cerrada | abriendo | cerrando
  const [reducido] = useState(prefiereReducido)
  const timers = useRef([])
  const inicioToque = useRef(null)
  const { assets, textos } = tema
  const [a, b] = evento.nombres

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const abrir = () => {
    if (fase !== 'cerrada') return // sin dobles toques
    onGesto?.() // dentro del gesto: acá arranca la música
    const antes = animada && !reducido ? APERTURA.sello + APERTURA.solapa + APERTURA.tarjeta : 0
    setFase(antes ? 'abriendo' : 'cerrando')
    // con nombre en la tarjeta se espera un momento para que se llegue a leer
    const lectura = antes && invitado ? APERTURA.lectura : 0
    if (antes) timers.current.push(setTimeout(() => setFase('cerrando'), antes + lectura))
    timers.current.push(setTimeout(onAbierta, antes + lectura + APERTURA.fundido))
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
  if (fase === 'abriendo') clases.push('cl-portada--abriendo')
  if (fase === 'cerrando') clases.push('cl-portada--cierre')
  // con la apertura completa, el sobre queda abierto mientras dura el fundido
  if (fase === 'cerrando' && animada && !reducido) clases.push('cl-portada--abriendo')
  if (reducido) clases.push('cl-portada--rapido')

  const vars = {
    '--alto-escena': ALTO_ESCENA,
    '--cisnes-ancho': CISNES.ancho / 100,
    '--reflejo': CISNES.reflejoOpacidad / 100,
    '--separacion': CISNES.separacion / 100,
    '--sobre-ancho': SOBRE.ancho / 100,
    '--asoma': SOBRE.asoma / 100,
    '--solapa': SOBRE.solapa,
    '--t-sello': `${APERTURA.sello}ms`,
    '--t-solapa': `${APERTURA.solapa}ms`,
    '--t-tarjeta': `${APERTURA.tarjeta}ms`,
    '--t-fundido': `${APERTURA.fundido}ms`,
    '--tarjeta-adentro': TARJETA_ANIMADA.adentro / 100,
    '--tarjeta-afuera': TARJETA_ANIMADA.afuera / 100,
    '--nombre-arriba': `${TARJETA_ANIMADA.nombreArriba}%`,
    '--cisnes-x': `${AMBIENTE.cisnes.x}px`,
    '--cisnes-y': `${AMBIENTE.cisnes.y}px`,
    '--cisnes-ciclo': `${AMBIENTE.cisnes.ciclo}s`,
    '--nenu-x': `${AMBIENTE.nenufares.x}px`,
    '--nenu-giro': `${AMBIENTE.nenufares.giro}deg`,
    '--nenu-ciclo': `${AMBIENTE.nenufares.ciclo}s`,
    '--nenu-desfasaje': `${-AMBIENTE.nenufares.desfasaje}s`,
    '--agua-opacidad': AMBIENTE.agua.opacidad,
    '--agua-ciclo': `${AMBIENTE.agua.ciclo}s`,
  }

  const sello = assets.sello && (
    <img className="cl-sobre__sello" src={assets.sello} alt="" style={{ left: `${SOBRE.sello.izq}%`, top: `${SOBRE.sello.arriba}%`, width: `${SOBRE.sello.ancho}%` }} />
  )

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
      {animada && <span className="cl-portada__agua" />}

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
          {animada ? (
            <span className="cl-sobre__cuerpo">
              {assets['sobre-fondo'] && <img className="cl-sobre__pieza" src={assets['sobre-fondo']} alt="" />}
              {/* la ventana recorta la tarjeta por debajo del sobre */}
              <span className="cl-sobre__ventana">
                <span className="cl-carta" style={{ left: `${SOBRE.tarjeta.izq}%`, width: `${SOBRE.tarjeta.ancho}%` }}>
                  <span className="cl-carta__hoja">
                    {assets.tarjeta && <img src={assets.tarjeta} alt="" />}
                    {invitado && (
                      <span className="cl-carta__invitado" style={{ '--letras': invitado.nombre.length }}>
                        <span className="cl-carta__nombre">{invitado.nombre}</span>
                        <span className="cl-carta__esperamos">{invitado.lugares === 1 ? textos.esperamos : textos.esperamosVarios}</span>
                      </span>
                    )}
                  </span>
                </span>
              </span>
              {assets['sobre-bolsillo'] && <img className="cl-sobre__pieza cl-sobre__bolsillo" src={assets['sobre-bolsillo']} alt="" />}
              {assets['sobre-solapa'] && <img className="cl-sobre__tapa" src={assets['sobre-solapa']} alt="" />}
              {sello}
            </span>
          ) : (
            <span className="cl-sobre__cuerpo">
              {assets['sobre-solapa'] && <img className="cl-sobre__solapa" src={assets['sobre-solapa']} alt="" />}
              {assets['sobre-fondo'] && <img className="cl-sobre__pieza" src={assets['sobre-fondo']} alt="" />}
              {assets.tarjeta && (
                <img className="cl-sobre__tarjeta" src={assets.tarjeta} alt="" style={{ left: `${SOBRE.tarjeta.izq}%`, width: `${SOBRE.tarjeta.ancho}%` }} />
              )}
              {assets['sobre-bolsillo'] && <img className="cl-sobre__pieza" src={assets['sobre-bolsillo']} alt="" />}
              {sello}
            </span>
          )}
        </span>
      </span>

      <span className="cl-portada__tocar" aria-hidden="true">
        <svg width="22" height="10" viewBox="0 0 22 10" fill="none" stroke="currentColor" strokeWidth="1.2">
          <path d="M1 1l10 8 10-8" />
        </svg>
        {animada ? textos.tocarSobre : textos.tocar}
      </span>
    </button>
  )
}
