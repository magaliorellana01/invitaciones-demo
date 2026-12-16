// Composición compartida por la portada 3D y la versión CSS, para que se vean igual.
// Medidas relativas a la tarjeta: alto = 1, ancho = A (las posiciones "cx" van en múltiplos de A).

export const CINTA_Y = 0.745 // centro de la cinta, desde el borde superior (fracción del alto)
export const CINTA_ALTO = 0.075
export const CINTA_ROT_GRADOS = 2.6 // sentido antihorario
export const LADO_SELLO = 0.24 // lado del plano con la imagen del sello

// Tiempos de la apertura, en segundos (iguales en 3D y CSS)
export const T_SELLO = [0, 0.7]
export const T_CINTA = [0.3, 1]
export const T_TAPA = [0.8, 2]
export const T_CIERRE = 1.7 // empieza el fundido de salida
export const T_ABIERTA = 2.3 // se oculta la portada
export const GRADOS_TAPA = 110

// Ramas sobre los costados del arco, apoyadas en el papel (se editan acá, valen para 3D y CSS).
// Cada rama tiene:
//   nombre    imagen de assets/ (rama-1 = assets/rama-1.webp, etc.)
//   x, y      centro de la rama en la tarjeta: 0 = borde izquierdo/superior, 1 = derecho/inferior
//             (x: 0.125 = costado izquierdo del arco, 0.875 = costado derecho; y: 0.53 = un poco debajo de la mitad)
//   ancho     ancho de la imagen, en múltiplos del alto de la tarjeta (más grande = rama más grande)
//   rotacion  grados en sentido horario (negativo = antihorario). Las imágenes originales van en diagonal
//             (abajo-izq → arriba-der); -55° y -57° las dejan casi verticales con la punta hacia arriba
//   espejada  true = da vuelta la imagen horizontalmente (antes de rotar)
//   opacidad  0 a 1
//   z         separación del papel, en múltiplos del alto de la tarjeta (muy chica: apoyada, sin flotar)
// Ejemplo: para bajar la rama izquierda y achicarla, cambiá y: 0.53 → 0.6 y ancho: 0.27 → 0.22.
export const RAMAS = [
  { nombre: 'rama-1', x: 0.125, y: 0.53, ancho: 0.27, rotacion: -55, espejada: false, opacidad: 0.9, z: 0.004 },
  { nombre: 'rama-2', x: 0.875, y: 0.53, ancho: 0.27, rotacion: -57, espejada: false, opacidad: 0.9, z: 0.004 },
]
