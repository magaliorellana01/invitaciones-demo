import { OvaloEncaje } from '../Adornos.jsx'
import Seccion from './Seccion.jsx'

export default function Dresscode({ tema, funciones }) {
  const { textos, assets, paletaDressCode } = tema

  return (
    <Seccion clase="vl-dresscode" funciones={funciones}>
      <div className="vl-franja">
        <OvaloEncaje ancho={290} alto={240} ondas={46} className="vl-dresscode__ovalo">
          <h2 className="vl-dresscode__titulo">{textos.dressCodeTitulo}</h2>
          <p className="vl-dresscode__tipo">{textos.dressCodeTipo}</p>
          <ul className="vl-colores">
            {paletaDressCode.map(({ variable, nombre }) => (
              <li key={variable} style={{ background: `var(${variable})` }} role="img" aria-label={nombre} title={nombre} />
            ))}
          </ul>
          <p className="vl-dresscode__paleta">{textos.dressCodePaleta}</p>
        </OvaloEncaje>
        {assets['flores-ramo'] && <img className="vl-flores vl-dresscode__flores" src={assets['flores-ramo']} alt="" loading="lazy" decoding="async" />}
      </div>
    </Seccion>
  )
}
