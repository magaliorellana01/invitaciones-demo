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

// Ramas: esq = esquina de la tarjeta; (cx, cy) = centro de la rama medido desde esa esquina hacia
// adentro; ancho = ancho del plano (en múltiplos de A); rot en grados (antihorario, aplicada
// después del espejo); z = profundidad.
export const RAMAS = [
  { nombre: 'rama-1', esq: [-1, 1], cx: 0.2, cy: 0.12, ancho: 0.5, rot: -90, espejo: false, z: 0.06 },
  { nombre: 'rama-2', esq: [1, -1], cx: 0.24, cy: 0.09, ancho: 0.5, rot: 0, espejo: true, z: 0.05 },
  { nombre: 'rama-3', esq: [1, 1], cx: 0.2, cy: 0.1, ancho: 0.4, rot: 90, espejo: true, z: -0.03 },
]
