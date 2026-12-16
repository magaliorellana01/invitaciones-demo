import { fechaCorta } from '../../logica/fechas.js'

// Portada 2D en HTML/CSS: se ve siempre primero, mientras carga la 3D, y es el respaldo
// en celulares de gama baja, sin WebGL, con error o con movimiento reducido.
export default function Portada2D({ evento, tema }) {
  const [a, b] = evento.nombres.map((n) => n.toLocaleUpperCase('es-AR'))
  return (
    <div className="lo-p2d" aria-hidden="true">
      <div className="lo-p2d__arco">
        <p className="lo-p2d__monograma">
          <span>{evento.iniciales[0]}</span>
          <span>{evento.iniciales[1]}</span>
        </p>
        <p className="lo-p2d__nombre">{a}</p>
        <p className="lo-p2d__conector">{tema.textos.conector}</p>
        <p className="lo-p2d__nombre">{b}</p>
        <p className="lo-p2d__fecha">
          <i /> <span>{fechaCorta(evento.fecha)}</span> <i />
        </p>
      </div>
      <div className="lo-p2d__cinta" />
      <div className="lo-p2d__sello">
        <span>{evento.iniciales[0]}{evento.iniciales[1]}</span>
      </div>
    </div>
  )
}
