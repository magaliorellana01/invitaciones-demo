// Posiciones y tamaños de la portada, en %. Para ajustar: cambiá el número y mirá el resultado.

// La "escena" es el espacio entre los textos y "Tocá para abrir". Los anchos son % de la unidad
// de escena: el ancho de la portada o, en pantallas bajas, menos (así se achican cisnes y sobre
// antes que el texto). ALTO_ESCENA es lo que ocupan cisnes + sobre, en veces esa unidad.
export const ALTO_ESCENA = 1.08

export const CISNES = { ancho: 70, reflejoOpacidad: 40, separacion: 8 } // separacion: aire sobre la tarjeta, % de la unidad

// Nenúfares a los costados, a la altura de los cisnes. ancho en % de la portada; fuera = % del
// ancho de la portada que queda cortado; abajo = % del alto de la zona de los cisnes.
export const NENUFARES = [
  { lado: 'left', ancho: 58, fuera: 22, abajo: -6, espejado: false },
  { lado: 'right', ancho: 48, fuera: 26, abajo: 8, espejado: true },
]

// Sobre abierto. ancho en % de la unidad de escena; el resto, en % del ancho o alto del sobre.
export const SOBRE = {
  ancho: 72,
  // cuánto asoma la tarjeta por encima del borde del sobre (% del ancho del sobre)
  asoma: 26,
  solapa: 0.62, // alto de la solapa abierta (1 = entera); queda detrás de la tarjeta
  tarjeta: { izq: 10, ancho: 80 },
  sello: { izq: 39.7, arriba: 24, ancho: 33 },
}
