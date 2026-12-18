import { useEffect, useRef, useState } from 'react'
import Cabecera from './Cabecera.jsx'
import { APERTURA_PREMIUM, APERTURA_PRO, APERTURA_SIMPLE, HOJA_DER, HOJA_IZQ } from './composicion.js'
import './Portada.css'

// Portada.
// - Estándar: la foto con base en arco, los nombres y la fecha, y "Tocá para abrir" debajo. Se funde (600 ms).
// - Premium y Pro (funciones.portadaAnimada) "Ventana arqueada": sobre papel celeste, el contorno del arco de la foto como
//   un marco festoneado blanco vacío que respira. Al tocar, Enter, Espacio o deslizar hacia arriba (~3,4 s) la foto se
//   abre dentro del arco desde el centro, el celeste cede al blanco, los nombres se escriben y sube la fecha. Termina
//   exactamente en la cabecera de la tapa. Con prefers-reduced-motion: fundido de 600 ms.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

export default function Portada({ evento, tema, funciones, onAbierta, onGesto, invitado }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { textos } = tema
  const [a, b] = evento.nombres
  const animada = Boolean(funciones?.portadaAnimada)
  const pro = animada && Boolean(funciones?.invitadoPersonal)
  const para = pro ? (invitado ? textos.para.replace('{nombre}', invitado.nombre) : textos.conAmor) : null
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

  const clases = ['ca-portada', animada ? 'ca-portada--animada' : abriendo && 'ca-portada--fundido', pro && 'ca-portada--pro', animada && abriendo && 'ca-portada--abriendo']
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type="button"
      className={clases}
      style={{ '--ca-fundido': `${APERTURA_SIMPLE.fundido}ms`, '--ca-total': `${total}ms` }}
      aria-label={`${textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`)}${invitado && para ? `. ${para}` : ''}`}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {animada ? (
        <>
          <span className="ca-portada__blanco" aria-hidden="true" />
          <Cabecera evento={evento} tema={tema} ventana />
          <span className="ca-marco" aria-hidden="true" />
          <span className="ca-portada__tocar ca-portada__tocar--ventana">{textos.tocar}</span>
          {pro && (
            <span className="ca-hoja" aria-hidden="true">
              <span className="ca-hoja__mitad ca-hoja__mitad--izq" style={{ clipPath: HOJA_IZQ }}>
                <span className="ca-hoja__marco" />
              </span>
              <span className="ca-hoja__mitad ca-hoja__mitad--der" style={{ clipPath: HOJA_DER }}>
                <span className="ca-hoja__marco" />
              </span>
              <span className="ca-hoja__centro">
                <span className="ca-hoja__para">
                  <span>{para}</span>
                </span>
                <span className="ca-portada__tocar">{textos.tocar}</span>
              </span>
            </span>
          )}
        </>
      ) : (
        <>
          <Cabecera evento={evento} tema={tema} className="ca-cab--portada" />
          <span className="ca-portada__tocar">{textos.tocar}</span>
        </>
      )}
    </button>
  )
}
