// Ramita de separación, dibujada como en la referencia (secciones-referencia.html).
// completa: 4 hojas grandes y chicas; corta: solo las 2 hojas centrales.
// El color lo da el contenedor (currentColor).
export default function Ramita({ className, corta = false }) {
  const tallo = 'M2 11H72'
  const centrales = 'M37 11c-6-7-12-8-18-6 6 3 12 5 18 6zm0 0c6-7 12-8 18-6-6 3-12 5-18 6z'
  const laterales = 'M28 11c-3-4-7-5-11-4 4 2 7 3 11 4zm18 0c3-4 7-5 11-4-4 2-7 3-11 4z'
  return (
    <svg className={`lo-ramita ${className ?? ''}`} viewBox="0 0 74 22" aria-hidden="true" focusable="false">
      <path d={tallo + centrales + (corta ? '' : laterales)} fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}
