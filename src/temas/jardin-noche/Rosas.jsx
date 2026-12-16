// Rosas blancas decorativas.
//   posicion "arriba-der", "arriba-izq", "abajo-der", "abajo-izq": rosas-esquina (espejada según el lado)
//   posicion "borde": rosas-borde a lo ancho
export default function Rosas({ tema, posicion }) {
  const src = tema.assets[posicion === 'borde' ? 'rosas-borde' : 'rosas-esquina']
  if (!src) return null
  return <img className={`jn-rosas jn-rosas--${posicion}`} src={src} alt="" aria-hidden="true" loading="lazy" decoding="async" />
}
