import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import BordeRasgado from '../BordeRasgado.jsx'
import Rosas from '../Rosas.jsx'
import Titulo from '../Titulo.jsx'
import './base.css'
import './Programa.css'

export default function Programa({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)

  return (
    <section className={`jn-s jn-papel jn-programa${funciones?.iconosAnimados ? ' jn-iconos-vivos' : ''}`} ref={raiz}>
      <BordeRasgado tema={tema} lado="arriba" corrida={5} />
      <div data-aparece>
          <Titulo>Programa</Titulo>
          <ol className="jn-programa__lista">
            {evento.programa.map((p, i) => (
              <li key={p.hora} style={{ '--orden': i }}>
                <b>{p.hora}</b>
                <span className="jn-programa__flecha" aria-hidden="true" />
                <span>{p.texto}</span>
              </li>
            ))}
          </ol>
      </div>
      <BordeRasgado tema={tema} lado="abajo" corrida={95} espejado />
      <Rosas tema={tema} posicion="arriba-der" />
    </section>
  )
}
