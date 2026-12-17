import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import Rasgado from '../Rasgado.jsx'
import './base.css'
import './Franja.css'

// Sección de la Pro sobre una franja de papel más oscuro, con las dos orillas rasgadas.
// Las tiras van fuera de data-aparece: la franja nunca se ve con el borde recto.
export default function Franja({ clase, tema, funciones, id, children }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)

  return (
    <section className={`at-s at-franja ${clase}`} id={id} ref={raiz}>
      <Rasgado tema={tema} n={1} lado="arriba" espejado />
      <div data-aparece>{children}</div>
      <Rasgado tema={tema} n={3} lado="abajo" espejado />
    </section>
  )
}
