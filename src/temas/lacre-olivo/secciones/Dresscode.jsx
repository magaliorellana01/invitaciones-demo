import Ramita from '../Ramita.jsx'
import './Dresscode.css'

export default function Dresscode({ evento, tema }) {
  const { dressCode } = evento
  const rama = tema.assets['rama-1']

  return (
    <section className="lo-dresscode">
      <div className="lo-dresscode__panel">
        <div className="lo-dresscode__contenido">
          <h2 className="lo-dresscode__titulo">Dress code</h2>
          <p className="lo-dresscode__nombre">{dressCode.texto}</p>
          <p className="lo-dresscode__texto">{dressCode.descripcion}</p>

          <ul className="lo-dresscode__colores">
            {dressCode.colores.map((c) => (
              <li key={c.variable}>
                <span className="lo-dresscode__anillo">
                  <span
                    className="lo-dresscode__color"
                    style={{ background: `var(${c.variable})` }}
                    role="img"
                    aria-label={`Color ${c.nombre}`}
                  />
                </span>
                <span className="lo-dresscode__color-nombre">{c.nombre}</span>
              </li>
            ))}
          </ul>

          {dressCode.nota && <p className="lo-dresscode__nota">{dressCode.nota}</p>}
          <Ramita className="lo-dresscode__ramita" />
        </div>

        {rama && <img className="lo-dresscode__rama" src={rama} alt="" aria-hidden="true" />}
      </div>
    </section>
  )
}
