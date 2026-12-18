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

export const Cama = (p) => (
  <Icono {...p}>
    <path d="M5 38V12M5 31h38v7M43 31v-6a6 6 0 0 0-6-6H21v12" />
    <circle cx="13" cy="24" r="4" />
  </Icono>
)

export const Copas = (p) => (
  <Icono {...p}>
    <path d="M9 8h12l-1 10a5 5 0 0 1-10 0zM15 23v16M10 39h10M27 8h12l-1 10a5 5 0 0 1-10 0zM33 23v16M28 39h10" />
  </Icono>
)

export const Camara = (p) => (
  <Icono {...p}>
    <path d="M6 15h9l4-5h10l4 5h9v24H6z" />
    <circle cx="24" cy="26" r="8" />
  </Icono>
)

export const Regalo = (p) => (
  <Icono {...p}>
    <path d="M8 19h32v7H8zM11 26v15h26V26M24 19v22M24 19c-10 0-11-11-5-11 3 0 5 5 5 11zM24 19c10 0 11-11 5-11-3 0-5 5-5 11z" />
  </Icono>
)
