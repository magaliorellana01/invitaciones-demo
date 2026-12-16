import { estiloDecoracion } from './decoraciones.js'

// Imagen decorativa: sin texto alternativo, carga diferida. tipo: 'flor' (con sombra), 'tul' (con máscara) o 'perla'.
export default function Decoracion({ src, d, tipo = 'perla' }) {
  if (!src) return null
  const clase = `lo-dec${tipo === 'flor' ? ' lo-sombra' : ''}${tipo === 'tul' ? ' lo-tul' : ''}`
  return <img className={clase} src={src} alt="" aria-hidden="true" loading="lazy" decoding="async" style={estiloDecoracion(d)} />
}
