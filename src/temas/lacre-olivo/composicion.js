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
// PORTADA CSS (la de por defecto): pared, monograma dorado, flores, perlas y velo de tul.
// Replica docs/referencia/portada-referencia.html (tarjeta de 390×844, que escala con la pantalla).
// Todo en porcentajes de la tarjeta (los px de la referencia están convertidos: 1 px = 0,256 % del ancho).
//   izq / der / arriba / abajo   distancia al borde de la tarjeta (negativo = sale por fuera)
//   ancho / alto                 tamaño en % del ancho / del alto de la tarjeta
//   rotacion                     grados, sentido horario (negativo = antihorario)
//   z                            orden de apilado (mayor = más arriba)
//   salida                       [dx, dy] hacia dónde se aleja al abrir, en % del ancho / alto
// =====================================================================================
export const ASPECTO_TARJETA = 390 / 844

// Imagen de fondo: cubre la tarjeta; posicion = desplazamiento vertical
export const PARED = { posicionY: 42 }

// Monograma dorado (tamaños de letra en % del ancho de la tarjeta; 28,72 % = 112 px en 390)
export const MONOGRAMA = {
  arriba: 19, // % del alto
  tamano: 28.72,
  montaje: -15.9, // la J se corre a la izquierda para montarse sobre la C (% del ancho)
  bajada: 6.15, // y baja un poco (% del ancho)
}

// Nombres y fecha (arriba en % del alto; tamaños en % del ancho)
export const NOMBRES = { arriba: 44, tamano: 6.154, conector: 7.18 }
export const FECHA = { arriba: 55, tamano: 5.128, filete: 38.46 } // filete = ancho del filete con perlita

// Flores: esquina (arriba izquierda), vertical (costado derecho) y abajo (abajo a la derecha)
export const FLORES = [
  { nombre: 'esquina', imagen: 'flores-esquina', izq: -10, arriba: -4, ancho: 56, rotacion: 0, z: 6, salida: [-28, -10] },
  { nombre: 'vertical', imagen: 'flores-vertical', der: -5, arriba: 17, alto: 27, rotacion: 8, z: 5, salida: [25, 0] },
  { nombre: 'abajo', imagen: 'flores-abajo', der: -22, abajo: -3, ancho: 56, rotacion: -10, z: 7, salida: [20, 14] },
]

// Perlas sueltas (imagen: perla-1 grande, perla-2 mediana, perla-3 chica). izq/arriba = esquina de la perla
export const PERLAS = [
  { imagen: 'perla-1', izq: 10, arriba: 82, ancho: 5.64 },
  { imagen: 'perla-2', izq: 24, arriba: 88, ancho: 4.1 },
  { imagen: 'perla-3', izq: 6, arriba: 76, ancho: 2.82 },
  { imagen: 'perla-3', izq: 33, arriba: 93, ancho: 3.08 },
  { imagen: 'perla-2', izq: 80, arriba: 60, ancho: 3.33 },
]

// Velo: bruma clara + tres capas de tul (ancho de cada capa en % del velo) + texto
export const VELO = {
  izq: -5,
  der: -5,
  abajo: -2,
  alto: 52, // % del alto de la tarjeta
  capaAncho: 150,
  capas: [
    { izq: -30, arriba: 2, rotacion: -8, espejada: false },
    { izq: -20, arriba: 28, rotacion: 6, espejada: true },
    { izq: -25, arriba: 52, rotacion: -4, espejada: false },
  ],
  textoArriba: 44, // % del alto del velo
  textoTamano: 3.077,
}

// Al levantar el velo (segundos y movimiento final)
export const APERTURA_VELO = {
  duracion: 1.6, // sube y se comprime
  opacidadRetraso: 0.2, // el desvanecimiento arranca un poco después...
  opacidadDuracion: 1.4, // ...y dura esto
  subida: -115, // translateY en % de su alto
  escalaY: 0.6,
  inclinacion: -6, // skewX en grados
  cierre: 1.6, // desde el toque hasta que la portada empieza a desvanecerse
  fin: 2.2, // desde el toque hasta que aparece la invitación
}
