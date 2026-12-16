import { aleatorio, ruido, TAU } from './canvas.js'

// Papel: si hay imagen se usa (cover); si no, se genera con ruido y fibras.
// colores: { fondo, texto, textoClaro } (strings CSS leídos de las variables del tema)
export function dibujarPapel(ctx, W, H, img, colores, semilla = 7) {
  const rand = aleatorio(semilla)
  if (img) {
    const k = Math.max(W / img.naturalWidth, H / img.naturalHeight)
    const w = img.naturalWidth * k
    const h = img.naturalHeight * k
    ctx.drawImage(img, (W - w) / 2, (H - h) / 2, w, h)
    return
  }
  ctx.fillStyle = colores.fondo
  ctx.fillRect(0, 0, W, H)
  ruido(ctx, W, H, 0.55, rand, 'overlay')
  ctx.save()
  ctx.lineCap = 'round'
  for (let i = 0; i < 1400; i++) {
    const x = rand() * W
    const y = rand() * H
    const a = rand() * TAU
    const l = 14 + rand() * 60
    ctx.globalAlpha = 0.03 + rand() * 0.05
    ctx.strokeStyle = rand() > 0.35 ? colores.texto : colores.textoClaro
    ctx.lineWidth = 0.6 + rand() * 1.1
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.quadraticCurveTo(x + Math.cos(a) * l * 0.5 + rand() * 6, y + Math.sin(a) * l * 0.5 + rand() * 6, x + Math.cos(a) * l, y + Math.sin(a) * l)
    ctx.stroke()
  }
  ctx.restore()
}
