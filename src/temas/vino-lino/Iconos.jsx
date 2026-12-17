// Íconos de línea fina de "Vino y lino". Toman el color del texto (currentColor) y el tamaño de "tam".
function Icono({ tam = 48, grosor = 1.2, className, children }) {
  return (
    <svg className={className} width={tam} height={tam} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth={grosor} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  )
}

export function Iglesia(props) {
  return (
    <Icono {...props}>
      <path d="M24 3v8M21 6h6M15 21l9-10 9 10M17 19v25M31 19v25M17 28l-11 7v9M31 28l11 7v9M3 44h42" />
      <path d="M20.500 44v-8a3.500 3.500 0 0 1 7 0v8M10 38v3M38 38v3" />
      <circle cx="24" cy="23" r="3" />
    </Icono>
  )
}

export function Copas(props) {
  return (
    <Icono {...props}>
      <g transform="rotate(-14 16 26)">
        <path d="M10 10h12v7a6 6 0 0 1-12 0zM16 23v17M11 40h10M10.500 16h11" />
      </g>
      <g transform="rotate(14 32 26)">
        <path d="M26 10h12v7a6 6 0 0 1-12 0zM32 23v17M27 40h10M26.500 16h11" />
      </g>
      <path d="M24 3v4M19 4.500l1.500 3M29 4.500l-1.500 3" />
    </Icono>
  )
}

export function Cena(props) {
  return (
    <Icono {...props}>
      <circle cx="24" cy="24" r="13" />
      <circle cx="24" cy="24" r="8" />
      <path d="M4 9v8a3 3 0 0 0 6 0V9M7 9v31M44 9c-4 2-5 8-5 15h5zM44 24v16" />
    </Icono>
  )
}

export function Torta(props) {
  return (
    <Icono {...props}>
      <path d="M6 44h36M9 44V33h30v11M13 33v-10h22v10M18 23v-9h12v9" />
      <path d="M9 37c2.500 3 5 3 7.500 0s5-3 7.500 0 5 3 7.500 0 5-3 7.500 0M13 26.500c2 2.500 3.500 2.500 5.500 0s3.500-2.500 5.500 0 3.500 2.500 5.500 0 3.500-2.500 5.500 0" />
      <path d="M24 13c-4-2.500-5-5-3.500-6.500s3-.500 3.500 1c.500-1.500 2-2.500 3.500-1S28 10.500 24 13z" />
    </Icono>
  )
}

export function Luna(props) {
  return (
    <Icono {...props}>
      <path d="M21 9a17 17 0 1 0 18 23A14 14 0 0 1 21 9z" />
      <path d="M26 18h6l-6 6h6M35 9h5l-5 5h5M43 3h3l-3 3h3" />
    </Icono>
  )
}

export function Sobre(props) {
  return (
    <Icono {...props}>
      <path d="M4 14h30v22H4zM4 14l15 12 15-12M4 36l11-13M34 36L23 23" />
      <path d="M36 9h9M41 5l4 4-4 4" />
    </Icono>
  )
}

export function Invitaciones(props) {
  return (
    <Icono {...props}>
      <path d="M14 10V5h29v30h-5M10 14v-4h28v29h-4M6 14h28v30H6z" />
      <path d="M12 22h16M14 36h12" />
      <path d="M20 32c-4-2.500-4.500-5-3-6.200 1.300-1 2.600-.200 3 1 .400-1.200 1.700-2 3-1 1.500 1.200 1 3.700-3 6.200z" />
    </Icono>
  )
}

export function Musica(props) {
  return (
    <Icono {...props}>
      <path d="M17 36V11l22-5v25M17 18l22-5" />
      <ellipse cx="12" cy="36.500" rx="5" ry="4" />
      <ellipse cx="34" cy="31.500" rx="5" ry="4" />
    </Icono>
  )
}

export function Corazon(props) {
  return (
    <Icono {...props}>
      <path d="M24 41C11 32 5 24 6 16.500 7.500 8 19 6.500 24 15c5-8.500 16.500-7 18 1.500C43 24 37 32 24 41z" />
    </Icono>
  )
}

export function Pin(props) {
  return (
    <Icono {...props}>
      <path d="M24 44C15 33 10 25.500 10 18a14 14 0 0 1 28 0c0 7.500-5 15-14 26z" />
      <circle cx="24" cy="18" r="5" />
    </Icono>
  )
}

export function Traje(props) {
  return (
    <Icono {...props}>
      <path d="M18 5 7 10l2 34h30l2-34-11-5-6 17zM18 5l6 4 6-4M24 22v14M21 9l3 3 3-3" />
    </Icono>
  )
}

export function Vestido(props) {
  return (
    <Icono {...props}>
      <path d="M18 4v8l2 10L9 44q15 5 30 0L28 22l2-10V4M18 12q6 5 12 0M20 22h8" />
    </Icono>
  )
}
