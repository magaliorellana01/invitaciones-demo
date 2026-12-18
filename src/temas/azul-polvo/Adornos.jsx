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
    <rect x="5" y="12" width="22" height="5" pathLength="1" />
    <path d="M7 17v10h18V17M16 12v15" pathLength="1" />
    <path d="M16 12c-1-4-6-6-7-3s3 3 7 3zM16 12c1-4 6-6 7-3s-3 3-7 3z" pathLength="1" />
  </svg>
)

export const Whatsapp = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" width="30" height="30" {...linea}>
    <path d="M16 4.500a11.500 11.500 0 0 0-9.900 17.300L4.500 27.500l5.900-1.500A11.500 11.500 0 1 0 16 4.500z" />
    <path d="M12 10.500c-.6 0-1.500.9-1.500 2.200 0 2.700 3.800 7 7.500 7.500 1.500.2 2.500-.8 2.500-1.700l-2.300-1.200-1.200 1c-1.400-.5-3.200-2.200-3.700-3.600l1-1.200z" />
  </svg>
)

// Siluetas de vestimenta (Premium): negras, rellenas
const silueta = { fill: 'currentColor', 'aria-hidden': true, focusable: 'false' }

export const SiluetaTraje = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" width="40" height="40" {...silueta}>
    <circle cx="24" cy="7" r="4.500" />
    <path d="M17 14.500c0-1 1-1.500 3-1.500h8c2 0 3 .5 3 1.500l1.500 15-3.500.5-.8 16.500h-3.700L24 31l-1.500 15.500h-3.700L18 30.500l-3.500-.5z" />
  </svg>
)

export const SiluetaVestido = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" width="40" height="40" {...silueta}>
    <circle cx="24" cy="7" r="4.500" />
    <path d="M21 13h6l1.500 8.500L36 46H12l7.500-24.500z" />
  </svg>
)

// Íconos del itinerario: línea fina negra
const itinerario = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' }

export const IconoAnillos = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" width="40" height="40" {...itinerario}>
    <circle cx="18" cy="30" r="11" />
    <circle cx="30" cy="30" r="11" />
    <path d="M30 19l-3-5 3-4 3 4z" />
  </svg>
)

export const IconoCoctel = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" width="40" height="40" {...itinerario}>
    <path d="M8 12h32L24 28zM24 28v14M16 42h16M30 6l-8 12" />
    <circle cx="31" cy="6" r="2" />
  </svg>
)

export const IconoCena = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" width="40" height="40" {...itinerario}>
    <circle cx="24" cy="24" r="11" />
    <circle cx="24" cy="24" r="6.500" />
    <path d="M7 8v10a3 3 0 0 0 3 3v19M10 8v10M13 8v10M41 8c-3 2-5 7-5 13h5v19" />
  </svg>
)

export const IconoReloj = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" width="40" height="40" {...itinerario}>
    <circle cx="24" cy="24" r="16" />
    <path d="M24 13v11l7 4" />
  </svg>
)

export const IconoNotas = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" width="40" height="40" {...itinerario}>
    <path d="M18 36V11l20-4v25M18 17l20-4" />
    <circle cx="13" cy="36" r="5" />
    <circle cx="33" cy="32" r="5" />
  </svg>
)

// Íconos de línea fina de las secciones Pro. Cada trazo lleva pathLength="1" para poder dibujarse (stroke-dashoffset).
export const IconoEntradas = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" width="30" height="30" {...linea}>
    <path d="M3 8h26v5a3.500 3.500 0 0 0 0 7v4H3v-4a3.500 3.500 0 0 0 0-7z" pathLength="1" />
    <path d="M21 9.500v2.500M21 14.500v3M21 20v2.500" pathLength="1" />
  </svg>
)

export const IconoCama = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" width="30" height="30" {...linea}>
    <path d="M4 8v17M4 20h24v5M28 20v-4a3 3 0 0 0-3-3H13v7" pathLength="1" />
    <circle cx="8.500" cy="15.500" r="2.500" pathLength="1" />
  </svg>
)

export const IconoMesa = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" width="30" height="30" {...linea}>
    <ellipse cx="16" cy="13" rx="11" ry="4" pathLength="1" />
    <path d="M16 17v9M11 26h10" pathLength="1" />
  </svg>
)

export const IconoCamara = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" width="30" height="30" {...linea}>
    <path d="M5 11h5l2-3h8l2 3h5v14H5z" pathLength="1" />
    <circle cx="16" cy="17.500" r="4.500" pathLength="1" />
  </svg>
)
