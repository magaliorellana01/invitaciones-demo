import { OvaloEncaje } from '../Adornos.jsx'
import { Traje, Vestido } from '../Iconos.jsx'
import Seccion from './Seccion.jsx'

const VESTIMENTA = { traje: Traje, vestido: Vestido }

export default function Dresscode({ evento, tema, funciones }) {
  const { textos, assets, paletaDressCode } = tema

  const vestimenta = funciones?.iconosDressCode ? (evento.dressCode.vestimenta ?? []).filter((v) => VESTIMENTA[v.icono]) : []

  return (
    <Seccion clase="vl-dresscode" funciones={funciones}>
      <div className="vl-franja">
        <OvaloEncaje ancho={290} alto={vestimenta.length ? 266 : 240} ondas={46} className="vl-dresscode__ovalo">
          <h2 className="vl-dresscode__titulo">{textos.dressCodeTitulo}</h2>
          <p className="vl-dresscode__tipo">{textos.dressCodeTipo}</p>
          {vestimenta.length > 0 && (
            <ul className="vl-vestimenta">
              {vestimenta.map((v) => {
                const Icono = VESTIMENTA[v.icono]
                return (
                  <li key={v.icono} role="img" aria-label={`${v.nombre}: ${v.detalle}`} title={`${v.nombre}: ${v.detalle}`}>
                    <Icono tam={36} />
                  </li>
                )
              })}
            </ul>
          )}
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
