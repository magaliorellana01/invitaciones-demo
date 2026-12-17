import { Corazon } from './Iconos.jsx'
import './Adornos.css'

// Adornos de "Vino y lino". Los colores salen de currentColor y de las variables del tema.
const trazo = { fill: 'none', stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: false }
const n = (v) => Math.round(v * 100) / 100

// "cuantos" puntos sobre una elipse, separados a la misma distancia medida sobre la curva
function repartir(cx, cy, rx, ry, cuantos, corrimiento = 0) {
  const pasos = 720
  const punto = (i) => {
    const t = (i / pasos) * 2 * Math.PI - Math.PI / 2
    return [cx + rx * Math.cos(t), cy + ry * Math.sin(t)]
  }
  const largos = [0]
  for (let i = 1; i <= pasos; i++) {
    const [x1, y1] = punto(i - 1)
    const [x2, y2] = punto(i)
    largos.push(largos[i - 1] + Math.hypot(x2 - x1, y2 - y1))
  }
  return Array.from({ length: cuantos }, (_, k) => {
    const meta = (((k + corrimiento) % cuantos) / cuantos) * largos[pasos]
    return punto(largos.findIndex((l) => l >= meta))
  })
}

// Óvalo de encaje: borde festoneado con calado. El contenido va centrado adentro.
export function OvaloEncaje({ ancho = 300, alto = 380, ondas = 44, className = '', children }) {
  const cx = ancho / 2
  const cy = alto / 2
  const puntas = repartir(cx, cy, cx - 9, cy - 9, ondas)
  const feston = puntas
    .map(([x, y], i) => {
      const [x2, y2] = puntas[(i + 1) % ondas]
      const radio = n(Math.hypot(x2 - x, y2 - y) * 0.56)
      return `A${radio} ${radio} 0 0 1 ${n(x2)} ${n(y2)}`
    })
    .join('')

  return (
    <div className={`vl-ovalo ${className}`} style={{ '--vl-ancho': `${ancho}px`, aspectRatio: `${ancho} / ${alto}` }}>
      <svg viewBox={`0 0 ${ancho} ${alto}`} {...trazo}>
        <path d={`M${n(puntas[0][0])} ${n(puntas[0][1])}${feston}z`} />
        {repartir(cx, cy, cx - 15, cy - 15, ondas, 0.5).map(([x, y]) => (
          <circle key={`g${x}-${y}`} cx={n(x)} cy={n(y)} r="2.600" />
        ))}
        {repartir(cx, cy, cx - 13, cy - 13, ondas).map(([x, y]) => (
          <circle key={`c${x}-${y}`} cx={n(x)} cy={n(y)} r="0.900" />
        ))}
        <ellipse cx={cx} cy={cy} rx={cx - 22} ry={cy - 22} />
      </svg>
      <div className="vl-ovalo__dentro">{children}</div>
    </div>
  )
}

// Marco de ticket: esquinas recortadas hacia adentro y doble línea. Crece con su contenido.
export function MarcoTicket({ className = '', children }) {
  return (
    <div className={`vl-ticket ${className}`}>
      <span className="vl-ticket__linea" aria-hidden="true" />
      {['ai', 'ad', 'bi', 'bd'].map((esquina) => (
        <svg key={esquina} className={`vl-ticket__esquina vl-ticket__esquina--${esquina}`} width="28" height="28" viewBox="0 0 28 28" {...trazo}>
          <path d="M.500 28V22.500A22 22 0 0 0 22.500 .500H28M5.500 28V26.700A27 27 0 0 0 26.700 5.500H28" />
        </svg>
      ))}
      <div className="vl-ticket__dentro">{children}</div>
    </div>
  )
}

// Tarjeta que termina en punta hacia abajo
export function TarjetaPunta({ className = '', children }) {
  return (
    <div className={`vl-punta ${className}`}>
      <div className="vl-punta__dentro">{children}</div>
    </div>
  )
}

export function Separador({ className = '' }) {
  return (
    <span className={`vl-separador ${className}`} aria-hidden="true">
      <Corazon tam={18} grosor={2.8} />
    </span>
  )
}
