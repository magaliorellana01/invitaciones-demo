// Monograma "C | J": las iniciales del evento en Cormorant Garamond con una línea vertical fina en el medio
export function Monograma({ iniciales, className = '' }) {
  const [a, b] = iniciales
  return (
    <span className={`az-mono ${className}`} role="img" aria-label={`${a} y ${b}`}>
      <span aria-hidden="true">{a}</span>
      <span className="az-mono__linea" aria-hidden="true" />
      <span aria-hidden="true">{b}</span>
    </span>
  )
}

// Íconos de línea fina (currentColor)
const linea = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' }

export const Regalo = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" width="30" height="30" {...linea}>
    <rect x="5" y="12" width="22" height="5" />
    <path d="M7 17v10h18V17M16 12v15" />
    <path d="M16 12c-1-4-6-6-7-3s3 3 7 3zM16 12c1-4 6-6 7-3s-3 3-7 3z" />
  </svg>
)

export const Whatsapp = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" width="30" height="30" {...linea}>
    <path d="M16 4.500a11.500 11.500 0 0 0-9.900 17.300L4.500 27.500l5.900-1.500A11.500 11.500 0 1 0 16 4.500z" />
    <path d="M12 10.500c-.6 0-1.500.9-1.500 2.200 0 2.700 3.800 7 7.500 7.500 1.500.2 2.500-.8 2.500-1.700l-2.300-1.200-1.200 1c-1.400-.5-3.200-2.200-3.700-3.600l1-1.200z" />
  </svg>
)
