import Decoracion from '../Decoracion.jsx'
import { DECORACIONES } from '../decoraciones.js'
import Ramita from '../Ramita.jsx'
import './base.css'
import './Dresscode.css'

export default function Dresscode({ evento, tema }) {
  const { dressCode } = evento

  return (
    <section className="lo-s lo-dresscode">
      <Decoracion tipo="flor" src={tema.assets['flores-vertical']} d={DECORACIONES.dresscode.flores} />

      <h2 className="lo-titulo">Dress code</h2>
      <p className="lo-eb lo-dresscode__nombre">{dressCode.texto}</p>
      <p className="lo-p">{dressCode.descripcion}</p>

      <ul className="lo-dresscode__colores">
        {dressCode.colores.map((c) => (
          <li key={c.variable}>
            <span
              className="lo-dresscode__color"
              style={{ background: `var(${c.variable})` }}
              role="img"
              aria-label={`Color ${c.nombre}`}
            />
            {c.nombre}
          </li>
        ))}
      </ul>

      {dressCode.nota && <p className="lo-p lo-dresscode__nota">{dressCode.nota}</p>}
      <Ramita corta className="lo-dresscode__ramita" />
    </section>
  )
}
