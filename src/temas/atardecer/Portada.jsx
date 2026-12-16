import { useEffect, useRef, useState } from 'react'
import './Portada.css'

// Portada: un lienzo de lino en dos capas que se corren a los costados y dejan ver la foto,
// que es el primer bloque de la invitación (la capa de la portada es transparente, ver tema.css).
// Contrato (ver README): por ahora funciones.portadaAnimada solo marca la clase --animada.
const APERTURA_MS = 600
const SALTO_DESLIZAR = 40 // px en cualquier dirección para contar como deslizamiento

export default function Portada({ evento, tema, funciones, onAbierta, onGesto, invitado }) {
  const [abriendo, setAbriendo] = useState(false)
  const yaTocada = useRef(false) // bloquea dobles toques aunque todavía no se haya redibujado
  const inicio = useRef(null)
  const timer = useRef(0)
  const { assets, textos } = tema
  const [a, b] = evento.nombres

  useEffect(() => () => clearTimeout(timer.current), [])

  const abrir = () => {
    if (yaTocada.current) return
    yaTocada.current = true
    onGesto?.() // dentro del gesto: acá arranca la música
    setAbriendo(true)
    timer.current = setTimeout(onAbierta, APERTURA_MS)
  }

  const alEmpezarToque = (e) => {
    inicio.current = e.touches[0]
  }
  const alTerminarToque = (e) => {
    const desde = inicio.current
    inicio.current = null
    if (!desde) return
    const hasta = e.changedTouches[0]
    if (Math.hypot(hasta.clientX - desde.clientX, hasta.clientY - desde.clientY) > SALTO_DESLIZAR) abrir()
  }

  const clases = ['at-portada']
  if (funciones?.portadaAnimada) clases.push('at-portada--animada')
  if (abriendo) clases.push('at-portada--abierta')

  return (
    <button
      type="button"
      className={clases.join(' ')}
      style={{ '--at-apertura': `${APERTURA_MS}ms` }}
      aria-label={textos.abrirEtiqueta.replace('{nombres}', `${a} y ${b}`)}
      onClick={abrir}
      onTouchStart={alEmpezarToque}
      onTouchEnd={alTerminarToque}
    >
      <img className="at-portada__capa at-portada__capa--izq" src={assets['lienzo-izq']} alt="" />
      <img className="at-portada__capa at-portada__capa--der" src={assets['lienzo-der']} alt="" />
      <span className="at-portada__texto" aria-hidden="true">
        {invitado && <span className="at-portada__para">{textos.para.replace('{nombre}', invitado.nombre)}</span>}
        <span className="at-portada__frase">{textos.lienzo}</span>
        <span className="at-portada__tocar">{textos.tocar}</span>
      </span>
    </button>
  )
}
