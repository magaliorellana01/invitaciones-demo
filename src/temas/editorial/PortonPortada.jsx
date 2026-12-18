import { useId } from 'react'

// Portón de la portada animada: dos hojas de papel negro que cubren la pantalla. El monograma (las iniciales del
// evento, en foil plateado) cruza la unión: cada hoja lleva su mitad, con el mismo dibujo posicionado igual.
// Es SVG para que el brillo que lo barre se mueva con transform y quede recortado por las letras.
const ANCHO = 100 // unidades = el ancho de la portada
const ALTO = 60

function Foil({ texto }) {
  const id = useId().replace(/:/g, '')
  const letras = { x: ANCHO / 2, y: 40, textAnchor: 'middle' }

  return (
    <svg className="ed-foil" viewBox={`0 0 ${ANCHO} ${ALTO}`} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}m`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" className="ed-foil__s1" />
          <stop offset="0.42" className="ed-foil__s2" />
          <stop offset="1" className="ed-foil__s3" />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" className="ed-foil__b0" />
          <stop offset="0.5" className="ed-foil__b1" />
          <stop offset="1" className="ed-foil__b0" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <text {...letras}>{texto}</text>
        </clipPath>
      </defs>
      {/* relieve: una luz arriba a la izquierda y una sombra abajo a la derecha, y encima el metal */}
      <text className="ed-foil__luz" {...letras} dx="-0.35" dy="-0.4">
        {texto}
      </text>
      <text className="ed-foil__sombra" {...letras} dx="0.45" dy="0.55">
        {texto}
      </text>
      <text className="ed-foil__metal" {...letras} fill={`url(#${id}m)`}>
        {texto}
      </text>
      <g clipPath={`url(#${id}c)`}>
        <rect className="ed-foil__brillo" x="-34" y="0" width="30" height={ALTO} fill={`url(#${id}b)`} />
      </g>
    </svg>
  )
}

export default function PortonPortada({ iniciales }) {
  const texto = iniciales.join('&')

  return (
    <span className="ed-porton" aria-hidden="true">
      <span className="ed-porton__fondo" />
      {['izq', 'der'].map((lado) => (
        <span key={lado} className={`ed-hoja ed-hoja--${lado}`}>
          <span className="ed-hoja__papel">
            <Foil texto={texto} />
          </span>
          <span className="ed-hoja__filete" />
          <span className="ed-hoja__sombra" />
        </span>
      ))}
    </span>
  )
}
