import Titulo from '../Titulo.jsx'
import Seccion from './Seccion.jsx'
import './Programa.css'

// Renglón chico debajo de cada actividad (según su texto en el evento; si el evento trae "detalle", gana ese)
const DETALLES = {
  Ceremonia: 'el momento del sí',
  'Cóctel de bienvenida': 'brindis y algo rico para empezar',
  'Cena y brindis': 'palabras lindas y copas en alto',
  'Baile y mesa dulce': 'música, baile y algo dulce',
  'Cierre de la noche': 'un abrazo antes de volver',
}

export default function Programa({ evento, funciones }) {
  return (
    <Seccion clase="at-programa" funciones={funciones}>
      <Titulo sub="del gran día">Programa</Titulo>
      <ol className="at-programa__lista">
        {evento.programa.map((p, i) => {
          const detalle = p.detalle ?? DETALLES[p.texto]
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
