// Adorno fino bordó: filetes con un rombo en el centro (decorativo)
export default function Filete({ className = '' }) {
  return (
    <svg className={`eb-filete ${className}`} viewBox="0 0 120 10" aria-hidden="true" focusable="false">
      <path d="M0 5 H50 M70 5 H120" />
      <path d="M60 1 L64 5 L60 9 L56 5 Z" />
    </svg>
  )
}
