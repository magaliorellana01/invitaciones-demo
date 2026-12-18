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

// Íconos finos de las secciones Pro. Cada trazo lleva pathLength="1" para poder dibujarse (stroke-dashoffset).
export const IconoEntradas = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" width="34" height="34" {...linea}>
    <path d="M3 8h26v5a3.500 3.500 0 0 0 0 7v4H3v-4a3.500 3.500 0 0 0 0-7z" pathLength="1" />
    <path d="M21 9.500v2.500M21 14.500v3M21 20v2.500" pathLength="1" />
  </svg>
)

export const IconoRegalo = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" width="34" height="34" {...linea}>
    <rect x="5" y="12" width="22" height="5" pathLength="1" />
    <path d="M7 17v10h18V17M16 12v15" pathLength="1" />
    <path d="M16 12c-1-4-6-6-7-3s3 3 7 3zM16 12c1-4 6-6 7-3s-3 3-7 3z" pathLength="1" />
  </svg>
)

export const IconoCama = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" width="34" height="34" {...linea}>
    <path d="M4 8v17M4 20h24v5M28 20v-4a3 3 0 0 0-3-3H13v7" pathLength="1" />
    <circle cx="8.500" cy="15.500" r="2.500" pathLength="1" />
  </svg>
)

export const IconoMesa = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" width="34" height="34" {...linea}>
    <ellipse cx="16" cy="13" rx="11" ry="4" pathLength="1" />
    <path d="M16 17v9M11 26h10" pathLength="1" />
  </svg>
)

export const IconoCamara = ({ className }) => (
  <svg className={className} viewBox="0 0 32 32" width="34" height="34" {...linea}>
    <path d="M5 11h5l2-3h8l2 3h5v14H5z" pathLength="1" />
    <circle cx="16" cy="17.500" r="4.500" pathLength="1" />
  </svg>
)
