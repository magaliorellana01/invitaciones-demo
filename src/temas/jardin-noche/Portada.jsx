import { useEffect, useRef, useState } from 'react'
import { fechaCorta } from '../../logica/fechas.js'
import { APERTURA, ASPECTO_PORTADA, CAIDA, INQUIETAS, LAMPARITAS } from './composicion.js'
import './Portada.css'

// Portada: jardín de noche, nombres, fecha y rosas. Contrato (ver README).
//   sin funciones.portadaAnimada: la foto iluminada y un fundido con leve acercamiento
//   con funciones.portadaAnimada: "se encienden las luces" (casi a oscuras, lamparitas una por una y pétalos)
// invitado (solo Pro con ?i= válido): su nombre se escribe debajo de la fecha al encenderse las luces.
// Con prefers-reduced-motion: luces de golpe, sin pétalos, y fundido.
const SALTO_DESLIZAR = 40 // px hacia arriba para contar como deslizamiento

const prefiereReducido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export default function Portada({ evento, tema, funciones, onAbierta, onGesto, invitado }) {
  const animada = Boolean(funciones?.portadaAnimada)
  const [fase, setFase] = useState('cerrada') // cerrada | encendiendo | cerrando
  const [reducido] = useState(prefiereReducido)
  const timers = useRef([])
  const abriendo = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicioToque = useRef(null)
  const { assets, textos } = tema
  const [a, b] = evento.nombres
  const conNombre = animada && invitado

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const abrir = () => {
    if (abriendo.current) return
    abriendo.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    let antes = 0
    if (animada && reducido) antes = conNombre ? APERTURA.reducidoLectura : APERTURA.reducidoEspera
    else if (animada) {
      antes = APERTURA.luces + APERTURA.pausa
      if (conNombre) antes = Math.max(antes, APERTURA.nombreDesde + APERTURA.nombre + APERTURA.nombreLectura)
    }
    setFase(antes ? 'encendiendo' : 'cerrando')
    if (antes) timers.current.push(setTimeout(() => setFase('cerrando'), antes))
    timers.current.push(setTimeout(onAbierta, antes + APERTURA.fundido))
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

  const clases = ['jn-portada']
  if (animada) clases.push('jn-portada--animada')
  if (animada && fase !== 'cerrada') clases.push('jn-portada--encendida')
  if (fase === 'cerrando') clases.push('jn-portada--cierre')

  const vars = {
    '--aspecto': ASPECTO_PORTADA,
    '--t-fundido': `${APERTURA.fundido}ms`,
    '--t-luces': `${APERTURA.luces}ms`,
    '--t-destello': `${APERTURA.destello}ms`,
    '--t-nombre': `${APERTURA.nombre}ms`,
    '--t-nombre-desde': `${APERTURA.nombreDesde}ms`,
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
      {/* la escena conserva la proporción de la foto, así los % de composicion.js caen en su lugar */}
      <span className="jn-portada__escena" aria-hidden="true">
        {assets.portada && <img className="jn-portada__foto" src={assets.portada} alt="" decoding="async" />}
        {animada && (
          <>
            <span className="jn-portada__noche" />
            {LAMPARITAS.map((l, i) => (
              <span
                key={l.x}
                className={`jn-luz${INQUIETAS.includes(i) ? ' jn-luz--inquieta' : ''}`}
                style={{ left: `${l.x}%`, top: `${l.y}%`, '--espera': `${i * APERTURA.intervaloLuz}ms`, '--orden': i }}
              >
                <span className="jn-luz__apagada" />
                <span className="jn-luz__brillo" />
              </span>
            ))}
          </>
        )}
      </span>
      <span className="jn-portada__velo" />

      <span className="jn-portada__texto" aria-hidden="true">
        <span className="jn-portada__nombres">
          <span>{a}</span>
          <span>{b}</span>
        </span>
        <span className="jn-portada__sub">{textos.subtitulo}</span>
        <span className="jn-portada__fecha">{fechaCorta(evento.fecha)}</span>
        {conNombre && (
          <span className="jn-portada__invitado" style={{ '--letras': invitado.nombre.length }}>
            {/* la máscara se corre hacia la derecha y el texto en sentido contrario: parece que se escribe */}
            <span className="jn-portada__mascara">
              <span className="jn-portada__nombre">{invitado.nombre}</span>
            </span>
            <span className="jn-portada__esperamos">{invitado.lugares === 1 ? textos.esperamos : textos.esperamosVarios}</span>
          </span>
        )}
      </span>

      {assets['rosas-esquina'] && <img className="jn-portada__rosas" src={assets['rosas-esquina']} alt="" aria-hidden="true" />}
      {animada && !reducido && fase !== 'cerrada' && (
        <span className="jn-portada__petalos" aria-hidden="true">
          {CAIDA.map((p, i) => (
            <span
              key={i}
              className="jn-petalo"
              style={{ left: `${p.x}%`, width: p.ancho, '--dur': `${p.duracion}ms`, '--ret': `${p.retraso}ms`, '--vaiven': `${p.vaiven}px`, '--giro': `${p.giro}deg` }}
            >
              <img src={assets[p.imagen]} alt="" />
            </span>
          ))}
        </span>
      )}
      <span className="jn-portada__tocar" aria-hidden="true">
        {animada ? textos.tocarLuces : textos.tocar}
      </span>
    </button>
  )
}
