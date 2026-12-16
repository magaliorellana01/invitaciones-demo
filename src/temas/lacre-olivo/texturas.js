// Texturas dibujadas con canvas específicas de "Lacre y olivo" (monograma, nombres, arco, sello).
// Los colores y fuentes salen de las variables CSS del tema; los grises de los mapas
// de relieve/rugosidad son datos de material, no colores del tema.
// Lo reutilizable (papel, cinta, ruido, utilidades) vive en src/comun/3d/.
import { aleatorio, lienzo, ruido, TAU, textoEspaciado } from '../../comun/3d/canvas.js'
import { dibujarPapel } from '../../comun/3d/papel.js'

export function leerColores(el) {
  const cs = getComputedStyle(el)
  const v = (n) => cs.getPropertyValue(n).trim()
  return {
    fondo: v('--t-fondo'),
    fondo2: v('--t-fondo-2'),
    oliva: v('--t-oliva'),
    olivaOscuro: v('--t-oliva-oscuro'),
    salvia: v('--t-salvia'),
    beige: v('--t-beige'),
    dorado: v('--t-dorado'),
    texto: v('--t-texto'),
    textoClaro: v('--t-texto-claro'),
    script: v('--t-fuente-script'),
    serif: v('--t-fuente-texto'),
  }
}

export const fuentesDelTema = (c) => [`400 80px ${c.script}`, `500 80px ${c.serif}`, `italic 500 80px ${c.serif}`]

// ---------------------------------------------------------------- frente

function ramita(ctxs, c, { x0, y0, x1, y1, curva, hoja }) {
  const pt = (t) => ({
    x: (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * (x0 + (x1 - x0) / 2 + curva) + t * t * x1,
    y: (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * ((y0 + y1) / 2) + t * t * y1,
  })
  const pasos = 40
  for (const modo of ['color', 'bump']) {
    const ctx = ctxs[modo]
    const col = modo === 'color' ? c.salvia : 'rgb(175,175,175)'
    ctx.save()
    ctx.strokeStyle = col
    ctx.fillStyle = col
    ctx.globalAlpha = modo === 'color' ? 0.85 : 1
    ctx.lineWidth = hoja * 0.12
    ctx.lineCap = 'round'
    ctx.beginPath()
    for (let i = 0; i <= pasos; i++) {
      const p = pt(i / pasos)
      if (i === 0) ctx.moveTo(p.x, p.y)
      else ctx.lineTo(p.x, p.y)
    }
    ctx.stroke()
    for (let i = 2; i <= 18; i++) {
      const t = i / 18
      const p = pt(t)
      const q = pt(Math.min(1, t + 0.02))
      const ang = Math.atan2(q.y - p.y, q.x - p.x)
      const lado = i % 2 ? 1 : -1
      const largo = hoja * (1.15 - t * 0.55)
      const a = ang + lado * 0.85
      ctx.beginPath()
      ctx.ellipse(p.x + Math.cos(a) * largo * 0.5, p.y + Math.sin(a) * largo * 0.5, largo * 0.5, largo * 0.2, a, 0, TAU)
      ctx.fill()
    }
    ctx.restore()
  }
}

export function dibujarFrente({ papel, c, evento, conector, fecha, W, H }) {
  const lienzos = { color: lienzo(W, H), bump: lienzo(W, H), rm: lienzo(W, H) }
  const ctxs = {}
  for (const k of Object.keys(lienzos)) ctxs[k] = lienzos[k].getContext('2d')
  const rand = aleatorio(11)

  dibujarPapel(ctxs.color, W, H, papel, c)
  ctxs.bump.fillStyle = 'rgb(128,128,128)'
  ctxs.bump.fillRect(0, 0, W, H)
  ruido(ctxs.bump, W, H, 0.5, rand, 'source-over')
  ctxs.rm.fillStyle = 'rgb(0,235,0)'
  ctxs.rm.fillRect(0, 0, W, H)

  // Arco grabado en relieve
  const arco = (ctx, inset) => {
    const x0 = W * 0.16 + inset
    const x1 = W * 0.84 - inset
    const top = H * 0.06 + inset
    const bot = H * 0.935 - inset
    const r = (x1 - x0) / 2
    ctx.beginPath()
    ctx.moveTo(x0, bot)
    ctx.lineTo(x0, top + r)
    ctx.arc((x0 + x1) / 2, top + r, r, Math.PI, 0)
    ctx.lineTo(x1, bot)
    ctx.closePath()
  }
  ctxs.color.save()
  ctxs.color.strokeStyle = c.texto
  ctxs.color.globalAlpha = 0.12
  ctxs.color.lineWidth = 3
  arco(ctxs.color, 0)
  ctxs.color.stroke()
  arco(ctxs.color, W * 0.022)
  ctxs.color.stroke()
  ctxs.color.restore()
  ctxs.bump.save()
  ctxs.bump.lineJoin = 'round'
  for (const [ancho, nivel] of [[16, 150], [10, 190], [5, 232]]) {
    ctxs.bump.strokeStyle = `rgb(${nivel},${nivel},${nivel})`
    ctxs.bump.lineWidth = ancho
    arco(ctxs.bump, 0)
    ctxs.bump.stroke()
  }
  for (const [ancho, nivel] of [[8, 160], [3, 215]]) {
    ctxs.bump.strokeStyle = `rgb(${nivel},${nivel},${nivel})`
    ctxs.bump.lineWidth = ancho
    arco(ctxs.bump, W * 0.022)
    ctxs.bump.stroke()
  }
  ctxs.bump.restore()

  // Ramitas finas a los costados del arco
  const hoja = W * 0.026
  ramita(ctxs, c, { x0: W * 0.095, y0: H * 0.86, x1: W * 0.1, y1: H * 0.5, curva: -W * 0.04, hoja })
  ramita(ctxs, c, { x0: W * 0.905, y0: H * 0.86, x1: W * 0.9, y1: H * 0.5, curva: W * 0.04, hoja })
  ramita(ctxs, c, { x0: W * 0.1, y0: H * 0.48, x1: W * 0.115, y1: H * 0.3, curva: -W * 0.025, hoja: hoja * 0.8 })
  ramita(ctxs, c, { x0: W * 0.9, y0: H * 0.48, x1: W * 0.885, y1: H * 0.3, curva: W * 0.025, hoja: hoja * 0.8 })

  const cx = W / 2

  // Monograma en foil dorado
  const tamMono = H * 0.135
  for (const modo of ['color', 'bump', 'rm']) {
    const ctx = ctxs[modo]
    ctx.save()
    ctx.fillStyle = modo === 'color' ? c.dorado : modo === 'bump' ? 'rgb(225,225,225)' : 'rgb(0,64,255)'
    ctx.font = `${tamMono}px ${c.script}`
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText(evento.iniciales[0], cx - tamMono * 0.3, H * 0.27)
    ctx.fillText(evento.iniciales[1], cx + tamMono * 0.3, H * 0.27)
    ctx.restore()
  }

  // Nombres, conector y fecha
  const nombres = evento.nombres.map((n) => n.toLocaleUpperCase('es-AR'))
  const ctxC = ctxs.color
  ctxC.save()
  ctxC.fillStyle = c.texto
  ctxC.textBaseline = 'middle'
  const maxAncho = W * 0.52
  const serif = (t) => `500 ${t}px ${c.serif}`
  textoEspaciado(ctxC, nombres[0], cx, H * 0.435, H * 0.03, H * 0.012, maxAncho, serif)
  ctxC.font = `italic 500 ${H * 0.032}px ${c.serif}`
  ctxC.textAlign = 'center'
  ctxC.fillText(conector, cx, H * 0.475)
  textoEspaciado(ctxC, nombres[1], cx, H * 0.517, H * 0.03, H * 0.012, maxAncho, serif)

  const yF = H * 0.578
  const { ancho: anchoFecha } = textoEspaciado(ctxC, fecha, cx, yF, H * 0.022, H * 0.006, W, serif)
  ctxC.restore()

  // Filetes y puntos dorados (foil) a cada lado de la fecha
  const gap = W * 0.035
  const largo = W * 0.1
  const radio = W * 0.0065
  for (const modo of ['color', 'bump', 'rm']) {
    const ctx = ctxs[modo]
    ctx.save()
    const col = modo === 'color' ? c.dorado : modo === 'bump' ? 'rgb(205,205,205)' : 'rgb(0,64,255)'
    ctx.fillStyle = col
    ctx.strokeStyle = col
    ctx.lineWidth = 2.5
    for (const lado of [-1, 1]) {
      const xi = cx + lado * (anchoFecha / 2 + gap)
      const xf = xi + lado * largo
      ctx.beginPath()
      ctx.moveTo(xi, yF)
      ctx.lineTo(xf, yF)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(xf + lado * gap * 0.7, yF, radio, 0, TAU)
      ctx.fill()
    }
    ctx.restore()
  }

  return lienzos
}

// ---------------------------------------------------------------- sello

// Relieve del sello: aro exterior, campo hundido, anillo de hojitas y monograma.
export function dibujarSello(c, evento, S = 1024) {
  const k = lienzo(S, S)
  const ctx = k.getContext('2d')
  const cx = S / 2
  const rho = S * 0.4 // radio nominal del sello dentro del lienzo
  const gris = (n) => `rgb(${n},${n},${n})`

  ctx.fillStyle = gris(125)
  ctx.fillRect(0, 0, S, S)
  ctx.fillStyle = gris(112)
  ctx.beginPath()
  ctx.arc(cx, cx, rho * 0.8, 0, TAU)
  ctx.fill()

  // aro exterior en relieve
  for (const [ancho, nivel] of [[rho * 0.16, 150], [rho * 0.1, 190], [rho * 0.05, 222]]) {
    ctx.strokeStyle = gris(nivel)
    ctx.lineWidth = ancho
    ctx.beginPath()
    ctx.arc(cx, cx, rho * 0.9, 0, TAU)
    ctx.stroke()
  }

  // anillo de hojitas
  const n = 18
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU
    const x = cx + Math.cos(a) * rho * 0.66
    const y = cx + Math.sin(a) * rho * 0.66
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(a + Math.PI / 2 + 0.25)
    ctx.fillStyle = gris(205)
    ctx.beginPath()
    ctx.ellipse(0, 0, rho * 0.075, rho * 0.17, 0, 0, TAU)
    ctx.fill()
    ctx.strokeStyle = gris(235)
    ctx.lineWidth = rho * 0.016
    ctx.beginPath()
    ctx.moveTo(0, rho * 0.15)
    ctx.lineTo(0, -rho * 0.15)
    ctx.stroke()
    ctx.restore()
  }
  ctx.strokeStyle = gris(185)
  ctx.lineWidth = rho * 0.02
  ctx.beginPath()
  ctx.arc(cx, cx, rho * 0.47, 0, TAU)
  ctx.stroke()

  // monograma
  ctx.fillStyle = gris(232)
  ctx.strokeStyle = gris(245)
  ctx.lineWidth = rho * 0.012
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = `${rho * 0.62}px ${c.script}`
  ctx.fillText(evento.iniciales[0], cx - rho * 0.17, cx + rho * 0.02)
  ctx.fillText(evento.iniciales[1], cx + rho * 0.17, cx + rho * 0.02)
  ctx.strokeText(evento.iniciales[0], cx - rho * 0.17, cx + rho * 0.02)
  ctx.strokeText(evento.iniciales[1], cx + rho * 0.17, cx + rho * 0.02)
  return { lienzo: k, rho, S }
}

