// Utilidades de canvas reutilizables entre temas (sin colores ni textos propios de un tema).
export const TAU = Math.PI * 2

// Generador pseudoaleatorio con semilla (mulberry32): resultados repetibles.
export const aleatorio = (semilla) => () => {
  semilla = (semilla + 0x6d2b79f5) | 0
  let t = Math.imul(semilla ^ (semilla >>> 15), 1 | semilla)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}

export const lienzo = (w, h) => {
  const k = document.createElement('canvas')
  k.width = w
  k.height = h
  return k
}

// Devuelve null (sin romper) si la imagen no existe o falla.
export function cargarImagen(url) {
  return new Promise((resolve) => {
    if (!url) return resolve(null)
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = () => resolve(null)
    img.src = url
  })
}

// Espera a que las fuentes pedidas estén realmente cargadas (la hoja de Google Fonts
// puede entrar después de montar la página). Máximo ~4 s por fuente.
export async function esperarFuentes(fuentes) {
  for (const fuente of fuentes) {
    for (let i = 0; i < 40; i++) {
      const cargadas = await document.fonts.load(fuente, 'AaBb')
      if (cargadas.length > 0) break
      await new Promise((r) => setTimeout(r, 100))
    }
  }
}

export function ruido(ctx, W, H, alpha, rand, modo) {
  const n = 640
  const k = lienzo(n, n)
  const kc = k.getContext('2d')
  const datos = kc.createImageData(n, n)
  for (let i = 0; i < datos.data.length; i += 4) {
    const g = 128 + (rand() - 0.5) * 90
    datos.data[i] = datos.data[i + 1] = datos.data[i + 2] = g
    datos.data[i + 3] = 255
  }
  kc.putImageData(datos, 0, 0)
  ctx.save()
  ctx.globalAlpha = alpha
  ctx.globalCompositeOperation = modo
  ctx.imageSmoothingEnabled = true
  ctx.drawImage(k, 0, 0, W, H)
  ctx.restore()
}

// Texto con espaciado entre letras; si no entra en maxAncho, se achica.
export function textoEspaciado(ctx, texto, cx, y, tam, espacio, maxAncho, fuente) {
  const letras = [...texto]
  const medir = (t, e) => {
    ctx.font = fuente(t)
    return letras.reduce((a, l) => a + ctx.measureText(l).width, 0) + e * (letras.length - 1)
  }
  let t = tam
  let e = espacio
  const ancho = medir(t, e)
  if (ancho > maxAncho) {
    const k = maxAncho / ancho
    t *= k
    e *= k
  }
  const total = medir(t, e)
  ctx.textAlign = 'left'
  let x = cx - total / 2
  for (const l of letras) {
    ctx.fillText(l, x, y)
    x += ctx.measureText(l).width + e
  }
  return { tam: t, ancho: total }
}
