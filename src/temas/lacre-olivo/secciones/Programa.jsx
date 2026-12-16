import { useRef } from 'react'
import { useAparecer } from '../../../logica/useAparecer.js'
import Decoracion from '../Decoracion.jsx'
import { DECORACIONES } from '../decoraciones.js'
import './base.css'
import './Programa.css'

export default function Programa({ evento, tema, funciones }) {
  const raiz = useRef(null)
  useAparecer(raiz, funciones?.animaciones)

  return (
    <section className={`lo-s lo-programa${funciones?.iconosAnimados ? ' lo-iconos-vivos' : ''}`} ref={raiz}>
      <Decoracion tipo="flor" src={tema.assets['flores-vertical']} d={DECORACIONES.programa.flores} />

      <div className="lo-oval lo-programa__oval" data-aparece>
        <h2 className="lo-titulo">Programa del día</h2>
        <ol className="lo-programa__lista">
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
