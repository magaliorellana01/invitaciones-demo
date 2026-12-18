import { useEffect, useRef, useState } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'

// Envoltura de las secciones. Con funciones.animaciones se dibujan las líneas, se enfocan las fotos, etc.
// en los bloques marcados con data-aparece (estilos en premium.css).
// useAparecer se activa recién cuando la sección llega a la pantalla: si no, su plazo de seguridad
// correría desde que carga la página y todo se animaría antes de que alguien lo vea.
export default function Seccion({ clase, funciones, id, children }) {
  const raiz = useRef(null)
  const [cerca, setCerca] = useState(false)
  const animar = Boolean(funciones?.animaciones)

  useEffect(() => {
    if (!animar || typeof IntersectionObserver === 'undefined') return undefined
    const obs = new IntersectionObserver((entradas) => {
      if (entradas.some((e) => e.isIntersecting)) {
        setCerca(true)
        obs.disconnect()
      }
    })
    obs.observe(raiz.current)
    return () => obs.disconnect()
  }, [animar])

  useAparecer(raiz, animar && cerca)

  return (
    <section className={`ed-s ${clase}${animar ? ' ed-anima' : ''}${funciones?.iconosAnimados ? ' ed-vivos' : ''}`} id={id} ref={raiz}>
      {children}
    </section>
  )
}
