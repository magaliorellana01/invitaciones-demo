import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Hospedaje.css'

export default function Hospedaje({ evento, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)

  return (
    <section className="cl-s cl-hospedaje" ref={raiz}>
      <div data-aparece>
        <Titulo>Hospedaje y traslados</Titulo>
        <ul className="cl-hospedaje__lista">
          {evento.hospedaje.map((h) => (
            <li key={h.nombre}>
              <b>{h.nombre}</b>
              <small>{h.detalle}</small>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
