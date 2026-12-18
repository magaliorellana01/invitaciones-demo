import { Fragment, useEffect, useRef, useState } from 'react'
import Cabecera from './Cabecera.jsx'
import { APERTURA_ANIMADA, APERTURA_INVITADO, APERTURA_SIMPLE } from './composicion.js'
import PortonPortada from './PortonPortada.jsx'
import './Portada.css'

// Portada. Estándar: la foto a pantalla completa, que se funde al tocar, Enter, Espacio o deslizar.
// Con funciones.portadaAnimada (Premium y Pro): un portón de papel negro con el monograma que se abre (ver composicion.js);
// se desliza hacia arriba y, con prefers-reduced-motion, todo se reemplaza por el fundido.
const SALTO_DESLIZAR = 40 // px para contar como deslizamiento

// duración (--ed-x) de cada etapa de la animada
const variables = (tiempos) => Object.fromEntries(Object.entries(tiempos).map(([etapa, ms]) => [`--ed-${etapa}`, `${ms}ms`]))

// "Para {nombre}" letra por letra. Cada palabra va entera, para que un nombre largo corte bien.
function Para({ texto }) {
  const total = texto.length
  const desde = (palabra, palabras) => palabras.slice(0, palabra).join(' ').length + (palabra ? 1 : 0)

  return (
    <span className="ed-para" aria-hidden="true">
      {texto.split(' ').map((palabra, i, palabras) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span>
            {[...palabra].map((letra, k) => (
              <i key={k} style={{ '--ed-letra': (desde(i, palabras) + k) / total }}>
                {letra}
              </i>
            ))}
          </span>
        </Fragment>
      ))}
    </span>
  )
}

export default function Portada({ evento, tema, funciones, onAbierta, onGesto, invitado }) {
  const animada = Boolean(funciones?.portadaAnimada)
  const para = animada && invitado ? tema.textos.para.replace('{nombre}', invitado.nombre) : null
  const tiempos = para ? { ...APERTURA_ANIMADA, ...APERTURA_INVITADO } : APERTURA_ANIMADA
  const [apertura, setApertura] = useState(null) // null | 'fundido' | 'abriendo'
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const timerHojas = useRef(0)
  const [hojasFuera, setHojasFuera] = useState(false) // las hojas se quitan del DOM cuando ya salieron de pantalla
  const { textos } = tema
  const [a, b] = evento.nombres

  useEffect(
    () => () => {
      clearTimeout(timer.current)
      clearTimeout(timerHojas.current)
    },
    [],
  )

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    const conPorton = animada && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    setApertura(conPorton ? 'abriendo' : 'fundido')
    if (conPorton) timerHojas.current = setTimeout(() => setHojasFuera(true), tiempos.hojasDesde + tiempos.hojas + 100)
    timer.current = setTimeout(onAbierta, conPorton ? tiempos.fundidoDesde + tiempos.fundido : APERTURA_SIMPLE.fundido)
  }

  const alEmpezarToque = (e) => {
    inicio.current = e.touches[0]
  }
  const alTerminarToque = (e) => {
    const desde = inicio.current
    inicio.current = null
    if (!desde) return
    const hasta = e.changedTouches[0]
    const [dx, dy] = [hasta.clientX - desde.clientX, hasta.clientY - desde.clientY]
    const deslizo = animada ? -dy > SALTO_DESLIZAR && -dy > Math.abs(dx) : Math.hypot(dx, dy) > SALTO_DESLIZAR
    if (deslizo) abrir()
  }

  return (
    <button
      type="button"
      className={`ed-portada${animada ? ' ed-portada--animada' : ''}${apertura ? ` ed-portada--${apertura}` : ''}`}
      style={{ ...(animada && variables(tiempos)), '--ed-simple': `${APERTURA_SIMPLE.fundido}ms` }}
      aria-label={`${textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`)}${para ? `. ${para}` : ''}`}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      {animada ? (
        <>
          <Cabecera evento={evento} tema={tema} letras adornos brillo className="ed-tapa" />
          {para && <Para texto={para} />}
          {!hojasFuera && <PortonPortada iniciales={evento.iniciales} />}
          {/* con movimiento reducido no hay escritura: el nombre se lee antes de tocar */}
          {para && <span className="ed-para-quieto">{para}</span>}
          <span className="ed-destello" aria-hidden="true" />
          <span className="ed-portada__tocar">{textos.tocar}</span>
        </>
      ) : (
        <Cabecera evento={evento} tema={tema} adornos>
          <span className="ed-portada__tocar">{textos.tocar}</span>
        </Cabecera>
      )}
    </button>
  )
}
