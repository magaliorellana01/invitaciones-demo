import Titulo from '../Titulo.jsx'
import Seccion from './Seccion.jsx'

export default function Programa({ evento, funciones }) {
  return (
    <Seccion clase="at-programa at-alterna" funciones={funciones}>
      <Titulo>Programa</Titulo>
      <ol className="at-programa__lista">
        {evento.programa.map((p, i) => (
          <li key={p.hora} style={{ '--orden': i }}>
            <b>{p.hora}</b>
            <span className="at-programa__punto" aria-hidden="true" />
            <span>{p.texto}</span>
          </li>
        ))}
      </ol>
    </Seccion>
  )
}
