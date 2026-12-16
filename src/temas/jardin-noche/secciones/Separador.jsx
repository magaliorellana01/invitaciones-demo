import './base.css'
import './Separador.css'

// Tramo de foto entre dos bloques, para que cada uno se lea por separado.
// foto: nombre del asset ("salon", "formulario"…)
export default function Separador({ tema, foto }) {
  if (!tema.assets[foto]) return null
  return (
    <div className={`jn-foto jn-separador jn-separador--${foto}`} aria-hidden="true">
      <div className="jn-foto__capa">
        <img className="jn-foto__img" src={tema.assets[foto]} alt="" loading="lazy" decoding="async" />
        <span className="jn-foto__velo" />
      </div>
    </div>
  )
}
