import Titulo from '../Titulo.jsx'
import Seccion from './Seccion.jsx'
import './Programa.css'

// Renglón chico debajo de cada actividad: el "detalle" del evento o, si no trae, el del tema según su texto
export default function Programa({ evento, tema, funciones }) {
  return (
    <Seccion clase="at-programa" funciones={funciones}>
      <Titulo sub={tema.textos.programaSub}>{tema.textos.programa}</Titulo>
      <ol className="at-programa__lista">
        {evento.programa.map((p, i) => {
          const detalle = p.detalle ?? tema.textos.programaDetalles[p.texto]
          return (
            <li key={p.hora} style={{ '--orden': i }}>
              <b>{p.hora}</b>
              <span className="at-programa__punto" aria-hidden="true" />
              <span>
                {p.texto}
                {detalle && <small>{detalle}</small>}
              </span>
            </li>
          )
        })}
      </ol>
    </Seccion>
  )
}
