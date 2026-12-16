// Papel rasgado (rasgado.webp, con el desgarro hacia arriba). Se ubica según el lado y el contexto:
//   en una foto: abajo va tal cual y arriba invertido (el papel queda pegado al borde de la foto)
//   en un bloque de papel: sale por fuera, arriba tal cual y abajo invertido
// corrida (0 a 100): posición horizontal, para que no se repita el mismo desgarro
export default function BordeRasgado({ tema, lado, corrida = 0, espejado }) {
  const src = tema.assets.rasgado
  if (!src) return null
  return (
    <span
      className={`jn-rasgado jn-rasgado--${lado}${espejado ? ' jn-rasgado--espejado' : ''}`}
      style={{ backgroundImage: `url(${src})`, backgroundPositionX: `${corrida}%` }}
      aria-hidden="true"
    />
  )
}
