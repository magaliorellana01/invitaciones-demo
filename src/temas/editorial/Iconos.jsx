// Íconos en línea fina; el color sale de currentColor.
function Icono({ tam = 40, grosor = 1.2, className = '', children }) {
  return (
    <svg className={className} width={tam} height={tam} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

export const Traje = (p) => (
  <Icono {...p}>
    <path d="M18 5L8 10 6 43h36L40 10 30 5M18 5l6 25 6-25M18 5l-3 11 4 2-3 5 8 15M30 5l3 11-4 2 3 5-8 15" />
    <path d="M24 10l-5-3v6zM24 10l5-3v6z" />
  </Icono>
)

export const Vestido = (p) => (
  <Icono {...p}>
    <path d="M18 4v7M30 4v7M18 11c2 2 4 2 6 0 2 2 4 2 6 0l-2 11h-8zM20 22L9 44h30L28 22M24 26l-3 18" />
  </Icono>
)

export const Notas = (p) => (
  <Icono {...p}>
    <path d="M18 36V11l20-4v25M18 17l20-4" />
    <circle cx="13" cy="36" r="5" />
    <circle cx="33" cy="32" r="5" />
  </Icono>
)
