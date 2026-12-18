// Diafragma de cámara de la portada: pantalla negra con un hueco hexagonal y seis aspas en línea fina.
// Al abrir, el hueco y las aspas giran y crecen hasta salir de la pantalla (ver Portada.css).
const R = 100
const r = 30 // hexágono del centro
const n = (v) => Math.round(v * 100) / 100
const VERTICES = [0, 1, 2, 3, 4, 5].map((i) => [r * Math.cos((i * Math.PI) / 3), r * Math.sin((i * Math.PI) / 3)])
const HEXAGONO = `M${VERTICES.map(([x, y]) => `${n(x)} ${n(y)}`).join('L')}Z`
// cada aspa: un lado del hexágono, prolongado hasta el círculo
const LARGO = -r / 2 + Math.sqrt(R * R - (3 * r * r) / 4)
const ASPAS = VERTICES.map(([x, y], i) => {
  const [x2, y2] = VERTICES[(i + 1) % 6]
  const lado = Math.hypot(x2 - x, y2 - y)
  return `M${n(x)} ${n(y)}L${n(x2 + ((x2 - x) / lado) * LARGO)} ${n(y2 + ((y2 - y) / lado) * LARGO)}`
})

export default function Obturador() {
  return (
    <span className="ed-obturador" aria-hidden="true">
      <span className="ed-obturador__latido">
        <svg viewBox="-101 -101 202 202" focusable="false">
          <g className="ed-obturador__giro">
            <path className="ed-obturador__negro" d={`M-4000 -4000h8000v8000h-8000Z${HEXAGONO}`} fillRule="evenodd" />
            <path className="ed-obturador__tapon" d={HEXAGONO} />
            <g className="ed-obturador__lineas">
              <circle r={R} />
              {ASPAS.map((d) => (
                <path key={d} d={d} />
              ))}
            </g>
          </g>
        </svg>
      </span>
    </span>
  )
}
