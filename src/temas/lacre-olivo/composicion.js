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

// =====================================================================================
// PORTADA CSS (la de por defecto). Todo en porcentajes de la tarjeta; la tarjeta mide
// 390×844 (ASPECTO_TARJETA) y escala con la pantalla. Se ajusta a mano acá.
//   x, y      centro de la pieza: 0 = borde izquierdo/superior, 100 = derecho/inferior
//             (puede ser menor que 0 o mayor que 100: la pieza sale por fuera de la tarjeta)
//   ancho     ancho de la pieza, en % del ancho de la tarjeta (el alto sale de la proporción de la imagen)
//   rotacion  grados, sentido horario (negativo = antihorario)
//   opacidad  0 a 1
//   z         separación del papel, en % del alto (más alto = más cerca de quien mira)
//   salida    [dx, dy] hacia dónde se aleja al abrir, en % del ancho / alto de la tarjeta
// =====================================================================================
export const ASPECTO_TARJETA = 390 / 844

// Arco con doble filete (línea clara + línea sombra). Unidades del SVG de 390×844.
export const ARCO = {
  exterior: { izq: 45, der: 346, arriba: 66, abajo: 612 },
  interior: { izq: 57.5, der: 332.5, arriba: 82.5, abajo: 612 },
}

// Textos (tamaños en % del ancho de la tarjeta; 1 = 3,9 px en una tarjeta de 390 px)
export const TEXTOS = {
  // Monograma: tamaño de letra ~118 px en 390; x, y = centro de cada letra (J más abajo y montada sobre la C)
  monograma: { tamano: 30.26, c: { x: 39, y: 25.4 }, j: { x: 59, y: 29 } },
  // Nombres: y = altura del centro de cada línea. "y" (conector) en script al final de la primera línea
  nombres: { tamano: 5.9, espaciado: 0.14, linea1: 46.5, linea2: 50.5, conector: 8.6 },
  // Filete dorado con perlita al centro
  filete: { y: 56.9, largo: 15.8, separacion: 7.1, perla: 1.6 },
  fecha: { tamano: 4.8, espaciado: 0.22, y: 60.3 },
}

// Flores (flores-esquina arriba a la izquierda, flores-vertical en el costado derecho del arco,
// flores-abajo abajo a la derecha). Se alejan hacia "salida" al abrir.
export const FLORES = [
  { nombre: 'esquina', imagen: 'flores-esquina', x: 24, y: 8.4, ancho: 54, rotacion: 0, opacidad: 1, z: 3, salida: [-30, -12] },
  { nombre: 'vertical', imagen: 'flores-vertical', x: 89.9, y: 43.4, ancho: 26, rotacion: 4, opacidad: 1, z: 3, salida: [25, 0] },
  { nombre: 'abajo', imagen: 'flores-abajo', x: 87.2, y: 95.3, ancho: 51, rotacion: 0, opacidad: 1, z: 3, salida: [20, 12] },
]

// Cinta en diagonal: pasa por el centro del sello (x 50 %, y = CINTA_Y). Si cambiás la posición
// del sello, la cinta la sigue sola; acá se ajusta el ángulo y el largo.
export const CINTA = { ancho: 118, alto: 9, rotacion: -21.7, opacidad: 1, z: 0.9 } // alto = grosor, en % del ancho de la tarjeta

// Tul translúcido, en el mismo ángulo que la cinta, de la cinta hacia abajo
export const TUL = { x: 46, y: 86, ancho: 140, rotacion: -21.7, opacidad: 0.9, z: 0.4 }

// Perlas sueltas cerca del tul. imagen = perla-1 (grande), perla-2 (mediana) o perla-3 (chica)
export const PERLAS = [
  { imagen: 'perla-1', x: 16.9, y: 78.8, ancho: 6.8, opacidad: 1, z: 1.4 },
  { imagen: 'perla-2', x: 28.6, y: 85.3, ancho: 4.7, opacidad: 1, z: 1.4 },
  { imagen: 'perla-3', x: 9.7, y: 87.7, ancho: 2.9, opacidad: 1, z: 1.4 },
  { imagen: 'perla-3', x: 42.3, y: 92, ancho: 3.9, opacidad: 1, z: 1.4 },
]
