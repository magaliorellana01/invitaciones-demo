import { COLLAGE } from '../composicion.js'
import { Recorte } from './Adorno.jsx'

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const capital = (t) => t.charAt(0).toUpperCase() + t.slice(1)

// Un objeto de la tapa: posición, rotación y capa según composicion.js (% del ancho del collage).
// recorte: nombre del asset (con su -sombra opcional); sin recorte es una tarjeta hecha en CSS (con sombra por filtro).
// Los recortes son decorativos (aria-hidden); las tarjetas llevan información.
function Objeto({ clave, recorte, assets, clase = '', children }) {
  const { x, y, ancho, rot, z } = COLLAGE[clave]
  const estilo = { left: `${x}%`, top: `${y}cqw`, width: `${ancho}cqw`, zIndex: z, '--eb-rot': `${rot}deg` }
  return (
    <div className={`eb-obj eb-obj--${clave} ${clase}`} style={estilo} aria-hidden={recorte ? 'true' : undefined}>
      {recorte ? <Recorte recorte={recorte} assets={assets} /> : children}
    </div>
  )
}

// Tapa: sobre con foto y calas, la tarjeta de nombres con el lacre y la tarjeta de fecha, sobre papel crema
export default function Collage({ evento, tema }) {
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const [anio, mes, dia] = evento.fecha.split('-').map(Number)
  const lugar = evento.recepcion
  const detalleFecha = textos.alas.replace('{hora}', lugar.hora).replace('{lugar}', lugar.lugar)

  return (
    <div className="eb-collage">
      <Objeto clave="sobreFoto" recorte="sobreFoto" assets={assets} />
      <Objeto clave="calasArriba" recorte="calas" assets={assets} />

      <Objeto clave="tarjetaNombres" assets={assets} clase="eb-tarjeta eb-tarjeta--nombres">
        <div className="eb-tarjeta__cuerpo">
          <h1 className="eb-nombres">
            <span className="eb-nombres__texto">{textos.teInvitamos}</span>
            <span className="eb-nombres__a">{a}</span>
            <span className="eb-nombres__y">&amp;</span>
            <span className="eb-nombres__b">{b}</span>
          </h1>
        </div>
      </Objeto>
      <Objeto clave="lacre" recorte="lacre" assets={assets} />

      <Objeto clave="tarjetaFecha" assets={assets} clase="eb-tarjeta eb-tarjeta--fecha">
        <div className="eb-tarjeta__cuerpo">
          <p className="eb-fecha__dia">{dia}</p>
          <p className="eb-fecha__mes">{capital(MESES[mes - 1])}</p>
          <p className="eb-fecha__anio">{anio}</p>
          <p className="eb-fecha__detalle">{detalleFecha}</p>
        </div>
      </Objeto>
    </div>
  )
}
