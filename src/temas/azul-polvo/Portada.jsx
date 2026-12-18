import { useEffect, useRef, useState } from 'react'
import { Monograma } from './Adornos.jsx'
import './Portada.css'

// Portada: papel blanco con el monograma en el centro.
// - Estándar: ramo en la esquina y arreglo abajo; al tocar, Enter, Espacio o deslizar se funde (600 ms).
// - Pro (además funciones.invitadoPersonal): "papel vegetal". Una hoja translúcida cubre la tarjeta, con el monograma
//   dorado, "Para {nombre}" escrito a mano si hay ?i=CODIGO y "Tocá para abrir". Al abrir se levanta hacia arriba (~3,6 s)
//   mientras corre la apertura de Premium. Con movimiento reducido, se desvanece en 600 ms y el nombre queda fijo.
// - Premium (funciones.portadaAnimada) "Las flores despiertan": arranca sin ramos y, al abrir (~3,2 s),
//   una acuarela celeste se expande desde el centro, los ramos florecen desde sus bordes y todo se funde
//   hacia la invitación. Con movimiento reducido: fundido simple de 600 ms.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento
const FUNDIDO = 600
const DURACION_ANIMADA = 3200
const DURACION_PRO = 3600

export default function Portada({ evento, tema, funciones, onAbierta, onGesto, invitado }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const animada = Boolean(funciones?.portadaAnimada)
  const pro = animada && Boolean(funciones?.invitadoPersonal)
  const para = pro && invitado ? textos.para.replace('{nombre}', invitado.nombre) : null
  const reducido = () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.()
    setAbriendo(true)
    timer.current = setTimeout(onAbierta, animada && !reducido() ? (pro ? DURACION_PRO : DURACION_ANIMADA) : FUNDIDO)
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

  const clases = ['az-portada', animada && 'az-portada--animada', pro && 'az-portada--pro', abriendo && 'az-portada--abriendo', abriendo && !animada && 'az-portada--fundido']
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      className={clases}
      style={{ '--az-fundido': `${FUNDIDO}ms` }}
      aria-label={`${textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`)}${para ? `. ${para}` : ''}`}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {animada && assets.acuarelaCeleste && (
        <img className="az-portada__tinta" src={assets.acuarelaCeleste} alt="" width="1080" height="760" />
      )}
      {assets.ramoEsquina && <img className="az-portada__esquina az-portada__ramo" src={assets.ramoEsquina} alt="" width="680" height="787" />}
      {animada && assets.ramoNombresDer && (
        <img className="az-portada__der az-portada__ramo" src={assets.ramoNombresDer} alt="" width="560" height="1732" />
      )}
      {animada && assets.ramoNombresIzq && (
        <img className="az-portada__izq az-portada__ramo" src={assets.ramoNombresIzq} alt="" width="640" height="692" />
      )}
      <span className="az-portada__centro">
        <Monograma iniciales={evento.iniciales} />
        <span className="az-portada__nos">{textos.nosCasamos}</span>
        {!pro && <span className="az-portada__tocar">{textos.tocar}</span>}
      </span>
      {assets.ramoPie && <img className="az-portada__pie az-portada__ramo" src={assets.ramoPie} alt="" width="1100" height="360" />}
      {pro && (
        <span className="az-vegetal" aria-hidden="true">
          {assets.papelVegetal && <img className="az-vegetal__papel" src={assets.papelVegetal} alt="" width="768" height="768" decoding="sync" />}
          <span className="az-vegetal__brillo" />
          <span className="az-vegetal__centro">
            <Monograma iniciales={evento.iniciales} className="az-mono--foil" />
            {para && <span className="az-para">{para}</span>}
            <span className="az-portada__tocar">{textos.tocar}</span>
          </span>
        </span>
      )}
    </button>
  )
}
