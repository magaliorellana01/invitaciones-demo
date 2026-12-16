import { useLayoutEffect, useRef, useState } from 'react'

// Tarjeta de papel con marco barroco: doble línea fina y esquinas onduladas.
// El SVG se dibuja con el tamaño real del contenido, así las esquinas no se deforman.
const ESQUINA = 36 // lado de la esquina ondulada
const CRESTA = 26 // cuánto sube la punta central de los bordes superior e inferior

function contorno(w, h, d) {
  const izq = d
  const der = w - d
  const arriba = d + CRESTA
  const abajo = h - d - CRESTA
  const c = w / 2
  const e = ESQUINA
  // cresta: hombro cóncavo y punta central; s = 1 arriba, -1 abajo
  const cresta = (y, s, x) => [
    `Q${c - x * 74} ${y} ${c - x * 70} ${y - s * 10}`,
    `C${c - x * 44} ${y - s * 8} ${c - x * 18} ${y - s * 14} ${c} ${y - s * CRESTA}`,
    `C${c + x * 18} ${y - s * 14} ${c + x * 44} ${y - s * 8} ${c + x * 70} ${y - s * 10}`,
    `Q${c + x * 74} ${y} ${c + x * 92} ${y}`,
  ]
  return [
    `M${izq} ${arriba + e}`,
    `Q${izq + 11} ${arriba + 34} ${izq + 10} ${arriba + 23}`,
    `Q${izq + 7} ${arriba + 7} ${izq + 23} ${arriba + 10}`,
    `Q${izq + 34} ${arriba + 11} ${izq + e} ${arriba}`,
    `L${c - 92} ${arriba}`,
    ...cresta(arriba, 1, 1),
    `L${der - e} ${arriba}`,
    `Q${der - 34} ${arriba + 11} ${der - 23} ${arriba + 10}`,
    `Q${der - 7} ${arriba + 7} ${der - 10} ${arriba + 23}`,
    `Q${der - 11} ${arriba + 34} ${der} ${arriba + e}`,
    `L${der} ${abajo - e}`,
    `Q${der - 11} ${abajo - 34} ${der - 10} ${abajo - 23}`,
    `Q${der - 7} ${abajo - 7} ${der - 23} ${abajo - 10}`,
    `Q${der - 34} ${abajo - 11} ${der - e} ${abajo}`,
    `L${c + 92} ${abajo}`,
    ...cresta(abajo, -1, -1),
    `L${izq + e} ${abajo}`,
    `Q${izq + 34} ${abajo - 11} ${izq + 23} ${abajo - 10}`,
    `Q${izq + 7} ${abajo - 7} ${izq + 10} ${abajo - 23}`,
    `Q${izq + 11} ${abajo - 34} ${izq} ${abajo - e}`,
    'Z',
  ].join('')
}

export default function MarcoOrnamental({ className = '', children, ...resto }) {
  const ref = useRef(null)
  const [medida, setMedida] = useState(null)

  useLayoutEffect(() => {
    const el = ref.current
    const medir = () => setMedida({ w: el.offsetWidth, h: el.offsetHeight })
    medir()
    if (typeof ResizeObserver === 'undefined') return undefined
    const obs = new ResizeObserver(medir)
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div className={`jn-marco ${className}`} ref={ref} {...resto}>
      {medida && medida.w > 0 && (
        <svg className="jn-marco__dibujo" width={medida.w} height={medida.h} viewBox={`0 0 ${medida.w} ${medida.h}`} aria-hidden="true" focusable="false">
          <path className="jn-marco__papel" d={contorno(medida.w, medida.h, 0)} />
          <path className="jn-marco__linea" d={contorno(medida.w, medida.h, 10)} strokeWidth="1.4" />
        </svg>
      )}
      <div className="jn-marco__contenido">{children}</div>
    </div>
  )
}
