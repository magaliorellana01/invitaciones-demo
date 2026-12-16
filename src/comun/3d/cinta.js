import { aleatorio, lienzo } from './canvas.js'

// Textura de cinta de satén: bandas suaves a lo ancho e hilos finos a lo largo.
// colores: { fondo, textoClaro, beige, texto }
export function dibujarCinta(colores) {
  const w = 512
  const h = 128
  const k = lienzo(w, h)
  const ctx = k.getContext('2d')
  ctx.fillStyle = colores.fondo
  ctx.fillRect(0, 0, w, h)
  ctx.fillStyle = colores.textoClaro
  ctx.globalAlpha = 0.55
  ctx.fillRect(0, 0, w, h)
  ctx.globalAlpha = 1
  const bandas = ctx.createLinearGradient(0, 0, 0, h)
  bandas.addColorStop(0, colores.beige)
  bandas.addColorStop(0.08, colores.fondo)
  bandas.addColorStop(0.3, colores.textoClaro)
  bandas.addColorStop(0.5, colores.fondo)
  bandas.addColorStop(0.72, colores.textoClaro)
  bandas.addColorStop(0.92, colores.fondo)
  bandas.addColorStop(1, colores.beige)
  ctx.globalAlpha = 0.85
  ctx.fillStyle = bandas
  ctx.fillRect(0, 0, w, h)
  const rand = aleatorio(5)
  ctx.globalAlpha = 0.05
  ctx.strokeStyle = colores.texto
  for (let i = 0; i < 160; i++) {
    const y = rand() * h
    ctx.beginPath()
    ctx.moveTo(0, y)
    ctx.lineTo(w, y)
    ctx.stroke()
  }
  ctx.globalAlpha = 1
  ctx.strokeStyle = colores.beige
  ctx.lineWidth = 3
  ctx.strokeRect(0, 1.5, w, h - 3)
  return k
}
