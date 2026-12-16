import { useEffect, useRef, useState } from 'react'
import { fechaCorta } from '../../logica/fechas.js'
import { ARCO, ASPECTO_TARJETA, CINTA, CINTA_Y, FLORES, PERLAS, T_ABIERTA, T_CIERRE, TEXTOS, TUL } from './composicion.js'
import './Portada.css'
import './PortadaCSS.css'

// Portada por defecto, hecha con capas HTML/CSS e imágenes (sin Three.js).
// Todas las piezas se posicionan en porcentajes de la tarjeta (ver composicion.js).

const prefiereReducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

const estilo = (p, extra = {}) => ({
  '--x': p.x,
  '--y': p.y,
  '--ancho': p.ancho,
  '--rot': p.rotacion ?? 0,
  '--op': p.opacidad ?? 1,
  '--z': p.z ?? 0,
  ...extra,
})

export default function PortadaCSS({ evento, tema, onAbierta }) {
  const [fase, setFase] = useState('cerrada') // cerrada | abriendo | cerrando
  const [reducido] = useState(prefiereReducido)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const nombres = evento.nombres.join(` ${tema.textos.conector} `)
  const etiqueta = tema.textos.abrirEtiqueta.replace('{nombres}', nombres)
  const [a, b] = evento.nombres.map((n) => n.toLocaleUpperCase('es-AR'))
  const { papel, sello, cinta, tul } = tema.assets
  const { monograma, nombres: tn, filete, fecha } = TEXTOS

  const abrir = () => {
    if (fase !== 'cerrada') return
    setFase('abriendo')
    if (reducido) {
      timers.current.push(setTimeout(() => setFase('cerrando'), 0))
      timers.current.push(setTimeout(onAbierta, 300))
    } else {
      timers.current.push(setTimeout(() => setFase('cerrando'), T_CIERRE * 1000))
      timers.current.push(setTimeout(onAbierta, T_ABIERTA * 1000))
    }
  }

  const clases = ['lo-portada', 'lc-portada']
  if (fase !== 'cerrada') clases.push('lo-portada--abriendo')
  if (fase === 'cerrando') clases.push('lo-portada--cierre')
  if (reducido) clases.push('lo-portada--rapido')

  const arco = (r, clase) => {
    const radio = (r.der - r.izq) / 2
    return (
      <path
        className={clase}
        d={`M${r.izq} ${r.abajo} V${r.arriba + radio} A${radio} ${radio} 0 0 1 ${r.der} ${r.arriba + radio} V${r.abajo}`}
      />
    )
  }

  return (
    <button type="button" className={clases.join(' ')} aria-label={etiqueta} onClick={abrir}>
      <div
        className="lc-escena"
        aria-hidden="true"
        style={{ '--A': ASPECTO_TARJETA, '--cinta-y': CINTA_Y, '--cinta-ancho': CINTA.ancho, '--cinta-alto': CINTA.alto, '--cinta-rot': `${CINTA.rotacion}deg` }}
      >
        <div className="lc-par">
          <div className="lc-tarjeta">
            <div className="lc-tapa">
              <div className="lc-cara lc-frente">
                {papel && <img className="lc-papel" src={papel} alt="" decoding="async" />}

                <svg className="lc-arco" viewBox="0 0 390 844" aria-hidden="true" focusable="false">
                  <g className="lc-arco__sombra" transform="translate(1.4 1.4)">
                    {arco(ARCO.exterior)}
                    {arco(ARCO.interior)}
                  </g>
                  <g className="lc-arco__luz">
                    {arco(ARCO.exterior)}
                    {arco(ARCO.interior)}
                  </g>
                </svg>

                <p className="lc-monograma lc-monograma--c" style={{ '--x': monograma.c.x, '--y': monograma.c.y }}>
                  {evento.iniciales[0]}
                </p>
                <p className="lc-monograma lc-monograma--j" style={{ '--x': monograma.j.x, '--y': monograma.j.y }}>
                  {evento.iniciales[1]}
                </p>

                <p className="lc-nombre" style={{ '--y': tn.linea1 }}>
                  {a} <span className="lc-conector">{tema.textos.conector}</span>
                </p>
                <p className="lc-nombre" style={{ '--y': tn.linea2 }}>
                  {b}
                </p>

                <div className="lc-filete" style={{ '--y': filete.y }}>
                  <i />
                  <b />
                  <i />
                </div>
                <p className="lc-fecha" style={{ '--y': fecha.y }}>
                  {fechaCorta(evento.fecha)}
                </p>
              </div>
              <div className="lc-cara lc-dorso">{papel && <img className="lc-papel" src={papel} alt="" decoding="async" />}</div>
            </div>

            {tul && (
              <div className="lc-pieza lc-tul" style={estilo(TUL)}>
                <img src={tul} alt="" decoding="async" />
              </div>
            )}

            {cinta && (
              <div className="lc-cinta">
                <img className="lc-cinta__mitad lc-cinta__mitad--i" src={cinta} alt="" decoding="async" />
                <img className="lc-cinta__mitad lc-cinta__mitad--d" src={cinta} alt="" decoding="async" />
              </div>
            )}

            {PERLAS.map((p, i) => {
              const src = tema.assets[p.imagen]
              return (
                src && (
                  <div key={i} className="lc-pieza lc-perla" style={estilo(p)}>
                    <img src={src} alt="" decoding="async" />
                  </div>
                )
              )
            })}

            <div className="lc-sello-sombra" />
            {sello ? (
              <img className="lc-sello" src={sello} alt="" decoding="async" />
            ) : (
              <div className="lc-sello lc-sello--css">
                <span>
                  {evento.iniciales[0]}
                  {evento.iniciales[1]}
                </span>
              </div>
            )}

            {FLORES.map((f) => {
              const src = tema.assets[f.imagen]
              return (
                src && (
                  <div key={f.nombre} className="lc-pieza lc-flor" style={estilo(f, { '--sx': f.salida[0], '--sy': f.salida[1] })}>
                    <img src={src} alt="" decoding="async" />
                  </div>
                )
              )
            })}
          </div>
        </div>
      </div>
      <span className="lo-portada__ayuda">{tema.textos.abrirAyuda}</span>
    </button>
  )
}
