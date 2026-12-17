// Borde de papel rasgado. El archivo trae el rasgado arriba y lo macizo abajo; "invertido" lo da vuelta.
export default function Rasgado({ tema, color = 'crema', invertido = false, className = '' }) {
  const src = tema.assets[`rasgado-${color}`]
  if (!src) return null
  return <img className={`vl-rasgado${invertido ? ' vl-rasgado--invertido' : ''} ${className}`} src={src} alt="" width="1200" height="170" />
}
