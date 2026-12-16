// Dibujos de línea fina
const trazo = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.1, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: false }

export function Corazon() {
  return (
    <svg className="at-corazon" width="18" height="22" viewBox="0 0 18 22" {...trazo}>
      <path d="M8.500 19C4 14 1.500 10 2.500 6.500c1-3.200 5-3 6 .500C10 3.500 13.500 2 15.500 4.500c2 3-1 8-7 14.500" />
    </svg>
  )
}

export function Espiga() {
  return (
    <svg className="at-espiga" width="40" height="84" viewBox="0 0 40 84" {...trazo}>
      <path d="M7 82C13 62 20 40 31 6" />
      <path d="M31 6c-5 4-6 10-4 13 4-2 6-7 4-13z M25 22c-7 0-12 3-12 8 6 1 11-2 12-8z M25 23c6 1 9 5 9 10-6 0-9-4-9-10z M19 39c-7 0-11 4-11 9 6 0 10-3 11-9z M19 40c5 2 8 6 7 11-5-1-8-5-7-11z M13 57c-6 0-10 3-10 8 5 1 9-2 10-8z M13 58c5 2 7 6 6 10-4-1-7-5-6-10z" />
    </svg>
  )
}

export function Pin() {
  return (
    <svg width="13" height="16" viewBox="0 0 13 16" {...trazo}>
      <path d="M6.500 15C3 11 1 8.500 1 6a5.500 5.500 0 0 1 11 0c0 2.500-2 5-5.500 9z" />
      <circle cx="6.500" cy="6" r="1.800" />
    </svg>
  )
}
