// Tira de papel rasgado que separa los bloques: nunca hay un corte recto.
//   n: 1, 2 o 3 (rasgado-N.webp)
//   lado: 'abajo' (tapa el borde inferior del bloque), 'arriba' (el superior, invertida) o 'libre'
//   espejado: la da vuelta de izquierda a derecha, para que no se repita el dibujo
export default function Rasgado({ tema, n, lado = 'libre', espejado = false }) {
  const src = tema.assets[`rasgado-${n}`]
  if (!src) return null
  return <img className={`at-rasgado at-rasgado--${lado}${espejado ? ' at-rasgado--espejado' : ''}`} src={src} alt="" aria-hidden="true" />
}
