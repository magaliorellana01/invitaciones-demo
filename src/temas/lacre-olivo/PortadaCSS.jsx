import { useEffect, useRef, useState } from 'react'
import { fechaCorta } from '../../logica/fechas.js'
import { APERTURA_VELO, ASPECTO_TARJETA, FECHA, FLORES, MONOGRAMA, NOMBRES, PARED, PERLAS, VELO } from './composicion.js'
import './Portada.css'
import './PortadaCSS.css'

// Portada por defecto: pared, monograma dorado, flores y perlas. Con funciones.portadaAnimada lleva
// un velo de tul que se levanta al tocar; sin ella no hay velo y se abre con un fundido.
// Replica docs/referencia/portada-referencia.html; las medidas están en composicion.js.

const prefiereReducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const FUNDIDO_SIMPLE_MS = 600
const SALTO_DESLIZAR = 40 // px hacia arriba para contar como deslizamiento

const posicion = (p) => ({
  left: p.izq != null ? `${p.izq}%` : undefined,
  right: p.der != null ? `${p.der}%` : undefined,
  top: p.arriba != null ? `${p.arriba}%` : undefined,
  bottom: p.abajo != null ? `${p.abajo}%` : undefined,
})

export default function PortadaCSS({ evento, tema, funciones, onAbierta, onGesto }) {
  const animada = Boolean(funciones?.portadaAnimada)
  const [fase, setFase] = useState('cerrada') // cerrada | abriendo | cerrando
  const [reducido] = useState(prefiereReducido)
  const timers = useRef([])
  const inicioToque = useRef(null)

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const nombres = evento.nombres.join(` ${tema.textos.conector} `)
  const etiqueta = (animada ? tema.textos.veloEtiqueta : tema.textos.abrirEtiqueta).replace('{nombres}', nombres)
  const [a, b] = evento.nombres.map((n) => n.toLocaleUpperCase('es-AR'))
  const { pared, tul } = tema.assets

  const abrir = () => {
    if (fase !== 'cerrada') return
    onGesto?.() // dentro del gesto: acá arranca la música
    setFase('abriendo')
    if (reducido) {
      timers.current.push(setTimeout(() => setFase('cerrando'), 0))
      timers.current.push(setTimeout(onAbierta, 300))
    } else if (!animada) {
      timers.current.push(setTimeout(() => setFase('cerrando'), 0))
      timers.current.push(setTimeout(onAbierta, FUNDIDO_SIMPLE_MS))
    } else {
      timers.current.push(setTimeout(() => setFase('cerrando'), APERTURA_VELO.cierre * 1000))
      timers.current.push(setTimeout(onAbierta, APERTURA_VELO.fin * 1000))
    }
  }

  // Deslizar hacia arriba abre igual que un toque (un toque sin movimiento lo resuelve el click)
  const alEmpezarToque = (e) => {
    inicioToque.current = e.touches[0].clientY
  }
  const alTerminarToque = (e) => {
    const inicio = inicioToque.current
    inicioToque.current = null
    if (inicio != null && inicio - e.changedTouches[0].clientY > SALTO_DESLIZAR) abrir()
  }

  const clases = ['lo-portada', 'lc-portada']
  if (!animada) clases.push('lc-portada--simple')
  // --abriendo dispara las animaciones del velo, las flores y las perlas: solo en la animada
  if (fase !== 'cerrada' && animada) clases.push('lo-portada--abriendo')
  if (fase === 'cerrando') clases.push('lo-portada--cierre')
  if (reducido) clases.push('lo-portada--rapido')

  const vars = {
    '--A': ASPECTO_TARJETA,
    '--mono-top': MONOGRAMA.arriba,
    '--mono-tam': MONOGRAMA.tamano,
    '--mono-montaje': MONOGRAMA.montaje,
    '--mono-baja': MONOGRAMA.bajada,
    '--nom-top': NOMBRES.arriba,
    '--nom-tam': NOMBRES.tamano,
    '--nom-conector': NOMBRES.conector,
    '--fecha-top': FECHA.arriba,
    '--fecha-tam': FECHA.tamano,
    '--fecha-filete': FECHA.filete,
    '--velo-izq': `${VELO.izq}%`,
    '--velo-der': `${VELO.der}%`,
    '--velo-abajo': `${VELO.abajo}%`,
    '--velo-alto': `${VELO.alto}%`,
    '--velo-capa': `${VELO.capaAncho}%`,
    '--velo-texto-top': `${VELO.textoArriba}%`,
    '--velo-texto-tam': VELO.textoTamano,
    '--velo-dur': `${APERTURA_VELO.duracion}s`,
    '--velo-op-ret': `${APERTURA_VELO.opacidadRetraso}s`,
    '--velo-op-dur': `${APERTURA_VELO.opacidadDuracion}s`,
    '--velo-sube': `${APERTURA_VELO.subida}%`,
    '--velo-escala': APERTURA_VELO.escalaY,
    '--velo-skew': `${APERTURA_VELO.inclinacion}deg`,
  }

  return (
    <button
      type="button"
      className={clases.join(' ')}
      aria-label={etiqueta}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <div className="lc-escena" aria-hidden="true" style={vars}>
        <div className="lc-tarjeta" style={{ '--pared-y': `${PARED.posicionY}%` }}>
          {pared && <img className="lc-pared" src={pared} alt="" decoding="async" />}

          {FLORES.map((f) => {
            const src = tema.assets[f.imagen]
            return (
              src && (
                <img
                  key={f.nombre}
                  className={`lc-flor lc-flor--${f.nombre}`}
                  src={src}
                  alt=""
                  decoding="async"
                  style={{
                    ...posicion(f),
                    width: f.ancho != null ? `${f.ancho}%` : undefined,
                    height: f.alto != null ? `${f.alto}%` : undefined,
                    zIndex: f.z,
                    '--rot': `${f.rotacion}deg`,
                    '--sx': f.salida[0],
                    '--sy': f.salida[1],
                  }}
                />
              )
            )
          })}

          <p className="lc-mono">
            <span className="lc-dor">{evento.iniciales[0]}</span>
            <span className="lc-dor lc-mono__j">{evento.iniciales[1]}</span>
          </p>
          <p className="lc-nom">
            {a} <i>{tema.textos.conector}</i>
            <br />
            {b}
          </p>
          <div className="lc-fecha">
            <div className="lc-fecha__filete">
              <i />
              <b />
              <i />
            </div>
            {fechaCorta(evento.fecha)}
          </div>

          {PERLAS.map((p, i) => {
            const src = tema.assets[p.imagen]
            return (
              src && (
                <img
                  key={i}
                  className="lc-perla"
                  src={src}
                  alt=""
                  decoding="async"
                  style={{ ...posicion(p), width: `${p.ancho}%` }}
                />
              )
            )
          })}

          <div className="lc-velo">
            {animada && <div className="lc-velo__bruma" />}
            {animada &&
              tul &&
              VELO.capas.map((c, i) => (
                <img
                  key={i}
                  className="lc-velo__capa"
                  src={tul}
                  alt=""
                  decoding="async"
                  style={{
                    left: `${c.izq}%`,
                    top: `${c.arriba}%`,
                    transform: `rotate(${c.rotacion}deg)${c.espejada ? ' scaleX(-1)' : ''}`,
                  }}
                />
              ))}
            <p className="lc-velo__texto">{animada ? tema.textos.velo : tema.textos.tocar}</p>
          </div>
        </div>
      </div>
    </button>
  )
}
