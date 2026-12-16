// Ramita mínima de separación: tallo con pocas hojas en línea (decorativa).
// El color lo da el contenedor (currentColor).
export default function Ramita({ className }) {
  const hojas = [-36, -18, 0, 18, 36]
  return (
    <svg className={className} viewBox="-50 -12 100 24" aria-hidden="true" focusable="false">
      <path d="M-46 0 H46" fill="none" stroke="currentColor" strokeWidth="0.8" strokeLinecap="round" />
      {hojas.map((x) => (
        <g key={x}>
          <ellipse cx={x} cy="-5" rx="3.6" ry="1.7" transform={`rotate(-35 ${x} -5)`} fill="currentColor" />
          <ellipse cx={x} cy="5" rx="3.6" ry="1.7" transform={`rotate(35 ${x} 5)`} fill="currentColor" />
        </g>
      ))}
    </svg>
  )
}
