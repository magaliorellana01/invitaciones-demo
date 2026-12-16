import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import Ramita from '../Ramita.jsx'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Programa.css'

export default function Programa({ evento, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)

  return (
    <section className={`cl-s cl-programa${funciones?.iconosAnimados ? ' cl-iconos-vivos' : ''}`} ref={raiz}>
      <div data-aparece>
        <Titulo>Programa del día</Titulo>
        <ol className="cl-programa__lista">
          {evento.programa.map((p, i) => (
            <li key={p.hora} style={{ '--orden': i }}>
              <Ramita className="cl-programa__ramita" />
              <span className="cl-programa__dato">
                <b>{p.hora}</b>
                <span>{p.texto}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
