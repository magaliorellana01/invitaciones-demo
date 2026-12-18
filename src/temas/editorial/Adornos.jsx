import './Adornos.css'

// Adornos de "Editorial": todo en línea fina. Los colores salen de currentColor.
const trazo = { fill: 'none', stroke: 'currentColor', strokeWidth: 1, vectorEffect: 'non-scaling-stroke' }
const n = (v) => Math.round(v * 100) / 100

export function LineaVertical({ alto = 80, className = '' }) {
  return <span className={`ed-linea ${className}`} style={{ height: alto }} aria-hidden="true" />
}

// Marco abierto: dos lados y la esquina que los une. esquina: 'arriba-izq' | 'arriba-der' | 'abajo-izq' | 'abajo-der'.
// Por defecto, derecha y abajo, como en la referencia.
export function MarcoAbierto({ esquina = 'abajo-der', className = '', children }) {
  return (
    <div className={`ed-marco ed-marco--${esquina} ${className}`}>
      {children}
    </div>
  )
}

// Iniciales del evento con "&" en el medio. iniciales: ['C', 'J']
export function Monograma({ iniciales, tam = 72, className = '' }) {
  const [a, b] = iniciales

  return (
    <span className={`ed-monograma ${className}`} style={{ fontSize: tam }} role="img" aria-label={`${a} y ${b}`}>
      <span aria-hidden="true">{a}</span>
      <span className="ed-monograma__y" aria-hidden="true">
        &amp;
      </span>
      <span aria-hidden="true">{b}</span>
    </span>
  )
}

export function FlechaAbajo({ alto = 48, className = '' }) {
  return (
    <svg className={className} width="12" height={alto} viewBox={`0 0 12 ${alto}`} aria-hidden="true" focusable="false">
      <path d={`M6 0v${alto - 1}M1 ${alto - 8}l5 7 5-7`} {...trazo} />
    </svg>
  )
}

// Diafragma de cámara de 6 láminas. abertura: tamaño del hexágono del centro, de 0 (cerrado) a 1 (abierto)
export function Diafragma({ tam = 240, abertura = 0.3, className = '' }) {
  const R = 100
  const r = R * Math.min(Math.max(abertura, 0.02), 0.98)
  const vertices = [0, 1, 2, 3, 4, 5].map((i) => [r * Math.cos((i * Math.PI) / 3), r * Math.sin((i * Math.PI) / 3)])
  // cada lámina: un lado del hexágono, prolongado hasta el borde
  const largo = -r / 2 + Math.sqrt(R * R - (3 * r * r) / 4)

  return (
    <svg className={className} width={tam} height={tam} viewBox="-101 -101 202 202" aria-hidden="true" focusable="false">
      <circle r={R} {...trazo} />
      {vertices.map(([x, y], i) => {
        const [x2, y2] = vertices[(i + 1) % 6]
        const lado = Math.hypot(x2 - x, y2 - y)
        return <path key={i} d={`M${n(x)} ${n(y)}L${n(x2 + ((x2 - x) / lado) * largo)} ${n(y2 + ((y2 - y) / lado) * largo)}`} {...trazo} />
      })}
    </svg>
  )
}
