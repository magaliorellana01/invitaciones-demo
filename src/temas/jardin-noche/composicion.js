// Medidas de la portada de "Jardín de noche".

// portada.webp mide 1024 × 1536
export const ASPECTO_PORTADA = 1024 / 1536

// Centro de las 10 lamparitas de portada.webp, en % del ancho y del alto de la imagen
// (para la animación de Premium y Pro: las luces que se encienden)
export const LAMPARITAS = [
  { x: 6, y: 12.5 },
  { x: 10.6, y: 12.7 },
  { x: 16.2, y: 12.6 },
  { x: 25.2, y: 12.5 },
  { x: 34.9, y: 12 },
  { x: 45.1, y: 11.2 },
  { x: 57, y: 9.9 },
  { x: 69.3, y: 8.1 },
  { x: 82.7, y: 5.3 },
  { x: 96.3, y: 1.7 },
]

// Tiempos en milisegundos. "Se encienden las luces" (Premium y Pro) usa todos; Estándar solo fundido.
export const APERTURA = {
  fundido: 600,
  luces: 1600, // la foto sube hasta su brillo normal
  intervaloLuz: 120, // entre una lamparita y la siguiente, de izquierda a derecha
  destello: 450,
  pausa: 1400, // con todo encendido, antes del fundido
  nombreDesde: 1400, // Pro: cuándo empieza a escribirse el nombre del invitado
  nombre: 1200,
  nombreLectura: 900,
  reducidoEspera: 300, // movimiento reducido: luces de golpe y fundido
  reducidoLectura: 900, // lo mismo cuando hay nombre para leer
}

// Lamparitas que titilan apenas antes de tocar (índices de LAMPARITAS)
export const INQUIETAS = [2, 5, 8]

export const PETALOS = { cantidad: 14, caidaMin: 2600, caidaMax: 4000, retrasoMax: 900 }

// Reparto fijo (sin azar, para que siempre se vea igual): posición, tamaño, giro y ritmo de cada pétalo
const reparto = (i, paso) => ((i * paso) % 100) / 100
export const CAIDA = Array.from({ length: PETALOS.cantidad }, (_, i) => ({
  imagen: `petalo-${(i % 8) + 1}`,
  x: 3 + reparto(i, 37) * 90, // % del ancho
  ancho: 18 + reparto(i, 61) * 24, // px
  duracion: Math.round(PETALOS.caidaMin + reparto(i, 43) * (PETALOS.caidaMax - PETALOS.caidaMin)),
  retraso: Math.round(reparto(i, 29) * PETALOS.retrasoMax),
  vaiven: (i % 2 ? 1 : -1) * Math.round(14 + reparto(i, 53) * 26), // px
  giro: (i % 3 ? 1 : -1) * Math.round(70 + reparto(i, 71) * 200), // grados
}))
