// Íconos de línea fina (currentColor) del tema
const linea = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' }

// Dress code: él con saco y corbata
export const IconoTraje = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" width="44" height="44" {...linea}>
    <circle cx="24" cy="8" r="4.500" />
    <path d="M16 15c2-1 4-1.500 8-1.500s6 .5 8 1.500l1.500 15-3.500.5-1 15h-4l-1-12-1 12h-4l-1-15-3.500-.5z" />
    <path d="M24 14l-2.500 4.500L24 22l2.500-3.500z" />
  </svg>
)

// Dress code: ella con vestido largo
export const IconoVestido = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" width="44" height="44" {...linea}>
    <circle cx="24" cy="8" r="4.500" />
    <path d="M21 14h6l-1.500 9 8 22h-19l8-22z" />
    <path d="M21.500 23h5" />
  </svg>
)

export const IconoNotas = ({ className }) => (
  <svg className={className} viewBox="0 0 48 48" width="40" height="40" {...linea}>
    <path d="M18 34V12l18-4v22" />
    <circle cx="13.500" cy="34" r="4.500" />
    <circle cx="31.500" cy="30" r="4.500" />
  </svg>
)
