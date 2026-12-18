import { useEffect, useRef, useState } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'

// Envoltura de las secciones. Con funciones.animaciones se animan los bloques marcados con data-aparece
// (estilos en secciones/premium.css). Sin esa función el marcado y el aspecto son los de Estándar.
// como/base: etiqueta y clase base (por defecto <section class="eb-s">; la tapa, la foto y el pie usan otras).
// useAparecer se activa recién cuando la sección llega a la pantalla y la portada ya se abrió: si no, su plazo
// de seguridad correría desde que carga la página y todo se animaría antes de que alguien lo vea.
export default function Seccion({ como: Etiqueta = 'section', base = 'eb-s', clase = '', funciones, id, style, children }) {
  const raiz = useRef(null)
  const [cerca, setCerca] = useState(false)
  const animar = Boolean(funciones?.animaciones)

  useEffect(() => {
    if (!animar || typeof IntersectionObserver === 'undefined') return undefined
    const el = raiz.current
    let visible = false
    // mientras la portada está cerrada, la invitación está inert: las animaciones esperan a que se abra
    const intentar = () => {
      if (!visible || el.closest('[inert]')) return
      setCerca(true)
      limpiar()
    }
    const obs = new IntersectionObserver((entradas) => {
      visible = entradas.at(-1).isIntersecting
      intentar()
    })
    const bloqueo = el.closest('[inert]')
    const cambios = bloqueo ? new MutationObserver(intentar) : null
    const limpiar = () => {
      obs.disconnect()
      cambios?.disconnect()
    }
    obs.observe(el)
    cambios?.observe(bloqueo, { attributes: true, attributeFilter: ['inert'] })
    return limpiar
  }, [animar])

  useAparecer(raiz, animar && cerca)

  return (
    <Etiqueta className={[base, clase, animar && 'eb-anima'].filter(Boolean).join(' ')} id={id} style={style} ref={raiz}>
      {children}
    </Etiqueta>
  )
}
