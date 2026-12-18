import { ASPECTO, COLLAGE, DIMENSIONES, PIEZAS_PORTADA, RECORTE_DE, VUELO } from '../composicion.js'
import { Recorte } from './Adorno.jsx'

const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
const capital = (t) => t.charAt(0).toUpperCase() + t.slice(1)

// Alto de una pieza en cqw (% del ancho del collage)
const altoDe = (clave) => {
  const recorte = RECORTE_DE[clave]
  const { ancho } = COLLAGE[clave]
  return recorte ? (ancho * DIMENSIONES[recorte][1]) / DIMENSIONES[recorte][0] : ancho * ASPECTO[clave]
}

// Un objeto de la tapa: posición, rotación y capa según composicion.js (% del ancho del collage).
// recorte: nombre del asset (con su -sombra opcional); sin recorte es una tarjeta hecha en CSS (con sombra por filtro).
// Los recortes son decorativos (aria-hidden); las tarjetas llevan información.
// Con "sale" (portada Premium) la pieza sale del sobre: parte del centro del sobre (--dx, --dy) y cae en su lugar.
function Objeto({ clave, recorte, assets, clase = '', sale = false, children }) {
  const { x, y, ancho, rot, z } = COLLAGE[clave]
  const estilo = { left: `${x}%`, top: `${y}cqw`, width: `${ancho}cqw`, zIndex: z, '--eb-rot': `${rot}deg` }
  if (sale) {
    const { retraso, giro } = PIEZAS_PORTADA[clave]
    const cx = x + ancho / 2
    const cy = y + altoDe(clave) / 2
    estilo['--dx'] = `${50 - cx}cqw`
    estilo['--dy'] = `calc(46cqh - ${cy}cqw)` // la boca del sobre, a la altura del centro de la pantalla
    estilo['--r0'] = `${giro}deg`
    estilo['--eb-retraso'] = `${retraso}ms`
    estilo['--eb-vuelo'] = `${VUELO}ms`
  }
  return (
    <div className={`eb-obj eb-obj--${clave} ${sale ? 'eb-obj--sale' : ''} ${clase}`} style={estilo} aria-hidden={recorte ? 'true' : undefined}>
      {recorte ? <Recorte recorte={recorte} assets={assets} /> : children}
    </div>
  )
}

// Tapa: sobre con foto y calas, la tarjeta de nombres con el lacre y la tarjeta de fecha, sobre papel crema.
// portada: la misma tapa dentro de la portada Premium (decorativa: sin título y con las piezas saliendo del sobre).
export default function Collage({ evento, tema, portada = false }) {
  const { textos, assets } = tema
  const [a, b] = evento.nombres
  const [anio, mes, dia] = evento.fecha.split('-').map(Number)
  const lugar = evento.recepcion
  const detalleFecha = textos.alas.replace('{hora}', lugar.hora).replace('{lugar}', lugar.lugar)
  const Titulo = portada ? 'p' : 'h1'

  return (
    <div className="eb-collage">
      <Objeto clave="sobreFoto" recorte="sobreFoto" assets={assets} sale={portada} />
      <Objeto clave="calasArriba" recorte="calas" assets={assets} sale={portada} />

      <Objeto clave="tarjetaNombres" assets={assets} clase="eb-tarjeta eb-tarjeta--nombres" sale={portada}>
        <div className="eb-tarjeta__cuerpo">
          <Titulo className="eb-nombres">
            <span className="eb-nombres__texto">{textos.teInvitamos}</span>
            <span className="eb-nombres__a">{a}</span>
            <span className="eb-nombres__y">&amp;</span>
            <span className="eb-nombres__b">{b}</span>
          </Titulo>
        </div>
      </Objeto>
      <Objeto clave="lacre" recorte="lacre" assets={assets} sale={portada} />

      <Objeto clave="tarjetaFecha" assets={assets} clase="eb-tarjeta eb-tarjeta--fecha" sale={portada}>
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
