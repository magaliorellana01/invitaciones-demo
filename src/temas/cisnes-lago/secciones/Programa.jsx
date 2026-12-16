import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Programa.css'

export default function Programa({ evento, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)

  return (
    <section className="cl-s cl-programa" ref={raiz}>
      <div data-aparece>
        <Titulo>Programa del día</Titulo>
        <ol className="cl-programa__lista">
          {evento.programa.map((p) => (
            <li key={p.hora}>
              <b>{p.hora}</b>
              {p.texto}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
