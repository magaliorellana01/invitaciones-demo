import { fechaCorta } from '../utils/fechas.js'

// Portada 2D en HTML/CSS: se ve mientras carga la 3D y sirve de respaldo.
export default function Portada2D({ evento, tema }) {
  const [a, b] = evento.nombres.map((n) => n.toLocaleUpperCase('es-AR'))
  return (
    <div className="p2d" aria-hidden="true">
      <div className="p2d__arco">
        <p className="p2d__monograma">
          <span>{evento.iniciales[0]}</span>
          <span>{evento.iniciales[1]}</span>
        </p>
        <p className="p2d__nombre">{a}</p>
        <p className="p2d__conector">{tema.textos.conector}</p>
        <p className="p2d__nombre">{b}</p>
        <p className="p2d__fecha">
          <i /> <span>{fechaCorta(evento.fecha)}</span> <i />
        </p>
      </div>
      <div className="p2d__cinta" />
      <div className="p2d__sello">
        <span>{evento.iniciales[0]}{evento.iniciales[1]}</span>
      </div>
    </div>
  )
}
