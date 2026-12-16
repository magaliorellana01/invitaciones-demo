import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import './base.css'

// Envoltura de las secciones: la clase base y la aparición suave (Premium y Pro)
export default function Seccion({ clase, funciones, id, children }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)

  return (
    <section className={`at-s ${clase}${funciones?.iconosAnimados ? ' at-iconos-vivos' : ''}`} id={id} ref={raiz}>
      <div data-aparece>{children}</div>
    </section>
  )
}
