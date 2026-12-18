// El mismo monograma, pero en SVG para que el contorno se dibuje solo (plan Pro, ver secciones/pro.css).
export default function MonogramaTrazo({ iniciales, className = '' }) {
  const [a, b] = iniciales

  return (
    <svg className={`ed-trazo ${className}`} viewBox="0 0 200 84" width="200" height="84" role="img" aria-label={`${a} y ${b}`}>
      <text x="100" y="64" textAnchor="middle">
        {a}
        <tspan className="ed-trazo__y">&amp;</tspan>
        {b}
      </text>
    </svg>
  )
}
